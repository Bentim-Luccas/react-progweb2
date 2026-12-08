// Módulo que reúne a rota de categorias e o serviço responsável por consultá-las.
import { Module } from '@nestjs/common';
import { CategoriesController } from './categories.controller.js';
import { CategoriesService } from './categories.service.js';

// @Module registra o controller e o provider injetado nele.
@Module({
  controllers: [CategoriesController],
  providers: [CategoriesService]
})
export class CategoriesModule {}
