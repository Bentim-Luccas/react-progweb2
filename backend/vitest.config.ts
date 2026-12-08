// Configuração do Vitest para os testes unitários do backend.
import { defineConfig } from 'vitest/config';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  // Resolves the path aliases declared in tsconfig.json, including the ones
  // added by `nest g library`.
  plugins: [tsconfigPaths()],
  // Habilita as funções globais do Vitest e seleciona os arquivos com final .spec.ts.
  test: {
    globals: true,
    root: './',
    include: ['**/*.spec.ts'],
  },
});
