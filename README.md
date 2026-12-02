# Školenie phishingu

A Slovak React prototype for learning to recognise phishing messages. Built from the tested Figma prototype using Figma Make, then refactored locally. The interface retains the SDS-derived neutral palette, white cards, shared header and feedback states.

## Run locally

Requires **Node.js 22.18+** and npm. No Figma account, backend or database is needed to run it.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Start from the lesson list. Complete the lessons to unlock **Záverečný test**. For previewing a production build:

```sh
npm run build
npm run preview
```

## Checks

```sh
npm run check       # TypeScript, domain regression tests, formatting
npm run build       # TypeScript and production bundle
npm run format      # Apply formatting
```

The tests cover score thresholds, incomplete submissions, locked tests, answer changes, restart, completion achievements, session resume and invalid/legacy saved data. They use Node's built-in test runner, without a separate testing framework.

## Project structure

```text
src/
  App.tsx                 View and overlay coordination
  components/
    layout/               Shared header/navigation
    modals/               Accessible native dialogs: help and test results
    training/             Answer options and signal explanations
    MessageCard.tsx       Message rendering and phrase highlighting
    ui.tsx                Small SDS-aligned UI primitives
  data/                   Typed illustrative lesson/test content
  domain/
    types.ts              Shared domain types
    training.ts           Pure scoring, state transitions and storage validation
  hooks/useTraining.ts    React state and localStorage persistence
  pages/                  Home, lesson, test and mistake-review views
  styles/
    tokens.css            SDS-derived colours, spacing and radii
    app.css               Responsive application/component styles
  index.css               CSS entrypoint (including Tailwind Preflight)
tests/                    Domain regression tests
```

## Implemented scenarios

- **Learning:** open or resume a lesson, reveal signals once, answer without hints, receive feedback, navigate back, and complete the lesson. Completed lessons can be restarted.
- **Final test:** unlock after all lessons, answer 12 situations in any order, change answers, submit, and review actual mistakes. Fewer than 12 answers opens a notice without a score. A pass requires at least 80% (10/12); `Neviem` is incorrect. Perfect scores lead home without an empty review.
- **State:** lesson step/answer/signal state, completed lessons, test answers and earned completion are stored in localStorage. A new test attempt clears its answers while keeping an already earned achievement. Restarting a lesson temporarily locks the test until that lesson is completed again.
- **Help:** closes only through X, including when using the keyboard. Result dialogs also support Escape. Native dialogs contain focus, make background controls inert, and restore focus on close.

## Prototype scope

There are **eight lessons with six units each**: 48 worked examples, 48 independent practice questions and twelve separate final-test situations. Each unit pairs an analysed example with a different message on the same topic. The question and its feedback use their own correct answer, signals and explanation; an example and its question can have different correct answers. Each topic includes both phishing and legitimate messages. All content is typed local data; no database or backend is needed. The same analysis, question and feedback components render every case.

The messages include case-specific context and follow-up text (at least 300 characters per learning message). After updating from the original single-file curriculum, restart the development server once to reload the new module entry point.

Lesson files live in `src/data/lessons/`: `lesson01-basics.ts`, `lesson02-suspiciousSenders.ts`, `lesson03-urgency.ts`, `lesson04-fakeLinks.ts`, `lesson05-attachments.ts`, `lesson06-parcels.ts`, `lesson07-banking.ts` and `lesson08-advanced.ts`. The barrel `index.ts` collects them. To add a unit, add a `LessonCase` with a stable unique ID and separate `example` and `question` objects. Each is a `Situation` with its own unique ID, descriptive title, message type, sender, body paragraphs, correct answer, signals and explanation. Optional `emphasis` phrases must occur in the body. Keep existing IDs when reordering or editing cases, because saved histories use them.

Lesson progress counts answered cases rather than the current screen position. Returning to a previous case retains its answer and revealed signals; question screens still suppress hints. Completion requires answering every case and continuing from the last feedback screen. Restart clears only that lesson's saved case history. Saved answers are tied to the question ID; answers from the earlier shared-message questions are cleared and their feedback screen resumes at the new question, without clearing final-test answers or earned achievements. Existing completion badges from the earlier single-case prototype are retained for compatibility; use **Začať odznova** to work through the expanded content in an already completed lesson.

All examples are illustrative. Links are inert text; fictional web/email domains use `.example`. Interface content is local. Inter is used when installed, with system font fallbacks; there are no required remote font requests. Progress is browser-local and is not synchronised across devices. Clearing the `phishing-training-state` localStorage key resets it. Valid completion/answer data from the earlier Make export is retained; unrecoverable legacy lesson positions restart at analysis.

The layout supports desktop, tablet and narrow mobile widths. Controls have visible keyboard focus; screen changes focus their heading. Review the browser presentation and educational content before treating this as a finished course.

## Design and assets

- Design foundation: [Figma Simple Design System](https://github.com/figma/sds). The application uses local SDS-aligned primitives/tokens, not an installed SDS React package.
- The completion banner uses the original Figma-exported check asset under `public/assets`. Unused exported SVGs and the unrelated generated favicon were removed; the original archive preserves them.
- The original generated export was backed up locally to `../figma-make-original.tar.gz` before refactoring. The archive sits outside the project directory so it is not part of the application source. No Git repository was present during this refactor; no commits were fabricated or created.

## Submission documentation

Before submitting, add the actual video URL (up to three minutes), a reflection on an incorrect original decision, an unresolved issue and the next iteration, plus your final AI declaration. These must describe your actual work and recording; they are not supplied automatically here.

AI was used through Figma Make for the initial app and Codex for local restructuring, illustrative lesson content, behaviour fixes and checks. A concrete corrected generation issue was that revealed theory signals remained visible during questions; question rendering now explicitly suppresses those hints. Check this declaration and extend it to reflect any further work you perform.
