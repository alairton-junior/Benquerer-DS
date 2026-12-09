import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  build: {
    cssCodeSplit: true,
    lib: {
      entry: {
        index: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
        colors: fileURLToPath(
          new URL('./src/tokens/colors.css', import.meta.url),
        ),
        foundations: fileURLToPath(
          new URL('./src/tokens/foundations.css', import.meta.url),
        ),
      },
      formats: ['es'],
      fileName: (_format, entryName) => `${entryName}.js`,
      cssFileName: 'colors',
    },
    rolldownOptions: {
      external:
        /^(react|react-dom|radix-ui|class-variance-authority|lucide-react)(\/|$)/,
    },
  },
});
