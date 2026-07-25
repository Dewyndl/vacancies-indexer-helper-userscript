import type { SiteAdapter } from './types';
import { genericAdapter } from './generic';

const adapters: SiteAdapter[] = [genericAdapter];

export function getAdapter(url: string, available = adapters): SiteAdapter {
  return available.find((adapter) => adapter.matches(url)) ?? genericAdapter;
}

export { adapters, genericAdapter };
export type { SiteAdapter } from './types';
