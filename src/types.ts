export type EmploymentType = 'full-time' | 'part-time' | 'contract' | 'internship' | 'unknown';
export type VacancyTag = 'shortlist' | 'consider' | 'archive' | 'unreviewed';

export interface Vacancy {
  sourceUrl: string;
  title: string;
  company: string;
  salary: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency?: string;
  location: string;
  skills: string[];
  employmentType: EmploymentType;
  seniority: string;
  description: string;
  extractedAt: string;
}

export interface FitSettings {
  desiredSkills: string[];
  preferredLocations: string[];
  remoteOnly: boolean;
  minimumSalary?: number;
  desiredSeniority: string;
  weights: { skills: number; salary: number; location: number; seniority: number };
}

export interface ScoreExplanation {
  total: number;
  skills: { matched: string[]; missing: string[]; points: number };
  salary: { status: 'meets' | 'unknown' | 'below'; points: number };
  location: { status: 'matches' | 'unknown' | 'different'; points: number };
  seniority: { status: 'matches' | 'unknown' | 'different'; points: number };
}

export interface VacancyRecord {
  vacancy: Vacancy;
  score: ScoreExplanation;
  tag: VacancyTag;
  note: string;
  checklist: string[];
  updatedAt: string;
}

export interface StoredState {
  version: 1;
  settings: FitSettings;
  records: Record<string, VacancyRecord>;
}
