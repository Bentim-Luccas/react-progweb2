// Serviço que consulta as categorias do catálogo com o Prisma.

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class CategoriesService {
  // Recebe o PrismaService por injeção de dependência para acessar o modelo Category.
  constructor(private readonly prisma: PrismaService) {}

  // findMany retorna a consulta de várias categorias. select limita os campos, e orderBy ordena pelo ID.
  findAll() {
    return this.prisma.category.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
      },
      orderBy: {
        id: 'asc',
      },
    });
  }
}
