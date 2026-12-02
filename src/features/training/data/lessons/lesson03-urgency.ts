import type {Lesson} from '../../types/training.ts'

export const urgency: Lesson = {
    id: 3,
    name: 'Naliehavosť a nátlak',
    situations: [
        {
            id: 3,
            example: {
                type: 'SMS',
                sender: '+421 900 000 003',
                correct: 'yes',
                body: [
                    'Bezpečnostné upozornenie: na vašom účte sme zachytili nové zariadenie. Ochranný proces čaká na potvrdenie a automaticky ho ukončí po uplynutí lehoty.',
                    'Máte iba 10 minút na záchranu svojho účtu.',
                    'Okamžite pošlite prihlasovací kód z SMS, inak účet zablokujeme.',
                    'Kód potrebujeme na odpojenie cudzieho zariadenia. Ak ho neposkytnete včas, ochranný systém zablokuje aj váš vlastný prístup. Nečakajte na odpoveď podpory, kontrola práve prebieha.',
                ],
                emphasis: ['iba 10 minút', 'pošlite prihlasovací kód'],
                signals: [
                    'Časový nátlak bráni pokojnému overeniu.',
                    'Žiadosť o jednorazový prihlasovací kód.',
                ],
                explanation:
                    'Samotná naliehavosť podvod nedokazuje. Tu je rozhodujúca aj požiadavka na prihlasovací kód, ktorý sa s nikým nezdieľa.',
                id: 20003,
                title: 'Prihlasovací kód pod časovým tlakom',
            },
            question: {
                title: 'Posledná pripomienka návštevy',
                type: 'SMS',
                sender: 'Recepcia ambulancie',
                body: [
                    'Dobrý deň, pripomíname kontrolu, ktorú ste si dohodli na dnešné popoludnie. Váš termín o 15:20 zostáva potvrdený.',
                    'Ak sa nemôžete dostaviť, dajte recepcii vedieť čo najskôr cez číslo z kartičky ambulancie.',
                    'Žiadny storno poplatok sa cez túto správu neplatí. Príďte s preukazom poistenca niekoľko minút vopred.',
                    'Ide o automatickú pripomienku k vami vytvorenej rezervácii.',
                ],
                correct: 'no',
                signals: [
                    'Blízky termín nadväzuje na dohodnutú návštevu.',
                    'Správa nežiada údaje ani platbu a umožňuje vlastné overenie.',
                ],
                explanation:
                    'Krátky čas do udalosti nie je sám osebe znakom phishingu. V príklade ide o bežnú pripomienku.',
                id: 10003,
            },
        },
        {
            id: 302,
            example: {
                id: 20302,
                title: 'Mzda údajne zadržaná',
                type: 'E-mail',
                sender: 'mzdy@vyplata-rychlo.example',
                body: [
                    'Dobrý deň, pri spracovaní dnešnej výplaty nastala chyba v overení zamestnaneckého účtu. Platobná dávka zatiaľ nebola odoslaná banke.',
                    'Vaša výplata je zadržaná.',
                    'Do jednej hodiny zaplaťte overovací poplatok cez https://mzdy-overenie.example.',
                    'Po úhrade sa výplata zaradí do okamžitého spracovania. Ak termín nestihnete, ďalšia možnosť bude až v nasledujúcom mzdovom období. Potvrdenie platby odošlite odpoveďou na túto správu.',
                ],
                correct: 'yes',
                signals: [
                    'Časový nátlak spojený s finančnou hrozbou.',
                    'Neočakávaný poplatok cez neznámy odkaz.',
                ],
                explanation:
                    'Správa sa snaží vyvolať obavu zo straty mzdy. Nepoužívajte ponúknutý odkaz a obráťte sa na mzdové oddelenie cez známy kontakt.',
                emphasis: ['Do jednej hodiny', 'overovací poplatok'],
            },
            question: {
                title: 'Posledná hodina na záchranu zálohy',
                type: 'E-mail',
                sender: 'archiv@zachrana-dat.example',
                body: [
                    'Vaša záloha bude pri dnešnej údržbe odstránená. Kontrolný systém zachytil neplatné údaje predplatného.',
                    'Do jednej hodiny zadajte kartu aj PIN na https://archiv-obnova.example.',
                    'Po úhrade sa súbory presunú do chráneného priestoru a zostanú dostupné. Iný spôsob zastavenia procesu nie je možný.',
                    'Nečakajte na odpoveď podpory. Po skončení odpočtu sa obnova už nedá objednať.',
                ],
                correct: 'yes',
                signals: [
                    'Hrozba straty dát vytvára paniku.',
                    'Časový tlak smeruje k zadaniu karty a PIN na neznámej stránke.',
                ],
                explanation:
                    'Stav predplatného skontrolujte vo vlastnej známej službe. PIN nikam podľa takejto správy nezadávajte.',
                emphasis: ['Do jednej hodiny', 'kartu aj PIN'],
                id: 10302,
            },
        },
        {
            id: 303,
            example: {
                id: 20303,
                title: 'Pripomenutie termínu u lekára',
                type: 'SMS',
                sender: 'Ambulancia',
                body: [
                    'Dobrý deň, ide o automatickú pripomienku návštevy, ktorú ste si dohodli pri poslednej kontrole. Váš termín zostáva bez zmeny.',
                    'Pripomíname váš dohodnutý termín zajtra o 9:30.',
                    'Ak sa nemôžete dostaviť, zavolajte na číslo z kartičky ambulancie.',
                    'Príďte približne desať minút vopred a prineste si preukaz poistenca. Prípadné storno vybavíte priamo s recepciou. Na túto automatickú správu nemusíte odpovedať.',
                ],
                correct: 'no',
                signals: [
                    'Naliehavý časový údaj zodpovedá dohodnutej návšteve.',
                    'Bez platby alebo požiadavky na citlivé údaje.',
                ],
                explanation:
                    'Nie každá správa s blízkym termínom je phishing. Tu ide o očakávanú pripomienku s možnosťou nezávislého overenia.',
            },
            question: {
                title: 'Doplatenie údajnej rezervácie',
                type: 'SMS',
                sender: '+421 900 101 303',
                body: [
                    'Vaša zajtrajšia rezervácia bude do 20 minút automaticky zrušená. Systém nenašiel povinnú zálohu.',
                    'Na https://rezervacia-doplatok.example ihneď vyplňte údaje karty vrátane CVC.',
                    'Po potvrdení platby vám ostane pôvodný termín. Ak správu ignorujete, ďalší voľný termín bude až o tri mesiace.',
                    'Recepciu nekontaktujte, ide o automatickú uzávierku rezervácií.',
                ],
                correct: 'yes',
                signals: [
                    'Krátka lehota a hrozba straty termínu.',
                    'Neoverená platba spojená so zákazom kontaktovať recepciu.',
                ],
                explanation:
                    'Rezerváciu overte cez kontakt, ktorý máte z jej vytvorenia. Nezadávajte údaje pod tlakom nečakanej SMS.',
                emphasis: ['do 20 minút', 'údaje karty vrátane CVC'],
                id: 10303,
            },
        },
        {
            id: 304,
            example: {
                id: 20304,
                title: 'Okamžitý nákup pre riaditeľa',
                type: 'E-mail',
                sender: 'riaditel@vedenie-pokyn.example',
                body: [
                    'Dobrý deň, som medzi dvoma rokovaniami a potrebujem dokončiť prekvapenie pre nášho obchodného partnera. V kancelárii už dnes nebudem.',
                    'Potrebujem to vybaviť okamžite a diskrétne.',
                    'Kúpte darčekové karty a pošlite mi kódy. Overenie s účtovníctvom by nás iba zdržalo.',
                    'Sumu vám preplatím neskôr, teraz rozhoduje rýchlosť. Kódy potrebujem ešte pred začiatkom ďalšieho rokovania. Prosím, nešírte túto požiadavku medzi kolegov, dar má zostať prekvapením.',
                ],
                correct: 'yes',
                signals: [
                    'Nátlak autoritou a požiadavka na utajenie.',
                    'Snaha obísť bežné overovanie platby.',
                ],
                explanation:
                    'Urgentné tvrdenie o funkcii odosielateľa nie je oprávnením na nákup. Požiadavku potvrďte známym kontaktom a dodržte interné pravidlá.',
                emphasis: ['okamžite a diskrétne', 'pošlite mi kódy'],
            },
            question: {
                title: 'Presun dnešnej porady',
                type: 'E-mail',
                sender: 'koordinator@firma.example',
                body: [
                    'Ahojte, dnešná porada sa výnimočne začína o pol hodiny skôr, pretože kolega musí odísť na služobnú cestu.',
                    'Zmenu sme si potvrdili na rannej tímovej schôdzke. V pracovnom kalendári je už upravený čas aj miestnosť.',
                    'Podklady ostávajú v doterajšom priečinku. Ak zmenu nestíhate, ozvite sa koordinátorovi cez interný kontakt.',
                    'Nie je potrebné nič inštalovať ani posielať prihlasovacie údaje.',
                ],
                correct: 'no',
                signals: [
                    'Zmena nadväzuje na známu osobnú dohodu.',
                    'Informáciu možno nezávisle skontrolovať v pracovnom kalendári.',
                ],
                explanation:
                    'Urgentná organizačná zmena môže byť legitímna. V tomto príklade neobsahuje neobvyklú ani citlivú požiadavku.',
                id: 10304,
            },
        },
        {
            id: 305,
            example: {
                id: 20305,
                title: 'Termín odovzdania práce',
                type: 'E-mail',
                sender: 'vyucujuci@skola.example',
                body: [
                    'Dobrý deň, posielam poslednú organizačnú pripomienku k práci, o ktorej sme hovorili na minulom cvičení. Podmienky zadania sa nemenia.',
                    'Pripomínam, že dohodnutý termín odovzdania práce je dnes o 18:00.',
                    'Prácu odovzdajte v obvyklom školskom systéme.',
                    'Ak ste prácu už odovzdali, nemusíte ju posielať znova. Stav odovzdania si skontrolujte priamo pri svojom zadaní. Prípadné technické problémy riešte cez známy školský kontakt.',
                ],
                correct: 'no',
                signals: [
                    'Termín zodpovedá vopred známemu zadaniu.',
                    'Používa sa známy systém bez neobvyklej žiadosti o údaje.',
                ],
                explanation:
                    'Časové obmedzenie môže byť úplne legitímne. V tomto príklade sú pokyny očakávané a nevedú k odovzdaniu údajov neznámej osobe.',
            },
            question: {
                title: 'Hrozba straty hodnotenia',
                type: 'E-mail',
                sender: 'hodnotenia@skola-uzavierka.example',
                body: [
                    'Dobrý deň, pri dnešnej uzávierke sme našli neoverený študentský účet. Hodnotenia sa z neho po polnoci odstránia.',
                    'Okamžite odpovedzte školským heslom a overovacím kódom, aby sme záznam uchovali.',
                    'Údaje opraví službukonajúci pracovník. Bežná kancelária je už zatvorená a nepomôže vám pred koncom lehoty.',
                    'Neposielajte otázky, iba požadované údaje. Každé zdržanie môže znamenať stratu výsledkov.',
                ],
                correct: 'yes',
                signals: [
                    'Hrozba straty výsledkov má vyvolať paniku.',
                    'Odosielateľ žiada heslo aj overovací kód a bráni otázkam.',
                ],
                explanation:
                    'Školské výsledky overujte cez známy systém alebo školský kontakt. Heslo ani kód neposielajte pod nátlakom.',
                emphasis: ['školským heslom a overovacím kódom'],
                id: 10305,
            },
        },
        {
            id: 306,
            example: {
                id: 20306,
                title: 'Hrozba vymazania fotografií',
                type: 'SMS',
                sender: '+421 900 000 306',
                body: [
                    'Upozornenie úložiska: automatické mazanie neaktívnych fotografií bolo spustené. Váš album je zaradený do aktuálnej dávky a proces čaká na overenie vlastníka.',
                    'Vaše fotografie budú o 15 minút natrvalo vymazané.',
                    'Pošlite heslo k úložisku, aby sme vymazanie zastavili.',
                    'Pracovník ochrany dát zadá vaše údaje do systému a mazanie zastaví. Po uplynutí lehoty už obnovenie nebude možné, preto nečakajte na ďalšie oznámenie.',
                ],
                correct: 'yes',
                signals: ['Hrozba straty dát má vyvolať paniku.', 'Odosielateľ žiada heslo.'],
                explanation:
                    'Stav úložiska overte otvorením známej aplikácie. Heslo nikomu neposielajte; krátka lehota má obmedziť váš čas na overenie.',
                emphasis: ['o 15 minút', 'Pošlite heslo'],
            },
            question: {
                title: 'Časovo obmedzená bezpečnostná aktualizácia',
                type: 'SMS',
                sender: '+421 900 101 306',
                body: [
                    'Váš telefón je podľa kontroly ohrozený a ochrana vyprší o 10 minút. Bez jej obnovenia sa zariadenie zablokuje.',
                    'Obnovu zaplaťte cez https://ochrana-telefonu.example a potvrďte PIN karty.',
                    'Táto jednorazová ponuka je dostupná iba z tejto správy. Ak otvoríte bežný obchod s aplikáciami, kontrola sa nezaznamená.',
                    'Platba má zastaviť blokovanie okamžite, preto nečakajte na ďalšie upozornenie.',
                ],
                correct: 'yes',
                signals: [
                    'Nátlak krátkou lehotou a hrozbou blokovania.',
                    'Požiadavka na PIN karty na cudzej stránke.',
                ],
                explanation:
                    'Zabezpečenie telefónu skontrolujte v jeho nastaveniach alebo v známej aplikácii. Neplaťte podľa neoverenej poplašnej správy.',
                emphasis: ['o 10 minút', 'PIN karty'],
                id: 10306,
            },
        },
    ],
}
