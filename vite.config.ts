import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

/**
 * Vite configuration tailored for GitHub Pages static hosting.
 *
 * Defaults to a relative base ('./') so production builds work seamlessly under both:
 *   - Repository subpaths: https://<username>.github.io/<repo>/
 *   - Custom domains:      https://johnmfula.com/
 *
 * Can be explicitly overridden at build time via VITE_BASE_PATH (e.g., '/portfolio/' or '/').
 */
export default defineConfig(() => {
  const base = process.env.VITE_BASE_PATH ?? './';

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
          manualChunks: {
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            motion: ['framer-motion'],
            icons: ['lucide-react'],
          },
        },
      },
    },
  };
});
