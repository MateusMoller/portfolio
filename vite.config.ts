import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' deixa o build funcionar em qualquer pasta (GitHub Pages, Vercel, etc.)
export default defineConfig({
  base: './',
  plugins: [react()],
});
