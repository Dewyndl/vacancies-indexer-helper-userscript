import type { EmploymentType } from '../types';
import { cleanText, unique } from '../utils';

export function firstText(document: Document, selectors: string[]): string {
  for (const selector of selectors) {
    const element = document.querySelector(selector);
    const value = cleanText(element?.textContent);
    if (value) return value;
  }
  return '';
}

export function listText(document: Document, selectors: string[]): string[] {
  for (const selector of selectors) {
    const elements = [...document.querySelectorAll(selector)];
    const values = unique(elements.map((element) => element.textContent ?? ''));
    if (values.length) return values;
  }
  return [];
}

export function inferEmploymentType(value: string): EmploymentType {
  const text = value.toLowerCase();
  if (text.includes('full')) return 'full-time';
  if (text.includes('part')) return 'part-time';
  if (text.includes('contract') || text.includes('freelance')) return 'contract';
  if (text.includes('intern')) return 'internship';
  return 'unknown';
}

export function parseSalary(value: string): { min?: number; max?: number; currency?: string } {
  const numbers = [...value.replace(/[, ](?=\d{3})/g, '').matchAll(/\d+(?:\.\d+)?/g)].map((match) => Number(match[0]));
  const currency = value.match(/(€|\$|£|руб|RUB|USD|EUR|GBP)/i)?.[1];
  return { min: numbers[0], max: numbers[1] ?? numbers[0], currency };
}
