// Testes unitários do serviço de cursos sem usar o PostgreSQL.

import {
  describe,
  it,
  expect,
  beforeEach,
  vi,
} from 'vitest';

import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';

import { CoursesService } from './courses.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('CoursesService', () => {
  let service: CoursesService;

  // O mock oferece os dois métodos do Prisma usados pelo serviço e registra as chamadas.
  const prismaMock = {
    course: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
    },
  };

  // Limpa o histórico dos mocks e injeta o objeto simulado no lugar do PrismaService para cada teste.
  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule =
      await Test.createTestingModule({
        providers: [
          CoursesService,
          {
            provide: PrismaService,
            useValue: prismaMock,
          },
        ],
      }).compile();

    service = module.get<CoursesService>(
      CoursesService,
    );
  });

  // Na listagem, verifica a resposta simulada e se a consulta foi chamada uma vez.
  it('deve listar os cursos', async () => {
    const courses = [
      {
        id: 1,
        title: 'React para Iniciantes',
        category: {
          id: 1,
          name: 'Desenvolvimento Frontend',
        },
        lessons: [],
      },
    ];

    prismaMock.course.findMany.mockResolvedValue(
      courses,
    );

    const result = await service.findAll();

    expect(result).toEqual(courses);
    expect(prismaMock.course.findMany)
      .toHaveBeenCalledOnce();
  });

  // No detalhe, confere também se o ID solicitado foi enviado no filtro where.
  it('deve encontrar um curso pelo ID', async () => {
    const course = {
      id: 1,
      title: 'React para Iniciantes',
      category: { id: 1 },
      lessons: [],
    };

    prismaMock.course.findUnique.mockResolvedValue(
      course,
    );

    const result = await service.findOne(1);

    expect(result).toEqual(course);
    expect(prismaMock.course.findUnique)
      .toHaveBeenCalledWith(
        expect.objectContaining({
          where: { id: 1 },
        }),
      );
  });

  // Um retorno null simula um curso ausente. O teste verifica a exceção que o NestJS converte em HTTP 404.
  it('deve retornar 404 para curso inexistente', async () => {
    prismaMock.course.findUnique.mockResolvedValue(
      null,
    );

    await expect(
      service.findOne(999),
    ).rejects.toThrow(NotFoundException);
  });
});
