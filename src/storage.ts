import type { StoredState, VacancyRecord } from './types';
import { defaultSettings } from './scoring';
import { normaliseKey } from './utils';

const STORAGE_KEY = 'vacancies-helper/state';
const fallbackStorage = new Map<string, string>();

function storage(): Storage | { getItem(key: string): string | null; setItem(key: string, value: string): void } {
  return typeof localStorage !== 'undefined' ? localStorage : { getItem: (key) => fallbackStorage.get(key) ?? null, setItem: (key, value) => void fallbackStorage.set(key, value) };
}

export function emptyState(): StoredState { return { version: 1, settings: structuredClone(defaultSettings), records: {} }; }
export function loadState(): StoredState {
  try { const value = storage().getItem(STORAGE_KEY); const parsed = value ? JSON.parse(value) : {}; return { ...emptyState(), ...parsed, settings: { ...defaultSettings, ...(parsed.settings ?? {}), weights: { ...defaultSettings.weights, ...(parsed.settings?.weights ?? {}) } }, records: parsed.records ?? {} }; } catch { return emptyState(); }
}
export function saveState(state: StoredState): void { storage().setItem(STORAGE_KEY, JSON.stringify(state)); }
export function saveRecord(record: VacancyRecord): StoredState { const state = loadState(); state.records[normaliseKey(record.vacancy.sourceUrl)] = record; saveState(state); return state; }
export function getRecord(url: string): VacancyRecord | undefined { return loadState().records[normaliseKey(url)]; }
export function exportState(): string { return JSON.stringify(loadState(), null, 2); }
export function exportCsv(): string {
  const quote = (value: string) => `"${value.replace(/"/g, '""')}"`;
  const rows = [['url', 'title', 'company', 'score', 'tag', 'note', 'updatedAt'], ...Object.values(loadState().records).map((record) => [record.vacancy.sourceUrl, record.vacancy.title, record.vacancy.company, String(record.score.total), record.tag, record.note, record.updatedAt])];
  return rows.map((row) => row.map(quote).join(',')).join('\n');
}
export { STORAGE_KEY };
