import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 8766,
    strictPort: true,
    // In dev, /api goes to the local backend (adamsirri-api, npm run dev).
    proxy: { '/api': 'http://localhost:8787' }
  }
});
