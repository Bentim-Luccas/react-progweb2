// Serviço que concentra as consultas de cursos, categorias relacionadas e aulas.

import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class CoursesService {
  // Recebe o PrismaService para acessar o modelo Course do cliente gerado.
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // findMany lista os cursos. include busca também a categoria e as aulas de cada curso.
  async findAll() {
    return this.prisma.course.findMany({
      include: {
        category: true,
        lessons: {
          // O orderBy interno ordena as aulas pela posição dentro do curso.
          orderBy: {
            position: 'asc',
          },
        },
      },
      // O orderBy externo ordena a lista de cursos pelo título.
      orderBy: {
        title: 'asc',
      },
    });
  }

  // findUnique busca pela chave primária. await permite verificar o resultado antes de devolvê-lo.
  async findOne(id: number) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: {
        category: true,
        lessons: {
          orderBy: {
            position: 'asc',
          },
        },
      },
    });

    // Quando o Prisma retorna null, NotFoundException informa ao NestJS que a resposta é HTTP 404.
    if (!course) {
      throw new NotFoundException(
        'Curso não encontrado',
      );
    }

    return course;
  }
}
