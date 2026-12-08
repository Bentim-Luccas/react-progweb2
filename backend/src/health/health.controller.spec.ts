// Teste unitário que verifica se o controller de saúde repassa a resposta do serviço.

import { describe, it, expect, vi } from 'vitest';
import { Test } from '@nestjs/testing';

import { HealthController } from './health.controller.js';
import { HealthService } from './health.service.js';

describe('HealthController', () => {
  // O resultado fixo deixa o teste independente do relógio e do banco.
  it('deve retornar o status da API', async () => {
    const response = {
      status: 'ok',
      application: 'DevFlix API',
      database: 'connected',
      timestamp: '2026-11-03T18:00:00.000Z',
    };

    // useValue substitui o HealthService. vi.fn() simula check() com uma promessa já resolvida.
    const module = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        {
          provide: HealthService,
          useValue: {
            check: vi.fn().mockResolvedValue(response),
          },
        },
      ],
    }).compile();

    const controller = module.get(HealthController);

    // resolves aguarda a promessa retornada pelo controller e compara seu conteúdo com a resposta simulada.
    await expect(controller.check()).resolves.toEqual(response);
  });
});
