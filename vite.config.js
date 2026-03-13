import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  base: '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        leistungen: resolve(__dirname, 'pages/leistungen/index.html'),
        'ueber-uns': resolve(__dirname, 'pages/ueber-uns/index.html'),
        kontakt: resolve(__dirname, 'pages/kontakt/index.html'),
        impressum: resolve(__dirname, 'pages/impressum/index.html'),
        datenschutz: resolve(__dirname, 'pages/datenschutz/index.html'),
      },
    },
    minify: 'terser',
    cssMinify: true,
    assetsInlineLimit: 4096,
  },
  publicDir: 'public',
  server: {
    port: 3000,
    open: true,
  },
});
