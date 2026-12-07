import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

/**
 * Vite configuration tailored for GitHub Pages static hosting with clean nested routes.
 *
 * Defaults to '/' for custom domain hosting (https://johnmfula.com/) so nested prerendered
 * routes such as /insights/business-systems/what-is-erp-software/ resolve assets cleanly.
 *
 * For repository subpath hosting (https://<username>.github.io/<repo>/), set:
 *   VITE_BASE_PATH=/portfolio/
 */
export default defineConfig(() => {
  const base = process.env.VITE_BASE_PATH || '/';

  return {
    base,
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('src/content/articles/')) return 'articles-content';
            if (id.includes('node_modules/framer-motion')) return 'motion';
            if (id.includes('node_modules/lucide-react')) return 'icons';
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/react-router')
            ) {
              return 'react-vendor';
            }
          },
        },
      },
    },
  };
});
