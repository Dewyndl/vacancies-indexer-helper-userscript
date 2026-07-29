import { describe, expect, it } from 'vitest';
import { inferEmploymentType, parseSalary } from '../src/adapters/dom';

describe('DOM parsing helpers', () => {
  it('supports currency ranges and employment synonyms', () => {
    expect(parseSalary('€4,000 – €5,500 / month')).toMatchObject({ min: 4000, max: 5500, currency: '€' });
    expect(inferEmploymentType('Freelance contract')).toBe('contract');
    expect(inferEmploymentType('Intern position')).toBe('internship');
  });
});
