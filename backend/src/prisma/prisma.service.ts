// Serviço que oferece o Prisma Client gerado e controla a conexão do NestJS com o PostgreSQL.

import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

// @Injectable habilita a injeção do serviço. A classe herda do cliente os métodos de consulta dos modelos.
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  // ConfigService é injetado pelo NestJS. getOrThrow interrompe a inicialização se DATABASE_URL estiver ausente.
  constructor(configService: ConfigService) {
    const databaseUrl =
      configService.getOrThrow<string>('DATABASE_URL');

    // PrismaPg usa a URL para conectar o cliente gerado ao PostgreSQL por meio do driver pg.
    const adapter = new PrismaPg({
      connectionString: databaseUrl,
    });

    super({ adapter });
  }

  // O NestJS chama este hook na inicialização. A aplicação aguarda a abertura da conexão.
  async onModuleInit() {
    await this.$connect();
  }

  // No encerramento, o NestJS chama este hook para desconectar o cliente e liberar os recursos do banco.
  async onModuleDestroy() {
    await this.$disconnect();
  }
}
