// Configuração da CLI do Prisma, incluindo o schema, as migrations e o comando do seed.
import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',

  // Indica onde ficam as migrations versionadas e o comando que será chamado ao solicitar o seed.
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },

  // dotenv carrega as variáveis do .env do diretório de execução. env() lê DATABASE_URL para os comandos da CLI.
  datasource: {
    url: env('DATABASE_URL'),
  },
});
