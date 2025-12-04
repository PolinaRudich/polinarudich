import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // эта строка будет добавлена в каждый SCSS-файл автоматически
        additionalData: `
          @use "@/styles/mixins.scss" as *;
        `,
      },
    },
  },
});
