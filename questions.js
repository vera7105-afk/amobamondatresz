const wordData = {
    "Tárgyas": [
        "könyvet olvas", "kávét iszik", "levelet ír", "autót vezet", "almát eszik", "zenét hallgat", "filmet néz", "ajtót nyit", "ruhát mos", "fát ültet", "várat épít", "vacsorát főz", "képet fest", "kulcsot keres", "verset tanul", "ebédet főz", "autót mos", "képet rajzol", "tájat néz", "havat lapátol", "kiflit süt", "kenyeret eszik", "várat támad", "könyvet ír", "rádiót hallgat", "filmet készít", "leckét másol", "házat épít", "rendet rak"
    ],
    "Helyhatározós": [
        "boltból jön", "iskolába megy", "erdőben sétál", "asztalra tesz", "széken ül", "kertből indul", "moziba siet", "falun él", "hegyre mászik", "ágyban fekszik", "városba utazik", "polcról levesz", "vízbe ugrik", "otthon marad", "padon pihen", "Pápára utazik", "gondolatban felépítette", "álmában látta", "padról leesett", "Budapestig utazik", "Győrből jön", "lépcsőn szalad", "ablakban fekszik", "kulacsból iszik", "Döbröntéig sétál", "mocsárban jár", "könyvben látta"
    ],
    "Időhatározós": [
        "reggel ébred", "órákig vár", "hétfőn találkozik", "télen síel", "este vacsorázik", "délben ebédel", "tegnap érkezett", "holnap indul", "éjszaka dolgozik", "tavaszig marad", "délután alszik", "napok óta keres", "karácsonykor ünnepel", "hamarosan befejezi", "éjfélkor koccan", "5 órakor találkoznak", "kedden játszik", "szerdán láttam", "éjjel olvastam", "az órán mondtam", "csütörtökön indulunk", "pénteken érkezünk", "3 órára érkezik", "10 óráig elkészül", "5 óráig készítettem"
    ],
    "Számhatározós": [
        "kétszer szól", "ötször próbálja", "sokszor látogat", "egyszer találkozik", "tízszer fordult", "hétszer kopogott", "háromszor kopog", "ritkán beszél", "néha eljön", "többször kérdez", "ezerszer mondja", "százért veszi", "párszor segít", "naponta gyakorol", "évente utazik", "ritkán találkoznak", "gyakran játszik", "ötször láttam", "háromszor olvastam", "ezerszer mondtam"
    ],
    "Eszközhatározós": [
        "kalapáccsal beveri", "vonattal utazik", "késsel vágja", "mamával sütteti", "kulccsal nyitja", "bankkártyával fizet", "telefonnal fényképez", "futárral hozatja", "testvérével takaríttatja ki", "seprűvel takarít", "ecsettel fest", "kanállal eszik", "számítógéppel dolgozik", "mikroszkóppal vizsgálja", "fésűvel fésülködik", "ragasztóval rögzíti", "vonalzóval húzza meg", "Petivel készítteti el", "távirányítóval kapcsolja be", "mikróval melegíti", "repülővel érkezett", "porszívóval porszívózik", "fűrésszel vág", "ásóval ás", "távcsővel figyeli", "hajóval szeli át", "biciklivel jár", "tűvel varr", "szivaccsal törli le", "lakattal zárja le"
    ],
    "Társhatározós": [
        "a barátjával sétál", "az osztálytársaival tanul", "a testvérével játszik", "a szüleivel nyaral", "a kutyájával fut", "a nagymamájával süt", "a szomszéddal kertészkedik", "a csapattársaival edz", "a diáktársaival ebédel", "a vendégekkel vacsorázik", "az unokatestvérével társasozik", "a haverokkal gördeszkázik", "a macskájával alszik", "a nagypapával horgászik", "a nővérével vásárol", "a barátnőjével nevet", "a zenekarral lép fel", "a lakással árulják", "a kistestvérével rajzol", "a családdal ünnepel", "a rokonokkal együtt énekel", "a kórustagokkal próbál", "a turistákkal várakozik", "a nagybátyjával szereli", "a csoportjával kirándul", "az idegenvezetővel tart", "a barátaival biciklizik", "az öccsével focizik", "a bátyjával szurkol", "a kiskutyával sétál"
    ],
    "Módhatározós": [
        "gyorsan fut", "hangosan énekel", "szépen rajzol", "ügyesen mászik", "halkan beszél", "magyarul olvas", "váratlanul toppant be", "örömmel segít", "titokban találkoztak", "pontosan érkezett", "nehezen érti meg", "könnyen megtanulta", "hibátlanul megoldotta", "lassan sétál", "durván válaszolt", "kedvesen mosolyog", "folyékonyan beszél", "figyelmesen hallgat", "alaposan megvizsgálja", "óvatosan lépked", "hirtelen megállt", "lelkesen tapsol", "komolyan gondolja", "fejből tudja", "szó szerint idézi", "csúnyán ír", "barátságosan köszönt", "lépésben halad", "véletlenül leejtette", "ingyen kapta"
    ],
    "Állapothatározós": [
        "betegen fekszik", "éhesen ébredt", "fáradtan érkezett", "mezítláb szaladgál", "pizsamában reggelizik", "ülve utazik", "állva hallgatta", "egyedül sétál", "kimerülten rogyott le", "élve fogták el", "vizesen jött ki", "sértetlenül megúszta", "darabokban hever", "üresen áll", "nyitva felejtette", "becsukva tartja", "tisztán tette el", "piszkosan hozta", "betakarózva alszik", "józanul vezet", "csalódottan távozott", "fedetlenül hagyta", "felöltözve feküdt le", "kócosan lépett ki", "éberen őrködik", "holtan esett össze", "megkötözve feküdt", "kibontva adta át", "félkészen adta be", "szárazon vette ki"
    ],
    "Okhatározós": [
        "betegség miatt hiányzik", "örömében felkiáltott", "időhiány miatt elmaradt", "fáradtságtól elaludt", "szégyenében elpirult", "a hidegtől reszket", "az idő miatt késik", "kíváncsiságból kérdezte", "ijedtében hátraugrott", "bánatában sírt", "tiszteletből felállt", "szabadság miatt zárva", "dühében csapott", "a szárazság miatt kiszáradt", "félelmében elmenekült", "irigységből cselekedett", "a hóesés miatt lezárták", "büszkeségből nem kérte", "a hőségtől megizzadt", "a huzat miatt becsapódott", "az eső miatt elmarad", "a vihar miatt zárva", "a hideg miatt vacog", "figyelmetlenségből elesett", "lustaságból nem tanult", "barátságból segített", "tévedésből mondta", "ünnep miatt zárva", "udvariasságból mosolygott", "a zaj miatt felébredt"
    ],
    "Célhatározós": [
        "a vizsgára tanul", "orvosért szaladt", "fagylaltra gyűjtöget", "a békéért küzdenek", "kirándulásra csomagol", "az aranyéremért futott", "pihenni elutazott", "segítségért kiáltott", "vízért indult", "a jövőjéért dolgozik", "a túlélésért küzdött", "vacsorára megterített", "a sikerért dolgozott", "tejért ugrott le", "biztonság végett bezárta", "elismerésért hajtott", "ajándékért ment", "dicsőségért versenyeztek", "továbbtanulás céljából felköltözött", "harcoltak a várért", "elment kenyérért", "küzd a győzelemért", "dolgozik a családjáért", "küzd a sikerért", "gyakorol a versenyre", "ír a pályázatra", "gyűjt az utazásra", "spórol a telefonra", "kiállt az igazságért", "harcol a szabadságért"
    ],
    "Minőségjelzős": [
        "okos diák", "furfangos libapásztor", "kegyetlen földesúr", "bátor hős", "hatalmas malomkő", "apró kavics", "utolsó pad", "hátsó udvar", "bal oldali ajtó", "magas hegy", "hosszú út", "szűk utca", "előző óra", "érdekes történet", "nehéz feladat", "repülő tányér", "sötét erdő", "szép dallam", "vidám osztály", "tiszta füzet", "piros toll", "fa asztal", "törött ablak", "gyönyörű táj", "széles folyó", "rongyos ruha", "bőr táska", "friss kenyér", "hideg tél", "felső polc"
    ],
    "Mennyiségjelzős": [
        "három füzet", "tizenöt diák", "száz oldal", "ezer forint", "két gól", "harminc perc", "nyolc óra", "húsz kilométer", "hat alma", "ötven pont", "fél torta", "negyed pizza", "másfél liter", "tucatnyi tojás", "számtalan csillag", "sok feladat", "kevés idő", "néhány barát", "rengeteg ember", "több könyv", "első hely", "hetedik osztály", "második esély", "ötödik feladat", "nyolcadik sor", "utolsó pad", "huszadik század", "századik gól", "egy kevés víz", "minden ember"
    ],
    "Birtokos jelzős": [
        "az iskola udvara", "a fiú könyve", "Toldi fegyvere", "Lúdas Matyi lúdja", "a fának az ága", "a kutyának a játékai", "a hegy csúcsa", "Döbrögi uram büntetése", "az erdő csendje", "a király palotája", "a tenger hulláma", "a lány testvére", "a barátomnak a biciklije", "a szomszéd macskája", "a könyv borítója", "a számítógép billentyűzete", "az apukámnak az autója", "a virág illata", "a ház teteje", "az ablak üvege", "a diákok füzetei", "a nyár melege", "a film dallama", "az ajtónak a kilincse", "az aranyérem csillogása", "a szülők kérése", "a testvéremnek a szobája", "a város utcái", "Arany János verse", "a ceruza hegye"
    ],
    "Értelmező jelzős": [
        "barátomnak, Péternek", "ceruzával, pirossal", "Toldit, a lovagot", "könyvet, egy izgalmasat", "Döbrögitől, a földesúrtól", "a bizonyítványomat, a félévit", "ötösöket, hármat", "a padtársamról, Annáról", "ruhában, az ünneplőben", "Lúdas Matyinak, a libapásztornak", "egy kutyát, feketét", "a tanár úrral, a matektanárral", "a dolgozatot, a tegnapit", "feladatot, sokat", "az asztalon, a másikon"
    ],
    "Részeshatározós": [
        "a barátjának adja", "az osztálytársának segít", "a tanárnak mondja", "a testvérének veszi", "a meséknek hisz", "a nagymamájának ír", "a szüleinek megmutatja", "a vendégnek hozza", "a pénztárosnak fizet", "a barátnőjének válaszol", "a győztesnek gratulál", "az orvosnak panaszkodik", "a segítőnek megköszöni", "a lánynak bókol", "a szomszédnak integet", "az apukájának telefonál", "az edzőnek üzen", "a csapatnak szurkol", "az egészségnek árt", "a diákoknak hasznos", "a családnak fontos", "a közönségnek tetszik", "a testvérének megbocsát", "a szabályoknak engedelmeskedik", "a kutyának dobja", "a növényeknek jót tesz", "a fiúnak nehéz", "az ajándéknak örül", "a vendégeknek főz", "a rászorulóknak adakozik"
    ],
    "Állandó határozós": [
        "a barátjában bízik", "a nyárra emlékszik", "a feladatra gondol", "a viccen nevet", "a pihenésre vágyik", "a filmről beszélget", "a sötéttől fél", "az anyukájára hasonlít", "a csodákban hisz", "a testvérére haragszik", "a szabályokhoz ragaszkodik", "az időjárástól függ", "az eredményben csalódott", "a csapatra büszke", "a támogatásra számít", "a problémával foglalkozik", "a versenyről lemond", "a számítógépekhez ért", "a válaszon csodálkozik", "a vitába beleszól"
    ]
};

// Generáljuk a kérdéseket dinamikusan a szógyűjteményből
const questionBank = [];
const categories = Object.keys(wordData);

categories.forEach(correctCategory => {
    wordData[correctCategory].forEach(word => {
        // Válasszunk 3 másik véletlenszerű kategóriát a hibás válaszokhoz
        let wrongCategories = categories.filter(c => c !== correctCategory);
        wrongCategories = wrongCategories.sort(() => 0.5 - Math.random()).slice(0, 3);
        
        let options = [correctCategory, ...wrongCategories];
        
        // Keverjük meg az opciókat
        options = options.sort(() => 0.5 - Math.random());
        
        let correctIndex = options.indexOf(correctCategory);
        
        questionBank.push({
            question: `Milyen mondatrész?\n\n"${word}"`,
            options: options,
            correctIndex: correctIndex
        });
    });
});
