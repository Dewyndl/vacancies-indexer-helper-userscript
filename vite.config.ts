import { defineConfig } from 'vitest/config';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/userscript.ts',
      formats: ['iife'],
      name: 'VacanciesHelper',
      fileName: () => 'vacancies-helper.user.js',
    },
    outDir: 'dist',
    emptyOutDir: true,
    minify: false,
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
  },
});
