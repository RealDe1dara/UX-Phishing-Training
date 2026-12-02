import type {Lesson} from '../../types/training.ts'

export const parcels: Lesson = {
    id: 6,
    name: 'SMS o balíku',
    situations: [
        {
            id: 6,
            example: {
                title: 'Zmena termínu doručenia',
                type: 'SMS',
                sender: '+421 900 200 006',
                body: [
                    'Prepravné oznámenie k objednávke č. 593027: dnešné doručenie sa má presunúť na iný čas. Balík čaká na potvrdenie príjemcu.',
                    'Na rezerváciu nového termínu zaplaťte 2,49 € na https://dorucenie-prepis.example a doplňte údaje platobnej karty.',
                    'Formulár bude dostupný do konca dnešného rozvozu. Po vyplnení vám systém pridelí ďalšieho kuriéra.',
                    'Ak rezerváciu nedokončíte, zásielku odošleme späť. Použite iba tento odkaz, zmena v bežnej aplikácii podľa správy nie je dostupná.',
                ],
                correct: 'yes',
                signals: [
                    'Nečakaný poplatok za zmenu termínu.',
                    'Neoverená doména žiada údaje platobnej karty.',
                    'Časový nátlak a odklon od známej aplikácie.',
                ],
                explanation:
                    'Zmenu doručenia overte v pôvodnej objednávke alebo cez známy kontakt dopravcu. Nezadávajte kartu na neoverenom odkaze zo správy.',
                emphasis: [
                    'zaplaťte 2,49 €',
                    'údaje platobnej karty',
                    'https://dorucenie-prepis.example',
                ],
                id: 20006,
            },
            question: {
                title: 'Balík v objednanom boxe',
                type: 'SMS',
                sender: 'Balíkový box',
                body: [
                    'Zásielka z vašej včerajšej objednávky č. 847261 je pripravená v boxe, ktorý ste si pri nákupe zvolili.',
                    'Kód na otvorenie je 619204. Použite ho priamo na displeji boxu; nikomu ho neposielajte.',
                    'Lehota na vyzdvihnutie sú tri dni. Rovnaké údaje sú dostupné v potvrdení objednávky a vo vašej známej aplikácii.',
                    'Táto správa nežiada platbu. Ak balík neočakávate, stav si overte u predajcu známym kontaktom.',
                ],
                correct: 'no',
                signals: [
                    'Údaje zodpovedajú očakávanej objednávke a zvolenému boxu.',
                    'Kód sa používa pri vyzdvihnutí, bez odovzdávania údajov cudzej osobe.',
                ],
                explanation:
                    'V tejto situácii ide o očakávané oznámenie. Správu neposudzujte iba podľa zobrazovaného mena, ale aj podľa vlastnej objednávky.',
                id: 10006,
            },
        },
        {
            id: 602,
            example: {
                id: 20602,
                title: 'Očakávaný kód na vyzdvihnutie',
                type: 'SMS',
                sender: 'Výdajné miesto',
                body: [
                    'Zásielka z vašej objednávky č. 482915 dorazila na zvolené výdajné miesto. Je pripravená v bežných otváracích hodinách a lehota na prevzatie je päť dní.',
                    'Vaša objednaná zásielka je pripravená na výdajnom mieste.',
                    'Kód 482915 ukážte pri osobnom vyzdvihnutí. Stav nájdete aj v aplikácii, v ktorej zásielku sledujete.',
                    'Pri prevzatí postačí preukázať sa kódom priamo pracovníkovi výdajne. Ak balík nemôžete vyzdvihnúť včas, možnosti nájdete pri zásielke vo svojej pôvodnej objednávke.',
                ],
                correct: 'no',
                signals: [
                    'Informácia zodpovedá očakávanej zásielke.',
                    'Kód sa používa pri vyzdvihnutí, neposiela sa cudzej osobe.',
                ],
                explanation:
                    'V príklade zásielku očakávate a stav súhlasí s vašou aplikáciou. Kód nepreposielajte inému odosielateľovi a pri pochybnostiach kontaktujte výdajné miesto nezávisle.',
            },
            question: {
                title: 'Údajné presmerovanie kódu kuriérovi',
                type: 'SMS',
                sender: '+421 900 101 602',
                body: [
                    'Kuriér čaká s vašou zásielkou pri výdajnom mieste. Kvôli chybe systému nevie dokončiť potvrdenie.',
                    'Prepošlite sem kód na vyzdvihnutie, ktorý vám práve prišiel. Bez toho vám balík nevydáme.',
                    'Pracovník potrebuje kód pred vaším príchodom, aby zásielku pripravil. Na miesto nemusíte volať.',
                    'Ak kód nedostaneme v najbližších minútach, balík sa podľa správy automaticky vráti predajcovi.',
                ],
                correct: 'yes',
                signals: [
                    'Neznáme číslo žiada kód umožňujúci prevzatie zásielky.',
                    'Nátlak a odmietanie overenia na výdajnom mieste.',
                ],
                explanation:
                    'Kód ukážte len pri riadnom prevzatí. Neznámemu odosielateľovi ho neposielajte a stav overte nezávisle.',
                emphasis: ['Prepošlite sem kód na vyzdvihnutie'],
                id: 10602,
            },
        },
        {
            id: 603,
            example: {
                id: 20603,
                title: 'Falošný colný poplatok',
                type: 'SMS',
                sender: '+421 900 000 603',
                body: [
                    'Oznámenie o zadržaní zahraničnej zásielky: systém potrebuje doplniť údaj o držiteľovi platobnej karty pre colné konanie. Balík čaká na uvoľnenie.',
                    'Zásielka je zadržaná na colnici.',
                    'Na uvoľnenie pošlite číslo karty, CVC a PIN odpoveďou na SMS.',
                    'Údaje skontroluje automatický platobný systém a zásielka bude ihneď odoslaná na rozvoz. Pri oneskorenej odpovedi sa môžu účtovať ďalšie skladovacie náklady.',
                ],
                correct: 'yes',
                signals: [
                    'Žiadosť o kompletné údaje karty vrátane PIN.',
                    'Neoverená SMS používa zásielku ako zámienku.',
                ],
                explanation:
                    'Údaje neposielajte. Prípadné poplatky overte podľa čísla zásielky v známom systéme dopravcu, nie odpoveďou na nečakanú správu.',
                emphasis: ['číslo karty, CVC a PIN'],
            },
            question: {
                title: 'Doplatenie za veľkosť schránky',
                type: 'SMS',
                sender: '+421 900 101 603',
                body: [
                    'Vaša zásielka sa nezmestila do pôvodnej schránky. Prevoz do väčšieho boxu čaká na doplatenie rozdielu.',
                    'Na https://box-doplatok.example vyplňte číslo karty, CVC a PIN. Overenie zaberie jednu minútu.',
                    'Po potvrdení sa balík zaradí do rozvozu. Bez platby do dnešného večera sa rezervácia zruší.',
                    'Bežná aplikácia túto zmenu podľa oznámenia nezobrazuje, preto použite iba zaslanú adresu.',
                ],
                correct: 'yes',
                signals: [
                    'Nečakaný doplatok je spojený s PIN karty.',
                    'Neoverená doména nahrádza známe sledovanie zásielky.',
                ],
                explanation:
                    'Údaje nezadávajte. Možnosti doručenia skontrolujte v pôvodnej objednávke alebo u dopravcu známym spôsobom.',
                emphasis: ['číslo karty, CVC a PIN'],
                id: 10603,
            },
        },
        {
            id: 604,
            example: {
                id: 20604,
                title: 'Oprava adresy za poplatok',
                type: 'SMS',
                sender: '+421 900 000 604',
                body: [
                    'Pri spracovaní zásielky č. SK730264 sa adresa nezhodovala s údajmi z doručovacieho systému. Balík preto nebolo možné prideliť kuriérovi.',
                    'Adresa príjemcu je neúplná.',
                    'Do 30 minút doplňte adresu a údaje karty na https://adresa-balik.example.',
                    'Po doplnení údajov sa uhradí symbolický poplatok za nové zaradenie do rozvozu. Ak kontrolu nedokončíte dnes, zásielku odošleme späť predajcovi.',
                ],
                correct: 'yes',
                signals: [
                    'Oprava adresy je spojená s neobvyklou požiadavkou na kartu.',
                    'Krátka lehota a neoverená doména.',
                ],
                explanation:
                    'Samotná chyba adresy môže byť reálna, no nečakaný odkaz a žiadosť o kartu treba overiť. Použite sledovanie zásielky, ktoré už poznáte.',
                emphasis: ['Do 30 minút', 'údaje karty', 'https://adresa-balik.example'],
            },
            question: {
                title: 'Potvrdenie vlastnej zmeny doručenia',
                type: 'SMS',
                sender: 'Doručovanie',
                body: [
                    'Potvrdzujeme presun doručenia objednávky č. 361905 na piatok. Zmenu ste práve zadali vo svojej aplikácii.',
                    'Adresa aj kontaktné číslo zostávajú nezmenené. Za túto úpravu sa nič neplatí.',
                    'Nový termín nájdete pri zásielke v rovnakom sledovaní, ktoré ste použili na jeho zmenu.',
                    'Na túto automatickú správu sa neodpovedá. Ak zmenu nespoznávate, kontaktujte dopravcu cez svoj pôvodný kontakt.',
                ],
                correct: 'no',
                signals: [
                    'Oznámenie potvrdzuje používateľom vykonanú zmenu.',
                    'Bez žiadosti o nové údaje alebo platbu.',
                ],
                explanation:
                    'Tu správa iba potvrdzuje vlastnú akciu. Dôležitá je zhoda s tým, čo ste skutočne vykonali v známom prostredí.',
                id: 10604,
            },
        },
        {
            id: 605,
            example: {
                id: 20605,
                title: 'Oznámenie o meškaní',
                type: 'SMS',
                sender: 'Doručovanie',
                body: [
                    'Informácia k objednávke č. 619284: plánovaný rozvoz bol presunutý kvôli zmene trasy. Vaša doručovacia adresa ani spôsob prevzatia sa nemenia.',
                    'Doručenie vašej očakávanej zásielky sa presúva na zajtra.',
                    'Nie je potrebná žiadna platba ani odpoveď. Zmenu vidíte aj vo svojom sledovaní zásielky.',
                    'O ďalšom pohybe zásielky vás budeme informovať rovnakým spôsobom. Ak nový termín nevyhovuje, využite možnosti pri objednávke alebo známy zákaznícky kontakt dopravcu.',
                ],
                correct: 'no',
                signals: [
                    'Oznámenie súhlasí s nezávisle otvoreným sledovaním zásielky.',
                    'Bez odkazu a bez požiadavky na citlivé údaje.',
                ],
                explanation:
                    'V tejto modelovej situácii sa zmena potvrdila vo vašom obvyklom sledovaní zásielky. Pravdivosť teda neposudzujete iba podľa mena odosielateľa.',
            },
            question: {
                title: 'Náhrada za omeškanú zásielku',
                type: 'SMS',
                sender: '+421 900 101 605',
                body: [
                    'Doručenie vášho balíka sa oneskorilo a vznikol vám nárok na poistnú náhradu. Suma čaká na potvrdenie príjemcu.',
                    'Na https://balik-nahrada.example pošlite bankové heslo a autorizačný kód z SMS.',
                    'Overenie má podľa správy pripísať peniaze ešte dnes. Reklamáciu podávať nemusíte, prípad sme otvorili automaticky.',
                    'Ak údaje nedoplníte do večera, ponuka kompenzácie zanikne a ďalšia platba už nebude možná.',
                ],
                correct: 'yes',
                signals: [
                    'Sľub náhrady je spojený s bankovým heslom a kódom.',
                    'Nečakaný nárok cez cudziu stránku.',
                ],
                explanation:
                    'Náhradu si overte u predajcu alebo dopravcu. Na jej prijatie nikomu cez takúto správu nedávajte bankový prístup.',
                emphasis: ['bankové heslo a autorizačný kód'],
                id: 10605,
            },
        },
        {
            id: 606,
            example: {
                id: 20606,
                title: 'Aplikácia od údajného kuriéra',
                type: 'SMS',
                sender: '+421 900 000 606',
                body: [
                    'Váš balík má dohodnuté osobné odovzdanie, ale kuriér podľa systému potrebuje doplniť presnú polohu. Nová sledovacia služba funguje iba cez mobilnú aplikáciu.',
                    'Kuriér vás nevie zastihnúť.',
                    'Stiahnite Balik.apk z https://kurier-aplikacia.example a povoľte všetky oprávnenia.',
                    'Po inštalácii zapnite prístup k správam, kontaktom a polohe. Aplikácia tak dokáže automaticky potvrdiť doručenie a urýchliť rozvoz vašej zásielky.',
                ],
                correct: 'yes',
                signals: [
                    'Neočakávaná inštalácia aplikácie mimo bežného obchodu.',
                    'Požiadavka na všetky oprávnenia kvôli doručeniu.',
                ],
                explanation:
                    'Súbor neinštalujte. Doručenie overte cez známu aplikáciu alebo zákaznícky kontakt dopravcu, bez inštalácie zo správy.',
                emphasis: ['Balik.apk', 'povoľte všetky oprávnenia'],
            },
            question: {
                title: 'Vzdialená pomoc s balíkom',
                type: 'SMS',
                sender: '+421 900 101 606',
                body: [
                    'K zásielke sa nepodarilo spárovať vašu adresu. Náš pracovník vám nastaví doručenie na diaľku.',
                    'Nainštalujte nástroj zo stránky https://kurier-pomoc.example a pošlite operátorovi kód vzdialeného prístupu.',
                    'Počas nastavenia ponechajte telefón odomknutý a nevstupujte do aplikácií. Operátor všetko vybaví za vás.',
                    'Ak pomoc odmietnete, zásielku podľa oznámenia nebude možné doručiť a vrátia ju späť.',
                ],
                correct: 'yes',
                signals: [
                    'Doručenie je zámienkou na získanie vzdialeného prístupu.',
                    'Neznámy kontakt žiada odomknuté zariadenie a ovládací kód.',
                ],
                explanation:
                    'Takýto prístup neposkytujte. Doručenie riešte cez známy kontakt dopravcu bez odovzdania ovládania telefónu.',
                emphasis: ['kód vzdialeného prístupu'],
                id: 10606,
            },
        },
    ],
}
