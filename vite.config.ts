import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  appType: command === 'serve' && !isPreview ? 'spa' : 'mpa',
  build: { outDir: 'build' },
  server: { port: 3000 },
}));
