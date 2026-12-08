// Teste ponta a ponta da rota raiz utilizando a aplicação NestJS e requisições do Supertest.
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  // O módulo raiz registra os providers reais. A inicialização também aciona a conexão do Prisma.
  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  // Envia GET / ao servidor de teste e confere o código HTTP e o corpo da resposta.
  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  // Encerra a aplicação após o teste para acionar os hooks de fechamento dos serviços.
  afterEach(async () => {
    await app.close();
  });
});
