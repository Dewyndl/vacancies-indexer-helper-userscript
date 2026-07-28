# Vacancies Helper

[![CI](https://github.com/Dewyndl/vacancies-indexer-helper-userscript/actions/workflows/ci.yml/badge.svg)](https://github.com/Dewyndl/vacancies-indexer-helper-userscript/actions/workflows/ci.yml)

Vacancies Helper is a local-first browser userscript for evaluating vacancy pages you already opened. It extracts visible vacancy details, explains a configurable fit score, and keeps a private follow-up tracker in browser storage.

## Install

1. Install Tampermonkey or another userscript manager.
2. Run `npm install` and `npm run build` in this repository.
3. Open `dist/vacancies-helper.user.js` in the userscript manager and confirm installation.
4. Open a vacancy page. The helper panel appears in the lower-right corner.

The script is currently published as a development build. For a production release, review the generated artifact and install that exact file.

## What it does

- Extracts title, company, salary, location, skills, employment type, seniority, description, and source URL from visible DOM content.
- Uses a generic adapter that works with common headings and class/data attributes.
- Calculates a score out of 100 from skills, salary, location, and seniority.
- Shows matched and missing configured skills and the status of each other signal.
- Lets you tag a vacancy, write a private note, save a follow-up checklist, and explicitly export the tracker as CSV.
- Re-evaluates the page after SPA DOM and history navigation changes.

## Privacy and safety

There are no network requests in the default implementation. Page content is read only from the tab where the script runs and saved with `localStorage`. The script does not auto-apply, send messages, bypass anti-bot controls, scrape at scale, or hide activity. The CSV export is explicit and initiated by the user.

No secrets or API keys are embedded. An eventual user-owned endpoint export must be added as an explicit opt-in adapter and should disclose its destination before sending anything.

## Supported pages

The generic adapter is deliberately conservative and supports pages exposing familiar selectors such as `h1`, `[data-company]`, `[data-salary]`, `[data-location]`, `[data-skills]`, and description/article content. Site-specific adapters can be added under `src/adapters/` without changing scoring or storage.

Extraction is best-effort. A page can provide empty or incorrect metadata if its markup is unusual, rendered in a closed shadow root, or not visible to the document.

## Development

```bash
npm install
npm run check
npm test
npm run build
```

Fixtures in `tests/` contain synthetic, non-sensitive vacancy HTML. The build output is intentionally ignored by Git; regenerate it with `npm run build`.

If the panel does not appear, confirm the userscript manager is enabled, reload after rebuilding, and inspect the page console for a content-security or DOM issue. The helper expects a normal document body and cannot inspect closed shadow roots.

## Data model

State is stored under `vacancies-helper/state` with version `1`. It contains `settings` and URL-keyed `records`. Records include the extracted vacancy, score explanation, tag, note, checklist, and update timestamp. Clearing site data removes the tracker.
