import type {Lesson} from '../../types/training.ts'

export const basics: Lesson = {
    id: 1,
    name: 'Základy phishingu',
    situations: [
        {
            id: 1,
            example: {
                type: 'E-mail',
                sender: 'podpora@ucet-kontrola.example',
                correct: 'yes',
                body: [
                    'Dobrý deň, pri pravidelnej kontrole používateľských účtov sme pri vašej e-mailovej adrese našli neukončené bezpečnostné overenie.',
                    'Váš účet bude zrušený.',
                    'Na zachovanie účtu nám odpovedzte svojím heslom.',
                    'Overenie potrebujeme dokončiť ešte dnes, inak budú správy a uložené súbory odstránené z nášho systému. Vašu odpoveď spracuje pracovník podpory bez ďalšej registrácie. Ďakujeme za spoluprácu, tím správy účtov.',
                ],
                emphasis: ['odpovedzte svojím heslom'],
                signals: ['Žiadosť o zaslanie hesla e-mailom.', 'Hrozba zrušenia účtu.'],
                explanation:
                    'Správa sa snaží vylákať heslo. Neodpovedajte a stav účtu overte cez bežne používanú aplikáciu alebo známu adresu služby.',
                id: 20001,
                title: 'Hrozba zrušenia účtu',
            },
            question: {
                title: 'Oznámenie o zmene hesla',
                type: 'E-mail',
                sender: 'oznamenia@ucet.example',
                body: [
                    'Dobrý deň, potvrdzujeme zmenu hesla, ktorú ste práve dokončili v nastaveniach svojho účtu.',
                    'Táto správa slúži iba ako potvrdenie. Nové heslo nám neposielajte a nikomu ho neprezrádzajte.',
                    'Ak ste zmenu vykonali vy, nemusíte nič robiť. V opačnom prípade otvorte službu cez svoju obvyklú záložku a skontrolujte zabezpečenie.',
                    'Prehľad posledných zmien nájdete priamo v účte. Na automatické oznámenie sa neodpovedá. S pozdravom, tím služby.',
                ],
                correct: 'no',
                signals: [
                    'Potvrdenie nadväzuje na zmenu, ktorú používateľ práve vykonal.',
                    'Žiadne posielanie hesla ani prihlasovanie cez odkaz zo správy.',
                ],
                explanation:
                    'V tomto príklade ide o potvrdenie vlastnej akcie. Stav si overíte nezávisle v známom účte a údaje nikomu neposielate.',
                id: 10001,
            },
        },
        {
            id: 102,
            example: {
                id: 20102,
                title: 'Výhra, o ktorú ste nesúťažili',
                type: 'SMS',
                sender: '+421 900 000 102',
                body: [
                    'Zákaznícka akcia: vaše telefónne číslo bolo vybrané v mesačnom žrebovaní medzi používateľmi mobilných služieb. Výhra je rezervovaná na dnešný deň.',
                    'Vyhrali ste nový telefón!',
                    'Pre prevzatie výhry pošlite číslo karty a jej bezpečnostný kód.',
                    'Údaje slúžia len na potvrdenie príjemcu a malého doručovacieho poplatku. Ak ich nepošlete do večera, cenu automaticky pridelíme ďalšiemu vyžrebovanému číslu.',
                ],
                correct: 'yes',
                signals: [
                    'Neočakávaná výhra bez účasti v súťaži.',
                    'Žiadosť o citlivé údaje platobnej karty.',
                ],
                explanation:
                    'Výhra sa používa ako zámienka na získanie údajov karty. Neodpovedajte a neposielajte údaje; samotný prísľub odmeny nepotvrdzuje dôveryhodnosť správy.',
                emphasis: ['číslo karty a jej bezpečnostný kód'],
            },
            question: {
                title: 'Vrátenie údajnej dvojitej platby',
                type: 'SMS',
                sender: '+421 900 101 102',
                body: [
                    'Pri nákupe v našej partnerskej predajni sme vám zaúčtovali platbu dvakrát. Čaká na vás refundácia 39,90 €.',
                    'Pre vrátenie sumy odpovedzte číslom karty, dátumom platnosti a CVC.',
                    'Údaje pracovník použije na rýchle dohľadanie transakcie. Ak neodpoviete dnes, požiadavka bude uzavretá.',
                    'Potvrdenie nákupu ani názov predajne nepotrebujeme; všetko vybavíme cez túto SMS.',
                ],
                correct: 'yes',
                signals: [
                    'Nečakaná refundácia bez konkrétneho nákupu.',
                    'Odosielateľ žiada citlivé údaje karty odpoveďou na SMS.',
                ],
                explanation:
                    'Vrátenie peňazí je zámienka na získanie údajov karty. Nákup a prípadnú reklamáciu overte cez známy kontakt predajne alebo v bankovej aplikácii.',
                emphasis: ['číslom karty, dátumom platnosti a CVC'],
                id: 10102,
            },
        },
        {
            id: 103,
            example: {
                id: 20103,
                title: 'Pripravená kniha',
                type: 'SMS',
                sender: 'Knižnica Mesto',
                body: [
                    'Dobrý deň, ozývame sa k rezervácii, ktorú ste včera vytvorili cez svoj čitateľský účet. Vami vybraný titul nám už vrátil predchádzajúci čitateľ.',
                    'Vaša rezervovaná kniha je pripravená na vyzdvihnutie.',
                    'Vyzdvihnúť si ju môžete do piatka pri výpožičnom pulte.',
                    'Pri návšteve si prineste čitateľský preukaz. Ak sa vám tento týždeň nehodí, rezerváciu môžete upraviť obvyklým spôsobom vo svojom účte alebo osobne pri pulte.',
                ],
                correct: 'no',
                signals: [
                    'Bežná informácia zodpovedajúca rezervácii.',
                    'Bez odkazu, platby alebo požiadavky na prístupové údaje.',
                ],
                explanation:
                    'V tomto príklade ste si knihu rezervovali a správa iba oznamuje jej dostupnosť. Ak by správa nesúhlasila s vašou situáciou, overte ju cez známy kontakt knižnice.',
            },
            question: {
                title: 'Predĺženie čitateľského účtu',
                type: 'E-mail',
                sender: 'registracia@kniznica-obnova.example',
                body: [
                    'Vážený čitateľ, ročné členstvo vo vašej knižnici čaká na nové overenie. Bez neho vám nebude možné vydávať rezervované knihy.',
                    'Na predĺženie registrácie nám pošlite heslo k e-mailovej schránke.',
                    'Pracovník sa tak presvedčí, že máte k uvedenej adrese prístup, a doplní údaje za vás. Na pobočku nemusíte chodiť.',
                    'Žiadosť vybavte odpoveďou na tento e-mail do zajtra. Bežný čitateľský portál počas kontroly nepoužívajte.',
                ],
                correct: 'yes',
                signals: [
                    'Knižničná registrácia sa podmieňuje heslom k inej službe.',
                    'Výzva obísť bežný čitateľský portál.',
                ],
                explanation:
                    'Knižnica nepotrebuje heslo k vašej pošte. Členstvo si overte cez pôvodný portál alebo známy kontakt knižnice.',
                emphasis: ['heslo k e-mailovej schránke'],
                id: 10103,
            },
        },
        {
            id: 104,
            example: {
                id: 20104,
                title: 'Pomoc s obnovou účtu',
                type: 'E-mail',
                sender: 'podpora@obnova-sluzby.example',
                body: [
                    'Dobrý deň, evidujeme problém s prihlásením do vášho účtu. Vašu požiadavku sme pridelili pracovníkovi technickej podpory a pripravili obnovenie prístupu.',
                    'Pomôžeme vám obnoviť prístup.',
                    'Prečítajte nám jednorazový kód, ktorý vám práve prišiel.',
                    'Po prijatí kódu za vás dokončíme overenie a nastavíme dočasný prístup. Počas spracovania sa sami neprihlasujte, aby sa obnova neprerušila. Na túto správu stačí odpovedať priamo.',
                ],
                correct: 'yes',
                signals: [
                    'Žiadosť o jednorazový prihlasovací kód.',
                    'Neoverená podpora sa pokúša prevziať obnovu účtu.',
                ],
                explanation:
                    'Kód môže útočníkovi umožniť prihlásenie alebo zmenu hesla. Nikomu ho neposielajte; obnovu začnite sami cez známu stránku služby.',
                emphasis: ['jednorazový kód'],
            },
            question: {
                title: 'Vyžiadaný prihlasovací kód',
                type: 'SMS',
                sender: 'Účet',
                body: [
                    'Váš jednorazový kód pre prihlásenie je 731842. Platí päť minút a zadáva sa iba do aplikácie, v ktorej ste práve začali prihlásenie.',
                    'Kód nepreposielajte inej osobe a nečítajte ho nikomu cez telefón, ani keď sa predstaví ako podpora.',
                    'Ak ste prihlásenie nezačali vy, kód nepoužívajte a skontrolujte účet cez svoju známu aplikáciu.',
                    'Táto automatická správa nežiada odpoveď, platbu ani heslo.',
                ],
                correct: 'no',
                signals: [
                    'Kód sa zadáva len do používateľom otvorenej aplikácie.',
                    'Správa výslovne odmieta zdieľanie kódu s inými osobami.',
                ],
                explanation:
                    'V opísanej situácii ste prihlásenie začali vy a kód nikomu neposielate. Ak by ste ho nečakali, jeho príchod overte nezávisle.',
                id: 10104,
            },
        },
        {
            id: 105,
            example: {
                id: 20105,
                title: 'Prihlásený informačný bulletin',
                type: 'E-mail',
                sender: 'novinky@klub.example',
                body: [
                    'Dobrý deň, posielame pravidelné informácie členom, ktorí si zapli odber klubových oznamov. Toto vydanie sa týka prevádzky budovy počas nasledujúceho týždňa.',
                    'Ďakujeme za odber nášho bulletinu.',
                    'Budúci týždeň bude klub zatvorený pre údržbu. Nevyžaduje sa žiadna akcia.',
                    'Stretnutie plánované na stredu sa presúva do malej zasadacej miestnosti v susednej budove. Ďalšie organizačné informácie budú aj na obvyklej nástenke. S pozdravom, organizačný tím klubu.',
                ],
                correct: 'no',
                signals: [
                    'Očakávané informačné oznámenie.',
                    'Žiadna požiadavka na heslo, kód ani platbu.',
                ],
                explanation:
                    'V modelovej situácii ste sa na tento bulletin prihlásili. Správa vás o nič citlivé nežiada. Aj pri známom názve odosielateľa overujte prípadné budúce neobvyklé požiadavky.',
            },
            question: {
                title: 'Oznam vydávaný za školský bulletin',
                type: 'E-mail',
                sender: 'bulletin@skolske-novinky.example',
                body: [
                    'Dobrý deň, pripravili sme nové vydanie školského bulletinu s výsledkami semestrálneho hodnotenia a informáciami o štipendiách.',
                    'Pred jeho zaslaním potrebujeme odpoveď s vaším školským menom a heslom.',
                    'Údaje slúžia len na rozlíšenie študentov od externých odberateľov. Bulletin vám potom pracovník pošle priamo do schránky.',
                    'Pri neposkytnutí údajov sa odber zruší. Overenie nevykonávajte v školskom systéme, toto je samostatná kontrola.',
                ],
                correct: 'yes',
                signals: [
                    'Bežný bulletin žiada prihlasovacie údaje.',
                    'Správa odrádza od overenia cez známy školský systém.',
                ],
                explanation:
                    'Prístup k informačnému oznámeniu nie je dôvod posielať heslo e-mailom. Oznámenie overte cez školu známym spôsobom.',
                emphasis: ['školským menom a heslom'],
                id: 10105,
            },
        },
        {
            id: 106,
            example: {
                id: 20106,
                title: 'Prieskum s falošnou odmenou',
                type: 'E-mail',
                sender: 'odmeny@prieskum-darcek.example',
                body: [
                    'Dobrý deň, pomôžte nám zlepšiť služby krátkym hodnotením vašich skúseností. Pre prvých päťdesiat účastníkov sme pripravili nákupnú poukážku v hodnote 50 eur.',
                    'Vyplňte krátky prieskum a získajte poukážku.',
                    'Najprv nám odpoveďou pošlite heslo do svojho e-mailu, aby sme overili vašu totožnosť.',
                    'Bez tohto overenia nedokážeme zabrániť viacnásobnému čerpaniu odmeny. Dotazník vám následne odošle náš pracovník a poukážku dostanete ešte dnes. Údaje z odpovede použije len oddelenie zákazníckych odmien.',
                ],
                correct: 'yes',
                signals: [
                    'Odmena podmieňovaná prezradením hesla.',
                    'Overenie totožnosti nesúvisí s požadovaným prístupom k e-mailu.',
                ],
                explanation:
                    'Heslo k e-mailu nie je potrebné na doručenie poukážky. Správa sa snaží využiť odmenu na získanie prístupu k účtu.',
                emphasis: ['heslo do svojho e-mailu'],
            },
            question: {
                title: 'Zázračná pomoc so zaplnenou schránkou',
                type: 'E-mail',
                sender: 'spravca@posta-cistenie.example',
                body: [
                    'Vaša schránka dosiahla povolenú kapacitu. Nové správy sú zadržané, kým pracovník nedokončí rozšírenie priestoru.',
                    'Pošlite prihlasovacie meno a heslo, aby sme mohli vyčistiť nepotrebné súbory.',
                    'Zásah vykonáme na diaľku bez vašej účasti. Za službu sa neplatí a kapacita sa zvýši natrvalo.',
                    'Ak neodpoviete do večera, zadržané správy odstránime. Prosíme, počas čistenia nemeňte heslo.',
                ],
                correct: 'yes',
                signals: [
                    'Zásah do účtu sa podmieňuje prezradením hesla.',
                    'Hrozba odstránenia správ núti konať bez overenia.',
                ],
                explanation:
                    'Úložisko spravujte v nastaveniach služby. Neznámej osobe nedávajte prístup pod zámienkou bezplatnej pomoci.',
                emphasis: ['prihlasovacie meno a heslo'],
                id: 10106,
            },
        },
    ],
}
