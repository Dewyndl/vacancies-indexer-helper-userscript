import { beforeEach, describe, expect, it } from 'vitest';
import { exportCsv, saveRecord } from '../src/storage';
import type { VacancyRecord } from '../src/types';

describe('CSV export', () => {
  beforeEach(() => localStorage.clear());
  it('quotes tracker fields and includes a stable header', () => {
    saveRecord({ vacancy: { sourceUrl: 'https://example.test', title: 'Role, senior', company: 'Co' }, score: { total: 70 }, tag: 'shortlist', note: 'Call "tomorrow"', checklist: [], updatedAt: 'today' } as unknown as VacancyRecord);
    expect(exportCsv()).toContain('"url","title","company","score","tag","note","updatedAt"');
    expect(exportCsv()).toContain('"Role, senior"');
    expect(exportCsv()).toContain('"Call ""tomorrow"""');
  });
});
