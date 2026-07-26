import { beforeEach, describe, expect, it } from 'vitest';
import { emptyState, getRecord, saveRecord, STORAGE_KEY } from '../src/storage';
import type { VacancyRecord } from '../src/types';

describe('local storage', () => {
  beforeEach(() => localStorage.clear());
  it('round trips records by normalized URL', () => {
    const record = { vacancy: { sourceUrl: 'https://example.test/job/#details', title: 'Role' }, score: { total: 1 } } as VacancyRecord;
    saveRecord(record);
    expect(getRecord('https://example.test/job/')).toMatchObject({ vacancy: { title: 'Role' } });
    expect(localStorage.getItem(STORAGE_KEY)).toContain('Role');
  });
  it('starts with versioned defaults', () => { expect(emptyState().version).toBe(1); });
});
