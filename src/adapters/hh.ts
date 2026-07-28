import type { SiteAdapter } from './types';
import { genericAdapter } from './generic';
import { cleanText } from '../utils';

export const hhAdapter: SiteAdapter = {
  id: 'hh.ru',
  matches: (url) => /(^|\.)hh\.ru$/i.test(new URL(url).hostname),
  extract(document, url) {
    const vacancy = genericAdapter.extract(document, url);
    return {
      ...vacancy,
      title: cleanText(document.querySelector('[data-qa="vacancy-title"]')?.textContent) || vacancy.title,
      company: cleanText(document.querySelector('[data-qa="vacancy-company-name"]')?.textContent) || vacancy.company,
      location: cleanText(document.querySelector('[data-qa="vacancy-view-location"]')?.textContent) || vacancy.location,
      description: cleanText(document.querySelector('[data-qa="vacancy-description"]')?.textContent) || vacancy.description,
    };
  },
};
