import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  // Served from the domain root. BASE_PATH=/sub/ builds it for a sub-folder instead.
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    target: 'es2022',
    assetsInlineLimit: 2048,
  },
  ssr: { noExternal: ['gsap', '@gsap/react', 'lenis'] },
  server: { port: 5173, host: true },
  preview: { port: 4173 },
});
