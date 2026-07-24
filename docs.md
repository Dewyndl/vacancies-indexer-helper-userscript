# Vacancies Helper Browser Userscript

## Goal

Create a browser userscript that helps a job seeker evaluate vacancy pages locally: extract visible information, identify stack/salary/location signals, calculate a transparent fit score, and prepare a private follow-up checklist.

## Boundaries

The script assists the user on pages they open. It must not auto-apply, auto-send messages, bypass anti-bot measures, hide activity, scrape at scale, or transmit page contents without explicit user action. It must clearly disclose any external API use.

## Features

- Site adapters extract title, company, salary, location, skills, employment type, description and source URL from supported pages.
- Configurable rule-based fit score with explanation: matched/missing skills, salary range, remote/location preference, seniority.
- Overlay panel lets user tag vacancy, add note, copy a manual response/CV checklist, and export/save locally.
- Optional explicit export to a user-owned endpoint/CSV; default is browser local storage.

## Technical design

TypeScript, Tampermonkey metadata, per-site adapter modules, DOM observers for SPA navigation, CSS-isolated overlay, schema validation and unit tests for fixture HTML. Store settings/versioned local data in GM storage; never embed secrets.

## Acceptance criteria

- Supported-page extraction is tested against saved, non-sensitive fixtures.
- Score explains its inputs and can be tuned by user settings.
- Script has no network request by default.
- README provides install steps, permissions, supported sites, privacy model and limitations.

## Phases

Build generic overlay/settings; implement first adapter; add scoring and local tracker; test SPA navigation; package release and record demo.
