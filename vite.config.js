import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  root: '.',
  publicDir: 'public',
  esbuild: {
    target: 'esnext',
  },
  build: {
    outDir: 'dist',
    target: 'esnext',
    minify: 'terser',
  },
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
