import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: './', // 👈 THIS FIXES Netlify blank screen
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
