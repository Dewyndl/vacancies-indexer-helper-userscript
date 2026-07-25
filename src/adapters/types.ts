import type { Vacancy } from '../types';

export interface SiteAdapter {
  id: string;
  matches(url: string): boolean;
  extract(document: Document, url: string): Vacancy;
}
