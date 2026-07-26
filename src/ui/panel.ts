import type { ScoreExplanation, Vacancy, VacancyRecord, VacancyTag } from '../types';
import { createChecklist } from '../checklist';
import { escapeHtml } from '../utils';
import { scoreSummary } from '../format';
import { panelStyles } from './styles';

export interface PanelCallbacks {
  onSave(record: VacancyRecord): void;
  onExport(): void;
  onClose(): void;
}

function list(items: string[], fallback: string): string { return items.length ? `<ul class="vh-list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : `<p class="vh-meta">${fallback}</p>`; }

export function mountPanel(vacancy: Vacancy, score: ScoreExplanation, existing: VacancyRecord | undefined, callbacks: PanelCallbacks): void {
  document.getElementById('vh-root')?.remove();
  const root = document.createElement('div'); root.id = 'vh-root';
  const shadow = root.attachShadow({ mode: 'open' });
  const record: VacancyRecord = existing ?? { vacancy, score, tag: 'unreviewed', note: '', checklist: createChecklist(vacancy), updatedAt: new Date().toISOString() };
  shadow.innerHTML = `<style>${panelStyles}</style><section class="vh-panel" aria-label="Vacancy helper">
    <header class="vh-header"><div><div class="vh-eyebrow">Local vacancy helper</div><h2 class="vh-title">${escapeHtml(vacancy.title || 'Untitled vacancy')}</h2><p class="vh-meta">${escapeHtml(vacancy.company || 'Company unknown')}</p></div><button class="vh-close" aria-label="Close">×</button></header>
    <div class="vh-score"><span>Fit score</span><strong>${score.total}/100</strong><span>${escapeHtml(scoreSummary(score))}</span></div>
    <div class="vh-section"><h3>Matched skills</h3>${list(score.skills.matched, 'No configured skills matched yet.')}</div>
    <div class="vh-section"><h3>Missing skills</h3>${list(score.skills.missing, 'No missing configured skills.')}</div>
    <div class="vh-section"><h3>Follow-up note</h3><textarea class="vh-note" placeholder="Private note">${escapeHtml(record.note)}</textarea></div>
    <div class="vh-section"><h3>Checklist</h3>${list(record.checklist, 'No checklist items.')}</div>
    <div class="vh-actions"><select class="vh-tag" aria-label="Vacancy tag">${(['unreviewed','shortlist','consider','archive'] as VacancyTag[]).map((tag) => `<option ${record.tag === tag ? 'selected' : ''}>${tag}</option>`).join('')}</select><button class="vh-button primary vh-save">Save locally</button><button class="vh-button vh-export">Export JSON</button></div>
  </section>`;
  root.addEventListener('click', (event) => { const target = event.target as HTMLElement; if (target.closest('.vh-close')) callbacks.onClose(); if (target.closest('.vh-export')) callbacks.onExport(); if (target.closest('.vh-save')) { record.note = (shadow.querySelector('.vh-note') as HTMLTextAreaElement).value; record.tag = (shadow.querySelector('.vh-tag') as HTMLSelectElement).value as VacancyTag; record.updatedAt = new Date().toISOString(); callbacks.onSave(record); } });
  document.body.append(root);
}
