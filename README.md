# Školenie phishingu

**3. odovzdávka – implementovaný prototyp a reflexia**

Autor: Bohdan Mykhailovskyi

Interaktívne školenie v slovenčine, v ktorom sa používateľ učí rozpoznávať podvodné správy, precvičuje rozhodovanie na samostatných situáciách a následne absolvuje záverečný test. Finálny prototyp je vytvorený v Reacte a TypeScripte s použitím Vite a bežného CSS. Vychádza z otestovaného návrhu vo Figma Design; východisková implementácia vznikla vo Figma Make.

## Inštalácia a spustenie

Potrebný je **Node.js 22.18 alebo novší** a npm. V koreňovom priečinku repozitára spustite:

```sh
npm ci
npm run dev
```

Aplikáciu otvorte na lokálnej adrese vypísanej v termináli. Backend, databáza ani premenné prostredia nie sú potrebné; priebeh sa ukladá v prehliadači.

Kontrola projektu a vytvorenie produkčnej verzie:

```sh
npm run check
npm run build
npm run preview
```

## Videoprezentácia

[Finálny prototyp – videoprezentácia na YouTube](https://youtu.be/SPnHAEvXTHs)

## Implementované scenáre

- **PP01 – učenie a rozpoznávanie phishingu:** používateľ otvorí lekciu, analyzuje vzorovú správu, zobrazí si signály, rozhodne o inej správe a dostane vysvetlenie odpovede.
- **PP02 – neúspešný záverečný test a kontrola chýb:** po odovzdaní testu používateľ vidí výsledok, prejde nesprávne odpovede s vysvetlením a môže si zopakovať súvisiace učivo alebo začať nový pokus.

Test sa odomkne po dokončení všetkých ôsmich lekcií. Obsahuje 12 situácií a na úspešné splnenie treba aspoň 10 správnych odpovedí. Pri neúplnom odovzdaní sa zobrazí upozornenie bez skóre.

## Najdôležitejšie zmeny oproti digitálnemu prototypu

| Oblasť                   | Zmena vo finálnom prototype                                                                                                                                                                              |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Učebný obsah             | Každá z ôsmich lekcií obsahuje šesť jednotiek. Vzorová správa a cvičná otázka majú odlišný obsah a vlastné vysvetlenie.                                                                                  |
| Stav a výsledky          | Priebeh, odomknutie testu, skóre a kontrola chýb sa odvodzujú od skutočných odpovedí používateľa. Priebeh zostáva uložený po obnovení stránky.                                                           |
| Štatistiky               | Pribudol prehľad lekcií a posledného odovzdaného testu s odkazmi na súvisiace učivo.                                                                                                                     |
| Vzhľad a rozloženie      | Rozhranie má upravenú typografiu, rozostupy a responzívne rozloženie. Vizuálnym východiskom je [Figma Simple Design System](https://github.com/figma/sds), adaptovaný do lokálnych komponentov a štýlov. |
| Používateľské nastavenia | Pribudlo prepínanie svetlého a tmavého režimu a vymazanie uloženého postupu s potvrdením.                                                                                                                |

## Reflexia výsledku

### Pôvodné rozhodnutie, ktoré sa ukázalo ako nesprávne

Pôvodne sa pri neúplnom odovzdaní testu zobrazovalo aj skóre a informácia o nesplnení, čím som zamieňal nedokončený test s neúspešným výsledkom. Používateľ tak mohol nadobudnúť dojem, že už nemá význam pokračovať. Preto teraz neúplné odovzdanie zobrazí iba upozornenie a tlačidlo „Pokračovať v teste“; hodnotenie sa sprístupní až po zodpovedaní všetkých situácií.

### Nevyriešený problém

Pri opakovaní rovnakého testu môže používateľ dosiahnuť lepšie skóre zapamätaním správ namiesto pochopenia podvodných znakov. Samotný výsledok preto nepotvrdzuje, že dokáže rozpoznať phishing aj v nových situáciách.

### Ďalšia iterácia

Overil by som rozhodovanie používateľov na správach, ktoré sa v lekciách nevyskytujú, a zisťoval aj dôvody ich odpovedí. Podľa výsledkov by som upravil vysvetlenia, náročnosť príkladov a zvážil rozšírenie alebo náhodný výber testových otázok.

## Deklarácia použitia generatívnej AI

- **Použitie AI:** áno.
- **Nástroje:** Figma Make a ChatGPT/Codex.
- **Účely:** vytvorenie východiskového React prototypu z dodaných obrazoviek, návrhy úprav vzhľadu, pomoc s implementáciou a refaktoringom, tvorba ilustračných správ, automatizovaných kontrol a projektovej dokumentácie.
- **Upravený alebo odmietnutý návrh:** výraznejšiu farebnú úpravu navrhnutú AI som neponechal, pretože pôsobila príliš výrazne a nezodpovedala požadovanému jednoduchému vzhľadu. Vrátil som sa k neutrálnej farebnej schéme pôvodného návrhu.

## Nepovinné podklady

### Podrobný prehľad zmien oproti digitálnemu prototypu

Porovnanie s digitálnym prototypom z 2. odovzdávky. Zdroje rozhodnutí vychádzajú z požiadaviek autora počas implementácie; manuálne kontroly uvedené v tabuľke vykonal autor.

| Problém alebo zistenie                    | Vykonaná zmena                                                                     | Zdroj rozhodnutia                                       | Stav overenia                                                                        |
| ----------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Obmedzený rozsah ukážok                   | Osem lekcií po šiestich jednotkách; samostatné vzorové a cvičné správy.            | Požiadavka autora na viac príkladov a nezávislé otázky. | [Testy obsahu a priechodu lekciami](tests/training.test.ts).                         |
| Postup bol viazaný na simulované stavy    | Ukladanie odpovedí, lekcií a výsledkov v prehliadači; pokračovanie po obnovení.    | Prevod návrhu na funkčnú aplikáciu.                     | [Testy ukladania a obnovy](tests/trainingStorage.test.ts).                           |
| Chýbal spoločný prehľad a návrat k učivu  | Štatistiky lekcií a odovzdaného testu; „Zopakovať“ otvára súvisiacu lekciu.        | Požiadavka autora na štatistiky a odkazy podľa tém.     | [Testy výpočtov a mapovania lekcií](tests/statistics.test.ts).                       |
| Rozloženie bolo navrhnuté pre pevné rámce | Upravená typografia, rozostupy a responzívne rozloženie; kompaktnejšie štatistiky. | Vizuálne pripomienky autora počas implementácie.        | Responzívnosť manuálne potvrdená autorom.                                            |
| Jeden farebný režim                       | Svetlá a tmavá téma s uložením voľby.                                              | Požiadavka autora na prepínač v hlavičke.               | [Testy predvoľby a ukladania témy](tests/theme.test.ts).                             |
| Chýbal úplný reset                        | Vymazanie postupu a výsledkov s potvrdením; téma zostáva uložená.                  | Požiadavka autora na správu uloženého postupu.          | [Test resetu stavu](tests/training.test.ts); potvrdenie v dialógu.                   |
| Zdĺhavá príprava prezentácie PP02         | Dočasné demo stavy bez prepísania skutočného postupu.                              | Požiadavka autora na rýchle predvedenie scenárov.       | [Testy scenárov a izolácie dema](tests/demo.test.ts).                                |
| Potreba udržiavateľnej implementácie      | Oddelené dáta, logika a komponenty; štýly v bežnom CSS.                            | Refaktoring a zjednodušenie projektu.                   | [Testy architektúry](tests/architecture.test.ts), TypeScript a produkčné zostavenie. |

Pravidlá neúplného odovzdania bez skóre, kontroly skutočných chýb a pomoci boli zachované z digitálneho prototypu. Ich logiku pokrývajú automatizované testy; ovládanie klávesnicou manuálne potvrdil autor. Účinok rozšíreného obsahu na učenie zostáva predmetom ďalšieho overenia.

### Druhé používateľské testovanie a porovnanie s prvým kolom

Implementovaný prototyp otestovali dvaja účastníci. Podľa ich spätnej väzby boli problémy zistené v prvom kole odstránené a počas druhého kola sa neobjavili nové problémy. Výsledok sa vzťahuje na priebeh tohto testovania s dvoma účastníkmi.

### Projektová dokumentácia

[Dokumentácia projektu](docs/README.md) obsahuje vývojové príkazy, architektúru, používateľskú príručku a pravidlá úpravy obsahu.
