import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: 'benquerer-ds/styles.css',
        replacement: fileURLToPath(
          new URL('../../src/tokens/foundations.css', import.meta.url),
        ),
      },
      {
        find: 'benquerer-ds',
        replacement: fileURLToPath(
          new URL('../../src/index.ts', import.meta.url),
        ),
      },
    ],
    dedupe: ['react', 'react-dom'],
  },
  server: {
    fs: { allow: [fileURLToPath(new URL('../..', import.meta.url))] },
  },
  build: {
    rollupOptions: {
      input: {
        landing: fileURLToPath(new URL('index.html', import.meta.url)),
        aplicacao: fileURLToPath(new URL('aplicacao.html', import.meta.url)),
        entrega: fileURLToPath(new URL('entrega.html', import.meta.url)),
      },
    },
  },
});
