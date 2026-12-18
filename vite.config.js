import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/Maison_Beauty/',
  build: {
    outDir: 'docs',
    emptyOutDir: true
  },
  server: {
    host: '127.0.0.1'
  },
});