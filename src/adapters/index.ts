import type { SiteAdapter } from './types';
import { genericAdapter } from './generic';
import { hhAdapter } from './hh';

const adapters: SiteAdapter[] = [hhAdapter, genericAdapter];

export function getAdapter(url: string, available = adapters): SiteAdapter {
  return available.find((adapter) => adapter.matches(url)) ?? genericAdapter;
}

export { adapters, genericAdapter, hhAdapter };
export type { SiteAdapter } from './types';
