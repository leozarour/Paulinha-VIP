import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Garante que a chave da API esteja disponível no código compilado
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY),
  },
});