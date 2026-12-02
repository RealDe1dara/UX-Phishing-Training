import type {Lesson} from '../../types/training.ts'

export const banking: Lesson = {
    id: 7,
    name: 'E-maily z banky',
    situations: [
        {
            id: 7,
            example: {
                type: 'E-mail',
                sender: 'bezpecnost@banka-kontrola.example',
                correct: 'yes',
                body: [
                    'Vážený klient, naše bezpečnostné oddelenie preveruje neštandardné použitie vašej platobnej karty. Pred ďalším spracovaním potrebujeme potvrdiť totožnosť jej držiteľa.',
                    'Na vašom účte evidujeme podozrivú transakciu.',
                    'Pošlite nám PIN karty a heslo do internet bankingu.',
                    'Po doručení odpovede porovná pracovník údaje a kartu ponechá aktívnu. Overenie vybavujeme cez túto schránku; bez odpovede bude prístup ku karte dočasne obmedzený. S pozdravom, bezpečnostný tím.',
                ],
                emphasis: ['PIN karty a heslo'],
                signals: ['Žiadosť o PIN a heslo.', 'Odosielateľ sa vydáva za banku.'],
                explanation:
                    'Údaje neposielajte. Otvorte bankovú aplikáciu obvyklým spôsobom alebo kontaktujte banku na čísle z platobnej karty.',
                id: 20007,
                title: 'PIN a heslo v e-maile',
            },
            question: {
                title: 'Potvrdenie vlastnej zmeny nastavenia',
                type: 'E-mail',
                sender: 'oznamenia@banka.example',
                body: [
                    'Vážený klient, potvrdzujeme zmenu limitu karty, ktorú ste dnes vykonali vo svojej bankovej aplikácii.',
                    'Nový limit uvidíte priamo pri karte. Táto informačná správa nežiada PIN, heslo ani odpoveď.',
                    'Ak ste zmenu vykonali vy, nie je potrebná ďalšia akcia. Ak ju nespoznávate, otvorte aplikáciu obvyklým spôsobom.',
                    'Pomoc nájdete cez známy kontakt banky alebo číslo uvedené na svojej platobnej karte.',
                ],
                correct: 'no',
                signals: [
                    'Potvrdenie nadväzuje na vlastnú akciu v aplikácii.',
                    'Citlivé údaje sa nemajú nikam posielať.',
                ],
                explanation:
                    'V tomto príklade ide o bežné potvrdenie. Prípadný nesúlad sa overuje cez nezávislý známy kontakt.',
                id: 10007,
            },
        },
        {
            id: 702,
            example: {
                id: 20702,
                title: 'Presun peňazí na bezpečný účet',
                type: 'E-mail',
                sender: 'ochrana@banka-zachrana.example',
                body: [
                    'Vážený klient, monitorovací systém označil váš účet ako ohrozený. Z bezpečnostných dôvodov potrebujeme oddeliť prostriedky od aktuálneho prístupu.',
                    'Na vašom účte je útok.',
                    'Okamžite preveďte všetky úspory na bezpečný účet, ktorý vám pošleme. S pobočkou to neriešte.',
                    'Nový účet je dočasný a vedený pod ochranou bezpečnostného oddelenia. Po prevode pošlite potvrdenie odpoveďou na tento e-mail, aby sme mohli uzavrieť ochranný proces.',
                ],
                correct: 'yes',
                signals: [
                    'Požiadavka previesť peniaze pod zámienkou ochrany.',
                    'Snaha zabrániť nezávislému overeniu.',
                ],
                explanation:
                    'Peniaze neprevádzajte podľa tejto správy. Kontaktujte banku cez číslo na karte alebo cez svoju známu aplikáciu.',
                emphasis: ['preveďte všetky úspory', 'S pobočkou to neriešte'],
            },
            question: {
                title: 'Schválenie prevodu na prijatie refundácie',
                type: 'E-mail',
                sender: 'vratky@bankovy-preplatok.example',
                body: [
                    'Vážený klient, na vašu kartu bola pripravená vratka za nesprávne účtované poplatky. Dokončenie čaká na autorizáciu.',
                    'Pre prijatie refundácie schváľte novú odchádzajúcu platbu v aplikácii. Sumu a príjemcu ignorujte.',
                    'Ide iba o technické overenie karty. Po schválení budú peniaze pripísané späť spolu s kompenzáciou.',
                    'Autorizáciu vykonajte bez kontaktovania pobočky, inak sa môže požiadavka zrušiť.',
                ],
                correct: 'yes',
                signals: [
                    'Prijatie peňazí sa podmieňuje schválením odchádzajúcej platby.',
                    'Pokyn ignorovať sumu a príjemcu.',
                ],
                explanation:
                    'Neschvaľujte platbu, ktorú ste sami nevytvorili. Zobrazené údaje v aplikácii sú rozhodujúce, nie vysvetlenie v neoverenom e-maile.',
                emphasis: ['novú odchádzajúcu platbu', 'Sumu a príjemcu ignorujte'],
                id: 10702,
            },
        },
        {
            id: 703,
            example: {
                id: 20703,
                title: 'Oznámenie o mesačnom výpise',
                type: 'E-mail',
                sender: 'oznamenia@banka.example',
                body: [
                    'Vážený klient, pripravili sme súhrn pohybov za predchádzajúci mesiac. Výpis obsahuje príjmy, výdavky a poplatky za vedenie vášho účtu.',
                    'Mesačný výpis je pripravený vo vašom internet bankingu.',
                    'Otvorte svoju obvyklú bankovú aplikáciu a sekciu Dokumenty.',
                    'Oznámenie slúži iba ako informácia o novom dokumente. Ak ste výpis už videli, nemusíte nič robiť. Otázky k pohybom na účte riešte cez svoju aplikáciu alebo obvyklý kontakt banky.',
                ],
                correct: 'no',
                signals: [
                    'Výpis sa overuje priamo v známej aplikácii.',
                    'Správa nežiada zaslať heslo ani údaje karty.',
                ],
                explanation:
                    'V tomto príklade ide o informačné oznámenie. Aplikáciu otvárate sami a citlivé údaje nikomu neposielate.',
            },
            question: {
                title: 'Náhradný bankový portál',
                type: 'E-mail',
                sender: 'prechod@banka-novy-pristup.example',
                body: [
                    'Vážený klient, spustili sme náhradné internetové bankovníctvo. Váš doterajší prístup sa dnes večer ukončí.',
                    'Na https://banka-aktivacia.example zadajte prihlasovacie heslo, číslo karty a PIN.',
                    'Prenos má podľa oznámenia zachovať všetky platby a zostatok. Starú aplikáciu počas prechodu neotvárajte.',
                    'Po vyplnení vám príde autorizačný kód, ktorý na tej istej stránke tiež potvrďte.',
                ],
                correct: 'yes',
                signals: [
                    'Neznáma stránka žiada heslo aj PIN.',
                    'Odosielateľ sa snaží odkloniť používateľa od vlastnej aplikácie.',
                ],
                explanation:
                    'Prechod služby si overte cez banku známym kanálom. Heslo, PIN ani autorizačný kód do ponúknutého formulára nezadávajte.',
                emphasis: ['prihlasovacie heslo, číslo karty a PIN'],
                id: 10703,
            },
        },
        {
            id: 704,
            example: {
                id: 20704,
                title: 'Vrátenie preplatku na kartu',
                type: 'E-mail',
                sender: 'refundacia@preplatok-banka.example',
                body: [
                    'Vážený klient, pri ročnom prepočte poplatkov vznikol na vašom účte nárok na refundáciu. Preplatok nevieme odoslať automaticky bez overenia príjemcu.',
                    'Máte nárok na vrátenie poplatkov.',
                    'Pre vyplatenie odpovedzte číslom karty a bezpečnostným kódom CVC.',
                    'Údaje použije naše oddelenie refundácií na jednorazové pripísanie sumy. Ak nedostaneme odpoveď do konca dňa, požiadavku uzavrieme a preplatok prepadne. Ďakujeme za rýchle vybavenie.',
                ],
                correct: 'yes',
                signals: [
                    'Sľub odmeny spojený so žiadosťou o citlivé údaje.',
                    'Neoverený odosielateľ žiada údaje odpoveďou na e-mail.',
                ],
                explanation:
                    'Preplatok si overte v známom bankovom prostredí. Bezpečnostný kód karty neposielajte e-mailom.',
                emphasis: ['číslom karty a bezpečnostným kódom CVC'],
            },
            question: {
                title: 'Termín na pobočke bez ďalšieho overenia',
                type: 'E-mail',
                sender: 'rezervacie@banka.example',
                body: [
                    'Dobrý deň, vaša požiadavka na osobnú konzultáciu bola prijatá. Stretnutie sa uskutoční v utorok o 11:00 na vybranej pobočke.',
                    'Termín ste dnes vytvorili cez svoju aplikáciu. Nájdete ho aj v jej sekcii Rezervácie.',
                    'Na stretnutie si prineste doklad totožnosti. Žiadne kópie dokumentov ani údaje karty neposielajte e-mailom.',
                    'Ak termín potrebujete zmeniť, upravte pôvodnú rezerváciu v aplikácii alebo zavolajte na svoj známy kontakt.',
                ],
                correct: 'no',
                signals: [
                    'Oznámenie súhlasí s vlastnou rezerváciou.',
                    'Nežiada peniaze ani citlivé údaje cez e-mail.',
                ],
                explanation:
                    'V uvedenom kontexte ide o očakávané potvrdenie. Vlastná aplikácia ponúka nezávislú kontrolu termínu.',
                id: 10704,
            },
        },
        {
            id: 705,
            example: {
                id: 20705,
                title: 'Potvrdenie dohodnutej návštevy',
                type: 'E-mail',
                sender: 'pobocka@banka.example',
                body: [
                    'Dobrý deň, ďakujeme za rezerváciu konzultácie, ktorú ste dnes vytvorili v bankovej aplikácii. Stretnutie sa týka prehľadu vašich služieb a zostáva potvrdené.',
                    'Potvrdzujeme váš dohodnutý termín na pobočke vo štvrtok o 14:00.',
                    'Pri zmene termínu nás kontaktujte na čísle, ktoré máte v potvrdení z rezervácie.',
                    'Prineste si doklad totožnosti. Žiadne podklady nemusíte posielať e-mailom vopred. Ak sa zmení čas vašej návštevy, zmenu nájdete aj v pôvodnej rezervácii. Tešíme sa na stretnutie.',
                ],
                correct: 'no',
                signals: [
                    'Správa zodpovedá vami vytvorenej rezervácii.',
                    'Bez prevodu peňazí a bez zadávania údajov cez správu.',
                ],
                explanation:
                    'V modelovej situácii ste stretnutie sami rezervovali. Pre zmenu používate kontakt z pôvodnej rezervácie, nie nový neoverený kanál.',
            },
            question: {
                title: 'Bankový poradca žiada ovládanie počítača',
                type: 'E-mail',
                sender: 'poradca@banka-asistencia.example',
                body: [
                    'Vážený klient, pri vašom účte sa nám nepodarilo načítať bezpečnostné nastavenia. Opravu vykoná pracovník podpory.',
                    'Nainštalujte priložený nástroj a pošlite kód na vzdialené ovládanie svojho počítača.',
                    'Potom otvorte internet banking a počas kontroly nezasahujte. Pracovník upraví údaje bez vašej účasti.',
                    'Postup je podľa oznámenia povinný, inak môže byť platobný styk pozastavený.',
                ],
                correct: 'yes',
                signals: [
                    'Neznámy poradca žiada vzdialené ovládanie zariadenia.',
                    'Súčasne chce prístup k otvorenému bankovníctvu.',
                ],
                explanation:
                    'Ovládanie zariadenia takto neposkytujte. Stav účtu riešte cez vlastnú bankovú aplikáciu alebo kontakt na karte.',
                emphasis: ['vzdialené ovládanie svojho počítača'],
                id: 10705,
            },
        },
        {
            id: 706,
            example: {
                id: 20706,
                title: 'Schválenie platby údajne na zrušenie',
                type: 'E-mail',
                sender: 'bezpecnost@zrusenie-platby.example',
                body: [
                    'Vážený klient, systém zachytil prevod, ktorý možno nesúvisí s vašou bežnou aktivitou. Pre okamžité zastavenie spracovania sme pripravili ochranný krok.',
                    'Ak chcete zrušiť podozrivú platbu, potvrďte platobnú požiadavku vo svojej aplikácii.',
                    'Ignorujte sumu uvedenú v potvrdení, ide iba o technické overenie.',
                    'Po schválení označíme operáciu ako zamietnutú a prostriedky sa vrátia na váš účet. Potvrdenie potrebujeme okamžite, kým platba ešte čaká na spracovanie. Ďalšie overovanie nie je potrebné.',
                ],
                correct: 'yes',
                signals: [
                    'Schválenie platby sa vydáva za jej zrušenie.',
                    'Pokyn ignorovať údaje zobrazené bankovou aplikáciou.',
                ],
                explanation:
                    'Neschvaľujte požiadavku, ktorú ste sami nevytvorili. Čítajte účel, sumu a príjemcu a kontaktujte banku známym spôsobom.',
                emphasis: ['potvrďte platobnú požiadavku', 'Ignorujte sumu'],
            },
            question: {
                title: 'Zrušenie účtu cez odpoveď na e-mail',
                type: 'E-mail',
                sender: 'sprava@banka-povinna-kontrola.example',
                body: [
                    'Vážený klient, váš účet čaká na uzavretie pre neúplné overenie identity. Proces má prebehnúť ešte dnes.',
                    'Ak chcete účet zachovať, odpovedzte heslom do bankovníctva a aktuálnym kódom z aplikácie.',
                    'Údaje porovná náš pracovník a uzavretie zastaví. Na pobočku nechoďte, kontrola sa vybavuje len elektronicky.',
                    'Bez okamžitej odpovede sa podľa oznámenia zablokujú aj trvalé príkazy.',
                ],
                correct: 'yes',
                signals: [
                    'Hrozba zrušenia účtu núti konať rýchlo.',
                    'Prihlasovacie údaje sa majú zaslať osobe cez e-mail.',
                ],
                explanation:
                    'Požiadavku overte v banke vlastným známym spôsobom. Heslo ani kód nikomu neodosielajte.',
                emphasis: ['heslom do bankovníctva a aktuálnym kódom'],
                id: 10706,
            },
        },
    ],
}
