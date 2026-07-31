import { defineConfig } from 'vitest/config';

const userscriptBanner = `// ==UserScript==\n// @name         Vacancies Helper\n// @namespace    https://github.com/Dewyndl/vacancies-indexer-helper-userscript\n// @version      0.1.0\n// @description  Evaluate an opened vacancy locally with a transparent fit score.\n// @match        *://*/*\n// @grant        none\n// @run-at       document-idle\n// ==/UserScript==\n`;

export default defineConfig({
  plugins: [{ name: 'userscript-metadata', renderChunk: (code) => `${userscriptBanner}${code}` }],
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
    rollupOptions: {
      output: {
        banner: userscriptBanner,
      },
    },
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
  },
});
