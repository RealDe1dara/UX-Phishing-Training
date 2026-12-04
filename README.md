# Školenie phishingu

Slovak phishing-training prototype built with React 19, TypeScript, Vite and Tailwind CSS v4. Based on the tested Figma prototype, initially generated with Figma Make and refactored locally. The UI uses local SDS-aligned primitives and tokens.

## Development

Node.js **22.18+** and npm are required. No backend, database or Figma account is needed.

```sh
npm ci
npm run dev
npm run check       # TypeScript and regression/architecture tests
npm run build       # TypeScript and production bundle
npm run preview     # Preview the production build
```

Vite polls for changes so edits on the Windows drive are detected under WSL. Formatting is controlled by your editor’s user settings: four spaces, no spaces inside import braces, single quotes and no semicolons. TypeScript Organize Imports sorts imports. VS Code is configured to use the workspace TypeScript version. After a large file migration, run **TypeScript: Restart TS Server** if diagnostics still mention deleted paths.

## Structure and dependencies

```text
src/
  app/                 Small entry, screen/dialog composition, controller, global styles
  assets/icons/        Bundled SVG assets
  components/          Generic UI primitives and native accessible Modal
  features/training/
    components/        Lesson, test, review, feedback and help UI
    data/              Eight numbered lesson files and final-test content
    domain/            Pure progress, scoring, state and storage-validation rules
    hooks/             Training state and learning navigation
    services/          Training persistence configuration
    types/             Training domain types
    index.ts           Explicit public feature API
  layouts/             Main shell, header and screen-change focus management
  pages/               Thin wrappers composing public feature components
  services/            Domain-agnostic browser storage access
tests/                Node regression and architecture tests
```

Application, layout and page code import training through `features/training/index.ts`. Feature internals use direct relative imports; cross-feature access must use the destination feature's public barrel. Generic components/services do not depend on features. Architecture tests resolve relative and configured alias imports, enforce boundaries and reject circular source dependencies, including type imports. Domain tests import internals directly to keep the Node runner independent of JSX and assets.

`App.tsx` only assembles the layout. `useAppController` connects training state and navigation to typed screen/dialog props; `AppScreens` and `AppOverlays` render them. Learning analysis, question and feedback are separate components.

Styles are co-located with their owners (`Button.tsx` + `Button.css`, `Header.tsx` + `Header.css`). Shared training layouts, lists and feedback styles live in `features/training/styles/`. Only design tokens, document defaults and accessibility rules remain in `app/styles/`; component imports load their own CSS, including their responsive rules.

No routing library, API client or additional UI framework is needed. Add shared hooks/types/utils or feature API folders when there is code that belongs there.

## Presentation shortcuts

Open **Testovanie** in the header to load a temporary demo: PP01 lesson completion, a locked or unlocked test, an incomplete test (11/12 answered), PP02 failure (9/12 correct), success (10/12) or a perfect score (12/12).

For **PP02**, select **PP02 · Neúspešný test · 9/12**, press **Vyhodnotiť test**, then **Pozrieť si chyby**. Results and review use the normal application flow. **Ukončiť demo** returns to your real progress. Demo changes are not saved to localStorage; reloading also restores real progress. Shortcuts are available in production previews for teacher presentations.

## Statistics

The chart button next to Help opens **Štatistiky**, with lesson completion/practice answers and the last submitted exam with right/wrong status for each question. Each exam situation has one explicit `lessonId`; wrong-answer links reopen the related theory without clearing lesson completion. Practice correctness reflects the last answer to each unit, rather than a pass/fail grade.

Exam scores stay hidden until a complete submission. The last submitted answer snapshot is retained across new attempts and reloads under the existing storage key; partial attempts never replace it. Older saved achievements are preserved, with detailed statistics available after the next submission. **Podrobné štatistiky** in the result dialog opens exam details and returns to the result when closed. Demo statistics remain temporary.

## Content and behavior

- Eight lessons each contain six units: **48 worked examples and 48 independent practice questions**. Each pair covers the same topic using different messages, with its own answers, signals and explanations.
- Reveal example signals once, answer a question without hints, receive feedback, navigate back, resume or restart. Completion requires answering all six units and continuing from the last feedback screen.
- Finishing all lessons unlocks twelve separate final-test situations. Answers can be changed. Incomplete submission shows a notice without a score; passing requires **10/12**. `Neviem` is incorrect. Review includes actual mistakes; perfect scores avoid an empty review.
- Progress is browser-local under `phishing-training-state`. Restarting a test clears answers while retaining an earned achievement. Restarting a lesson locks the test until that lesson is completed again. Existing completion badges are retained; obsolete practice answers are cleared by question ID.
- Help closes only through X. Result dialogs support Escape. Native dialogs contain focus, make background controls inert and restore focus on close. Screen changes focus the heading.

Edit curriculum in `src/features/training/data/lessons/lesson01-basics.ts` through `lesson08-advanced.ts`. Each `LessonCase` has a stable ID plus separate `example` and `question` situations with unique IDs, title, type, sender, paragraphs, correct answer, signals and explanation. Optional emphasis phrases must occur in the body. Preserve IDs when moving content: saved histories use them. Counts derive from the content arrays.

All messages are illustrative and links are inert text. Fictional domains use `.example`. The layout supports desktop, tablet and mobile; Roboto and Roboto Flex use system font fallbacks. Clearing the localStorage key resets progress. Review educational content and browser presentation before treating this as a finished course.

## Design and submission

Design foundation: [Figma Simple Design System](https://github.com/figma/sds). The completion icon is the original local Figma-exported SVG. Remote Figma/FigJam files are not changed by this application.

For submission, supply your actual video URL (up to three minutes), reflection on an incorrect original decision, unresolved issue, next iteration and AI declaration. Figma Make generated the initial app; Codex assisted with restructuring, illustrative content, behavior fixes and verification. Extend the declaration to reflect your actual work.
