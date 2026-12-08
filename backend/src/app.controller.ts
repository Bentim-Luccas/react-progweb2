// Controller da rota raiz da API. Delega a mensagem de resposta ao AppService.
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

// @Controller() sem prefixo registra as rotas desta classe na raiz da aplicação.
@Controller()
export class AppController {
  // O NestJS injeta AppService pelo construtor a partir do provider registrado no módulo.
  constructor(private readonly appService: AppService) {}

  // @Get() sem subcaminho atende GET /.
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
