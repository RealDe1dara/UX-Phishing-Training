import type {Lesson} from '../../types/training.ts'

export const attachments: Lesson = {
    id: 5,
    name: 'Falošné prílohy',
    situations: [
        {
            id: 5,
            example: {
                type: 'E-mail',
                sender: 'faktury@platby-dodavatel.example',
                correct: 'yes',
                body: [
                    'Dobrý deň, pri automatickej kontrole platieb nám zostala otvorená faktúra na vašu organizáciu. Dokument sme priložili k tejto správe, aby ste ho nemuseli vyhľadávať.',
                    'V prílohe je neuhradená faktúra.',
                    'Otvorte Faktura.pdf.exe a povoľte jej spustenie.',
                    'Program následne zobrazí platobné údaje a pripraví potvrdenie pre účtovníctvo. Ak systém otvorenie zablokuje, pošlite dokument kolegovi, ktorý ho dokáže spustiť. Prosíme o vybavenie ešte dnes.',
                ],
                emphasis: ['Faktura.pdf.exe', 'povoľte jej spustenie'],
                signals: [
                    'Koncovka .exe označuje spustiteľný súbor, nie PDF.',
                    'Neočakávaná žiadosť o spustenie prílohy.',
                ],
                explanation:
                    'Súbor neotvárajte. Faktúru overte cez známy kontakt dodávateľa a podozrivú prílohu nahláste podľa pravidiel organizácie.',
                id: 20005,
                title: 'Spustiteľný súbor namiesto faktúry',
            },
            question: {
                title: 'Dohodnuté podklady v PDF',
                type: 'E-mail',
                sender: 'skolitel@firma.example',
                body: [
                    'Dobrý deň, posielam prezentáciu z dnešného interného školenia tak, ako sme sa dohodli na jeho konci.',
                    'Príloha Skolenie.pdf obsahuje snímky a prehľad použitých príkladov. Rovnaká verzia je uložená v známom školiacom portáli.',
                    'Dokument nevyžaduje inštaláciu doplnkov ani povolenie aktívneho obsahu. Otázky si pripravte na ďalšie stretnutie.',
                    'Ak prílohu nechcete otvárať z e-mailu, použite vlastnú záložku školiaceho portálu.',
                ],
                correct: 'no',
                signals: [
                    'Očakávaný dokument nadväzuje na osobnú dohodu.',
                    'Existuje nezávislá kópia v známom portáli.',
                ],
                explanation:
                    'V tomto príklade je účel dokumentu známy. Prípona sama osebe nič nezaručuje; prípadnú neistotu rieši overenie cez pôvodný portál.',
                id: 10005,
            },
        },
        {
            id: 502,
            example: {
                id: 20502,
                title: 'Dokument vyžadujúci makrá',
                type: 'E-mail',
                sender: 'fakturacia@dokumenty-platba.example',
                body: [
                    'Dobrý deň, pre chybu exportu vám posielame faktúru v novom formáte. Bežný náhľad môže zobrazovať iba prázdnu stranu a upozornenie aplikácie.',
                    'Posielame opravenú faktúru Faktura.docm.',
                    'Na zobrazenie povoľte makrá a ignorujte bezpečnostné upozornenie.',
                    'Táto funkcia načíta správne sumy a číslo účtu. Bez jej povolenia sa údaje nemusia zhodovať s naším systémom. Potvrdenie o otvorení dokumentu nám príde automaticky, netreba ho posielať osobitne.',
                ],
                correct: 'yes',
                signals: [
                    'Neočakávaný dokument s požiadavkou na aktívny obsah.',
                    'Pokyn ignorovať bezpečnostné upozornenie.',
                ],
                explanation:
                    'Prílohu nespúšťajte a bezpečnostné upozornenia neobchádzajte. Očakávanú faktúru si overte cez známy kontakt dodávateľa.',
                emphasis: ['povoľte makrá', 'ignorujte bezpečnostné upozornenie'],
            },
            question: {
                title: 'Doručenka so spustiteľným súborom',
                type: 'E-mail',
                sender: 'dorucenky@preprava-dokument.example',
                body: [
                    'Dobrý deň, na stiahnutie je pripravené potvrdenie o doručení vašej zásielky. Z technických dôvodov ho posielame zabalené.',
                    'Rozbaľte Dorucenka.zip a spustite Dorucenka.scr. Program má následne zobraziť podpis príjemcu.',
                    'Ak ochrana počítača súbor zablokuje, dočasne ju vypnite. Potvrdenie je podľa nás bezpečné a kontrolu netreba riešiť.',
                    'Dokument potrebujete pre ukončenie reklamácie, preto prosíme o otvorenie ešte dnes.',
                ],
                correct: 'yes',
                signals: [
                    'Potvrdenie vyžaduje spustenie súboru .scr.',
                    'Pokyn vypnúť ochranu počítača.',
                ],
                explanation:
                    'Prílohu nespúšťajte a ochranu nevypínajte. Doručenku overte v známom systéme dopravcu.',
                emphasis: ['spustite Dorucenka.scr', 'dočasne ju vypnite'],
                id: 10502,
            },
        },
        {
            id: 503,
            example: {
                id: 20503,
                title: 'Dohodnutý rozvrh v PDF',
                type: 'E-mail',
                sender: 'sekretariat@skola.example',
                body: [
                    'Dobrý deň, podľa dohody z porady posielame aktuálny rozvrh miestností na budúci mesiac. Dokument zohľadňuje aj zmeny, ktoré sme si včera potvrdili.',
                    'Posielame dohodnutý rozvrh v prílohe Rozvrh.pdf.',
                    'Rovnaký rozvrh je zverejnený aj v školskom informačnom systéme.',
                    'Pre jednoduché porovnanie sú presunuté hodiny označené poznámkou pri príslušnej miestnosti. Ak nájdete nesúlad, oznámte ho sekretariátu cez bežný školský kontakt. Ďakujeme za kontrolu.',
                ],
                correct: 'no',
                signals: [
                    'Očakávaná príloha zodpovedajúca dohode.',
                    'Obsah možno overiť aj v známom školskom systéme.',
                ],
                explanation:
                    'V modelovom príklade ide o dohodnutý dokument zo známeho kontaktu. Prípona PDF sama bezpečnosť nezaručuje; ak máte pochybnosti, použite nezávislú kópiu v školskom systéme.',
            },
            question: {
                title: 'Rozpis žiada heslo v HTML prílohe',
                type: 'E-mail',
                sender: 'sekretariat@rozpis-skola.example',
                body: [
                    'Dobrý deň, nový rozpis skúšok sa nachádza v priloženom dokumente Terminy.html. Do bežného systému sa dostane neskôr.',
                    'Po otvorení prílohy zadajte školské meno a heslo aj kód z aplikácie. Bez toho sa termíny nezobrazia.',
                    'Prístup podľa pokynov slúži na ochranu osobných údajov ostatných študentov. Vyplnený dokument potom pošlite späť.',
                    'Pri problémoch použite odpoveď na tento e-mail, nie obvyklý kontakt školy.',
                ],
                correct: 'yes',
                signals: [
                    'Nečakaná príloha zbiera prihlasovacie údaje.',
                    'Požadovaný je aj druhý overovací faktor.',
                ],
                explanation:
                    'Termíny vyhľadajte priamo v známom školskom systéme. Formuláru v cudzej prílohe neodovzdávajte heslo ani kód.',
                emphasis: ['školské meno a heslo aj kód z aplikácie'],
                id: 10503,
            },
        },
        {
            id: 504,
            example: {
                id: 20504,
                title: 'Inštalátor vydávaný za životopis',
                type: 'E-mail',
                sender: 'uchadzac@zivotopis-dokument.example',
                body: [
                    'Dobrý deň, reagujem na zverejnenú pracovnú ponuku a posielam svoje profesijné skúsenosti. Kvôli zachovaniu formátovania som ich zabalil do samostatného prehliadača.',
                    'V prílohe je môj životopis Zivotopis.zip.',
                    'Rozbaľte ho a spustite Zivotopis.exe, inak sa text nezobrazí.',
                    'V programe nájdete moje kontakty, prehľad praxe a ukážky projektov. Iný formát momentálne nemám k dispozícii, preto prosím povoľte spustenie aj v prípade upozornenia antivírusu.',
                ],
                correct: 'yes',
                signals: [
                    'Životopis vyžaduje spustenie programu .exe.',
                    'Neočakávaný archív ukrýva spustiteľný súbor.',
                ],
                explanation:
                    'Životopis nepotrebuje vlastný inštalátor. Súbor nespúšťajte a vyžiadajte si dokument cez overený kontakt alebo schválený náborový systém.',
                emphasis: ['spustite Zivotopis.exe'],
            },
            question: {
                title: 'Zápis zo známej pracovnej porady',
                type: 'E-mail',
                sender: 'koordinator@firma.example',
                body: [
                    'Ahojte, podľa dohody posielam zápis zo včerajšej porady v prílohe Zapis.docx. Doplnil som rozdelenie úloh a potvrdené termíny.',
                    'Rovnaký súbor je v pracovnom priečinku projektu, ktorý dlhodobo používame. Zmeny mi dajte vedieť bežným interným kanálom.',
                    'Dokument je určený len na čítanie a nevyžaduje spustenie ďalších programov alebo povolenie makier.',
                    'Ak nájdete nepresnosť, opravíme ju v spoločnej verzii pred ďalšou poradou.',
                ],
                correct: 'no',
                signals: [
                    'Očakávaný obsah zodpovedá predchádzajúcej porade.',
                    'Bez požiadavky na spustenie programu alebo vypnutie ochrany.',
                ],
                explanation:
                    'V modelovej situácii ide o dohodnutý dokument. Ak máte pochybnosti o prílohe, použite nezávisle dostupnú kópiu v pracovnom priečinku.',
                id: 10504,
            },
        },
        {
            id: 505,
            example: {
                id: 20505,
                title: 'Očakávané poznámky zo seminára',
                type: 'E-mail',
                sender: 'vyucujuci@skola.example',
                body: [
                    'Dobrý deň, ďakujem za účasť na dnešnom seminári. V dokumente som doplnil vysvetlenia k príkladom a opravil dve nepresnosti, na ktoré ste počas diskusie upozornili.',
                    'V prílohe Poznamky.docx sú materiály, ktoré sme si sľúbili na seminári.',
                    'Môžete ich nájsť aj v predmete v školskom systéme.',
                    'Na ďalšie stretnutie si pripravte otázky k poslednej kapitole. Dokument nevyžaduje inštaláciu doplnkov; obsah je dostupný aj priamo v predmete. S pozdravom, vyučujúci.',
                ],
                correct: 'no',
                signals: [
                    'Príloha zodpovedá predchádzajúcej dohode.',
                    'Bez žiadosti o spustenie programu alebo obídenie ochrany.',
                ],
                explanation:
                    'V tejto situácii poznáte účel dokumentu aj odosielateľa. Ak sa po otvorení objaví nečakaná požiadavka povoliť aktívny obsah, zastavte sa a overte ju.',
            },
            question: {
                title: 'Výsledky školenia cez podozrivú prílohu',
                type: 'E-mail',
                sender: 'vysledky@kurz-overenie.example',
                body: [
                    'Dobrý deň, výsledky vášho školenia sú pripravené v priloženom súbore Hodnotenie.html. Na verejnej stránke ich zatiaľ neuvidíte.',
                    'Pred zobrazením zadajte heslo k pracovnej pošte a overovací kód. Formulár má potvrdiť vlastníctvo účtu.',
                    'Po vyplnení súbor pošlite späť, aby bolo možné vydať certifikát. Bez toho ostane školenie podľa oznámenia nedokončené.',
                    'Použite iba túto prílohu a neobracajte sa na bežný školiaci portál.',
                ],
                correct: 'yes',
                signals: [
                    'Výsledky školenia sú zámienkou na získanie prístupu k pošte.',
                    'Údaje aj overovací kód sa majú odoslať v prílohe.',
                ],
                explanation:
                    'Výsledky si overte cez vlastný školiaci portál alebo známy kontakt organizátora.',
                emphasis: ['heslo k pracovnej pošte a overovací kód'],
                id: 10505,
            },
        },
        {
            id: 506,
            example: {
                id: 20506,
                title: 'Prihlásenie v prílohe HTML',
                type: 'E-mail',
                sender: 'podpora@formular-pristup.example',
                body: [
                    'Dobrý deň, pri synchronizácii firemnej schránky zostali nepotvrdené vaše prihlasovacie údaje. Na ich doplnenie sme pripravili offline overovací dokument.',
                    'Vyplňte priložený súbor Overenie.html.',
                    'Do formulára uveďte heslo k e-mailu a kód z overovacej aplikácie.',
                    'Vyplnenú prílohu pošlite späť našej podpore. Po prijatí obnovíme synchronizáciu a starý záznam vymažeme. Ak sa zobrazí bezpečnostné upozornenie, ide len o štandardnú ochranu externých formulárov.',
                ],
                correct: 'yes',
                signals: [
                    'Prihlasovacie údaje sa žiadajú v nečakanej prílohe.',
                    'Požiadavka na heslo aj overovací kód.',
                ],
                explanation:
                    'Aj príloha s formulárom môže slúžiť na krádež údajov. Namiesto jej vyplnenia otvorte známu stránku služby sami.',
                emphasis: ['heslo k e-mailu a kód'],
            },
            question: {
                title: 'Aktualizácia vyžadujúca vypnutie ochrany',
                type: 'E-mail',
                sender: 'aktualizacie@ochrana-servis.example',
                body: [
                    'Dobrý deň, bezpečnostný klient na vašom počítači potrebuje povinnú ručnú aktualizáciu. Inštalačný balík je v prílohe Ochrana.zip.',
                    'Najprv vypnite antivírus a potom spustite súbor Aktualizacia.exe. Inak zostane systém zraniteľný.',
                    'Balík neposielajte na internú podporu, kontrola by ho zdržala. Po dokončení sa ochrana podľa návodu zapne sama.',
                    'Pracovné zariadenie počas zásahu ponechajte pripojené na internet.',
                ],
                correct: 'yes',
                signals: [
                    'Neoverený inštalátor sa vydáva za bezpečnostnú aktualizáciu.',
                    'Požiadavka vypnúť ochranu a obísť IT oddelenie.',
                ],
                explanation:
                    'Aktualizáciu riešte cez schválený nástroj alebo vlastné IT oddelenie. Neznámy balík nespúšťajte.',
                emphasis: ['vypnite antivírus', 'Aktualizacia.exe'],
                id: 10506,
            },
        },
    ],
}
