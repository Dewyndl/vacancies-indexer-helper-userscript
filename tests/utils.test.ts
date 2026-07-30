import { describe, expect, it } from 'vitest';
import { normaliseKey } from '../src/utils';

describe('URL keys', () => {
  it('removes fragments while preserving meaningful paths', () => {
    expect(normaliseKey('https://example.test/jobs/42/#apply')).toBe('https://example.test/jobs/42');
  });
});
