// Controller que expõe a verificação de saúde da aplicação.
import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service.js';

// @Controller define o prefixo /health das rotas desta classe.
@Controller('health')
export class HealthController {
  // O NestJS injeta o serviço que executa a verificação no construtor.
  constructor(private readonly healthService: HealthService) {}

  // GET /health devolve o resultado da verificação feita pelo serviço.
  @Get()
  check() {
    return this.healthService.check();
  }
}
