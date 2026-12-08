// Módulo que reúne as rotas de cursos e o serviço que consulta seus dados.
import { Module } from '@nestjs/common';
import { CoursesController } from './courses.controller.js';
import { CoursesService } from './courses.service.js';

// Registra o controller para as requisições HTTP e o serviço como provider injetável.
@Module({
  controllers: [CoursesController],
  providers: [CoursesService]
})
export class CoursesModule {}
