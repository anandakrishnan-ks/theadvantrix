import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  // Served from /website/ while the domain root shows the Coming Soon page.
  // Build with BASE_PATH=/ once the site moves to the root.
  base: process.env.BASE_PATH ?? '/website/',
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
