import type {Lesson} from '../../types/training.ts'

export const advanced: Lesson = {
    id: 8,
    name: 'Pokročilé techniky phishingu',
    situations: [
        {
            id: 8,
            example: {
                type: 'E-mail',
                sender: 'veduci@firma.example',
                correct: 'no',
                body: [
                    'Ahojte, posielam organizačné informácie k pravidelnému tímovému stretnutiu. Nadväzujem na body, ktoré sme si už rozdelili počas poslednej porady.',
                    'Zajtra si na porade prejdeme rozpočet.',
                    'Aktuálne podklady sú v našom obvyklom pracovnom priečinku. Nie je potrebné nič platiť ani posielať údaje.',
                    'Prosím, pripravte si len stručný stav úloh a otázky k nákladom na budúci mesiac. Prípadné opravy doplňte do doterajšieho pracovného priečinka, aby sme mali všetci rovnakú verziu podkladov.',
                ],
                signals: [
                    'Bežná pracovná informácia bez žiadosti o citlivé údaje.',
                    'Bez odkazu, prílohy alebo neobvyklej platobnej požiadavky.',
                ],
                explanation:
                    'V tejto modelovej situácii ide o legitímnu informáciu. Ani známe meno samo osebe pravosť negarantuje; neobvyklé požiadavky vždy overujte známym kanálom.',
                id: 20008,
                title: 'Bežná pracovná informácia',
            },
            question: {
                title: 'Zmena platobných údajov v známom vlákne',
                type: 'E-mail',
                sender: 'objednavky@partner.example',
                body: [
                    'Dobrý deň, pokračujem v našej konverzácii o už schválenej objednávke. Sumu ani variabilný symbol nemeníme.',
                    'Platbu však pošlite na úplne nový účet z tejto správy. Pôvodný kontakt na účtovníctvo nepoužívajte.',
                    'Úpravu riešime narýchlo a cez nový účet sa má objednávka uvoľniť ešte dnes. Telefonické overenie by nás len zdržalo.',
                    'Po úhrade odpovedzte potvrdením do tohto vlákna a ostatné oddelenia zatiaľ nekontaktujte.',
                ],
                correct: 'yes',
                signals: [
                    'Neočakávaná zmena účtu aj v dôveryhodne pôsobiacej konverzácii.',
                    'Zákaz overenia cez pôvodný kontakt.',
                ],
                explanation:
                    'Aj skutočné vlákno môže byť zneužité. Zmenu platobných údajov overte kontaktom uloženým pred prijatím správy.',
                emphasis: ['úplne nový účet', 'Pôvodný kontakt na účtovníctvo nepoužívajte'],
                id: 10008,
            },
        },
        {
            id: 802,
            example: {
                id: 20802,
                title: 'Zmena účtu v známej konverzácii',
                type: 'E-mail',
                sender: 'faktury@dodavatel.example',
                body: [
                    'Dobrý deň, ďakujeme za rýchlu komunikáciu k poslednej objednávke. Píšem priamo v pôvodnom vlákne, aby ste mali všetky informácie k faktúre na jednom mieste.',
                    'Nadväzujeme na našu predošlú komunikáciu o faktúre.',
                    'Bankový účet sa zmenil. Zaplaťte na nový účet a nevolajte nám, sme mimo kancelárie.',
                    'Variabilný symbol aj suma zostávajú rovnaké. Pôvodný účet už dnes nepoužívajte; platba by sa vrátila. Po úhrade pošlite potvrdenie sem do konverzácie, aby sme objednávku ihneď uvoľnili.',
                ],
                correct: 'yes',
                signals: [
                    'Neočakávaná zmena platobných údajov.',
                    'Odmietanie overenia cez známy kontakt.',
                ],
                explanation:
                    'Aj známa konverzácia alebo adresa môže byť zneužitá. Zmenu účtu overte cez kontakt uložený ešte pred touto správou, bez použitia nových údajov z e-mailu.',
                emphasis: ['účet sa zmenil', 'nevolajte nám'],
            },
            question: {
                title: 'Overené údaje existujúcej objednávky',
                type: 'E-mail',
                sender: 'nakup@firma.example',
                body: [
                    'Ahojte, faktúru k objednávke č. 684 sme porovnali s našou evidenciou a pôvodnou dohodou s dodávateľom.',
                    'Účet aj suma sa zhodujú so zmluvou uloženou v internom systéme. Overenie sme urobili cez kontakt z adresára, nie z novej správy.',
                    'Podklady sú v známom účtovnom priečinku a čakajú na štandardné interné schválenie.',
                    'Nič neplaťte mimo tohto procesu a pri nesúlade požiadavku pozastavte.',
                ],
                correct: 'no',
                signals: [
                    'Platobné údaje boli overené nezávisle.',
                    'Dodržuje sa štandardné schvaľovanie namiesto jeho obchádzania.',
                ],
                explanation:
                    'V modelovej situácii je doložené nezávislé overenie aj bežný pracovný postup. Práve tie odlišujú správu od neoverenej zmeny účtu.',
                id: 10802,
            },
        },
        {
            id: 803,
            example: {
                id: 20803,
                title: 'Osobne cielená požiadavka',
                type: 'E-mail',
                sender: 'riaditel@firma-vedenie.example',
                body: [
                    'Dobrý deň, v súvislosti s pripravovaným stretnutím pre klienta riešime malú pozornosť pre jeho tím. Vidím, že máte k pondelkovej prezentácii prístup a viete to rýchlo zabezpečiť.',
                    'Dobrý deň, viem, že pripravujete pondelkovú prezentáciu pre klienta Orion.',
                    'Potrebujem, aby ste teraz diskrétne kúpili poukážky a poslali mi ich aktivačné kódy.',
                    'Záujem nechcem zatiaľ komunikovať ostatným, aby nevznikli zbytočné otázky. Účtovné podklady doplníme neskôr. Teraz potrebujem len potvrdenie nákupu a kódy, kým sa začne ďalšie rokovanie.',
                ],
                correct: 'yes',
                signals: [
                    'Osobné alebo pracovné detaily majú zvýšiť dôveryhodnosť.',
                    'Neobvyklý nákup a žiadosť o aktivačné kódy.',
                ],
                explanation:
                    'Znalosť vášho projektu nepotvrdzuje totožnosť odosielateľa. Neobvyklú žiadosť overte známym firemným kanálom, nie odpoveďou na tento e-mail.',
                emphasis: ['diskrétne kúpili poukážky', 'aktivačné kódy'],
            },
            question: {
                title: 'Osobný projekt v správe od cudzej aplikácie',
                type: 'E-mail',
                sender: 'projekty@hodnotenie-timu.example',
                body: [
                    'Dobrý deň, k vašej pripravovanej prezentácii pre klienta Orion sme zostavili personálne hodnotenie členov tímu.',
                    'Pre otvorenie zadajte pracovné heslo a overovací kód do formulára na https://tim-hodnotenie.example.',
                    'Meno projektu aj termín porady uvedené v správe majú potvrdiť, že požiadavku posiela vedenie.',
                    'Prístup je podľa oznámenia dôverný, preto ho neoverujte u kolegov ani internej podpory.',
                ],
                correct: 'yes',
                signals: [
                    'Osobné pracovné detaily majú nahradiť overenie odosielateľa.',
                    'Cudzí formulár žiada heslo aj druhý faktor a utajenie.',
                ],
                explanation:
                    'Znalosť projektu nepotvrdzuje pravosť správy. Požiadavku overte interným kanálom a neodosielajte prihlasovacie údaje.',
                emphasis: ['pracovné heslo a overovací kód'],
                id: 10803,
            },
        },
        {
            id: 804,
            example: {
                id: 20804,
                title: 'Potvrdenie faktúry nezávislým kanálom',
                type: 'E-mail',
                sender: 'uctovnictvo@firma.example',
                body: [
                    'Dobrý deň, nadväzujem na spracovanie objednávky, ktorú sme spolu minulý týždeň schválili. Kontrola prebehla cez pôvodný kontakt dodávateľa uložený v našom systéme.',
                    'Faktúru zo včerajšej objednávky sme overili cez náš interný účtovný systém.',
                    'Podklady sú uložené v schválenom pracovnom priečinku. Platobné údaje sa nemenia.',
                    'Pred spracovaním platby postupujte podľa štandardného schvaľovania v účtovníctve. Ak si všimnete rozdiel oproti objednávke, pozastavte ju a vyriešte ho známym interným postupom. Ďakujem za kontrolu.',
                ],
                correct: 'no',
                signals: [
                    'Obsah zodpovedá skutočnej objednávke v nezávislom systéme.',
                    'Žiadna nová alebo utajená platobná požiadavka.',
                ],
                explanation:
                    'V tejto modelovej situácii ste podklady aj účet dodávateľa overili nezávisle. Rozhodujúci je tento kontext, nie iba známa adresa odosielateľa.',
            },
            question: {
                title: 'Prístup k dokumentu za prístup ku schránke',
                type: 'E-mail',
                sender: 'zdielanie@projektovy-subor.example',
                body: [
                    'Dobrý deň, na podpis je pripravený nečakaný dokument k firemnému projektu. Náhľad otvorí nová externá služba.',
                    'Pri otvorení povoľte aplikácii trvalo čítať vaše správy a odosielať poštu vo vašom mene.',
                    'Povolenie má podľa oznámenia uľahčiť všetky budúce podpisy. Heslo netreba nikomu posielať, stačí potvrdiť súhlas.',
                    'Ak žiadosť odmietnete, dokument bude presunutý na iného kolegu a vaše schválenie sa nezaznamená.',
                ],
                correct: 'yes',
                signals: [
                    'Oprávnenia výrazne presahujú čítanie či podpis jedného dokumentu.',
                    'Trvalý prístup sa žiada pre nečakanú externú službu.',
                ],
                explanation:
                    'Prístup možno odovzdať aj cez súhlas s oprávneniami, bez prezradenia hesla. Neznámu požiadavku odmietnite a overte zadanie známym kontaktom.',
                emphasis: ['trvalo čítať vaše správy a odosielať poštu'],
                id: 10804,
            },
        },
        {
            id: 805,
            example: {
                id: 20805,
                title: 'QR kód ako cesta na cudzie prihlasovanie',
                type: 'E-mail',
                sender: 'pristup@qr-overenie.example',
                body: [
                    'Dobrý deň, dokončujeme obnovu pracovných prístupov a zavádzame rýchle overenie cez telefón. Vaše konto patrí do skupiny, ktorá musí potvrdiť totožnosť ešte dnes.',
                    'Vaše pracovné prihlásenie dnes vyprší.',
                    'Naskenujte priložený QR kód. Cieľová adresa je https://pracovne-heslo.example; zadajte tam heslo a overovací kód.',
                    'QR kód podľa pokynov otvorí náhradný overovací portál. Ak použijete bežnú záložku, kontrola sa nezaznamená. Po zadaní údajov sa obnoví prístup k pošte aj dokumentom na ďalšie obdobie.',
                ],
                correct: 'yes',
                signals: [
                    'Neočakávaná obnova prístupu cez cudzí cieľ QR kódu.',
                    'Žiadosť o heslo a overovací kód.',
                ],
                explanation:
                    'QR kód je iba iný spôsob otvorenia odkazu. Ani ten nepotvrdzuje pravosť služby; pracovný účet otvorte obvyklým spôsobom.',
                emphasis: ['https://pracovne-heslo.example', 'heslo a overovací kód'],
            },
            question: {
                title: 'Očakávaná vstupenka s QR kódom',
                type: 'E-mail',
                sender: 'vstupenky@seminar.example',
                body: [
                    'Dobrý deň, potvrdzujeme registráciu na seminár, ktorú ste dnes dokončili. V prílohe je vstupenka so vstupným QR kódom.',
                    'Kód ukážte pri vchode, slúži len na označenie príchodu. Neotvára prihlasovací formulár a nežiada údaje.',
                    'Čas aj miesto sú rovnaké ako vo vašej pôvodnej objednávke. Vstupenku nájdete aj vo svojom známom registračnom účte.',
                    'Ak potrebujete opraviť meno, použite pôvodný kontakt organizátora z potvrdenia registrácie.',
                ],
                correct: 'no',
                signals: [
                    'Správa potvrdzuje vlastnú registráciu.',
                    'QR kód slúži ako vstupenka, nie ako cesta na zadanie hesla.',
                ],
                explanation:
                    'QR kód nie je automaticky škodlivý. V tomto príklade má očakávaný účel a netreba cez neho odovzdávať prístup k účtu.',
                id: 10805,
            },
        },
        {
            id: 806,
            example: {
                id: 20806,
                title: 'Aplikácia s neprimeranými oprávneniami',
                type: 'E-mail',
                sender: 'dokument@zdielana-aplikacia.example',
                body: [
                    'Dobrý deň, kolega s vami zdieľal nové podklady k projektu cez externú aplikáciu. Náhľad dokumentu je pripravený a na zobrazenie zostáva posledný krok.',
                    'Bol s vami zdieľaný nečakaný dokument.',
                    'Na jeho prečítanie povoľte neznámej aplikácii čítať a odosielať všetky vaše e-maily aj po zatvorení dokumentu.',
                    'Súhlas má podľa oznámenia zabrániť opakovanému prihlasovaniu pri ďalších dokumentoch. Pred potvrdením nemusíte kontaktovať správcu účtu. Po udelení prístupu sa dokument zobrazí automaticky.',
                ],
                correct: 'yes',
                signals: [
                    'Rozsah prístupu nezodpovedá čítaniu jedného dokumentu.',
                    'Neznáma aplikácia žiada trvalý prístup k schránke.',
                ],
                explanation:
                    'Útok nemusí priamo žiadať heslo. Odmietnite nečakané oprávnenia a zdieľanie si overte cez známy kontakt; na pracovnom účte sa riaďte pravidlami organizácie.',
                emphasis: ['čítať a odosielať všetky vaše e-maily'],
            },
            question: {
                title: 'Neočakávané prihlasovacie výzvy',
                type: 'SMS',
                sender: '+421 900 101 806',
                body: [
                    'Váš pracovný účet práve prechádza synchronizáciou. Do overovacej aplikácie vám môže prísť viacero výziev na prihlásenie.',
                    'Schváľte aspoň jednu, hoci ste sa sami neprihlasovali. Tým sa majú ďalšie výzvy zastaviť.',
                    'Ak aplikácia zobrazí neznáme zariadenie alebo miesto, ignorujte ho; ide o servisný prístup.',
                    'Podporu nekontaktujte, kým potvrdenie neprebehne. Spracovanie musí byť dokončené ešte pred koncom pracovnej zmeny.',
                ],
                correct: 'yes',
                signals: [
                    'Požiadavka schváliť prihlásenie, ktoré ste nezačali.',
                    'Pokyn ignorovať cudzie zariadenie a neoverovať situáciu.',
                ],
                explanation:
                    'Neočakávané prihlásenie zamietnite. Stav účtu skontrolujte a kontaktujte svoju podporu známym spôsobom.',
                emphasis: ['hoci ste sa sami neprihlasovali', 'ignorujte ho'],
                id: 10806,
            },
        },
    ],
}
