import type { Vacancy } from './types';

export function createChecklist(vacancy: Vacancy): string[] {
  return [
    `Confirm the ${vacancy.title || 'role'} responsibilities match your target work`,
    vacancy.company ? `Research ${vacancy.company} and its recent product work` : 'Identify the hiring company and product',
    'Tailor the CV summary and strongest evidence to this vacancy',
    'Write a manual response mentioning one relevant result',
    'Review compensation, contract, and interview expectations before applying manually',
  ];
}
