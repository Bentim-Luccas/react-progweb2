// Controller que expõe a listagem de categorias.
import { Controller, Get } from '@nestjs/common';
import { CategoriesService } from './categories.service.js';

// @Controller define /categories como prefixo das rotas desta classe.
@Controller('categories')
export class CategoriesController {
  // O serviço de categorias é injetado pelo NestJS e concentra o acesso aos dados.
  constructor(
    private readonly categoriesService: CategoriesService,
  ) {}

  // GET /categories retorna o resultado da consulta delegada ao serviço.
  @Get()
  findAll() {
    return this.categoriesService.findAll();
  }
}
