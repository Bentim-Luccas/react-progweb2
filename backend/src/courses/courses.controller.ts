// Controller que atende as consultas HTTP de listagem e detalhe dos cursos.

import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { CoursesService } from './courses.service.js';

// @Controller define /courses como prefixo das rotas desta classe.
@Controller('courses')
export class CoursesController {
  // O NestJS injeta CoursesService para manter as consultas fora do controller.
  constructor(
    private readonly coursesService: CoursesService,
  ) {}

  // GET /courses delega a listagem ao serviço e retorna sua promessa ao NestJS.
  @Get()
  findAll() {
    return this.coursesService.findAll();
  }

  // GET /courses/:id captura o segmento com @Param. ParseIntPipe converte para inteiro ou responde HTTP 400 se o valor for inválido.
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.coursesService.findOne(id);
  }
}
