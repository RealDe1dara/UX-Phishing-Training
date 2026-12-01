# Phishing training prototype

Local React 19 + TypeScript + Vite + Tailwind CSS v4 project. The final tested Figma design is a visual reference; do not edit remote Figma/FigJam files.

## Commands

- `npm ci`: install the committed npm lockfile (Node 22.18+).
- `npm run dev`: start Vite; no Figma preview server is assumed.
- `npm run check`: typecheck, domain regression tests and formatting check.
- `npm run build`: typecheck and production build.
- `npm run format`: format the project with oxfmt.

## Structure

- `src/App.tsx`: view/overlay coordination, no scoring or persistence implementation.
- `src/domain`: types and pure training/scoring/storage-validation rules.
- `src/hooks/useTraining.ts`: React state and localStorage integration.
- `src/data`: illustrative lesson and test content. Counts derive from these arrays.
- `src/components`: shared UI primitives, layout, training elements and accessible dialogs.
- `src/pages`: lesson list, learning, test and error-review views.
- `src/styles`: SDS-derived tokens and responsive application CSS; imported by `src/index.css`.
- `tests`: meaningful scoring/persistence/state-transition regression tests, using Node's built-in runner.

Preserve Slovak interface copy and the tested flows. Keep domain rules outside page components. Use shared primitives; no new UI framework is needed. Tailwind Preflight handles base resets; global element styles belong in `@layer base`.
