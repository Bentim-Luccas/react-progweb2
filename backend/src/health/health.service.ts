// Serviço que confirma se a API consegue executar uma consulta no PostgreSQL.

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class HealthService {
  // PrismaService é injetado para que a verificação use o mesmo cliente do restante da API.
  constructor(private readonly prisma: PrismaService) {}

  // Aguarda SELECT 1, uma consulta simples que independe das tabelas. O status de sucesso só é montado se a consulta funcionar.
  async check() {
    await this.prisma.$queryRaw`SELECT 1`;

    return {
      status: 'ok',
      application: 'DevFlix API',
      database: 'connected',
      timestamp: new Date().toISOString(),
    };
  }
}
