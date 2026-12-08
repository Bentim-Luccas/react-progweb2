// Módulo que registra e compartilha o serviço de acesso ao banco.

import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

// A combinação de @Global e exports permite injetar PrismaService nos módulos de funcionalidade sem importar PrismaModule em cada um.
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
