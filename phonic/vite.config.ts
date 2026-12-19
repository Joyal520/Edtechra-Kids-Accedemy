import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'lucide-react'],
          curriculum: [
            './src/curriculum/stage-1.json',
            './src/curriculum/stage-2.json',
            './src/curriculum/stage-3.json',
            './src/curriculum/stage-4.json',
            './src/curriculum/stage-5.json',
            './src/curriculum/stage-6.json',
            './src/curriculum/tricky-words.json',
            './src/curriculum/final-assessment.json',
          ],
        },
      },
    },
  },
});
