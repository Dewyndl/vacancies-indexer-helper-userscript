import { describe, expect, it } from 'vitest';
import { hhAdapter } from '../src/adapters';

describe('hh.ru adapter', () => {
  it('recognizes the host and prefers explicit vacancy selectors', () => {
    document.body.innerHTML = '<h1>Fallback</h1><div data-qa="vacancy-title">Product Designer</div><div data-qa="vacancy-company-name">Example Co</div>';
    expect(hhAdapter.matches('https://hh.ru/vacancy/123')).toBe(true);
    expect(hhAdapter.extract(document, 'https://hh.ru/vacancy/123').title).toBe('Product Designer');
    expect(hhAdapter.extract(document, 'https://hh.ru/vacancy/123').company).toBe('Example Co');
  });
});
