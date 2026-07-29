# Project handoff

## Delivered

The repository contains a TypeScript browser userscript, a Vite package build, generic and hh.ru vacancy DOM adapters, transparent scoring, local persistence, a Shadow DOM overlay, SPA navigation handling, synthetic fixture tests, and this documentation.

## Architecture

`src/adapters/` owns extraction. `src/scoring.ts` owns the pure scoring function and defaults. `src/storage.ts` owns versioned local persistence and JSON export. `src/checklist.ts` creates the manual follow-up prompts. `src/ui/` renders the isolated panel. `src/userscript.ts` wires page lifecycle, adapter selection, storage, and navigation.

## Score contract

The configured weights sum to 100 by default. Desired skills receive proportional skill points. A salary/location/seniority signal receives full points when it matches, half points when unknown, and zero when it conflicts. This makes missing page data visible without treating it as a negative claim.

## Verification

- `npm run check`: TypeScript passes.
- `npm test`: 3 test files, 5 tests pass.
- `npm run build`: `dist/vacancies-helper.user.js` is generated.

## Known limitations

The generic adapter is not a crawler and does not guarantee accurate extraction across every job board. There is no server-side sync, account system, or site-specific selector bundle yet. Settings are represented in the state model and defaults; a full settings editor is a suitable next increment.

## Release checklist

1. Run the three verification commands.
2. Inspect the generated userscript in a clean browser profile.
3. Test on a representative vacancy page and confirm no request leaves the browser.
4. Review permissions and metadata before publishing a release tag.
