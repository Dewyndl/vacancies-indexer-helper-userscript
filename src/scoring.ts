import type { FitSettings, ScoreExplanation, Vacancy } from './types';

const normalise = (value: string) => value.trim().toLowerCase();
const contains = (haystack: string, needle: string) => normalise(haystack).includes(normalise(needle));

export function scoreVacancy(vacancy: Vacancy, settings: FitSettings): ScoreExplanation {
  const wanted = settings.desiredSkills.map(normalise).filter(Boolean);
  const available = vacancy.skills.map(normalise).concat(normalise(vacancy.description));
  const matched = wanted.filter((skill) => available.some((value) => value === skill || value.includes(skill)));
  const missing = wanted.filter((skill) => !matched.includes(skill));
  const skills = Math.round((matched.length / Math.max(wanted.length, 1)) * settings.weights.skills);
  const salaryStatus = settings.minimumSalary === undefined || vacancy.salaryMax === undefined ? 'unknown' : vacancy.salaryMax >= settings.minimumSalary ? 'meets' : 'below';
  const salary = salaryStatus === 'meets' ? settings.weights.salary : salaryStatus === 'unknown' ? Math.round(settings.weights.salary / 2) : 0;
  const locationMatch = settings.remoteOnly ? contains(vacancy.location, 'remote') : settings.preferredLocations.some((location) => contains(vacancy.location, location));
  const locationStatus = !vacancy.location ? 'unknown' : locationMatch ? 'matches' : 'different';
  const location = locationStatus === 'matches' ? settings.weights.location : locationStatus === 'unknown' ? Math.round(settings.weights.location / 2) : 0;
  const seniorityStatus = !vacancy.seniority || !settings.desiredSeniority ? 'unknown' : contains(vacancy.seniority, settings.desiredSeniority) ? 'matches' : 'different';
  const seniority = seniorityStatus === 'matches' ? settings.weights.seniority : seniorityStatus === 'unknown' ? Math.round(settings.weights.seniority / 2) : 0;
  const total = Math.min(100, Math.max(0, skills + salary + location + seniority));
  return { total, skills: { matched, missing, points: skills }, salary: { status: salaryStatus, points: salary }, location: { status: locationStatus, points: location }, seniority: { status: seniorityStatus, points: seniority } };
}

export const defaultSettings: FitSettings = {
  desiredSkills: ['TypeScript', 'React'],
  preferredLocations: ['Europe'],
  remoteOnly: false,
  desiredSeniority: 'senior',
  weights: { skills: 50, salary: 20, location: 20, seniority: 10 },
};
