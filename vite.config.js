import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwind()],
  resolve: { alias: {
    '@': fileURLToPath(new URL('./src', import.meta.url)),
    '@art': fileURLToPath(new URL('./assets', import.meta.url)),
  } },
  oxc: { jsx: { runtime: 'automatic' } },
});
