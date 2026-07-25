import type { ScoreExplanation } from './types';

export function scoreLabel(score: number): string { return `${score}/100`; }
export function scoreSummary(explanation: ScoreExplanation): string {
  return `${scoreLabel(explanation.total)} · ${explanation.skills.matched.length} skills matched · salary ${explanation.salary.status} · location ${explanation.location.status}`;
}
