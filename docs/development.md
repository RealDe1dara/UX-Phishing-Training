# Development

[Documentation index](README.md)

## Setup

Use **Node.js 22.18+** and npm. No backend, database, Figma account or environment variables are needed.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. Its server binds to `127.0.0.1`; file polling in [vite.config.ts](../vite.config.ts) supports edits on Windows drives under WSL.

Commit both `package.json` and `package-lock.json`. Dependencies, generated output and local editor settings are excluded by [.gitignore](../.gitignore).

## Commands

| Command             | Purpose                                     |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | Development server with automatic updates   |
| `npm run typecheck` | TypeScript checks                           |
| `npm test`          | Regression and architecture tests           |
| `npm run check`     | TypeScript and all tests                    |
| `npm run build`     | Production build in `dist/`                 |
| `npm run preview`   | Preview the existing build; run build first |

Run one test file with:

```sh
node --experimental-strip-types --test tests/theme.test.ts
```

Tests use Node's runner and cover content integrity, progress, scoring, storage, statistics, demos, themes and architecture. In the browser, also check both [scenarios](user-guide.md), mobile widths, zoom, themes, keyboard navigation and dialog focus.

## Editor

Use four spaces, single quotes, no semicolons, no spaces inside import braces and a 100-character print width. Formatting uses editor settings; no project-local Prettier setup is required. Use TypeScript's **Organize Imports** action.

Select the workspace TypeScript version. For stale diagnostics, save files and run **TypeScript: Restart TS Server** in VS Code.
