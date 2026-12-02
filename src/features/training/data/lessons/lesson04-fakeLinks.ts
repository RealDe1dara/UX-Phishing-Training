import type {Lesson} from '../../types/training.ts'

export const fakeLinks: Lesson = {
    id: 4,
    name: 'Falošné odkazy',
    situations: [
        {
            id: 4,
            example: {
                type: 'E-mail',
                sender: 'dokumenty@zdielanie.example',
                correct: 'yes',
                body: [
                    'Bezpečnostná služba banky dokončuje aktualizáciu klientskych prístupov. Vaše internetové bankovníctvo má pripravený nový overovací formulár.',
                    'Bol vám sprístupnený firemný dokument.',
                    'Na otvorenie zadajte pracovné heslo na https://firma-prihlasenie.example.',
                    'Formulár je dostupný iba cez túto adresu a po vyplnení sa účet znova aktivuje. Pri kontrole pripravte prihlasovacie meno, heslo a kód, ktorý vám príde na telefón. Celý postup zaberie len chvíľu.',
                ],
                emphasis: ['pracovné heslo', 'https://firma-prihlasenie.example'],
                signals: [
                    'Neočakávaný odkaz na prihlasovanie.',
                    'Doména nie je známym firemným portálom.',
                ],
                explanation:
                    'Dôveryhodne znejúca adresa ešte neznamená firemnú službu. Dokument vyhľadajte cez známu záložku alebo sa obráťte na odosielateľa nezávislým kanálom.',
                id: 20004,
                title: 'Nečakaný zdieľaný dokument',
            },
            question: {
                title: 'Verejný program kultúrneho centra',
                type: 'E-mail',
                sender: 'program@centrum.example',
                body: [
                    'Dobrý deň, posielame program podujatí, ktorý ste si objednali pri registrácii do odberu noviniek.',
                    'Podrobnosti sú vo verejnom kalendári https://centrum.example/program. Stránka nežiada prihlásenie ani platbu.',
                    'Adresa je rovnaká ako tá, ktorú máte na svojom členskom preukaze. Program nájdete aj na výveske pri vchode.',
                    'Ak vám niektorý termín nevyhovuje, ďalšie podujatia oznámime v budúcom vydaní.',
                ],
                correct: 'no',
                signals: [
                    'Verejný odkaz súhlasí s nezávisle známou adresou.',
                    'Nie sú vyžadované citlivé údaje.',
                ],
                explanation:
                    'Nie každý odkaz je škodlivý. V tejto situácii je cieľ známy a slúži len na zobrazenie verejného programu.',
                id: 10004,
            },
        },
        {
            id: 402,
            example: {
                id: 20402,
                title: 'Známy názov v cudzej doméne',
                type: 'SMS',
                sender: '+421 900 000 402',
                body: [
                    'Vaše bankovníctvo vyžaduje dodatočnú kontrolu prístupu. Z technických dôvodov ju teraz nájdete na náhradnej overovacej adrese.',
                    'Overte svoj bankový účet.',
                    'Prihlásenie: https://banka.example.kontrola-pristupu.example',
                    'Vo formulári potvrďte svoje bežné prihlasovacie údaje a následný kód. Po dokončení bude náhradná stránka zrušená a účet opäť dostupný bez obmedzení.',
                ],
                correct: 'yes',
                signals: [
                    'Názov banky je iba časťou dlhšej cudzej adresy.',
                    'Neočakávaná výzva na bankové prihlasovanie.',
                ],
                explanation:
                    'Hostiteľ adresy patrí pod kontrola-pristupu.example, nie pod banka.example. Banku otvorte obvyklým spôsobom, bez použitia odkazu zo správy.',
                emphasis: ['https://banka.example.kontrola-pristupu.example'],
            },
            question: {
                title: 'Názov dopravcu pred cudzou doménou',
                type: 'SMS',
                sender: '+421 900 101 402',
                body: [
                    'Vaša zásielka čaká na aktualizáciu doručenia. Údaje chýbajú v prepravnom systéme.',
                    'Prihláste sa na https://posta.example.dorucenie-podpora.example a potvrďte kartu.',
                    'Po vyplnení sa pripraví nový termín a číslo kuriéra. Kontrolu treba dokončiť ešte pred dnešným rozvozom.',
                    'Nepoužívajte pôvodnú aplikáciu, formulár v nej podľa tohto oznámenia nie je dostupný.',
                ],
                correct: 'yes',
                signals: [
                    'Známy názov je vložený do cudzej domény.',
                    'Zmena doručenia sa podmieňuje údajmi karty.',
                ],
                explanation:
                    'Hostiteľ patrí pod dorucenie-podpora.example. Otvorte vlastné sledovanie zásielky, nie ponúknuté prihlasovanie.',
                emphasis: ['https://posta.example.dorucenie-podpora.example', 'potvrďte kartu'],
                id: 10402,
            },
        },
        {
            id: 403,
            example: {
                id: 20403,
                title: 'Odkaz na verejný katalóg',
                type: 'E-mail',
                sender: 'info@kniznica.example',
                body: [
                    'Dobrý deň, v tomto mesiaci sme doplnili oddelenie beletrie a náučnej literatúry. Posielame prehľad členom, ktorí si objednali odber knižničných noviniek.',
                    'Nové knihy si môžete prezrieť vo verejnom katalógu: https://kniznica.example/katalog',
                    'Katalóg je prístupný bez zadania hesla alebo platby.',
                    'Pri každom titule nájdete stav dostupnosti a umiestnenie v budove. Knihy si môžete prísť pozrieť aj osobne počas bežných výpožičných hodín. Prajeme príjemné čítanie, tím knižnice.',
                ],
                correct: 'no',
                signals: [
                    'Ide o verejné informácie bez požiadavky na citlivé údaje.',
                    'Adresa v modelovom príklade súhlasí s adresou z preukazu knižnice.',
                ],
                explanation:
                    'Samotná prítomnosť odkazu neznamená phishing. V tomto príklade ste doménu overili na preukaze knižnice a správa smeruje na verejný katalóg.',
            },
            question: {
                title: 'Falošný odkaz na osobný profil',
                type: 'E-mail',
                sender: 'podpora@profil-kontrola.example',
                body: [
                    'Dobrý deň, váš verejný profil bol zaradený do kontroly. Bez potvrdenia môže byť dočasne skrytý.',
                    'Otvorte https://profil-pristup.example a zadajte heslo k svojmu e-mailu aj kód z overovacej aplikácie.',
                    'Údaje podľa formulára slúžia iba na potvrdenie, že ste vlastníkom profilu. Oprava prebehne automaticky.',
                    'Po overení sa profil vráti do pôvodného stavu. Na túto adresu sa dostanete iba z uvedeného odkazu.',
                ],
                correct: 'yes',
                signals: [
                    'Neznáma stránka žiada heslo k inej službe.',
                    'Požadovaný je aj ďalší overovací kód.',
                ],
                explanation:
                    'Kontrolu profilu overte v známej službe. Cudzí formulár s takouto požiadavkou môže zachytiť vaše prístupové údaje.',
                emphasis: ['heslo k svojmu e-mailu', 'kód z overovacej aplikácie'],
                id: 10403,
            },
        },
        {
            id: 404,
            example: {
                id: 20404,
                title: 'Zavádzajúci znak v adrese',
                type: 'E-mail',
                sender: 'podpora@pristup-servis.example',
                body: [
                    'Dobrý deň, bezpečnostný audit označil váš účet na povinnú kontrolu. Nový prihlasovací portál je prechodne dostupný pod rozšírenou adresou.',
                    'Bezpečnostná kontrola účtu.',
                    'Otvorte https://banka.example@cudzie-overenie.example a zadajte prihlasovacie údaje.',
                    'Po prihlásení sa zobrazí formulár na potvrdenie osobných údajov. Starú záložku počas kontroly nepoužívajte, mohla by vás presmerovať na neaktuálny systém. Ďakujeme, oddelenie kontroly prístupov.',
                ],
                correct: 'yes',
                signals: [
                    'Známa adresa je uvedená pred znakom @.',
                    'Skutočný hostiteľ za @ je cudzie-overenie.example.',
                ],
                explanation:
                    'Časť pred @ tu nie je cieľová doména. Nezadávajte údaje a službu otvorte cez svoju známu záložku.',
                emphasis: ['https://banka.example@cudzie-overenie.example'],
            },
            question: {
                title: 'Známy firemný kalendár',
                type: 'E-mail',
                sender: 'recepcia@firma.example',
                body: [
                    'Dobrý deň, v internom kalendári je zverejnený rozpis rezervácií zasadacích miestností na budúci týždeň.',
                    'Použite obvyklú adresu kalendar.firma.example, ktorú máte uloženú v pracovných záložkách.',
                    'Rezervácie si môžete skontrolovať aj cez položku Kalendár v známom firemnom portáli. Nové overovanie účtu sa nevyžaduje.',
                    'Pri nesúlade miestností kontaktujte recepciu cez číslo v internom adresári.',
                ],
                correct: 'no',
                signals: [
                    'Služba sa otvára známou cestou.',
                    'Nie je ponúkaný náhradný formulár na odoslanie údajov.',
                ],
                explanation:
                    'V tomto príklade správa iba oznamuje dostupnosť rozpisu. Overenie neprebieha cez nový odkaz určený odosielateľom.',
                id: 10404,
            },
        },
        {
            id: 405,
            example: {
                id: 20405,
                title: 'Overenie cez vlastnú záložku',
                type: 'E-mail',
                sender: 'oznamenia@sluzba.example',
                body: [
                    'Dobrý deň, váš pravidelný mesačný prehľad používania služby je pripravený. Obsahuje súhrn aktivít a zmeny nastavení za posledné obdobie.',
                    'V účte pribudol nový mesačný prehľad.',
                    'Otvorte službu cez svoju uloženú záložku a pozrite si sekciu Prehľady.',
                    'Prehľad je informačný a nevyžaduje okamžitú odpoveď. Ak oznámenia nechcete dostávať, ich nastavenie zmeníte v účte po prihlásení obvyklým spôsobom. S pozdravom, zákaznícky tím.',
                ],
                correct: 'no',
                signals: [
                    'Bez priameho odkazu na prihlasovanie.',
                    'Informáciu možno overiť vo vlastnom známom prostredí.',
                ],
                explanation:
                    'Správa v tejto situácii iba oznamuje dostupnosť dokumentu. Prihlásenie vykonáte nezávisle od správy cez známu adresu služby.',
            },
            question: {
                title: 'Text odkazu nesúhlasí s cieľom',
                type: 'E-mail',
                sender: 'vyuctovanie@platby-prehlad.example',
                body: [
                    'Vážený zákazník, pripravili sme opravené vyúčtovanie. Pri kontrole použite tlačidlo označené „Zákaznícky portál“.',
                    'Zobrazený cieľ odkazu je https://karta-overenie.example. Na tejto stránke zadajte kartu aj PIN.',
                    'Po overení bude vyúčtovanie dostupné na stiahnutie. Bez potvrdenia sa môže platba podľa oznámenia oneskoriť.',
                    'Bežnú záložku zákazníckeho účtu teraz nepoužívajte; opravený dokument sa nachádza iba v tomto formulári.',
                ],
                correct: 'yes',
                signals: [
                    'Názov tlačidla nepotvrdzuje skutočný cieľ odkazu.',
                    'Cudzia stránka žiada citlivé údaje karty vrátane PIN.',
                ],
                explanation:
                    'Posudzujte skutočný cieľ, nie len text odkazu. Dokument si vyhľadajte vo vlastnom zákazníckom účte.',
                emphasis: ['https://karta-overenie.example', 'kartu aj PIN'],
                id: 10405,
            },
        },
        {
            id: 406,
            example: {
                id: 20406,
                title: 'HTTPS nie je dôkaz pravosti',
                type: 'SMS',
                sender: '+421 900 000 406',
                body: [
                    'Zákaznícka odmena čaká na potvrdenie doručenia. Pre vašu ochranu sme pripravili šifrovaný formulár s bezpečnostným zámkom v prehliadači.',
                    'Naša stránka má HTTPS, takže je úplne bezpečná.',
                    'Zadajte číslo karty a CVC na https://darcek-platba.example.',
                    'Na stránke potvrďte aj overovací kód platby. Ak prehliadač zobrazuje zámok, môžete pokračovať bez ďalšieho overovania. Ponuka je dostupná iba dnes.',
                ],
                correct: 'yes',
                signals: [
                    'Tvrdenie o HTTPS nahrádza overenie totožnosti stránky.',
                    'Neočakávaná žiadosť o údaje karty.',
                ],
                explanation:
                    'HTTPS chráni prenos medzi prehliadačom a stránkou; nepotvrdzuje čestnosť jej prevádzkovateľa. Údaje karty nezadávajte iba na základe zámku alebo podobného tvrdenia.',
                emphasis: ['HTTPS', 'číslo karty a CVC'],
            },
            question: {
                title: 'Skrátený odkaz na overenie platby',
                type: 'SMS',
                sender: '+421 900 101 406',
                body: [
                    'Čaká na vás kompenzácia za poslednú objednávku. Prevádzkovateľ pripravil skrátený odkaz, aby sa dal pohodlne otvoriť v mobile.',
                    'Na https://kratky-odkaz.example/r/84 zadajte bankové heslo a kód z SMS.',
                    'Formulár má podľa správy odoslať peniaze na váš účet. Prihlásenie je potrebné aj vtedy, ak ste reklamáciu nepodávali.',
                    'Ponuku vybavte ešte dnes a údaje zadávajte iba cez zaslaný odkaz.',
                ],
                correct: 'yes',
                signals: [
                    'Cieľ skráteného odkazu nemožno zo správy overiť.',
                    'Nečakaná kompenzácia žiada bankové heslo a kód.',
                ],
                explanation:
                    'Odkaz neotvárajte kvôli zadávaniu údajov. Stav objednávky a prípadnú reklamáciu si overte v známej službe.',
                emphasis: ['bankové heslo a kód z SMS'],
                id: 10406,
            },
        },
    ],
}
