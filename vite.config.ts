import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    port: 3001,
    proxy: {
      '/generate-roadmap': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
      '/explain-topic': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
    },
  },
});
