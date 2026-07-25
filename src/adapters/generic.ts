import type { SiteAdapter } from './types';
import { cleanText } from '../utils';
import { firstText, inferEmploymentType, listText, parseSalary } from './dom';
import type { Vacancy } from '../types';

export const genericAdapter: SiteAdapter = {
  id: 'generic',
  matches: () => true,
  extract(document, url): Vacancy {
    const salary = firstText(document, ['[data-salary]', '[class*="salary"]', '[class*="compensation"]']);
    const parsedSalary = parseSalary(salary);
    return {
      sourceUrl: url,
      title: firstText(document, ['h1', '[data-title]', '[class*="title"]']) || document.title,
      company: firstText(document, ['[data-company]', '[class*="company"]', '[class*="employer"]']),
      salary,
      salaryMin: parsedSalary.min,
      salaryMax: parsedSalary.max,
      salaryCurrency: parsedSalary.currency,
      location: firstText(document, ['[data-location]', '[class*="location"]', '[class*="address"]']),
      skills: listText(document, ['[data-skills] li', '[data-skill]', '[class*="skill"]']),
      employmentType: inferEmploymentType(firstText(document, ['[data-employment]', '[class*="employment"]', '[class*="job-type"]'])),
      seniority: firstText(document, ['[data-seniority]', '[class*="seniority"]', '[class*="experience"]']),
      description: cleanText(firstText(document, ['[data-description]', '[class*="description"]', 'article', 'main'])),
      extractedAt: new Date().toISOString(),
    };
  },
};
