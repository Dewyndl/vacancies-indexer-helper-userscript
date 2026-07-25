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
  try { const value = storage().getItem(STORAGE_KEY); return value ? { ...emptyState(), ...JSON.parse(value) } : emptyState(); } catch { return emptyState(); }
}
export function saveState(state: StoredState): void { storage().setItem(STORAGE_KEY, JSON.stringify(state)); }
export function saveRecord(record: VacancyRecord): StoredState { const state = loadState(); state.records[normaliseKey(record.vacancy.sourceUrl)] = record; saveState(state); return state; }
export function getRecord(url: string): VacancyRecord | undefined { return loadState().records[normaliseKey(url)]; }
export function exportState(): string { return JSON.stringify(loadState(), null, 2); }
export { STORAGE_KEY };
