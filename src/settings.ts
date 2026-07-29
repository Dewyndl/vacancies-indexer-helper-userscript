import type { FitSettings } from './types';

export function updateSettings(current: FitSettings, patch: Partial<FitSettings>): FitSettings {
  return { ...current, ...patch, weights: { ...current.weights, ...(patch.weights ?? {}) }, desiredSkills: patch.desiredSkills?.map((skill) => skill.trim()).filter(Boolean) ?? current.desiredSkills, preferredLocations: patch.preferredLocations?.map((location) => location.trim()).filter(Boolean) ?? current.preferredLocations };
}
