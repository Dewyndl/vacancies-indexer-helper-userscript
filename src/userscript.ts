import { getAdapter } from './adapters';
import { getRecord, exportState, exportCsv, saveRecord, loadState } from './storage';
import { scoreVacancy } from './scoring';
import { mountPanel } from './ui/panel';
import { VERSION } from './version';

// ==UserScript==
// @name         Vacancies Helper
// @namespace    https://github.com/Dewyndl/vacancies-indexer-helper-userscript
// @version      0.1.0
// @description  Evaluate an opened vacancy locally with a transparent fit score.
// @author       Dewyndl
// @match        *://*/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

// This script intentionally has no GM network or privileged storage grants.

let lastUrl = '';
void VERSION;
let observer: MutationObserver | undefined;

function show(): void {
  if (!document.body || location.href === lastUrl) return;
  lastUrl = location.href;
  const vacancy = getAdapter(location.href).extract(document, location.href);
  const state = loadState();
  mountPanel(vacancy, scoreVacancy(vacancy, state.settings), getRecord(location.href), { onSave: saveRecord, onExport: () => download('vacancies-helper.csv', exportCsv()), onClose: () => document.getElementById('vh-root')?.remove() });
}

function download(filename: string, content: string): void { const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([content], { type: 'application/json' })); link.download = filename; link.click(); URL.revokeObjectURL(link.href); }

export function start(): void { show(); observer = new MutationObserver(() => show()); observer.observe(document.documentElement, { childList: true, subtree: true }); window.addEventListener('popstate', show); }
export function stop(): void { observer?.disconnect(); window.removeEventListener('popstate', show); document.getElementById('vh-root')?.remove(); }

const originalPushState = history.pushState;
history.pushState = function (...args) { originalPushState.apply(this, args); window.dispatchEvent(new Event('vh:navigation')); };
window.addEventListener('vh:navigation', show);

if (typeof window !== 'undefined' && typeof document !== 'undefined') start();
