import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function stripCrossOriginPlugin() {
  return {
    name: 'strip-crossorigin',
    enforce: 'post',
    transformIndexHtml(html) {
      return html.replace(/ crossorigin/g, '');
    },
  };
}

export default defineConfig({
  root: 'app',
  publicDir: '../public',
  base: './',
  server: {
    host: '127.0.0.1',
    port: 5180,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 5180,
    strictPort: true,
  },
  plugins: [react(), stripCrossOriginPlugin()],
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsDir: 'bundle',
    assetsInlineLimit: 0,
    copyPublicDir: false,
    rollupOptions: {
      output: {
        entryFileNames: 'bundle/app.js',
        chunkFileNames: 'bundle/[name]-[hash].js',
        assetFileNames: 'bundle/[name]-[hash][extname]',
      },
    },
  },
});
