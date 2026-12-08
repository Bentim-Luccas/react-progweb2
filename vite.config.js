// Configuração do Vite para o ambiente de desenvolvimento e a build do frontend.
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // O plugin React configura o processamento de JSX e o Fast Refresh durante o desenvolvimento.
  plugins: [react()],
})
