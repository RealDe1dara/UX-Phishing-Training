# User guide and demos

[Documentation index](README.md)

## Learning

Eight lessons each contain six units:

1. Read the example and select **Zobraziť signály** to reveal its explanation.
2. Select **Ďalej**, then answer a different message with **Áno**, **Nie** or **Neviem**.
3. Read the feedback and continue. After all six answers, select **Dokončiť lekciu**.

Correctness does not determine lesson completion. **Naspäť** returns to the previous step, or home from the first example. Lessons can be resumed or restarted; restarting removes their completion and locks the final test until they are finished again.

## Final test

All eight completed lessons unlock twelve situations. Answer in any order and change answers before submission. Answers return to the list without revealing correctness.

Incomplete submission shows a notice without a score; **Pokračovať v teste** returns to the list. Passing requires **10/12** correct answers; **Neviem** is incorrect.

**Pozrieť si chyby** advances through incorrect answers with explanations, then returns home. Perfect results skip review. Restarting clears current answers but retains the last submitted result and any earned achievement; a later failure does not remove that achievement.

## Statistics and settings

**Štatistiky** shows lesson completion, last practice answers and the last fully submitted exam. Older completed lessons may lack practice records. Unsubmitted attempts never replace exam results.

Every exam question has **Zopakovať**, opening its related lesson's first example without clearing completion. **Podrobné štatistiky** opened from exam results returns there when closed.

The sun/moon button changes the theme. Help explains the process and closes through X.

Progress is stored locally under `phishing-training-state`, without account or device synchronization. Valid progress survives reloads; obsolete answers are checked by question ID. A notice appears if saving fails.

**Vymazať uložený postup**, at the bottom of Statistics, confirms before clearing progress and exam results and returning home with the test locked. The theme stays saved. Reset is hidden in demo mode.

## Presentation demos

Open **Testovanie** to load temporary states:

| Preset                       | State                                              |
| ---------------------------- | -------------------------------------------------- |
| PP01 · Dokončenie lekcie     | Last unit of lesson 6; completion unlocks the test |
| Zamknutý test                | No lessons completed                               |
| Odomknutý test               | All lessons completed, no answers                  |
| Neúplný test · 11/12         | One answer missing                                 |
| PP02 · Neúspešný test · 9/12 | Three incorrect answers                            |
| Úspešný test · 10/12         | Passing answers                                    |
| Bezchybný test · 12/12       | All answers correct                                |

For **PP02**, select its preset → **Vyhodnotiť test** → **Pozrieť si chyby**. Demos use normal scoring; passing presets still require submission.

**Ukončiť demo** or reload restores real progress. Demo changes are never saved over it; statistics display a demo banner. Shortcuts are available in production previews too.
