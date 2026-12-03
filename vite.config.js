import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In dev, /api goes to the backend deployed on Fly.io.
// To use a local backend instead (adamsirri-api, npm run dev), start the site with
// API_TARGET=http://localhost:8787
const apiTarget = process.env.API_TARGET || 'https://backend-de-mon-site.fly.dev';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 8766,
    strictPort: true,
    proxy: { '/api': { target: apiTarget, changeOrigin: true } }
  }
});
