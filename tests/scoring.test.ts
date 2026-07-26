import { describe, expect, it } from 'vitest';
import { scoreVacancy } from '../src/scoring';
import type { Vacancy } from '../src/types';

const vacancy: Vacancy = { sourceUrl: 'https://example.test/job', title: 'Role', company: 'Co', salary: '€5,000', salaryMin: 5000, salaryMax: 5000, salaryCurrency: '€', location: 'Remote · Europe', skills: ['typescript', 'react'], employmentType: 'full-time', seniority: 'Senior', description: '', extractedAt: new Date().toISOString() };

describe('fit scoring', () => {
  it('explains a strong match', () => {
    const result = scoreVacancy(vacancy, { desiredSkills: ['TypeScript', 'React', 'Go'], preferredLocations: ['Europe'], remoteOnly: true, minimumSalary: 4500, desiredSeniority: 'senior', weights: { skills: 50, salary: 20, location: 20, seniority: 10 } });
    expect(result.total).toBe(83);
    expect(result.skills.matched).toEqual(['typescript', 'react']);
    expect(result.skills.missing).toEqual(['go']);
    expect(result.salary.status).toBe('meets');
  });
  it('does not punish unknown optional signals fully', () => {
    const result = scoreVacancy({ ...vacancy, salaryMax: undefined, location: '', seniority: '' }, { desiredSkills: [], preferredLocations: [], remoteOnly: false, desiredSeniority: '', weights: { skills: 50, salary: 20, location: 20, seniority: 10 } });
    expect(result.total).toBe(50);
    expect(result.salary.status).toBe('unknown');
  });
});
