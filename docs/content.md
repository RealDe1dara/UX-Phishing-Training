# Content guide

[Documentation index](README.md)

## Files and model

Lessons live in `src/features/training/data/lessons/`, ordered by its index:

| File                            | Topic                        |
| ------------------------------- | ---------------------------- |
| `lesson01-basics.ts`            | Základy phishingu            |
| `lesson02-suspiciousSenders.ts` | Podozriví odosielatelia      |
| `lesson03-urgency.ts`           | Naliehavosť a nátlak         |
| `lesson04-fakeLinks.ts`         | Falošné odkazy               |
| `lesson05-attachments.ts`       | Falošné prílohy              |
| `lesson06-parcels.ts`           | SMS o balíku                 |
| `lesson07-banking.ts`           | E-maily z banky              |
| `lesson08-advanced.ts`          | Pokročilé techniky phishingu |

Each lesson has six units: **48 examples and 48 independent practice questions**. The twelve exam situations are in [testSituations.ts](../src/features/training/data/testSituations.ts); the shared parcel message is in [parcelSms.ts](../src/features/training/data/parcelSms.ts).

[Types](../src/features/training/types/training.ts): `Lesson` contains `LessonCase` units, each with a separate `example` and `question`. A `Situation` holds its ID, title, type, sender, paragraphs, correct answer, signals, explanation and optional emphasis. A `TestSituation` adds `lessonId` for the related-lesson link.

## Editing rules

- Preserve existing IDs when reordering: saved progress uses them. Give replacement practice questions new IDs so old answers are invalidated; keep situation IDs unique.
- Give each practice question different content and its own answer/explanation.
- Keep exam `lessonId` mappings valid. Multiple questions may map to one lesson.
- Emphasis phrases must occur in the message body. Counts derive from the arrays.
- Run `npm run check`, then inspect examples, questions and feedback together in the browser.

Messages are illustrative, links are inert and fictional domains use `.example`. Educational accuracy and understanding need content review beyond automated checks.
