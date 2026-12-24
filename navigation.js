// Klikací obsah (Průvodce rozborem) a odkazy zpět na obsah pro hlavní rozbor.

const CHAPTERS = [
  {
    id: "kap-karma",
    marker: '<section class="karmic-print-page',
    title: "Karmický ocas"
  },
  {
    id: "kap-vlastnosti",
    marker: '<div class="energy-item programs-card personal-section-card',
    linkAfter: "</h2>",
    title: "Osobní vlastnosti"
  },
  {
    id: "kap-talenty",
    marker: '<section class="talents-print-page',
    title: "Vaše talenty"
  },
  {
    id: "kap-scenar",
    marker: '<section class="life-scenario-print-page',
    title: "Životní scénář"
  },
  {
    id: "kap-programy",
    marker: '<section class="programs-main-title-page',
    title: "Programy ve Vaší matici"
  },
  {
    id: "kap-sexualita",
    marker: '<section class="sexuality-main-title-page',
    title: "Program sexuality"
  },
  {
    id: "kap-poslani",
    marker: '<section class="purpose-print-page',
    title: "Vaše poslání"
  },
  {
    id: "kap-financni-kanal",
    marker: '<section class="financial-print-page',
    title: "Finanční kanál"
  },
  {
    id: "kap-financni-tok",
    marker: '<section class="financial-flow-print-page',
    title: "Finanční tok"
  },
  {
    id: "kap-vztahovy-kanal",
    marker: '<section class="relationship-print-page',
    title: "Vztahový kanál"
  },
  {
    id: "kap-partner",
    marker: '<section class="ideal-partner-print-page',
    title: "Ideální partner"
  },
  {
    id: "kap-pruvodce",
    marker: '<section class="life-guide-print-page',
    title: "Průvodce životem"
  },
  {
    id: "kap-obdobi",
    marker: '<section class="period-forecast-print-page',
    title: "Životní období a prognóza"
  },
  {
    id: "kap-zdravi",
    marker: '<section class="health-print-page',
    title: "Zdraví"
  }
];

const INTROS = {
  "kap-karma": [
    "V této části se podíváme na Váš karmický ocas. Jsou to tři energie, které v matici ukazují zkušenost, kterou si Vaše duše přinesla z minulých vtělení. Často je to něco, co jsme tehdy nedokončili nebo co jsme prožili velmi bolestně, a proto se nám to v tomto životě vrací, dokud to nepochopíme a nezpracujeme.",
    "Nejdřív si přečtěte, co znamená každá energie zvlášť, a potom celý příběh. Samozřejmě nemusíte všechno poznat doslova, nikdo si nepamatuje, kým byl v minulém životě. Spíš si všímejte, jestli se Vám v rodině, ve vztazích nebo v práci neopakují podobné situace a pocity. Pokud ano, právě tady je Váš úkol na tento život. Karma ukazuje lekci, kterou se máme naučit, a jakmile ji člověk začne vědomě prožívat jinak, podobné situace se postupně přestanou opakovat.",
    "Například karmický ocas Rebel. Člověk by čekal, že bude celý život bojovat s rodiči a porušovat pravidla. Může to ale být i úplně naopak: velmi potlačené dítě, které má s rodiči na první pohled dobrý vztah, ale svoje přání neustále odkládá na později a snaží se přizpůsobit, jen aby rodiče nerozesmutnilo. Vzpoura je tam pořád, jen je schovaná uvnitř."
  ],
  "kap-vlastnosti": [
    "Tady najdete, jak působíte na lidi, jak komunikujete, když jste ve své síle, a jaké vlastnosti v sobě nesete. U každé energie popisuji, jak se projevuje v plusu a jak v mínusu, protože každá energie má obě strany a každý z nás se někdy dostane do mínusu.",
    "Při čtení k sobě buďte upřímní. Většina lidí se pozná v obou popisech a je to úplně normální. Všímejte si hlavně toho, ve kterém stavu se poznáváte častěji a v jakých situacích Vás to do mínusu stáhne, například po hádce, když jste unavení nebo když se musíte přizpůsobovat jiným. Když si toho začnete včas všímat, budete se do plusu vracet mnohem rychleji a začne se Vám lehčeji žít i ve všech ostatních oblastech.",
    "Představte si, že je u Vás napsané, že v mínusu bývá člověk výbušný a hlučný. U Vás se to přitom může projevovat úplně tiše: navenek jste klidní, nikomu nic neřeknete a všechno v sobě dusíte, dokud to jednou nevybuchne nebo se to neprojeví únavou. I tohle je pořád ta samá energie, u Vás si jen našla jinou cestu ven."
  ],
  "kap-talenty": [
    "Talenty jsou schopnosti, se kterými jste přišli na svět. Problém je v tom, že je u sebe často vůbec nevidíme, protože nám jdou snadno a připadají nám samozřejmé. Myslíme si, že tohle umí každý, a přitom nás to od ostatních odlišuje nejvíc.",
    "Když budete tuto část číst, zkuste si vzpomenout, za co Vás lidé chválí, s čím za Vámi chodí pro radu nebo co Vás bavilo už jako dítě. Velmi často se to s popisem talentů shoduje. Potom si vyberte jeden talent a dejte mu ve svém životě víc prostoru, v práci, v koníčku nebo třeba ve vztazích. Když talent používáte, vrací Vám energii. Pokud ho dlouho necháváte ležet ladem, síla, která v něm je, se může začít projevovat jinde, a ne vždy dobře.",
    "Vezměte si třeba talent mluvit a vést lidi. Můžete být člověk, který se před publikem stydí a na pódium by nikdy nešel, a přesto Vám lidé v soukromí svěřují svoje tajemství a chodí si k Vám pro radu. Talent tam je, jen se zatím projevuje v menším měřítku nebo jste ho ještě nepustili ven."
  ],
  "kap-scenar": [
    "Životní scénář ukazuje, podle čeho se Váš život může odvíjet, když jedete na autopilota a nepřemýšlíte o tom, proč děláte to, co děláte. Je to vzorec, který si člověk nese většinou z dětství a z rodiny, a často ho vůbec nevnímá, protože mu připadá jako normální běh života.",
    "Nejdřív si projděte signály a označte si ty, které znáte ze svého života. Čím víc jich sedí, tím silněji u Vás scénář působí. Nelekejte se toho, scénář má v matici každý. Potom si přečtěte novou strategii, to je Vaše cesta ven. Stačí si z ní vybrat jednu věc a začít ji vědomě dělat přesně v těch situacích, kdy cítíte, že se zase opakuje to staré.",
    "Když je ve scénáři napsané, že člověk utíká z domova a bojuje s rodinou, u Vás to může vypadat úplně jinak. Třeba jste z domova nikdy pořádně neodešli, žijete blízko rodičů a všechno děláte podle nich. Je to pořád stejné téma, jen místo útěku u Vás vzniklo úplné splynutí s rodinou."
  ],
  "kap-programy": [
    "Programy jsou vzorce, které se v životě opakují, často už od dětství, a které člověk sám u sebe většinou nevidí. Každý program se skládá z několika energií v matici a ukazuje konkrétní téma, například peníze, vztahy, sebehodnotu nebo to, jak se projevujete mezi lidmi.",
    "Programů může být v matici hodně a neznamená to, že se všechny projevují stejně silně. Některé už jste možná dávno zpracovali a některé Vás naopak provázejí každý den. Proto doporučuji vzít si papír a u každého programu si napsat číslo od 1 do 10 podle toho, jak moc ho ve svém životě cítíte. Začněte těmi s nejvyšším číslem a u nich si pozorně přečtěte doporučení, protože právě tam je napsané, co s programem dělat.",
    "Třeba program, který mluví o skrývání pravdy. Možná si řeknete, že přece nikdy nelžete. Přitom se program může projevovat tak, že o sobě mlčíte, nikomu neukážete, jak Vám opravdu je, a na otázku, jak se máte, vždycky odpovíte, že dobře. I tohle patří ke skrývání pravdy, i když přitom nikomu nelžete."
  ],
  "kap-sexualita": [
    "Program sexuality ukazuje, jak se Vaše energie projevuje v blízkosti, v těle, v touze a v intimitě. Je to velmi osobní téma, proto doporučuji číst tuto část v klidu a jen pro sebe.",
    "Může se stát, že se Vás něco dotkne nebo Vám bude nepříjemné to číst. To je v pořádku, většinou se nás nejvíc dotýká právě to, co je pro nás teď aktuální. Všímejte si hlavně negativních projevů a zkuste je poznat ve svých vztazích, i v těch minulých. Intimita se podle mě velmi rychle mění, když člověk začne mluvit o svých potřebách nahlas, nejdřív sám se sebou a potom i ve vztahu.",
    "Program může popisovat velkou vášeň a touhu, a u Vás se přitom projevuje nezájmem, únavou nebo tím, že intimitu odkládáte a vyhýbáte se jí. Velmi často je to stejná energie, která se jen zablokovala, protože pro ni ve vztahu nebo v životě nebylo místo."
  ],
  "kap-poslani": [
    "V této části se podíváme na to, proč jste tady a co můžete dát sobě i lidem kolem sebe. Poslání má v matici několik úrovní a každá ukazuje jinou část Vaší cesty, od toho, co se má naučit Vaše duše, až po to, co přinášíte lidem tady na Zemi, nejčastěji přes svou práci a profesi.",
    "Poslání se odkrývá postupně během celého života, takže je úplně v pořádku, když se v něm dnes poznáte jen zčásti. Zkuste si upřímně odpovědět, kde už podle svého poslání žijete a kde od něj spíš utíkáte, třeba kvůli strachu, penězům nebo očekávání druhých. K této části se vracejte, s každým dalším rokem v ní budete nacházet víc.",
    "Možná si u svého poslání přečtete, že je o vedení lidí ve velkém měřítku, a řeknete si, že nic takového neděláte a pracujete úplně jinde. Přitom můžete být ten, kdo v rodině nebo v práci všechno organizuje a koho se všichni ptají, co dál. Poslání se často nejdřív projeví v malém a teprve potom roste."
  ],
  "kap-financni-kanal": [
    "Finanční kanál ukazuje, jakou cestou k Vám přicházejí peníze, v jakých oblastech se Vám nejlépe daří vydělávat a co pro to potřebujete ve svém životě nastavit. Každý má v matici svůj vlastní způsob, jak peníze přitahovat, a velmi často se stává, že člověk celý život vydělává způsobem, který mu vůbec nesedí, a potom se diví, proč peníze nepřicházejí nebo hned zase odcházejí.",
    "Čtěte tuto část jako mapu. Všímejte si hlavně rad, ve kterých se poznáváte nebo které Vám něco připomenou. Potom si vyberte jednu oblast, která Vám dává největší smysl, a udělejte v ní ještě tento měsíc jeden konkrétní krok. Peníze se podle mě začnou hýbat ve chvíli, kdy začnete jednat.",
    "Stává se, že je napsané, že Vám peníze přicházejí přes lidi a komunikaci, a Vy přitom pracujete sami u počítače a skoro s nikým nemluvíte. Může to znamenat, že tento kanál zatím nevyužíváte, a proto peníze přicházejí těžko. Nebo ho už využíváte, jen jinak, třeba přes sociální sítě nebo přes doporučení."
  ],
  "kap-financni-tok": [
    "Finanční tok ukazuje, co Vašim penězům pomáhá a co je naopak blokuje. Najdete tu postoje, emoce a návyky, které tok peněz zhoršují, a také to, co ho otevírá.",
    "Seznam toho, co finanční tok zhoršuje, čtěte upřímně a bez výčitek. Skoro každý se v něm v něčem pozná, a je to vlastně dobře, protože teď přesně víte, kde se Vám peníze zastavují. Označte si dvě nebo tři věci, které u sebe vidíte nejvíc, a celý měsíc je pozorujte. Velmi často stačí změnit jeden návyk nebo jeden postoj k penězům a celý tok se začne uvolňovat.",
    "V seznamu se možná píše o plýtvání a utrácení, a Vy naopak šetříte každou korunu. I přehnané šetření a strach utratit tok peněz blokují. Peníze potřebují pohyb, a když je člověk drží ze strachu, tok se zastaví úplně stejně."
  ],
  "kap-vztahovy-kanal": [
    "Vztahový kanál ukazuje, jaký člověk je pro Vás ve vztahu přirozený, jaké vztahy Vám dávají oporu a co je pro Vás ve vztahu nejdůležitější. Vztahy podle mě ovlivňujeme v první řadě sami sebou, svým vnitřním světem, a člověk vedle nás je do určité míry naším zrcadlem.",
    "Proto tuto část čtěte dvakrát. Poprvé jako popis člověka, který k Vám sedí, a podruhé jako zrcadlo toho, co do vztahu přinášíte Vy sami. Potom si to porovnejte se svými dosavadními vztahy. Pokud se v nich opakují stejné potíže, je to téma, na kterém je dobré začít pracovat nejdřív u sebe, a teprve potom řešit toho druhého.",
    "Může se stát, že je popsaný klidný, rodinný a spolehlivý člověk, a Vás celý život přitahují nestálí a nedostupní lidé. Může to ukazovat, že zatím volíte podle starých zranění a ten pravý člověk na Vás teprve čeká, až budete připraveni pustit ho k sobě."
  ],
  "kap-partner": [
    "Tady najdete, jak se člověk, který se k Vám ideálně hodí, projevuje v plusu a jak v mínusu. I ten nejlepší má obě strany, stejně jako my, a popis v mínusu Vám ukazuje, co se ve vztahu může dít, když jeden z Vás vypadne ze své síly.",
    "Při čtení si všímejte, které vlastnosti Vás na lidech přitahují a které Vás naopak zraňují. Často zjistíte, že Vás přitahují lidé, kteří Vám ukazují přesně Vaše citlivá místa. Díky tomu dokážete správného člověka rozpoznat dřív a zároveň lépe porozumíte tomu, kdo už vedle Vás je.",
    "V plusu tam může být popsaný velkorysý a štědrý člověk, a Vy jste přitom zažili spíš vztahy, ve kterých se všechno točilo kolem peněz a kontroly. Je to stejná energie v mínusu. Hodně záleží i na tom, v jakém stavu jste tehdy byli Vy sami, protože podle toho si člověka vedle sebe vybíráme."
  ],
  "kap-pruvodce": [
    "V Průvodci životem najdete rady, které z Vaší matice vyplývají pro každodenní život: jak se rozhodovat, o co pečovat a čemu se raději vyhnout. Je to takové shrnutí celé matice v praktickém jazyce.",
    "Pokud chcete rychle vědět, na co se zaměřit, klidně si tuto část přečtěte jako první. Potom si z ní vypište tři věty, které Vás nejvíc oslovily, a dejte si je někam, kde je budete vidět každý den, třeba do telefonu nebo na zrcadlo. Takové malé připomínky podle mě fungují mnohem lépe, než když si člověk jednou přečte dlouhý text a za týden na něj zapomene.",
    "Když Vám průvodce radí víc odpočívat a zpomalit, můžete mít pocit, že odpočíváte dost. Možná ale u Vás odpočinek vypadá spíš jako únik, třeba do telefonu nebo do seriálů, a tělo se přitom vůbec nezregeneruje. Zkuste si každou radu převést do svého vlastního života."
  ],
  "kap-obdobi": [
    "V této části najdete energie, které Vás provázejí ve třech nejbližších obdobích života. U každého období je uvedený věk, ve kterém začíná, a energie, které v něm působí. Hned na začátku Vám řeknu, že v matici nevěštíme. Energie ukazují, jaké možnosti a výzvy období přináší, a jak ho prožijete, záleží na Vás a na Vašich volbách.",
    "Nejdřív si najděte období, ve kterém právě jste, a přečtěte si ho jako první. Potom si projděte to následující, abyste věděli, co Vás čeká. U každého období si zapište, na co se zaměřit a na co si dát pozor. Když víte předem, jaká energie přichází, můžete ji využít vědomě a nenechat se jí jen tak vláčet.",
    "Období může být popsané jako čas velkých změn, a u Vás se navenek vůbec nic neděje. Změna přitom může probíhat uvnitř, v tom, jak přemýšlíte, co chcete a co už dál nesnesete. Navenek se potom projeví třeba až o rok později."
  ],
  "kap-zdravi": [
    "Zdraví v matici rozebíráme podle sedmi čaker. U každé čakry najdete části těla, které k ní patří, možné zdravotní potíže, jejich příčiny a osobní doporučení, a na konci celkové energetické pole. Hned řeknu, že tato část nikdy nenahrazuje lékaře. Pokud Vás něco opravdu fyzicky trápí, vždy jděte nejdřív k lékaři.",
    "Matice ukazuje spíš to, kde může Vaše tělo reagovat na vnitřní napětí, na potlačené emoce nebo na dlouhodobý stres. Při čtení si všímejte hlavně oblastí, kde se popis potkává s tím, co opravdu cítíte. U nich si pozorně přečtěte osobní doporučení a začněte právě jimi.",
    "U některé čakry třeba najdete potíže s krkem a hlasem, a Vás nic takového netrápí. Energie se může projevovat jinak, třeba tím, že těžko říkáte, co si myslíte, nebo spolknete každou křivdu. Tělo to zatím unese, ale téma u Vás přesto je."
  ]
};

const KARMA_EXAMPLES = {
  "6-20-14": [
    "Obětovaná duše",
    "Navenek Vám může jít všechno lehce, lidé Vám pomáhají, dveře se otevírají a okolí si myslí, že máte v životě prostě štěstí. Doma potom sedíte a nerozumíte tomu, proč Vás to netěší tak, jak by mělo. Právě tenhle tichý pocit, že něco není dořešené, je místo, kam je u této karmy potřeba se podívat."
  ],
  "21-4-10": [
    "Potlačená duše",
    "Možná se znáte z toho, že stačí jedna drobná poznámka a hned se bráníte, protože Vám přece nikdo nebude říkat, co máte dělat. Okolí v tom vidí tvrdou povahu. Já v tom vidím starou bolest člověka, kterého kdysi někdo velmi silně omezoval a který už to podruhé nechce zažít."
  ],
  "15-20-5": [
    "Rebel",
    "Rebel může být i velmi potlačené dítě, které má s rodiči na první pohled dobrý vztah, a přitom svoje přání neustále odkládá na později, jen aby rodiče nerozesmutnilo. Dospělý člověk potom třeba volá mamince každý den, na všechno kývne a uvnitř se vzteká. Vzpoura tam je pořád, jen o ní doma nikdo neví."
  ],
  "18-9-9": [
    "Mudrc-kouzelník / Poustevník",
    "S touto karmou můžete mít kolem sebe spoustu lidí, plný telefon zpráv a každý víkend nějaký program. Když se Vás ale někdo zeptá, co opravdu prožíváte, rychle převedete řeč jinam. Moudrosti máte v sobě hodně a lidé kolem často ani netuší, co všechno víte, protože jste jim to nikdy neřekli."
  ],
  "15-5-8": [
    "Zrada, vášně v rodině",
    "Velmi často tuto karmu mají lidé, kteří si na poctivosti opravdu zakládají, a stejně se jim opakuje, že je zradí někdo blízký. Životní láska, sourozenec nebo kamarád, člověk, kterému věřili jako sobě. Pokud to znáte, téma cti a zrady k Vám přichází přes druhé lidi, abyste se s ním konečně mohli vypořádat."
  ],
  "3-22-19": [
    "Nenarozené dítě",
    "Tahle karma se často ozývá u dospělých, kteří mají práci, rodinu a všechno zvládají, a přitom v sobě nosí malé dítě, které pořád čeká na mámino objetí. S maminkou můžete mít docela normální vztah, voláte si a jezdíte na návštěvy. Potom Vás ale jedna její věta dokáže rozhodit na celý den."
  ],
  "6-17-11": [
    "Ztracený talent",
    "Představte si člověka, který pracuje od rána do večera, má výsledky, všichni ho chválí a on večer cítí prázdno. Takhle ztracený talent vypadá velmi často. Talent máte v sobě pořád, jen na něj mezi vším tím výkonem nezbývá čas ani síla."
  ],
  "6-8-20": [
    "Zklamání Rodu",
    "Můžete za rodiči jezdit každou neděli, pomáhat jim, kupovat dárky a hlídat, aby byli spokojení. A pak se někde cestou domů přistihnete, že je Vám z toho těžko a máte pocit, že to zase nestačilo. Tato karma se ukazuje právě v tom, že si lásku své rodiny pořád zasluhujete, místo abyste ji jednoduše dostávali."
  ],
  "6-5-17": [
    "Pýcha / Krása",
    "Pýcha umí být i velmi tichá. Například odmítnete vystoupit, ukázat svou práci nebo si říct o víc peněz, protože ještě nejste dost dobří. Schovává se za tím strach, že Vás lidé neuvidí dokonalé, a celé se to točí kolem Vaší sebehodnoty."
  ],
  "3-7-22": [
    "Vězeň",
    "Lidé s touto karmou někdy střídají práce, města i vztahy a mají pocit, že jsou úplně svobodní. Jakmile po nich ale někdo chce závazek, třeba společné bydlení nebo smlouvu na delší dobu, začnou se dusit a utíkají. Vězení si v tu chvíli nesou s sebou a pojmenovat ho můžete slovem strach z odpovědnosti."
  ],
  "12-19-7": [
    "Válečník",
    "Bojovník může celý život ustupovat. Kolega si přivlastní Vaši práci a Vy mlčíte, doma chcete mít klid, a tak raději souhlasíte. Uvnitř přitom přesně víte, že máte sílu, které se sami trochu bojíte. Ta síla čeká, až ji použijete pro sebe."
  ],
  "18-6-15": [
    "Temný mág",
    "Možná máte v životě člověka, po jehož slovech najednou nevíte, co si vlastně myslíte Vy. Vezme si Váš čas, energii i peníze a Vám je ještě trapné říct mu ne. V této karmě jde o moc nad vědomím a Vaším úkolem je vzít si tu svou zpátky."
  ],
  "21-7-13": [
    "Ničení a smrt mnoha duší",
    "Název zní velmi těžce, vím, a prosím, nelekejte se ho. V životě se projevuje hodně u lidí, kteří mají obrovskou potřebu pomáhat, pracují ve zdravotnictví, v záchranářství nebo s lidmi v krizi. Někdo to má tak, že nedokáže dokoukat zprávy, protože mu násilí a nespravedlnost ve světě způsobují skoro fyzickou bolest."
  ],
  "9-12-3": [
    "Osamělá žena / Připoutání k matce",
    "Osamělost se u této karmy umí schovat i do manželství. Doma na Vás někdo čeká, a přitom s každou radostí i starostí voláte nejdřív mamince, protože ona Vám rozumí nejlépe. Člověk vedle Vás to cítí, časem se stáhne a Vy se potom i ve dvou cítíte sami."
  ],
  "21-10-7": [
    "Válečník víry",
    "Pravdu můžete druhým vnucovat i velmi laskavě. Například kamarád si přijde jen postěžovat a Vy mu hned řeknete, co má udělat, pošlete mu tři články a druhý den kontrolujete, jestli to udělal. Myslíte to samozřejmě dobře, jen on o radu vůbec nežádal."
  ],
  "6-14-8": [
    "Diktátor",
    "Často tuto karmu mají lidé, kteří jsou velmi nenápadní. Odmítnou povýšení, v kolektivu sedí vzadu a o svých názorech mluví jen doma. Někde hluboko cítí, jak velký vliv by na lidi mohli mít, a raději ho vůbec nezkoušejí, aby nikomu neublížili."
  ],
  "9-15-6": [
    "Svět vášní a pohádek",
    "Navenek můžete vést úplně obyčejný život, práce, nákup, večeře, seriál. V hlavě Vám přitom běží celý film, příběhy, touhy a nápady, o kterých jste nikdy nikomu neřekli, protože by si o Vás mysleli bůhvíco. Ten Váš svět je velmi živý a chce ven, třeba přes tvorbu."
  ],
  "12-16-4": [
    "Císař",
    "Můžete to znát tak, že doma i v práci necháváte rozhodovat ostatní. „Udělejte to, jak chcete, mně je to jedno.“ A potom se zlobíte, že to dopadlo špatně. Císař v této chvíli odevzdal svou korunu někomu jinému a úkolem je vzít si ji zpátky i s odpovědností."
  ],
  "3-13-10": [
    "Odmítnutí sebe",
    "Tenhle název Vás nemusí vůbec vyděsit. Projevuje se to například tak, že na otázku, co byste chtěli Vy, nevíte, co odpovědět. Víte, co chce rodina, přátelé i šéf. Svoje sny jste tolikrát odložili, že už je sami neslyšíte, a dny utíkají jeden jako druhý."
  ],
  "21-10-16": [
    "Duchovní kněz / Průvodce",
    "Možná se duchovním věcem spíš smějete a všechno si potřebujete ověřit rozumem. A stejně se Vám do života pořád vrací otázka, v co vlastně věříte a jestli má to všechno nějaký smysl. S touto karmou člověk víru hledá celý život, i když by to o sobě nikdy neřekl."
  ],
  "18-6-6": [
    "Milostná magie / Zbavení volby v lásce",
    "V lásce to může vypadat tak, že si od člověka, který se Vám opravdu líbí, držíte odstup. Neodepíšete mu, najdete na něm chybu nebo si vyberete někoho, u koho Vám o nic nejde. Je to bezpečnější, protože o koho se nebojíte, toho nemůžete bolestivě ztratit."
  ],
  "9-3-21": [
    "Dozorce",
    "S touto karmou máte často pocit, že Vás někdo pořád hlídá a hodnotí. V práci šéf, doma rodina, na ulici i cizí lidé. Pětkrát si přečtete zprávu, než ji odešlete, aby Vám nikdo nemohl nic vytknout. Dozorce v tu chvíli sedí hlavně ve Vaší hlavě a je na Vás velmi přísný."
  ],
  "15-8-11": [
    "Fyzická agrese",
    "Vztek můžete celý život polykat. Usmějete se, řeknete, že se nic neděje, a večer Vás bolí hlava, žaludek nebo máte úplně ztuhlá ramena. Síla, která nedostala jinou cestu ven, se ozve v těle, nebo jednou vybuchne doma kvůli neumytému nádobí."
  ],
  "18-3-12": [
    "Oběť a Zachránce",
    "Poznáte se možná v tom, že Vám volají všichni, když mají problém, a Vy pokaždé všechno necháte a jedete. Když je potom zle Vám, nezavoláte nikomu, protože přece nebudete nikoho obtěžovat. Zachránce a oběť jsou v této karmě jeden a tentýž člověk."
  ]
};
const KARMA_ALIASES = { "9-9-18": "18-9-9", "9-18-9": "18-9-9" };

const PROGRAM_EXAMPLES = {
  "Adopce": "Projevit se může i tím, že si nikdy neřeknete o místo, které Vám patří. Kolega si například vezme zásluhu za Vaši práci a Vy jen pokrčíte rameny. Starost o všechno cizí Vám jde výborně a na svoje vlastní nezbývá čas.",
  "Inkvizice": "Inkvizitor u Vás může sedět přímo v hlavě. Chcete si koupit něco hezkého a hned slyšíte, že je to zbytečné. Lehnete si odpoledne na gauč a máte výčitky. Takhle si umí člověk zakázat skoro každou radost.",
  "Pohádkový svět. Spisovatel, režisér": "Můžete mít úplně obyčejnou práci s tabulkami a nikdy v životě nenapsat ani řádek. A pak jedete tramvají, díváte se na lidi a v hlavě jim vymýšlíte celé příběhy. Ta fantazie je Váš dar a zatím o ní víte jen Vy.",
  "Odveta": "Někdo Vám ublíží, Vy se usmějete a řeknete, že je to v pořádku. Za tři roky si pořád pamatujete každé slovo, i to, co měl ten člověk na sobě. Odveta potom probíhá uvnitř a nejvíc síly bere Vám.",
  "Špatná společnost/dobrá společnost": "Je možné, že do žádné party nepatříte a skupinám se vyhýbáte. Většinou za tím bývá zkušenost, že jste se kdysi mezi lidmi ztratili a dělali věci jen proto, abyste zapadli. Úkol je pro Vás najít svoje lidi, mezi kterými můžete zůstat sami sebou.",
  "Muzeum, nedostupnost / Přístup k cennostem": "Znáte krásný servis po babičce, který stojí ve vitríně a pije se z hrnku s ulomeným uchem? Přesně takhle to vypadá. Hezké věci doma máte, jen čekají na nějakou zvláštní příležitost a ta pořád nepřichází.",
  "Zbavit se starého": "Doma můžete mít krásně vyklizeno a každou sezonu třídit skříň. Potom ale otevřete telefon a pořád tam máte zprávy od člověka, který z Vašeho života dávno odešel. To staré se velmi často drží v hlavě a ve vztazích.",
  "Krása (fyzická nebo duchovní)": "Někdy se téma krásy pozná podle toho, že se člověk nerad fotí, chodí ve volném oblečení, aby si ho nikdo nevšiml, a kompliment hned shodí. „Prosím Tě, to je staré tričko.“ I takový vztah ke své kráse je součást tohoto programu.",
  "Rukojmí": "V běžném životě to bývá mnohem tišší, než jak název zní. Zdraví, blízcí i klid jsou pro Vás samozřejmost, pořád řešíte něco důležitějšího. Teprve když se objeví riziko, že o to přijdete, uvidíte, jak velkou to pro Vás má cenu.",
  "Manipulace s dětmi": "Možná jste to byli právě Vy, kdo jako dítě plnil cizí představy. Chodili jste na klavír, protože to chtěla maminka, a školu vybral tatínek. Dospělý člověk potom něco vytvoří a pořád má pocit, že to vlastně není jeho.",
  "Mimikry": "S každým člověkem dokážete být trochu někdo jiný. S jedním se smějete, s druhým řešíte vážné věci a každý odchází s pocitem, že si s Vámi skvěle rozumí. Večer zůstanete sami a vůbec netušíte, co se líbí Vám.",
  "Beznaděj": "Pro ostatní můžete být ten nejlepší optimista, zavoláte, povzbudíte, řeknete, že to určitě zvládnou. Jakmile dojde na Vaše vlastní sny, řeknete si, že pro Vás už je asi pozdě. Tohle místo stojí za pozornost, protože ta víra ve Vás je, jen ji zatím rozdáváte druhým.",
  "Soukromí": "Lidé Vás mohou znát roky a jednou zjistí, že o Vás vlastně nic nevědí. Na otázku odpovíte otázkou a řeč otočíte zpátky k nim. Cizí tajemství jsou u Vás v bezpečí a do svého vlastního světa pustíte málokoho.",
  "Imaginární svoboda": "Stabilní práce, rodina, hypotéka, všechno v pořádku. A pak se díváte na cizí fotky z cest a sevře se Vám srdce. Svoboda pro Vás zůstává někde ve snech a možná jste si nikdy neřekli, co přesně by pro Vás znamenala.",
  "Veřejná hanba": "Na poradě máte dobrý nápad, celou dobu ho nosíte v hlavě a nakonec nic neřeknete. Za pět minut ho vysloví někdo jiný a všichni ho chválí. Strach, že budete vypadat směšně, Vás takhle může připravit o spoustu krásných věcí.",
  "Vtip/vážnost": "Můžete být člověk, který bere všechno velmi vážně a vtip o sobě si nese v hlavě ještě týden. Humor si nedovolíte, protože by si o Vás ostatní mohli myslet, že jste povrchní. Trocha lehkosti Vám v tomto programu udělá velmi dobře.",
  "Ticho": "Mluvit přitom můžete celé hodiny, o práci, o dětech i o tom, co bylo včera v televizi. Jen když přijde řeč na to, co Vás bolí a co opravdu chcete, řeknete „to je jedno“ a jdete umýt nádobí. V tomhle místě ticho začíná.",
  "Čistý tok": "Pokud Vám duchovní věci nic neříkají, projeví se to spíš na energii. Spíte, odpočíváte, a stejně jste unavení a prázdní. Ten tok ve Vás potřebuje někam proudit, třeba přes pomoc lidem, tvorbu nebo i obyčejnou procházku o samotě.",
  "Vzrušení, rizika, adrenalin": "Skákat padákem kvůli tomu nemusíte. Adrenalin si člověk umí vyrobit i doma, například vyvolá hádku, když je dlouho klid, nebo nechá všechno na poslední noc před termínem. Tělo ho dostane tak jako tak, záleží jen na tom, odkud.",
  "Mučení, šikana": "Zkuste si někdy všimnout, jak sami se sebou mluvíte, když něco pokazíte. Dobrému příteli byste takové věci nikdy neřekli. Tenhle program se velmi často odehrává uvnitř a člověk je potom sám sobě tím nejpřísnějším trestem.",
  "Past": "Člověk se může chytit i do vlastních možností. Máte pět nápadů, tři cesty a každý týden nadšení pro něco nového, jenže vybrat jednu znamená vzdát se ostatních. A tak zůstanete stát na místě a rok je pryč.",
  "Podvádění ze strany žen, problémy s mateřstvím": "Sledujte, co se s Vámi děje, když Vám chce někdo pomoct. „Děkuji, já to zvládnu.“ Pomoc odmítnete dřív, než ji ten člověk stihne nabídnout, protože někde v dětství jste zjistili, že na ženskou péči se nemůžete spolehnout.",
  "Vyhoření / Vzplanutí": "Někdo hoří, až shoří, a někdo si z minulého vyhoření odnesl, že se už do ničeho naplno nepustí. Začnete opatrně, držíte si odstup a ohlídáte si, aby Vás nic moc nepohltilo. Energie potom zůstane ve Vás a cítíte ji jako neklid.",
  "Zrada a zhýralost": "Zradit se dá i vlastní potenciál. Žijete slušně, nikomu neubližujete, chodíte do práce, která Vás dávno nebaví, a říkáte si, že takhle to má přece každý. Uvnitř přitom dobře víte, že máte sílu na mnohem větší věci.",
  "Strach ze zklamání, opakování podvodu": "Po jednom velkém zklamání si člověk začne všechno hlídat. Kontrolujete, ověřujete, raději se na nic netěšíte, aby Vás to potom nebolelo. Bohužel se tak nedostane dovnitř ani to dobré, co k Vám chce přijít.",
  "Milionářský kód": "Peníze můžete mít, a stejně v obchodě obracet každou korunu a bát se, že o všechno přijdete. Nebo je vyděláváte s velkou námahou a při představě opravdu velké částky se Vám sevře žaludek. V obou případech se vyplatí podívat se na to, co si o penězích v hloubi duše myslíte.",
  "Změna uspořádání / Cizí místo": "Klidně můžete celý život bydlet ve stejném městě. Pocit cizího místa Vás dožene u rodinného stolu, na firemním večírku nebo ve vlastním obýváku, kdy se rozhlédnete a řeknete si, co tady vlastně dělám. Vaše místo existuje a tento program Vás k němu pořád postrkuje.",
  "Mlha": "Rozhodujete se rychle a s jistotou. Až zpětně zjistíte, že jste si půlku věcí domysleli, například co si o Vás myslela kolegyně nebo proč byl doma někdo tak zamlklý. Mlha se rozplyne ve chvíli, kdy se člověka jednoduše zeptáte.",
  "Ztráta autority": "Lidé se Vás ptají na radu a Vy je pošlete za někým, kdo tomu podle Vás rozumí víc. Zkušenosti máte, možná i roky praxe, jen si je nepočítáte. Autoritu tak pořád hledáte venku a svou vlastní přehlížíte.",
  "Strach z naplnění kariéry": "Můžete pracovat dvanáct hodin denně a být ve své práci výborní. Jen ten jeden krok, vlastní projekt, vyšší cena nebo žádost o vedoucí místo, odkládáte už druhý rok. Vždycky se najde něco, co je potřeba udělat dřív.",
  "Speciální mise, exkluzivní": "Celý život se možná snažíte být úplně normální, nevyčnívat a nemít zvláštní názory. A stejně Vám lidé říkají, že jste nějaký jiný. V obyčejném životě se cítíte jako v botách o číslo menších a Vaše jinakost je přitom přesně to, s čím máte pracovat.",
  "Trenér, krotící agresi": "Všimli jste si, že konflikty si Vás nějak samy najdou? Křičící zákazník jde zrovna k Vám, v rodině se hádají a volají Vám. Můžete z toho být unavení, a přitom právě Vy máte v sobě klid, který takového člověka dokáže zastavit.",
  "Akademické znalosti": "Diplom k tomu vůbec mít nemusíte. Někoho školní lavice trápila a dnes má doma plno knih, poslouchá přednášky v autě a do půlnoci hledá, jak věci fungují. Hlad po vědění patří k Vám, ať máte papír, nebo ne.",
  "Vězeňský program": "Dveře jsou otevřené a Vy stejně nikam nejdete, protože se to nehodí, protože co by tomu řekli, protože je ještě potřeba něco dodělat. Svoje vězení si člověk umí postavit z povinností a z toho, co se má. Klíč od něj máte v ruce Vy.",
  "Konečnost bytí": "Vztah skončil dávno a oba to víte, práce Vás ubíjí už třetí rok a ta stará věc na půdě čeká, až ji někdo vyhodí. Konec je pro Vás tak těžký, že raději táhnete dál i to, co už nežije. Jakmile něco opravdu uzavřete, uvolní se Vám obrovské množství síly.",
  "Pošlapat víru / Obnovit víru": "„Já na nic takového nevěřím.“ Za touto větou bývá u tohoto programu velmi často velké zklamání. Kdysi jste věřili naplno, třeba člověku nebo myšlence, a dopadlo to špatně. Víra se dá obnovit a začíná se u té v sebe.",
  "Škody na majetku": "Nové auto parkujete tak daleko od ostatních, že jdete k obchodu deset minut pěšky. Doma se bojíte, aby se něco nerozbilo, a nedokážete si věci užít. Strach o majetek Vám potom vezme víc radosti než jeden škrábanec.",
  "Zmizení rodu. Degenerace / Síla rodu": "Na rodinné oslavě může sedět třicet lidí a Vy se mezi nimi cítíte jako host. O prarodičích víte jen pár vět a nikdo o nich nemluví. Tento program Vás zve, abyste se začali ptát, protože síla rodu k Vám přes tyhle příběhy teprve přijde.",
  "Sebedestrukce": "Často vypadá úplně nevinně. Ještě jeden úkol, ještě jeden díl, čtyři hodiny spánku, oběd ve stoje a k doktorovi půjdete, až bude čas. Tělo to chvíli snáší a potom řekne dost samo.",
  "Harmonie, znamení": "Možná jste se jako dítě naučili nebýt nápadní, protože se Vám pro něco smáli. Dnes se oblékáte jako ostatní, mluvíte jako ostatní a večer jste vyčerpaní, protože hrát někoho jiného stojí strašně moc sil. Vaše harmonie je v tom, čím se lišíte.",
  "Vina pro všechny": "Někdo doma má špatnou náladu a Vy hned přemýšlíte, co jste udělali. Pomáháte, omlouváte se, berete na sebe i to, co s Vámi vůbec nesouvisí. A když si jednou uděláte víkend pro sebe, vina přijde ještě dřív než odpočinek.",
  "Znehodnocení": "Uděláte velký kus práce a řeknete, že o nic nešlo. Dostanete kompliment a hned vysvětlujete, co se nepovedlo. Takhle si dokážete vymazat úplně všechno, čeho jste dosáhli, a potom máte pocit, že nic nemáte.",
  "Neplodnost": "Tento program mluví velmi často o výsledcích. Dáte do něčeho rok práce, peníze i srdce a vrátí se Vám drobné. Potom stojí za to podívat se, jestli zaléváte svou vlastní zahradu, nebo už dlouho pečujete o cizí.",
  "Systémová chyba, viry": "Vy tu chybu vidíte jako první, ve smlouvě, v systému i v tom, jak je doma rozdělená práce. Jen ji neřeknete nahlas, abyste nikoho neurazili. Všichni pak jedou dál podle nefunkčního plánu a nejvíc to unavuje Vás.",
  "Tajná láska": "Tajná láska může být i sen. Roky chcete malovat, otevřít si kavárnu nebo se odstěhovat k moři a nikdy jste to nikomu neřekli, protože by Vám to vymluvili. Zkuste si ho přiznat alespoň sami před sebou.",
  "Strach z důvěry v Boha": "Do kostela můžete chodit každou neděli nebo mít doma plno duchovních knih, a stejně mít v hlavě plán A, B i C. Pro jistotu, kdyby se vesmír nepostaral. Úplně se opřít a něco pustit z ruky je pro Vás ta nejtěžší lekce.",
  "Lakomost": "Pro děti koupíte cokoli, kamarádům platíte kávu a sami chodíte třetí zimu ve stejných botách, protože ještě vydrží. Lakomost v tomto programu velmi často míří přímo na Vás. Zkuste si jednou koupit něco bez omluvy a bez vysvětlování.",
  "Vychloubání": "O úspěchu řeknete tak mezi řečí a hned dodáte, že to byla náhoda. Potom jste ale celý den smutní, že si toho nikdo nevšiml. Touha, aby Vás někdo viděl a ocenil, je úplně normální a můžete ji klidně říct nahlas.",
  "Posvátná oběť": "Zeptejte se sami sebe, co všechno už jste dali za jistotu. Někdo obětuje zdraví, někdo večery s dětmi a říká si, že to dělá pro rodinu. Tento program Vás učí poznat, co je pro Vás opravdu svaté a co už je jen zvyk.",
  "Komplex závislých vztahů / Komfort": "Vystačíte si sami, nikoho neprosíte a v partnerství si držíte svůj prostor. Volný večer bez programu je pro Vás ale skoro nesnesitelný, hned pouštíte televizi, píšete zprávy nebo uklízíte. Závislost se umí schovat i do neustálé činnosti.",
  "Strach z přijetí magické moci": "Intuici můžete mít tak silnou, že víte, kdo volá, ještě než se podíváte na telefon. Vy se tomu zasmějete a řeknete, že je to náhoda. Když svému vnitřnímu hlasu párkrát po sobě uvěříte, překvapí Vás, jak často má pravdu.",
  "Přecenění síly, nespolehlivost upevnění/pojištění": "Třikrát zkontrolujete, jestli jste zamkli, máte záložní plán k záložnímu plánu a stejně čekáte, kdy se to celé zhroutí. Jistotu hledáte ve věcech kolem sebe a ona tam nikdy nebude úplná. Ta pevná roste uvnitř, z toho, co jste už zvládli.",
  "Mnohorozměrný úspěch/Dar jako těžké břemeno („dar krále Midase“, „Zlatý dar“)": "Umíte toho tolik, že nevíte, co dřív. Kurz fotografie, vlastní značka, jazyk, a když už to začne fungovat, zaujme Vás něco dalšího. Takový dar potom začne být těžký, protože velký úspěch potřebuje, abyste u jedné věci chvíli zůstali.",
  "Vysoká duchovní mise sjednocení": "Skupiny Vás mohou vyčerpávat a nejraději byste zůstali doma. A pak přijdete na oslavu, sednete si do kouta a za hodinu kolem Vás sedí lidé, kteří spolu roky nemluvili. Děje se to samo, stačí, že tam jste.",
  "Vyhoštění ze systému": "Kdysi Vám možná někde dali najevo, že tam nepatříte, ve škole, v práci nebo v rodině. Od té doby si dáváte pozor, přikyvujete a vedení přenecháváte ostatním. V takovém systému Vás sice nechají, jen se v něm špatně dýchá.",
  "Nebezpečí na cestě, pohyb vpřed, rozhodování": "Rozhodnutí odkládáte, čekáte na více informací, na lepší dobu nebo na znamení. Život mezitím rozhodne za Vás a často jinak, než byste chtěli. U tohoto programu Vás dlouhé stání na místě vyjde nejdráž.",
  "Ochrana důležitých zájmů": "Za dítě, za kolegu nebo za cizího člověka na úřadě se dokážete postavit okamžitě. Když jde o Váš plat nebo o Váš volný víkend, řeknete, že to nějak dopadne. Zkuste tu samou sílu jednou použít i pro sebe.",
  "Spiknutí, spiklenci": "Vejdete do místnosti, všichni ztichnou a Vy jste si jistí, že mluvili o Vás. Celý večer potom skládáte důkazy. Přitom máte na lidi kolem sebe velký vliv a velmi často Vás prostě jen berou vážně.",
  "Skryté tajemství": "Největší tajemství tady bývá to, které tajíte sami před sebou. Všimnete si ho třeba podle toho, že Vás na někom něco strašně rozčiluje nebo naopak neuvěřitelně láká. Obojí Vám ukazuje kousek Vás, který jste ještě nepoznali.",
  "Imobilizace": "Kalendář můžete mít plný a pořád někam běžet. Potom se podíváte zpátky a zjistíte, že řešíte ty samé hádky, ty samé peníze a ten samý typ vztahu jako před pěti lety. Zamrznout se dá i za běhu.",
  "Chrám/znesvěcení": "Domov je u Vás možná průchozí. Sousedka přijde bez ohlášení, příbuzní zůstanou na víkend a Vy nemáte ani hodinu, kdy by na Vás nikdo nemluvil. Svůj chrám potřebujete, třeba jen jedny dveře, které můžete zavřít.",
  "Paralelní láska": "Dva vztahy najednou k tomu mít nemusíte. Stačí dvě práce, tři rozečtené knihy, jeden projekt pro peníze a druhý pro duši a srdce, které chce být u všeho. Každé té lásce dáte trochu a nikde nejste celí.",
  "Apogeum (krach). Nejlepší/nejhorší": "„Když to nemůžu udělat pořádně, tak to neudělám vůbec.“ Pokud tuhle větu používáte, program u Vás pracuje naplno. Spousta věcí potom nikdy nezačne, protože druhé místo je pro Vás skoro stejné jako prohra.",
  "Nikdo": "V práci sedíte v poslední řadě, na schůzce neřeknete nic a na otázku, kdo jste, odpovíte jen jméno a zaměstnání. Splynout s davem je pohodlné a časem to začne bolet. Vaše cesta je jiná než ta, po které jdou všichni, a poznáte ji, až ji zkusíte.",
  "Život v dostatku": "V krizi jste nejlepší, zorganizujete, zachráníte, seženete peníze na poslední chvíli. Potom přijde klidný měsíc a Vy jste nervózní a čekáte, co se pokazí. Dostatek je pro Vás nová zkušenost a je potřeba si na něj trochu zvyknout.",
  "Neklidné duše": "Navenek klid, doma ticho, a Vy se ve tři ráno budíte a přemýšlíte o všem najednou. Nebo máte celý den pocit, že jste na něco zapomněli. Neklidná duše se ozývá právě v těchto tichých chvílích, kdy ji nemá co přehlušit.",
  "Magické poznání. Idealizace rodiny": "Jestli jste na svou rodinu hodně přísní, může za tím být krásný obraz, který jste si o ní kdysi vytvořili. Maminka měla být vždycky laskavá a tatínek vždycky silný. Úleva přijde, když v nich uvidíte obyčejné lidi, kteří sami nevěděli, jak na to.",
  "Zapouzdření, pohřbení/rozbití, nebezpečné skladování": "Jeden člověk nosí věci v sobě deset let, druhý je vysype na stůl hned, ještě než si je sám promyslí. Pokud patříte k těm druhým, znáte ten pocit večer, kdy byste polovinu slov vzali zpátky. Některé věci potřebují pár dní uzrát.",
  "Skrývání pravdy": "Možná si řeknete, že přece nikdy nelžete. A potom se Vás někdo blízký zeptá, jak se máte, a Vy odpovíte, že dobře, i když jste celou noc nespali. O sobě takhle umíte mlčet celé roky a lidé kolem ani netuší, co prožíváte.",
  "Rozvod": "Papírový rozvod to být vůbec nemusí. Jeden z Vás roste rychleji a ten druhý nestíhá, a tak začnete svůj růst brzdit, neřeknete, co Vás baví, a na kurz se raději nepřihlásíte. Vztah drží pohromadě a Vy se v něm pomalu rozcházíte sami se sebou.",
  "Falešný": "Fotky jsou krásné, rodina v pořádku, práce dobrá a všichni Vám říkají, že máte všechno. Vy na to kýváte a uvnitř cítíte, že žijete podle cizího scénáře. Začít můžete malou věcí, která bude opravdu Vaše.",
  "Přinášení dobra a přinášení štěstí": "Všem kolem nosíte dobrou náladu, pamatujete si narozeniny a první nabídnete pomoc. A pak přijdou Vaše narozeniny a zavolají dva lidé. Štěstí umíte rozdávat krásně, jen si z něj zapomínáte něco nechat.",
  "Porušení hierarchie": "Poznáte se třeba v tom, že stojíte poctivě ve frontě a někdo předběhne. Ve Vás to vře ještě večer. Pravidla dodržujete do puntíku a velmi těžko snášíte, když pro ostatní neplatí. Přemýšlejte, která pravidla jsou Vaše a která jste jen převzali.",
  "Zaměření/Rozptýlení": "Ráno si řeknete, že dnes uděláte jednu velkou věc. Odpovíte na e-maily, uklidíte stůl, přečtete článek, začnete něco dalšího a je večer. Velkých cílů máte dost a každý z nich dostal dnes pět minut.",
  "Vězeň / Návrat svobody": "Jakmile je něco napevno, začne Vás to dusit. Dovolenou neplánujete, smlouvu nepodepíšete a na otázku, kam vztah směřuje, odpovíte vtipem. Na první pohled svoboda, a přitom Vás celou dobu vede strach ze závazku.",
  "Krása, útulnost v domově": "Doma možná máte hromadu prádla na křesle a říkáte si, že na to teď není čas. Potom přijdete k někomu, kde je uklizeno, svítí lampička a voní káva, a najednou se Vám krásně dýchá. Domov na Vás působí mnohem víc, než si připouštíte.",
  "Diktátor / Otevření síly ve prospěch lidí": "Svou sílu možná spíš schováváte. Mluvíte potichu, příkazy dáváte jako prosbu a stejně Vás všichni poslechnou. Bojíte se, že byste s ní někomu ublížili, a lidé by ji přitom od Vás potřebovali.",
  "Duše přinesená v oběť / Neopodstatněná oběť": "Okolí o Vás říká, že máte lehký život. Usmíváte se, všechno klapne, nikdy si nestěžujete. O tom, co Vás bolí, neví nikdo, a kdyby se to dozvěděli, asi by se hodně divili.",
  "Osamělá žena / Připoutání k matce": "Doma se Vás někdo zeptá, co je nového, a Vy zjistíte, že jste to všechno už řekli mamince. Nejsilnější pouto zůstalo u ní a člověk vedle Vás to cítí, i když nic neřekne. V posteli vedle sebe potom leží dva lidé a oba jsou trochu sami.",
  "Válečník / Odmítání touhy dobývat": "„Já se s nikým hádat nebudu.“ Ustoupíte v práci, doma i na parkovišti a máte za to, že jste mírní. Svou bojovnou sílu přitom dobře znáte a trochu se jí bojíte. Potřebuje cíl, za kterým můžete jít.",
  "Fyzická agrese / Dokazování, navracení své pravdy": "Vztek můžete celé roky polykat a na všechno říkat, že se nic nestalo. Tělo si ho zatím ukládá do ramen, do žaludku nebo do čelisti, kterou ráno sotva otevřete. Hýbejte se, sportujte a učte se říkat věci hned, dokud jsou ještě malé.",
  "Fyzické utrpení / Oběť a Zachránce": "Telefon v jedenáct večer, někdo potřebuje pomoct a Vy už si obouváte boty. O svojí bolesti řeknete až ve chvíli, kdy sotva stojíte. Zachraňovat umíte krásně a teď se potřebujete naučit o pomoc i požádat.",
  "Energetické působení na city / Milostná magie": "Zamilujete se a místo radosti přijde strach, že to skončí. Tak si raději držíte odstup, odepisujete až druhý den a tváříte se, že o nic nejde. Láska se takhle opravdu nedá ztratit, protože jste ji k sobě ani nepustili.",
  "Temný mág / Vládce vědomí": "Přijdete do obchodu pro chleba a odejdete se smlouvou na nový tarif. Nebo Vás někdo tak dlouho přemlouvá, až souhlasíte, a doma nechápete proč. Vliv na druhé máte v sobě také a začíná tím, že si ochráníte svoje vlastní ne.",
  "Potlačená duše / Zapomenuté pravdy": "Stačí, aby Vám někdo řekl „musíš“, a hned ve Vás něco vyletí. Reagujete prudčeji, než si situace zaslouží, a potom Vás to mrzí. Ozývá se tím velmi stará bolest z doby, kdy jste svou pravdu říct nesměli.",
  "Rozklad a smrt mnoha Duší / Znovuzrození Duší": "Název zní těžce, tak se ho prosím nelekejte. V životě se projevuje třeba tím, že nedokážete přejít kolem člověka, kterému je zle, a že Vás nespravedlnost ve světě trápí, jako by se děla Vám. Lidem v krizi umíte pomoct znovu se postavit na nohy.",
  "Svobodné vztahy": "Můžete být dvacet let v úplně klasickém manželství, s nedělními obědy a společným účtem. A občas se přistihnete, že se těšíte, až budete den sami. Potřeba volnosti k Vám patří a ve vztahu se o ní dá normálně mluvit.",
  "Lehkomyslný mluvka": "Možná patříte k těm, kdo si každé slovo třikrát promyslí, protože jste kdysi něco řekli a dopadlo to špatně. Zprávu napíšete, smažete a napíšete znovu. Slova mají u Vás velkou váhu a mlčením o svou sílu přicházíte.",
  "Překonávání obtíží": "Všechno běží, je klid, a Vy si najednou přiberete další práci nebo začnete řešit problém, který nikdo jiný nevidí. V boji se cítíte živí. Zkuste si odpočinutí jednou dovolit, i když jste si ho nevybojovali.",
  "Osamělý mudrc": "Na oslavě se bavíte se všemi, smějete se, a cestou domů Vám je smutno. O tom, co Vás opravdu zajímá, jste zase neměli s kým mluvit. Stačí najít jednoho nebo dva lidi, kteří Vám rozumí, a ten pocit samoty se velmi změní.",
  "Asketa": "Po týdnu diety přijde večer, kdy sníte celou čokoládu, nebo po měsíci šetření utratíte všechno za jedno odpoledne. Odpírání a přehánění jsou u tohoto programu dvě strany stejné věci. Nejvíc Vám dá, když si budete dopřávat pravidelně a v klidu.",
  "Poutník": "Kufr můžete mít roky na půdě a celý život bydlet v jednom domě. Neklid se ozve na jaře, při pohledu na letadlo nebo když Vám někdo vypráví o cestách. Vaše duše potřebuje nové obzory a začít se dá klidně výletem do vedlejšího města.",
  "Lídr": "„Tak to rozhodněte Vy,“ řeknete, a za týden Vás rozčiluje, jak špatně to rozhodli. Vy jste přitom od začátku věděli, jak na to. Vedení se bát nemusíte, lidé na Vaše slovo často čekají.",
  "Inženýr": "Stůl máte možná plný papírů a klíče hledáte každé ráno. V hlavě přitom víte přesně, jak má co fungovat, a když Vám někdo něco vysvětlí jen napůl, nedá Vám to spát. Tenhle smysl pro systém můžete používat i ve svém vlastním životě.",
  "Učený": "Dlouho můžete žít podle toho, co řekla škola, rodiče nebo někdo na internetu. A jednoho dne se zeptáte „a proč vlastně?“ a už Vás nikdo nezastaví. Vaše otázky jsou v tomto programu to nejcennější.",
  "Ženské kouzlo": "Tohle kouzlo v sobě mají ženy i muži. Někdo se za Vámi otočí a Vy se podíváte, jestli nemáte něco na kabátě. Svoje kouzlo jako byste sami neviděli, a proto komplimentům nevěříte. Lidé ho z Vás přitom cítí, i když jste v teplákách.",
  "Oběť lásky": "Jednou jste možná v lásce dali úplně všechno a dopadlo to bolestivě. Od té doby říkáte, že Vám je samotným nejlépe a že na vztahy nemáte čas. Srdce si takhle chráníte a zároveň ho necháváte zavřené i před tím, co by Vám udělalo dobře.",
  "Ambice, touha zvítězit": "Hru, ve které nejste dobří, prostě nehrajete. Do soutěže se nepřihlásíte a řeknete, že Vás to nezajímá. Potom sledujete, kdo vyhrál, a v duchu si říkáte, že Vy byste to zvládli. Ambice máte a potřebují dostat šanci.",
  "Duchovní stagnace": "Další kurz, další kniha, další učitel a pořád ten samý pocit. Informací máte tolik, že byste sami mohli učit. Pohne se to ve chvíli, kdy jednu jedinou věc z toho všeho začnete opravdu žít každý den.",
  "Interakce": "Nejraději byste setkání zrušili, vymýšlíte výmluvu a nakonec stejně jdete. A domů se vracíte s úplně jinou energií, plní nápadů. Kontakt s lidmi Vás nabíjí víc, než si myslíte, jen si vybírejte s kým.",
  "Vůdčí potenciál": "Sedíte na poradě, mlčíte a v hlavě máte celé řešení. Potom se ujme slova někdo jiný a Vy cestou domů přemýšlíte, proč jste nic neřekli. Zkuste příště promluvit jako první, i kdyby se Vám třásl hlas.",
  "Ideální láska": "Dostanete dárek nebo pozvání na večeři a Vás napadne, že ve filmu by to bylo hezčí. Ideál v hlavě máte tak krásný, že vedle něj každý skutečný člověk prohraje. Všimněte si někdy, co pro Vás ten živý člověk dělá právě dnes.",
  "Pevnost vědění": "Po rozhovoru s jedním člověkem si myslíte jedno, po rozhovoru s druhým pravý opak. Chybí Vám něco pevného, o co se můžete opřít. Tu oporu si postavíte z vlastních zkušeností, tedy z toho, co jste si sami prožili a ověřili.",
  "Kyvadlo rovnováhy": "Lidé o Vás říkají, jak jste klidní. Nevidí, že si to samé rozhodnutí v hlavě přehazujete ze strany na stranu už týden. Jednou chcete, podruhé nechcete a nikdo okolo to netuší. Kyvadlo se zklidní, když si přiznáte, co opravdu cítíte.",
  "Mírotvůrce": "Dva se doma hádají a Vy běháte od jednoho k druhému a vysvětlujete. Pro klid ustoupíte pokaždé, i když víte, že pravdu máte Vy. Mír, na který doplácíte jen Vy, je drahý a dlouho nevydrží.",
  "Transformace": "Změnu cítíte dlouho dopředu a stejně se držíte zuby nehty toho, co znáte. A potom to přijde naráz, výpověď, stěhování nebo rozchod během jednoho měsíce. Když do změny vykročíte sami a včas, bývá mnohem mírnější.",
  "Vědomá samota": "Jakmile odejde poslední návštěva, zapnete rádio, aby nebylo ticho. Samota je pro Vás nepříjemná, protože v ní začnete slyšet sami sebe. Zkuste s ní být deset minut denně a uvidíte, kolik odpovědí v ní na Vás čeká.",
  "Uspořádanost": "Diář koupíte v lednu, v únoru ho nemůžete najít. Po řádu toužíte a pokaždé se to nějak rozpadne, protože chcete změnit všechno najednou. Začněte jednou zásuvkou nebo jednou pevnou hodinou v týdnu.",
  "Pevnost ducha": "Můžete působit velmi citlivě, dojme Vás i obyčejný film a lidé mají tendenci Vás chránit. A potom přijde opravdu těžká situace a jste to Vy, kdo stojí a řeší. Tu pevnost máte v sobě a možná jste o ní dosud nevěděli.",
  "Idealista": "„Lidi jsou prostě takoví.“ Když tohle říkáte často, zkuste si vzpomenout, kdy jste to řekli poprvé. Za cynismem bývá velký idealista, kterého někdo hluboce zklamal. Ten Váš krásný svět můžete začít tvořit alespoň kolem sebe.",
  "Hledání svobody": "O svobodě si možná jen čtete nebo o ní sníte před spaním. Přes den se přizpůsobíte, vydržíte a mlčíte. Svoboda se potom hledá v seriálech, v jídle nebo ve víně. Stačí začít jedním malým rozhodnutím, které bude jen Vaše.",
  "Ambice a energie": "Budík zvoní, Vy jste unavení už ráno a na otázku, co Vás baví, nemáte odpověď. Oheň ve Vás je, jen dlouho nedostal žádné dřevo. Vzpomeňte si, u čeho jste naposledy zapomněli na čas, a tam začněte.",
  "Vykonavatel osudů": "Řeknete člověku jednu větu, sami na ni zapomenete, a on Vám po letech napíše, že mu změnila život. Vliv na lidi máte i ve chvílích, kdy se držíte stranou a k ničemu se nechcete vyjadřovat. Je dobré o něm vědět, aby Vaše slova pomáhala.",
  "Nepřijetí vlastního těla (krásy)": "Cvičíte pětkrát týdně, hlídáte si, co jíte, ostatní Vám říkají, že vypadáte dobře, a stejně se v zrcadle díváte jen na to jedno místo. O tělo se staráte a zároveň s ním vedete válku. Zkuste mu jednou poděkovat za to, co pro Vás každý den dělá.",
  "Patriarcha": "Odpovědnost za rodinu můžete rádi nechávat na někom jiném, ať to vyřeší za Vás. A pak se diví celá rodina i Vy, proč nic nedrží pohromadě. Pevnou půdu pod nohama získáte tím, že něco vezmete do svých rukou.",
  "Mrcha": "Ten název si prosím neberte osobně. Můžete být velmi tichý a slušný člověk, který se na všechny usmívá a v duchu říká věci, za které by se styděl. Tahle ostrá energie Vám může krásně sloužit, když s ní jednou jasně řeknete, že tohle ne.",
  "Diplomat": "Na všechno umíte najít pěkná slova a s každým vyjdete. Na otázku, co si myslíte Vy, odpovíte, že na tom něco je. Opravdový diplomat svůj názor má a umí ho říct tak, aby ho druhý dokázal slyšet.",
  "Oběť pro sen": "Sen jste možná uložili do šuplíku, až děti vyrostou, až bude víc peněz, až bude klid. Žijete pohodlně a jednou za čas Vás něco píchne u srdce, když vidíte, že někdo jiný to udělal. I malý krok směrem k tomu snu ten pocit velmi rychle změní.",
  "Vědomá oběť": "Těžkou situaci obejdete jednou, podruhé, a ona se Vám pokaždé vrátí, jen v jiném kabátě. Jiný šéf, ta samá hádka. Život Vás k ní vodí, dokud jí jednou neprojdete celou, a potom je najednou pryč.",
  "Trenér": "Na ostatní máte trpělivost, povzbudíte je a pochválíte za každý malý krok. Sami sobě řeknete, že to bylo slabé a zítra musíte přidat. Zkuste být dobrým trenérem i pro sebe, výsledky potom přijdou rychleji.",
  "Pán svého osudu": "„Uvidíme, jak to dopadne.“ Čekáte, co řekne rodina, šéf nebo okolnosti, a potom máte pocit, že Váš život řídí někdo jiný. Volant přitom leží celou dobu před Vámi a stačí na něj položit ruce.",
  "Osvícený": "Můžete žít rychle, pořád online, pořád mezi lidmi, a jakmile se rozhovor dostane do hloubky, uděláte vtip. Ta hloubka ve Vás je a trochu se bojíte, co byste v ní našli. Většinou tam bývá víc síly než bolesti.",
  "Bezhlavý romantik": "O lásce mluvíte rozumně, máte seznam vlastností a romantické filmy Vás prý nudí. A pak si doma pustíte tu jednu písničku a máte slzy v očích. Ten romantik ve Vás žije a zaslouží si, aby o něm věděl i někdo jiný.",
  "Osvobození": "Ráno první cigareta, večer hodinu v telefonu a v neděli oběd u rodičů, na který se Vám nechce už deset let. Závislosti bývají takhle obyčejné a člověk si na ně zvykne. Vyberte si jednu z nich a zkuste ji na měsíc pustit.",
  "Nedostatek víry v sebe sama": "Mluvíte sebejistě, všechno zařídíte a lidé se o Vás opírají. Večer se někoho blízkého ptáte, jestli to podle něj bylo dobré. Potvrzení zvenku Vám vydrží asi do druhého dne a právě proto ho potřebujete začít hledat u sebe.",
  "Zvrat osudu": "Každý den stejná cesta, stejný oběd, stejná dovolená a Vy jste s tím spokojení. Osud potom udělá zatáčku za Vás, někdy docela ostrou. Když do života sami pustíte trochu změny, velké zvraty už Vás tolik nepřekvapí.",
  "Cesta pokušení": "Sladké nekupujete domů, na večírek raději nejdete a na hezkého člověka se ani nepodíváte, pro jistotu. Držíte se tak pevně, že na pokušení myslíte celý den. Trocha obyčejné radosti Vám dá víc síly než další zákaz.",
  "Promarněná šance": "Nabídka přijde a Vy odpovíte, že si to rozmyslíte. Ještě kurz, ještě zhubnout, ještě počkat na jaro. Šance k Vám chodí docela často a poznáte je podle toho, že na ně nikdy nejste úplně připravení.",
  "Metamorfózy osudu": "Pokud změny nemáte rádi, asi si pamatujete každou, která Vás potkala, na den přesně. Bolely hlavně proto, že jste se dlouho drželi toho, co už odcházelo. Zkuste se podívat zpátky a uvidíte, že po každé z nich jste o kus silnější.",
  "Oheň lásky": "Máte hezký, klidný vztah, večer čaj a dobrou noc. A někdy se ptáte, jestli to má být všechno. Ten oheň jste možná kdysi ztlumili, protože Vás popálil. Můžete ho zase trochu přiložit, klidně začněte dotekem nebo jedním společným večerem bez telefonu.",
  "Tvůrce nové reality": "Děláte to tak, jak se to dělalo vždycky, a v hlavě přitom vidíte, že by to šlo úplně jinak. Nápady si necháváte pro sebe, protože by Vám stejně řekli, že to nejde. Vaše nová realita začíná první věcí, kterou uděláte po svém.",
  "Láska bez hranic": "Někomu jste své srdce otevřeli dokořán a on toho využil. Dnes jste na lidi milí, a přesto je dál než do předsíně nepustíte. Láska ve Vás zůstala obrovská a s dobrou hranicí ji můžete znovu dávat bez strachu.",
  "Úspěšný vládce": "Doma nikdo neví, kdo má co na starosti, v práci hoří termíny a Vy říkáte, že se to nějak vyřeší. Potom jste z toho chaosu unavení. Vládce ve Vás čeká, až si sednete, vezmete papír a rozhodnete, jak to bude."
};

const BACK_LINK = '<a class="mo-nav-back" href="#obsah-rozboru">Obsah</a>';

function renderTocHTML(chapters, pages) {
  const items = chapters.map(function (ch) {
    const page = pages && pages[ch.id] ? pages[ch.id] : "";
    return `
      <a class="mo-toc-item" href="#${ch.id}">
        <span class="mo-toc-row"><span class="mo-toc-title">${ch.title}</span><span class="mo-toc-dots"></span><span class="mo-toc-page">${page}</span></span>
      </a>`;
  }).join("");

  return `
    <section class="reading-section mo-toc-page" id="obsah-rozboru">
      <div class="mo-toc-inner">
        <div class="mo-toc-kicker">Průvodce</div>
        <h2 class="mo-toc-heading">Obsah rozboru</h2>
        <p class="mo-toc-lead">Rozbor je klikací, stačí kliknout na název části a hned se dostanete na její stránku. Před každou částí Vám krátce vysvětluji, jak ji číst a jak s ní pracovat. Odkazem Obsah vpravo nahoře se sem kdykoli vrátíte.</p>
        <p class="mo-toc-lead mo-toc-note">Ještě jednu věc Vám chci říct, než začnete číst. Matice je celistvý systém a energie v ní na sebe navzájem působí. Rozbor nemůže popsat miliony různých scénářů, které se v životě mohou odehrát, proto u každé energie popisuji ten nejvýraznější. Pokud se u Vás nějaká část projevuje jinak, zkuste si ji přenést na svůj vlastní příklad. Energie může působit i úplně opačně, a přesto je to pořád ona. Před každou částí Vám ukazuji, jak takový opačný projev může vypadat.</p>
        <div class="mo-toc-list">${items}</div>
      </div>
    </section>`;
}

// Před každou kapitolu vloží úvodní stránku (co tu najdete, jak to číst, jak s tím pracovat).
function karmaExample(karmaKey) {
  const key = KARMA_EXAMPLES[karmaKey] ? karmaKey : KARMA_ALIASES[karmaKey];
  const ex = key ? KARMA_EXAMPLES[key] : null;
  if (!ex) return "";
  return "Váš karmický ocas se jmenuje „" + ex[0] + "“. " + ex[1];
}

function normTitle(t) {
  return String(t || "").normalize("NFC").replace(/\s+/g, " ").trim();
}

let programTitles = null;
function programExample(programKey) {
  if (!programKey) return "";
  if (!programTitles) {
    try {
      const mod = require("./programTexts");
      programTitles = mod.programTexts || mod;
    } catch (e) { programTitles = {}; }
  }
  const item = programTitles[programKey];
  if (!item) return "";
  const title = normTitle(item.title);
  let text = "";
  Object.keys(PROGRAM_EXAMPLES).forEach(function (k) { if (normTitle(k) === title) text = PROGRAM_EXAMPLES[k]; });
  if (!text) return "";
  return "Vezměme si Váš program „" + title + "“. " + text;
}

function renderOpenerHTML(ch, number, karmaKey, programKey) {
  let texts = (INTROS[ch.id] || []).slice();
  if (ch.id === "kap-karma") {
    texts = texts.slice(0, 2);
    const ex = karmaExample(karmaKey);
    if (ex) texts.push(ex);
  }
  if (ch.id === "kap-programy") {
    const pex = programExample(programKey);
    if (pex) texts = texts.slice(0, 2).concat([pex]);
  }
  const paragraphs = texts.map(function (t) { return "<p>" + t + "</p>"; }).join("");
  return `
    <section class="reading-section mo-opener mo-kap" id="${ch.id}">
      ${BACK_LINK}
      <div class="mo-op-inner">
        <div class="mo-op-kicker">Část ${number}</div>
        <h2 class="mo-op-heading">${ch.title}</h2>
        <div class="mo-op-text">${paragraphs}</div>
      </div>
    </section>`;
}

function addChapterAnchors(html) {
  const found = [];
  const km = /class="karmic-combination">\s*([0-9]+-[0-9]+-[0-9]+)/.exec(html);
  const karmaKey = km ? km[1] : "";
  const pm = /class="program-print-combination">\s*([0-9-]+)/.exec(html);
  const programKey = pm ? pm[1] : "";
  let out = html;
  CHAPTERS.forEach(function (chapter) {
    const idx = out.indexOf(chapter.marker);
    if (idx < 0) return;
    // V mužském rozboru se kapitola jmenuje Ideální partnerka.
    const ch = chapter.id === "kap-partner" && html.indexOf("<h2>Ideální partnerka</h2>") >= 0
      ? Object.assign({}, chapter, { title: "Ideální partnerka" })
      : chapter;
    found.push(ch);
    out = out.slice(0, idx) + renderOpenerHTML(ch, found.length, karmaKey, programKey) + out.slice(idx);
  });
  return { html: out, chapters: found };
}

const NAV_CSS = `
<style>
  .mo-kap { position: relative; }
  .mo-nav-back {
    position: absolute; top: 9mm; right: 12mm; z-index: 20;
    font-family: var(--font-sans, Inter, Arial, sans-serif); font-size: 9px; font-weight: 600;
    letter-spacing: 0.28em; text-transform: uppercase; text-decoration: none;
    color: var(--accent-bronze, #9C7838); border-bottom: 1px solid rgba(156,120,56,.45); padding-bottom: 2px;
  }
  .mo-toc-page { display: flex; align-items: center; justify-content: center; }
  .mo-toc-inner { width: 150mm; margin: 0 auto; text-align: left; }
  .mo-toc-kicker {
    text-align: center; font-family: var(--font-sans, Inter, Arial, sans-serif); font-size: 10.5px; font-weight: 600;
    letter-spacing: 0.38em; text-transform: uppercase; color: var(--accent-bronze, #9C7838); margin-bottom: 12px;
  }
  .mo-toc-heading {
    position: relative; text-align: center; font-family: var(--font-serif, 'Cormorant Garamond', serif);
    font-size: 38px; font-weight: 300; line-height: 1.15; color: var(--text-main, #1F2942);
    margin: 0 auto 26px; padding: 0 0 26px;
  }
  .mo-toc-note { margin-top: -12px !important; font-style: normal !important; color: var(--text-main, #1F2942) !important; }
  .mo-toc-heading::after {
    content: ""; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%);
    width: 5px; height: 5px; border-radius: 50%; background: var(--accent-bronze, #9C7838);
  }
  .mo-toc-lead {
    font-family: var(--font-serif, 'Cormorant Garamond', serif); font-style: italic; font-size: 15px; line-height: 1.48;
    color: var(--text-soft, #4A5570); text-align: center; margin: 0 auto 26px;
  }
  .mo-toc-item { display: block; text-decoration: none; color: inherit; padding: 7px 0 8px; border-bottom: 1px solid rgba(156,120,56,.22); break-inside: avoid; page-break-inside: avoid; }
  .mo-toc-item:last-child { border-bottom: none; }
  .mo-toc-row { display: flex; align-items: baseline; gap: 10px; }
  .mo-toc-title { font-family: var(--font-serif, 'Cormorant Garamond', serif); font-size: 21px; font-weight: 400; line-height: 1.2; color: var(--text-main, #1F2942); }
  .mo-toc-dots { flex: 1; border-bottom: 1px dotted rgba(156,120,56,.5); transform: translateY(-4px); }
  .mo-toc-page { font-family: var(--font-serif, 'Cormorant Garamond', serif); font-size: 18px; color: var(--accent-bronze, #9C7838); min-width: 18px; text-align: right; }
  .mo-toc-text { display: block; margin-top: 5px; font-family: var(--font-sans, Inter, Arial, sans-serif); font-size: 11.6px; line-height: 1.45; color: var(--text-main, #1F2942); }
  @media print {
    section.reading-section.mo-toc-page {
      width: 210mm !important; height: 296mm !important; min-height: 296mm !important; max-height: 296mm !important;
      padding: 0 !important; margin: 0 !important; box-sizing: border-box !important; overflow: hidden !important;
      background: #E8EFF4 !important; display: flex !important; align-items: center !important; justify-content: center !important;
      page-break-before: always !important; break-before: page !important;
      page-break-after: always !important; break-after: page !important;
    }
    body.bw-mode section.reading-section.mo-toc-page { background: #fff !important; }
    body.bw-mode .mo-toc-title, body.bw-mode .mo-toc-text, body.bw-mode .mo-toc-heading,
    body.bw-mode .mo-toc-lead, body.bw-mode .mo-toc-page, body.bw-mode .mo-toc-kicker, body.bw-mode .mo-nav-back { color: #000 !important; }
    body.bw-mode .mo-toc-heading::after { background: #000 !important; }
    body.bw-mode .mo-toc-dots { border-bottom-color: #000 !important; }
    body.bw-mode .mo-nav-back { border-bottom-color: #000 !important; }
  }
  .mo-op-inner { width: 140mm; margin: 0 auto; text-align: center; }
  .mo-op-kicker { font-family: var(--font-sans, Inter, Arial, sans-serif); font-size: 10.5px; font-weight: 600; letter-spacing: 0.38em; text-transform: uppercase; color: var(--accent-bronze, #9C7838); margin-bottom: 12px; }
  .mo-op-heading { position: relative; font-family: var(--font-serif, 'Cormorant Garamond', serif); font-size: 40px; font-weight: 300; line-height: 1.15; color: var(--text-main, #1F2942); margin: 0 auto 34px; padding: 0 0 28px; }
  section.mo-opener h2.mo-op-heading::before, section.mo-opener h2.mo-op-heading::after { content: "" !important; }
  section.mo-opener h2.mo-op-heading::before { display: none !important; }
  section.mo-opener h2.mo-op-heading::after { display: block !important; position: absolute !important; bottom: 0 !important; left: 50% !important; transform: translateX(-50%) !important; width: 5px !important; height: 5px !important; border-radius: 50% !important; background: var(--accent-bronze, #9C7838) !important; }
  section.mo-opener h2.mo-op-heading { position: relative !important; }
  section.mo-opener .mo-op-text p { font-family: var(--font-serif, 'Cormorant Garamond', serif) !important; font-size: 16.5px !important; line-height: 1.52 !important; color: var(--text-main, #1F2942) !important; text-align: left !important; margin: 0 0 16px !important; font-style: normal !important; }
  section.mo-opener .mo-op-kicker { text-align: center !important; }
  h2.mo-op-heading { font-family: var(--font-serif, 'Cormorant Garamond', serif) !important; font-size: 40px !important; font-weight: 300 !important; line-height: 1.15 !important; color: var(--text-main, #1F2942) !important; margin: 0 auto 34px !important; padding: 0 0 28px !important; text-align: center !important; }
  h2.mo-toc-heading::before { content: none !important; display: none !important; }
  .mo-op-heading::after { content: ""; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 5px; height: 5px; border-radius: 50%; background: var(--accent-bronze, #9C7838); }
  .mo-op-text p { font-family: var(--font-serif, 'Cormorant Garamond', serif); font-size: 17.5px; line-height: 1.55; color: var(--text-main, #1F2942); text-align: left; margin: 0 0 16px; }
  .mo-op-label { font-family: var(--font-sans, Inter, Arial, sans-serif); font-size: 10px; font-weight: 600; letter-spacing: 0.3em; text-transform: uppercase; color: var(--accent-bronze, #9C7838); margin-bottom: 9px; }
  .mo-op-block p { font-family: var(--font-serif, 'Cormorant Garamond', serif); font-size: 17px; line-height: 1.5; color: var(--text-main, #1F2942); margin: 0; }
  .mo-opener { display: flex; align-items: center; justify-content: center; }
  @media print {
    section.reading-section.mo-opener {
      width: 210mm !important; height: 296mm !important; min-height: 296mm !important; max-height: 296mm !important;
      padding: 0 !important; margin: 0 !important; box-sizing: border-box !important; overflow: hidden !important; position: relative !important;
      background: #E8EFF4 !important; display: flex !important; align-items: center !important; justify-content: center !important;
      page-break-before: always !important; break-before: page !important;
      page-break-after: always !important; break-after: page !important;
    }
    body.bw-mode section.reading-section.mo-opener { background: #fff !important; }
    body.bw-mode .mo-op-kicker, body.bw-mode .mo-op-heading, body.bw-mode .mo-op-text p { color: #000 !important; }
    body.bw-mode .mo-op-heading::after { background: #000 !important; }
  }
</style>`;

// Přidá obsah za stránku "Jak pracovat s rozborem".
function addNavigation(html, pages) {
  const anchored = addChapterAnchors(html);
  let out = anchored.html;
  const toc = renderTocHTML(anchored.chapters, pages);
  const how = out.indexOf('<section class="reading-section how-to-work"');
  if (how >= 0) {
    const end = out.indexOf("</section>", how) + "</section>".length;
    out = out.slice(0, end) + toc + out.slice(end);
  }
  out = out.replace("</head>", NAV_CSS + "\n</head>");
  return out;
}

module.exports = { addNavigation, CHAPTERS, NAV_CSS };
