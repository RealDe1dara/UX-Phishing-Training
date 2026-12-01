import type { Lesson, Situation } from '../domain/types'
import { parcelSms } from './parcelSms.ts'

// Deliberately small teaching dataset: one relevant situation per lesson.
// Add more situations here; navigation and progress use the actual array length.
const examples: Omit<Situation, 'id' | 'title'>[] = [
  {
    type: 'E-mail',
    sender: 'podpora@ucet-kontrola.example',
    correct: 'yes',
    body: ['Váš účet bude zrušený.', 'Na zachovanie účtu nám odpovedzte svojím heslom.'],
    emphasis: ['odpovedzte svojím heslom'],
    signals: ['Žiadosť o zaslanie hesla e-mailom.', 'Hrozba zrušenia účtu.'],
    explanation:
      'Správa sa snaží vylákať heslo. Neodpovedajte a stav účtu overte cez bežne používanú aplikáciu alebo známu adresu služby.',
  },
  {
    type: 'E-mail',
    sender: 'IT oddelenie <spravca@firma-podpora.example>',
    correct: 'yes',
    body: [
      'Interná IT podpora: potrebujeme vaše prístupové údaje.',
      'Pošlite meno a heslo odpoveďou na túto správu.',
    ],
    emphasis: ['meno a heslo'],
    signals: [
      'Zobrazované meno IT oddelenia nie je dôkazom totožnosti.',
      'Žiadosť o heslo cez neoverený kontakt.',
    ],
    explanation:
      'Útočník si môže nastaviť dôveryhodné zobrazované meno. Požiadavku overte cez známy kontakt IT oddelenia; heslo neposielajte.',
  },
  {
    type: 'SMS',
    sender: '+421 900 000 003',
    correct: 'yes',
    body: [
      'Máte iba 10 minút na záchranu svojho účtu.',
      'Okamžite pošlite prihlasovací kód z SMS, inak účet zablokujeme.',
    ],
    emphasis: ['iba 10 minút', 'pošlite prihlasovací kód'],
    signals: ['Časový nátlak bráni pokojnému overeniu.', 'Žiadosť o jednorazový prihlasovací kód.'],
    explanation:
      'Samotná naliehavosť podvod nedokazuje. Tu je rozhodujúca aj požiadavka na prihlasovací kód, ktorý sa s nikým nezdieľa.',
  },
  {
    type: 'E-mail',
    sender: 'dokumenty@zdielanie.example',
    correct: 'yes',
    body: [
      'Bol vám sprístupnený firemný dokument.',
      'Na otvorenie zadajte pracovné heslo na https://firma-prihlasenie.example.',
    ],
    emphasis: ['pracovné heslo', 'https://firma-prihlasenie.example'],
    signals: ['Neočakávaný odkaz na prihlasovanie.', 'Doména nie je známym firemným portálom.'],
    explanation:
      'Dôveryhodne znejúca adresa ešte neznamená firemnú službu. Dokument vyhľadajte cez známu záložku alebo sa obráťte na odosielateľa nezávislým kanálom.',
  },
  {
    type: 'E-mail',
    sender: 'faktury@platby-dodavatel.example',
    correct: 'yes',
    body: ['V prílohe je neuhradená faktúra.', 'Otvorte Faktura.pdf.exe a povoľte jej spustenie.'],
    emphasis: ['Faktura.pdf.exe', 'povoľte jej spustenie'],
    signals: [
      'Koncovka .exe označuje spustiteľný súbor, nie PDF.',
      'Neočakávaná žiadosť o spustenie prílohy.',
    ],
    explanation:
      'Súbor neotvárajte. Faktúru overte cez známy kontakt dodávateľa a podozrivú prílohu nahláste podľa pravidiel organizácie.',
  },
  parcelSms,
  {
    type: 'E-mail',
    sender: 'bezpecnost@banka-kontrola.example',
    correct: 'yes',
    body: [
      'Na vašom účte evidujeme podozrivú transakciu.',
      'Pošlite nám PIN karty a heslo do internet bankingu.',
    ],
    emphasis: ['PIN karty a heslo'],
    signals: ['Žiadosť o PIN a heslo.', 'Odosielateľ sa vydáva za banku.'],
    explanation:
      'Údaje neposielajte. Otvorte bankovú aplikáciu obvyklým spôsobom alebo kontaktujte banku na čísle z platobnej karty.',
  },
  {
    type: 'E-mail',
    sender: 'veduci@firma.example',
    correct: 'no',
    body: [
      'Zajtra si na porade prejdeme rozpočet.',
      'Aktuálne podklady sú v našom obvyklom pracovnom priečinku. Nie je potrebné nič platiť ani posielať údaje.',
    ],
    signals: [
      'Bežná pracovná informácia bez žiadosti o citlivé údaje.',
      'Bez odkazu, prílohy alebo neobvyklej platobnej požiadavky.',
    ],
    explanation:
      'V tejto modelovej situácii ide o legitímnu informáciu. Ani známe meno samo osebe pravosť negarantuje; neobvyklé požiadavky vždy overujte známym kanálom.',
  },
]

export const lessons: Lesson[] = [
  'Základy phishingu',
  'Podozriví odosielatelia',
  'Naliehavosť a nátlak',
  'Falošné odkazy',
  'Falošné prílohy',
  'SMS o balíku',
  'E-maily z banky',
  'Pokročilé techniky phishingu',
].map((name, index) => ({
  id: index + 1,
  name,
  situations: [{ ...examples[index], id: index + 1, title: `Lekcia ${index + 1}: ${name}` }],
}))
