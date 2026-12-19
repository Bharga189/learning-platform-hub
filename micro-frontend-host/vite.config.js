import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative base so the host and embedded apps work from any sub-path (GitHub Pages).
  base: './',
  plugins: [react()],
  server: {
    port: 3000,
  },
});
