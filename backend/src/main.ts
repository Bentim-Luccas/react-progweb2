// Ponto de entrada da API NestJS. Importa o módulo raiz usado para montar a aplicação.
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

// A inicialização assíncrona aguarda a criação da aplicação antes de abrir a porta HTTP.
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Permite que sinais de encerramento acionem os hooks do NestJS, incluindo o fechamento da conexão com o banco.
  app.enableShutdownHooks();

  // A API escuta apenas no loopback IPv4 e usa a variável PORT quando definida.
  await app.listen(
    process.env.PORT ?? 3000,
    '127.0.0.1',
  );
}

bootstrap();
