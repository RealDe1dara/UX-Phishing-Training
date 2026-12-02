# Phishing training prototype

React 19 + TypeScript + Vite + Tailwind CSS v4. Do not edit remote Figma/FigJam files.

## Commands

- `npm ci`: install the lockfile (Node 22.18+).
- `npm run dev`: start Vite; WSL file polling is intentional.
- `npm run check`: TypeScript and regression/architecture tests.
- `npm run build`: TypeScript and production build.

## Boundaries

- `src/app`: small entry, typed screen/dialog composition, navigation controller and global styles. No scoring or storage rules.
- `src/layouts`: shell, header and screen-change focus management.
- `src/pages`: thin composition wrappers; import training only through `features/training/index.ts`.
- `src/features/training`: curriculum, domain rules, state, persistence integration and training UI. External consumers use its public `index.ts`; internal modules use direct relative imports.
- `src/components`: domain-agnostic UI primitives and accessible Modal.
- `src/services`: domain-agnostic browser integrations; errors are handled by callers.
- `src/assets`: bundled local images/icons.
- `tests`: Node regression tests and enforced feature boundaries/cycle checks. Domain tests may import internals directly.

Preserve Slovak copy, styling, tested flows, stable content IDs, localStorage key and state format. Keep domain rules outside views. Avoid empty scaffolding folders and new UI frameworks. Tailwind Preflight handles resets; global element styles belong in `@layer base`.

Use four spaces, `{NamedImport}` spacing, single quotes and no semicolons. Organize imports with TypeScript. Formatting is editor-managed; do not add project-local Prettier files or dependencies.
