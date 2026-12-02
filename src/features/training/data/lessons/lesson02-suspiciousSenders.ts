import type {Lesson} from '../../types/training.ts'

export const suspiciousSenders: Lesson = {
    id: 2,
    name: 'Podozriví odosielatelia',
    situations: [
        {
            id: 2,
            example: {
                type: 'E-mail',
                sender: 'IT oddelenie <spravca@firma-podpora.example>',
                correct: 'yes',
                body: [
                    'Dobrý deň, dnes prebieha migrácia pracovných schránok na nový poštový server. Váš účet bol zaradený do skupiny, pri ktorej automatický prenos zlyhal.',
                    'Interná IT podpora: potrebujeme vaše prístupové údaje.',
                    'Pošlite meno a heslo odpoveďou na túto správu.',
                    'Údaje prepošleme technikovi, ktorý nastaví schránku za vás. Ak neodpoviete, zajtra nemusíte mať prístup k pracovnej pošte. Ide o internú údržbu, preto nie je potrebné zakladať požiadavku v servisnom portáli.',
                ],
                emphasis: ['meno a heslo'],
                signals: [
                    'Zobrazované meno IT oddelenia nie je dôkazom totožnosti.',
                    'Žiadosť o heslo cez neoverený kontakt.',
                ],
                explanation:
                    'Útočník si môže nastaviť dôveryhodné zobrazované meno. Požiadavku overte cez známy kontakt IT oddelenia; heslo neposielajte.',
                id: 20002,
                title: 'Falošná IT podpora',
            },
            question: {
                title: 'Plánovaná údržba od internej podpory',
                type: 'E-mail',
                sender: 'it@firma.example',
                body: [
                    'Dobrý deň, podľa včerajšieho oznámenia bude dnes od 18:00 do 19:00 prebiehať plánovaná údržba interného systému.',
                    'Počas údržby si uložte otvorenú prácu. IT oddelenie od vás nepotrebuje heslo ani overovací kód.',
                    'Harmonogram je dostupný v obvyklom servisnom portáli, ktorý používate na pracovnom počítači.',
                    'Ak potrebujete pomoc, použite kontakt IT zo svojho firemného adresára. Na túto informačnú správu nemusíte odpovedať.',
                ],
                correct: 'no',
                signals: [
                    'Očakávaná údržba sa dá overiť v známom portáli.',
                    'Nie sú požadované žiadne prihlasovacie údaje.',
                ],
                explanation:
                    'V tomto príklade správa nadväzuje na známy harmonogram. Pravosť si overíte vlastným firemným kontaktom, bez posielania citlivých údajov.',
                id: 10002,
            },
        },
        {
            id: 202,
            example: {
                id: 20202,
                title: 'Banka len v zobrazovanom mene',
                type: 'E-mail',
                sender: 'Vaša banka <klienti@banka-pomoc.example>',
                body: [
                    'Vážený klient, ochrana platobných kariet preveruje posledné transakcie a potrebuje doplniť identifikáciu držiteľa vašej karty.',
                    'Bezpečnostné oddelenie banky vás žiada o kontrolu.',
                    'Pošlite PIN karty na túto adresu.',
                    'Pracovník bezpečnostného oddelenia porovná vašu odpoveď s údajmi v systéme a kartu následne ponechá aktívnu. Kontrolu vybavujeme e-mailom, aby ste nemuseli osobne navštíviť pobočku.',
                ],
                correct: 'yes',
                signals: [
                    'Názov banky v zobrazovanom mene môže nastaviť ktokoľvek.',
                    'Žiadosť o PIN cez e-mail.',
                ],
                explanation:
                    'Dôveryhodne znejúce meno nesvedčí o pravosti adresy. PIN neposielajte a požiadavku overte cez oficiálnu bankovú aplikáciu alebo známy kontakt.',
                emphasis: ['PIN karty'],
            },
            question: {
                title: 'Zbierka pod známym zobrazovaným menom',
                type: 'E-mail',
                sender: 'Personálne oddelenie <zbierka@pomoc-kolegom.example>',
                body: [
                    'Kolegovia, vedenie organizuje mimoriadnu zbierku pre nášho zamestnanca. Prosíme o diskrétnosť, situácia je citlivá.',
                    'Peniaze pošlite na nový účet uvedený v odpovedi a nekontaktujte priamo personálne oddelenie.',
                    'Zbierku rieši náš externý koordinátor. Na interných stránkach sa preto zatiaľ nezobrazuje.',
                    'Po prijatí platby vám koordinátor pošle potvrdenie. Za rýchlu reakciu v mene vedenia ďakujeme.',
                ],
                correct: 'yes',
                signals: [
                    'Známe zobrazované meno je spojené s externou adresou.',
                    'Požiadavka na platbu bráni overeniu cez vlastné personálne oddelenie.',
                ],
                explanation:
                    'Meno v hlavičke možno napodobniť. Zbierku si overte interným kontaktom pred odoslaním peňazí.',
                emphasis: ['nekontaktujte priamo personálne oddelenie'],
                id: 10202,
            },
        },
        {
            id: 203,
            example: {
                id: 20203,
                title: 'Oznámenie zo študijného oddelenia',
                type: 'E-mail',
                sender: 'studijne@skola.example',
                body: [
                    'Vážená študentka, vážený študent, posielame organizačné informácie k zápisu do ďalšieho semestra. Oznámenie nadväzuje na harmonogram zverejnený začiatkom mesiaca.',
                    'Termín zápisu je zverejnený v študentskom informačnom systéme.',
                    'Otvorte ho cez svoju obvyklú záložku.',
                    'V systéme nájdete aj pokyny pre výber predmetov a kontaktné hodiny študijného oddelenia. Prípadné otázky riešte cez bežné kontakty uvedené na stránke školy. S pozdravom, študijné oddelenie.',
                ],
                correct: 'no',
                signals: [
                    'Bežný spôsob overenia v známom systéme.',
                    'Správa nežiada odoslanie prihlasovacích údajov.',
                ],
                explanation:
                    'V tejto modelovej situácii adresa súhlasí s kontaktom školy vo vašom adresári. Informáciu si overíte priamo v známom informačnom systéme, bez odovzdania údajov odosielateľovi.',
            },
            question: {
                title: 'Náhradná adresa univerzitnej podpory',
                type: 'E-mail',
                sender: 'Podpora školy <overenie@studium-servis.example>',
                body: [
                    'Dobrý deň, pri prenose semestrálnych údajov vznikla nezrovnalosť vo vašom študentskom účte. Do vyriešenia bude obmedzené zobrazovanie hodnotení.',
                    'Adresa pre odpoveď je pristup.student@externa-schranka.example. Pošlite na ňu školské heslo.',
                    'Pracovník podpory porovná záznamy a uvoľní výsledky. Ide o náhradnú schránku počas obnovy systému.',
                    'Na bežný školský kontakt sa neobracajte, požiadavky sú odtiaľ momentálne presmerované.',
                ],
                correct: 'yes',
                signals: [
                    'Neznáma adresa sa vydáva za univerzitnú podporu.',
                    'Odlišná adresa pre odpoveď žiada heslo.',
                ],
                explanation:
                    'Problém riešte cez pôvodný školský kontakt alebo servisný portál. Zaslaním hesla by ste odovzdali prístup k účtu.',
                emphasis: ['Pošlite na ňu školské heslo'],
                id: 10203,
            },
        },
        {
            id: 204,
            example: {
                id: 20204,
                title: 'Odpoveď smeruje inam',
                type: 'E-mail',
                sender: 'Personalistika <hr@firma.example>',
                body: [
                    'Dobrý deň, personálne oddelenie dokončuje mesačné podklady pre mzdy. Pri vašom pracovnom účte sa nám nepodarilo potvrdiť údaje potrebné na prenos do mzdového systému.',
                    'Adresa pre odpoveď: mzdy-kontrola@externa-posta.example',
                    'Kvôli spracovaniu mzdy pošlite svoje pracovné heslo na adresu pre odpoveď.',
                    'Kontrolu vykonáva náš externý spracovateľ a odpoveď potrebuje pred dnešnou uzávierkou. Prosíme, neodosielajte požiadavku na internú podporu, aby sa prípad nespracovával dvakrát.',
                ],
                correct: 'yes',
                signals: [
                    'Adresa pre odpoveď je iná než deklarovaný firemný kontakt.',
                    'Požiadavka na pracovné heslo.',
                ],
                explanation:
                    'Útočník môže zneužiť meno oddelenia aj zavádzajúce údaje v hlavičke. Citlivé údaje neposielajte; požiadavku overte cez známy interný kontakt.',
                emphasis: ['pracovné heslo'],
            },
            question: {
                title: 'Personálne oznámenie bez žiadosti o údaje',
                type: 'E-mail',
                sender: 'personalne@firma.example',
                body: [
                    'Dobrý deň, v pracovnom portáli pribudol nový prehľad zostávajúcej dovolenky. Je dostupný v rovnakej sekcii ako v minulom mesiaci.',
                    'Portál otvorte obvyklým spôsobom z pracovnej plochy. Nie je potrebné nič posielať e-mailom.',
                    'Ak nájdete rozdiel oproti svojim záznamom, kontaktujte personalistku cez číslo v internom adresári.',
                    'Oznámenie posielame všetkým zamestnancom a nevyžaduje okamžitú reakciu.',
                ],
                correct: 'no',
                signals: [
                    'Bežné oznámenie odkazuje na vlastný známy pracovný postup.',
                    'Overenie sa robí cez interný adresár, nie novú schránku.',
                ],
                explanation:
                    'V modelovej situácii ide o informačný oznam. Nežiaduci prístup ani neobvyklá platba sa nevyžadujú.',
                id: 10204,
            },
        },
        {
            id: 205,
            example: {
                id: 20205,
                title: 'Dohodnuté stretnutie s kolegom',
                type: 'E-mail',
                sender: 'kolega@firma.example',
                body: [
                    'Ahoj, nadväzujem na náš dnešný rozhovor pri odchode z kancelárie. Posielam stručné potvrdenie termínu, aby sme ho mali obaja aj v kalendári.',
                    'Potvrdzujem naše dohodnuté stretnutie v utorok o 10:00.',
                    'Stretneme sa v miestnosti A, ako sme sa dohodli osobne.',
                    'Prejdeme si stav projektu a rozdelíme si úlohy na budúci týždeň. Podklady zostávajú v doterajšom pracovnom priečinku. Ak by sa ti termín prestal hodiť, ozvi sa mi obvyklým spôsobom.',
                ],
                correct: 'no',
                signals: [
                    'Obsah zodpovedá predchádzajúcej osobnej dohode.',
                    'Žiadna neobvyklá akcia ani požiadavka na údaje.',
                ],
                explanation:
                    'V tomto príklade ide o očakávané potvrdenie od známeho kolegu. Zhoda adresy sama osebe nie je záruka pravosti; dôležitý je aj obsah a kontext správy.',
            },
            question: {
                title: 'Kolega mení účet na úhradu nákladov',
                type: 'E-mail',
                sender: 'Martin z účtovníctva <naklady@firma-vyplaty.example>',
                body: [
                    'Ahoj, vybavujem doplatenie nákladov k tvojmu poslednému projektu. Potrebujem, aby si najprv poslal malú overovaciu platbu na nový účet.',
                    'Nový účet ti pošlem, keď odpovieš. Volania dnes nedvíham, vyriešme to iba e-mailom.',
                    'Na internom portáli sa požiadavka nezobrazuje, lebo ju zadávam ručne. Po úhrade ti náklady ihneď preplatíme.',
                    'Prosím, nepreposielaj správu ostatným kolegom, aby sa platba nespracovala duplicitne.',
                ],
                correct: 'yes',
                signals: [
                    'Známe meno skrýva inú než očakávanú firemnú doménu.',
                    'Neobvyklá platba sa má riešiť mimo interného systému a bez telefonického overenia.',
                ],
                explanation:
                    'Kontaktujte kolegu cez existujúci adresár. Nepoužívajte na overenie iba kanál určený touto správou.',
                emphasis: ['iba e-mailom', 'nepreposielaj správu'],
                id: 10205,
            },
        },
        {
            id: 206,
            example: {
                id: 20206,
                title: 'Nové číslo vedúceho',
                type: 'SMS',
                sender: '+421 900 000 206',
                body: [
                    'Som práve na stretnutí s klientom a firemný telefón mi prestal fungovať. Píšem preto z náhradného čísla a potrebujem od vás drobnú operatívnu pomoc.',
                    'Tu je váš vedúci, mám nové číslo.',
                    'Som na porade. Rýchlo kúpte darčekové karty a pošlite mi ich kódy. Nevolajte mi.',
                    'Ide o odmenu pre obchodného partnera, preplatím vám to cez účtovníctvo. Potrebujem to dokončiť skôr, než sa stretnutie skončí. Kódy pošlite sem na toto nové číslo, nie do pracovnej skupiny.',
                ],
                correct: 'yes',
                signals: [
                    'Neznáme číslo sa vydáva za známu osobu.',
                    'Neobvyklá finančná požiadavka a zákaz overenia telefonátom.',
                ],
                explanation:
                    'Overte žiadosť cez pôvodné známe číslo alebo osobne. Kódy darčekových kariet neposielajte iba na základe tvrdenia v SMS.',
                emphasis: ['pošlite mi ich kódy', 'Nevolajte mi'],
            },
            question: {
                title: 'Príbuzný s novým číslom',
                type: 'SMS',
                sender: '+421 900 101 206',
                body: [
                    'Ahoj, mám nové číslo, starý telefón sa mi pokazil. Prosím, ulož si ma a zatiaľ mi nevolaj, reproduktor ešte nefunguje.',
                    'Na obnovenie aplikácie potrebujem kód, ktorý práve prišiel na tvoj telefón. Pošli mi ho sem.',
                    'Je to rýchle a nič to nestojí. Bez toho sa neviem dostať k správam, ktoré dnes súrne potrebujem.',
                    'Pôvodné číslo už nesledujem, preto to overuj iba v tejto konverzácii.',
                ],
                correct: 'yes',
                signals: [
                    'Neznáme číslo tvrdí, že patrí známej osobe.',
                    'Žiada cudzí overovací kód a obmedzuje nezávislé overenie.',
                ],
                explanation:
                    'Osobu overte cez pôvodný kontakt alebo iný známy kanál. Kód určený vášmu účtu jej nepreposielajte.',
                emphasis: ['Pošli mi ho sem', 'iba v tejto konverzácii'],
                id: 10206,
            },
        },
    ],
}
