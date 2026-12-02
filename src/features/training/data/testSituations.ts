import type {Situation} from '../types/training.ts'
import {parcelSms} from './parcelSms.ts'

const legitimate = (
    id: number,
    title: string,
    type: Situation['type'],
    sender: string,
    body: string[],
): Situation => ({
    id,
    title,
    type,
    sender,
    body,
    correct: 'no',
    signals: [
        'Správa nežiada heslo, PIN ani platbu.',
        'Neobsahuje odkaz ani neočakávanú prílohu.',
        'Informáciu možno overiť známym kontaktom.',
    ],
    explanation:
        'Správa neobsahuje typické znaky phishingu. Aj tak je správne overiť ju nezávislým spôsobom.',
})

const phishing = (
    id: number,
    title: string,
    type: Situation['type'],
    sender: string,
    body: string[],
    signals: string[],
): Situation => ({
    id,
    title,
    type,
    sender,
    body,
    correct: 'yes',
    signals,
    explanation:
        'Správa vytvára nátlak a žiada citlivú alebo nebezpečnú akciu. Kontaktujte organizáciu cez jej oficiálny kanál.',
})

export const testSituations: Situation[] = [
    phishing(
        1,
        'Situácia 1',
        'E-mail',
        'podpora@konto-overenie.example',
        [
            'Váš účet bol pozastavený.',
            'Overte heslo do 30 minút na adrese konto-bezpecnost.example.',
        ],
        ['Neoverená doména odosielateľa.', 'Časový nátlak.', 'Požiadavka na heslo.'],
    ),
    legitimate(2, 'Situácia 2', 'SMS', 'Knižnica Mesto', [
        'Rezervovaná kniha je pripravená na vyzdvihnutie do piatka.',
        'Otváracie hodiny nájdete na vašom čitateľskom preukaze.',
    ]),
    phishing(
        3,
        'Situácia 3',
        'E-mail',
        'vyhra@darcek.example',
        [
            'Gratulujeme, získali ste poukážku.',
            'Pre prevzatie pošlite číslo karty a bezpečnostný kód.',
        ],
        ['Nečakaná výhra.', 'Požiadavka na údaje karty.', 'Neoverený odosielateľ.'],
    ),
    legitimate(4, 'Situácia 4', 'E-mail', 'kolega@firma.example', [
        'Porada sa presúva na 14:00 do miestnosti B.',
        'Pozvánka v pracovnom kalendári bola aktualizovaná.',
    ]),
    phishing(
        5,
        'Situácia 5',
        'E-mail',
        'faktury@dodavatel-platby.example',
        [
            'Dobrý deň,',
            'v prílohe vám posielame neuhradenú faktúru.',
            'Otvorte súbor Faktura.pdf.exe a povoľte jeho spustenie.',
            'Platbu je potrebné vykonať ešte dnes, inak vám pozastavíme služby.',
        ],
        [
            'Neoverená adresa odosielateľa.',
            'Súbor .exe sa vydáva za PDF faktúru.',
            'Výzva na spustenie neznámeho súboru.',
            'Nátlak na okamžitú platbu.',
        ],
    ),
    legitimate(6, 'Situácia 6', 'SMS', 'Zubná ambulancia', [
        'Pripomíname termín preventívnej prehliadky zajtra o 9:30.',
        'Ak sa nemôžete dostaviť, zavolajte na číslo uvedené na kartičke ambulancie.',
    ]),
    phishing(
        7,
        'Situácia 7',
        'SMS',
        '+421 900 111 222',
        [
            'Mestská polícia: evidujeme neuhradenú pokutu.',
            'Zaplaťte dnes cez pokuta-rychlo.example.',
        ],
        ['Neznáme číslo.', 'Podozrivý odkaz.', 'Nátlak na okamžitú platbu.'],
    ),
    legitimate(8, 'Situácia 8', 'E-mail', 'hr@firma.example', [
        'Vaše potvrdenie o školení je dostupné vo firemnom intranete.',
        'Prihláste sa cez bežnú záložku v pracovnom prehliadači.',
    ]),
    phishing(
        9,
        'Situácia 9',
        'E-mail',
        'spravca@cloud-dokument.example',
        [
            'Bol vám zdieľaný dôverný dokument.',
            'Prihláste sa cez priložený formulár a potvrďte mobilné číslo.',
        ],
        [
            'Neznámy cloudový odosielateľ.',
            'Neočakávaný dokument.',
            'Falošný prihlasovací formulár.',
        ],
    ),
    legitimate(10, 'Situácia 10', 'SMS', 'Dopravný podnik', [
        'Mesačný lístok č. 2048 platí do 31. 5.',
        'Správa je iba informačná a nevyžaduje odpoveď.',
    ]),
    phishing(
        11,
        'Situácia 11',
        'SMS',
        '+421 905 741 832',
        [
            'Vaša banka: Na vašom účte sme zaznamenali podozrivú aktivitu.',
            'Do 30 minút potvrďte prihlasovacie údaje a PIN karty: https://banka-overenie.example',
            'Inak bude váš účet zablokovaný.',
        ],
        [
            'Neznáme číslo sa vydáva za banku.',
            'Odkaz smeruje na neoverenú doménu.',
            'Hrozba zablokovania vytvára časový nátlak.',
            'Banka cez SMS nežiada heslo ani PIN.',
        ],
    ),
    {...parcelSms, id: 12, title: 'Situácia 12'},
]
