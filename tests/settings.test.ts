import { describe, expect, it } from 'vitest';
import { defaultSettings } from '../src/scoring';
import { updateSettings } from '../src/settings';

describe('settings updates', () => {
  it('trims list values and preserves other defaults', () => {
    const next = updateSettings(defaultSettings, { desiredSkills: [' Vue ', ''], remoteOnly: true });
    expect(next.desiredSkills).toEqual(['Vue']);
    expect(next.remoteOnly).toBe(true);
    expect(next.weights.salary).toBe(20);
  });
});
