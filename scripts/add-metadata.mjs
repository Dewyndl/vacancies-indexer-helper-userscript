import { readFileSync, writeFileSync } from 'node:fs';

const file = 'dist/vacancies-helper.user.js';
const banner = `// ==UserScript==\n// @name         Vacancies Helper\n// @namespace    https://github.com/Dewyndl/vacancies-indexer-helper-userscript\n// @version      0.1.0\n// @description  Evaluate an opened vacancy locally with a transparent fit score.\n// @match        *://*/*\n// @grant        none\n// @run-at       document-idle\n// ==/UserScript==\n`;
const source = readFileSync(file, 'utf8');
writeFileSync(file, source.startsWith('// ==UserScript==') ? source : banner + source);
