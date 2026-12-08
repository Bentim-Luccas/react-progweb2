// Módulo que reúne a rota de saúde da API e o serviço que verifica o banco.
import { Module } from '@nestjs/common';
import { HealthController } from './health.controller.js';
import { HealthService } from './health.service.js';

// O decorator registra o controller e torna o HealthService disponível para injeção nele.
@Module({
  controllers: [HealthController],
  providers: [HealthService]
})
export class HealthModule {}
