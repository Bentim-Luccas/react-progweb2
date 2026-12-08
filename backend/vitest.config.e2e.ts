// Configuração do Vitest para executar os testes ponta a ponta separadamente.
import { defineConfig } from 'vitest/config';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  // O plugin resolve os aliases de importação definidos no tsconfig.json.
  plugins: [tsconfigPaths()],
  // A seleção inclui os arquivos com final .e2e-spec.ts.
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
  },
});
