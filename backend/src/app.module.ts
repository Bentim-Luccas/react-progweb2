// Módulo raiz que reúne a configuração do ambiente, o acesso a dados e as rotas da API.

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

import { PrismaModule } from './prisma/prisma.module.js';
import { HealthModule } from './health/health.module.js';
import { CategoriesModule } from './categories/categories.module.js';
import { CoursesModule } from './courses/courses.module.js';

// @Module informa ao NestJS quais módulos importar e quais controllers e serviços registrar aqui.
@Module({
  imports: [
    // ConfigModule lê o .env e, com isGlobal, disponibiliza ConfigService para os outros módulos.
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    HealthModule,
    CategoriesModule,
    CoursesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
