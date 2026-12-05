# Architecture

[Documentation index](README.md)

## Structure

```text
src/
  app/                 Entry, screens, overlays, navigation and global styles
  assets/icons/        Local SVG assets
  components/          Generic UI primitives
  features/training/
    components/        Learning, exam, review, statistics, help and demo UI
    data/              Lessons, test situations and demo presets
    domain/            Pure progress, scoring, state and validation rules
    hooks/             Training state and learning navigation
    services/          Training persistence
    styles/            Shared training layouts, lists and feedback
    types/             Domain types
    index.ts           Public feature API
  layouts/             Header, shell and screen-change focus
  pages/               Thin composition wrappers
  services/            Browser storage and theme preferences
tests/                 Regression and architecture tests
```

## Boundaries and state

- `App` assembles the UI. `useAppController` connects training state and navigation to typed screen/dialog props; `AppScreens` and `AppOverlays` render them.
- `useAppNavigation` owns the current view and overlay. Pages contain no scoring or storage rules.
- `useTraining` coordinates the reducer, persistence and isolated demo state. Pure domain functions calculate progress, score tests and validate restored data.
- External consumers import training through `features/training/index.ts`; internal modules use direct imports. Generic components and services do not depend on features.
- Architecture tests enforce boundaries and reject cycles, including type-only dependencies. Domain tests may import internals directly.

Add shared folders only when needed. The current app needs no routing library, API client or database.

## Styles and browser behavior

The stack is React 19, TypeScript, Vite, plain CSS and `react-icons`. Styles live beside their components; shared training rules live in `features/training/styles`. Tokens, browser resets and document/accessibility defaults live in `app/styles`.

The visual foundation is [Figma SDS](https://github.com/figma/sds), adapted into local components. Roboto and Roboto Flex load through Google Fonts with system fallbacks. Icons use direct Font Awesome imports; the completion banner retains a local Figma SVG.

[Training storage](../src/features/training/services/trainingStorage.ts) handles browser-local progress. [Theme preferences](../src/services/themePreference.ts) use the separate `phishing-training-theme` key and `data-theme` tokens, initially following the system preference when no choice is saved.

Native dialogs contain focus, block background interaction and restore focus on close. Help closes only through X; other dialogs also support Escape. Screen changes focus the heading. CSS provides focus outlines and reduced-motion support.
