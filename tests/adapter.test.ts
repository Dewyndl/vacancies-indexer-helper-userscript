import { describe, expect, it } from 'vitest';
import { demoVacancyHtml } from '../src/fixtures';
import { genericAdapter } from '../src/adapters';

describe('generic adapter', () => {
  it('extracts non-sensitive fixture metadata', () => {
    document.body.innerHTML = demoVacancyHtml;
    const vacancy = genericAdapter.extract(document, 'https://example.test/jobs/42');
    expect(vacancy.title).toBe('Senior Frontend Engineer');
    expect(vacancy.company).toBe('North Star Labs');
    expect(vacancy.skills).toEqual(['typescript', 'react', 'accessibility']);
    expect(vacancy.salaryMin).toBe(4000);
    expect(vacancy.salaryMax).toBe(5500);
    expect(vacancy.employmentType).toBe('full-time');
  });
});
