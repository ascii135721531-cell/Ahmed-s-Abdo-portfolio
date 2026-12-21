import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/Ahmed-s-Abdo-portfolio/',
  build: {
    assetsDir: '',
  },
});
