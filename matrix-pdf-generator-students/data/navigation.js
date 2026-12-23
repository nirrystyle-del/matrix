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
    "Může se stát, že se Vás něco dotkne nebo Vám bude nepříjemné to číst. To je v pořádku, většinou se nás nejvíc dotýká právě to, co je pro nás teď aktuální. Všímejte si hlavně negativních projevů a zkuste je poznat ve svých vztazích, i v těch minulých. Intimita se podle mě velmi rychle mění, když člověk začne mluvit o svých potřebách nahlas, nejdřív sám se sebou a potom i s partnerem.",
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
    "Vztahový kanál ukazuje, jaký partner je pro Vás přirozený, jaké vztahy Vám dávají oporu a co je pro Vás ve vztahu nejdůležitější. Vztahy podle mě ovlivňujeme v první řadě sami sebou, svým vnitřním světem, a partner je do určité míry naším zrcadlem.",
    "Proto tuto část čtěte dvakrát. Poprvé jako popis partnera, který k Vám sedí, a podruhé jako zrcadlo toho, co do vztahu přinášíte Vy sami. Potom si to porovnejte se svými dosavadními vztahy. Pokud se v nich opakují stejné potíže, je to téma, na kterém je dobré začít pracovat nejdřív u sebe, a teprve potom řešit partnera.",
    "Může se stát, že je popsaný klidný, rodinný a spolehlivý partner, a Vás celý život přitahují nestálí a nedostupní lidé. Může to ukazovat, že zatím volíte podle starých zranění a Váš přirozený partner na Vás teprve čeká, až budete připraveni pustit ho k sobě."
  ],
  "kap-partner": [
    "Tady najdete, jak se Váš ideální partner projevuje v plusu a jak v mínusu. I ten nejlepší partner má obě strany, stejně jako my, a popis v mínusu Vám ukazuje, co se ve vztahu může dít, když jeden z Vás vypadne ze své síly.",
    "Při čtení si všímejte, které vlastnosti Vás na lidech přitahují a které Vás naopak zraňují. Často zjistíte, že Vás přitahují lidé, kteří Vám ukazují přesně Vaše citlivá místa. Díky tomu dokážete správného člověka rozpoznat dřív a zároveň lépe porozumíte tomu, kdo už vedle Vás je.",
    "Partner v plusu může být popsaný jako velkorysý a štědrý, a Vy jste přitom zažili spíš partnery, kteří Vás kontrolovali penězi. Je to stejná energie v mínusu. Hodně záleží i na tom, v jakém stavu jste tehdy byli Vy sami, protože podle toho si partnera vybíráme."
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
    "Podle názvu by člověk čekal, že se bude celý život obětovat pro druhé. Přitom se tato karma velmi často projevuje tak, že Vám všechno jde lehce, lidé Vám pomáhají, dveře se otevírají a navenek vypadáte jako šťastný člověk. Uvnitř ale může zůstávat nespokojenost nebo pocit, že něco není dořešené, a právě tam je potřeba se podívat."
  ],
  "21-4-10": [
    "Potlačená duše",
    "Člověk by čekal někoho tichého, kdo se nechá ovládat a nikdy se neozve. Stejně tak to ale může být obráceně: člověk, který reaguje výbušně na každou drobnost, hned se brání a nenechá se od nikoho omezovat. Za tímhle bojem je pořád stejná stará bolest z potlačení."
  ],
  "15-20-5": [
    "Rebel",
    "Člověk by čekal, že bude celý život bojovat s rodiči a porušovat pravidla. Může to ale být i úplně naopak: velmi potlačené dítě, které má s rodiči na první pohled dobrý vztah, ale svoje přání neustále odkládá na později a snaží se přizpůsobit, jen aby rodiče nerozesmutnilo. Vzpoura je tam pořád, jen je schovaná uvnitř."
  ],
  "18-9-9": [
    "Mudrc-kouzelník / Poustevník",
    "Člověk by čekal samotáře, který sedí doma nad knihami a s nikým se nebaví. Můžete být ale naopak velmi společenští, mít kolem sebe spoustu lidí a být pořád v kontaktu, a přitom nikomu neukážete, co opravdu víte a cítíte. Takový člověk pak bývá sám i uprostřed lidí."
  ],
  "15-5-8": [
    "Zrada, vášně v rodině",
    "Člověk by čekal někoho, kdo podvádí, lže a nechá se strhnout vášněmi. Může to ale být i člověk, který je až přehnaně věrný a poctivý, hlídá každé své slovo, a přesto se znovu a znovu ocitá v situacích, kdy ho zradí někdo blízký. Téma cti a věrnosti tam tedy je, jen se ukazuje přes zradu od druhých."
  ],
  "3-22-19": [
    "Nenarozené dítě",
    "Podle názvu by člověk čekal, že se karma bude týkat hlavně dětí nebo těhotenství. Velmi často se ale projevuje jinak: dospělý člověk, který navenek všechno zvládá, a přitom v sobě nosí malé dítě, které pořád čeká na mámino objetí a na potvrzení, že je milované. Vztah s matkou může vypadat úplně normálně, a stejně tam něco chybí."
  ],
  "6-17-11": [
    "Ztracený talent",
    "Člověk by čekal někoho, kdo neví, co umí, a nikdy nic nezkusil. Může to ale být i člověk velmi úspěšný, který pracuje od rána do večera, má výsledky i uznání, a přitom dělá něco, co ho vnitřně vůbec nenaplňuje. Talent pak zůstává schovaný za spoustou práce a výkonů."
  ],
  "6-8-20": [
    "Zklamání Rodu",
    "Člověk by čekal spory s rodinou a přerušené vztahy. Můžete ale mít s rodiči na první pohled krásný vztah, jezdit za nimi, pomáhat jim a dělat všechno pro to, aby byli spokojení. Jenže pořád máte pocit, že si jejich lásku musíte zasloužit, a právě tady karma působí."
  ],
  "6-5-17": [
    "Pýcha / Krása",
    "Podle názvu by člověk čekal někoho pyšného, kdo se povyšuje nad ostatní. Často je to ale přesně obráceně: člověk, který se podceňuje, má pocit, že není dost krásný ani dost dobrý, a bojí se ukázat, co umí. I tady jde pořád o sebehodnotu, jen se projevuje podceňováním."
  ],
  "3-7-22": [
    "Vězeň",
    "Člověk by čekal někoho, kdo je v něčem uvězněný, ve vztahu, v práci nebo v závislosti. Můžete ale působit jako úplně svobodný člověk, který se nikde dlouho nezdrží, cestuje, mění práce i vztahy a nic ho nesvazuje. Často je to útěk před tím, že by se člověk musel na něco opravdu zavázat a nést za to odpovědnost."
  ],
  "12-19-7": [
    "Válečník",
    "Člověk by čekal někoho tvrdého, kdo jde přes mrtvoly a s každým bojuje. Může to ale být i člověk, který se konfliktům vyhýbá za každou cenu, raději ustoupí a svoje ambice potlačí, protože se bojí vlastní síly. Bojovník v něm přitom pořád je a čeká, až si ho člověk dovolí pustit ven."
  ],
  "18-6-15": [
    "Temný mág",
    "Podle názvu by člověk čekal někoho, kdo druhé ovládá a manipuluje jimi. V životě to ale bývá i obráceně: člověk, který se sám nechává manipulovat, podléhá cizímu vlivu a ve vztazích neumí říct ne. I tady jde o moc nad vědomím, jen ji v rukou drží někdo jiný."
  ],
  "21-7-13": [
    "Ničení a smrt mnoha duší",
    "Název zní velmi těžce a člověk se ho může leknout. V životě se ale tato karma často projevuje úplně jinak, třeba velkou potřebou pomáhat a zachraňovat, prací v medicíně, v záchranářství nebo s lidmi v krizi, a někdy i tím, že člověk těžko snáší násilí a nespravedlnost ve světě. I tohle je projev stejné karmy, když ji člověk žije v plusu."
  ],
  "9-12-3": [
    "Osamělá žena / Připoutání k matce",
    "Člověk by čekal někoho osamělého, kdo nemá partnera. Můžete ale žít dlouho ve vztahu nebo v manželství, a přesto se cítit sami, protože nejsilnější citové pouto máte pořád s maminkou a partner jako by stál až na druhém místě. Člověk se pak cítí osamělý přímo ve vztahu."
  ],
  "21-10-7": [
    "Válečník víry",
    "Člověk by čekal někoho, kdo ostatním vnucuje svou pravdu a se všemi se hádá. Může to ale být i člověk tichý a laskavý, který druhým neustále pomáhá, radí jim a zachraňuje je, i když ho o to nikdo nežádal. I tohle je vnucování své pravdy, i když na první pohled vypadá laskavě."
  ],
  "6-14-8": [
    "Diktátor",
    "Podle názvu by člověk čekal někoho, kdo všechny ovládá a rozkazuje. Často je to ale naopak člověk, který žije velmi nenápadně a skromně, svou sílu schovává a bojí se jakékoli moci, protože někde uvnitř cítí, jak velký vliv by mohl mít."
  ],
  "9-15-6": [
    "Svět vášní a pohádek",
    "Člověk by čekal někoho, kdo žije divoce, mění partnery a hledá jednu vášeň za druhou. Může to ale být i člověk velmi uzavřený a slušný, který navenek žije úplně obyčejný život a všechny svoje fantazie, nápady a touhy schovává jen pro sebe. Ten svět pohádek v něm přitom žije dál, jen o něm nikdo neví."
  ],
  "12-16-4": [
    "Císař",
    "Člověk by čekal někoho panovačného, kdo všechno řídí a ovládá. Může to ale být i úplně naopak: člověk, který nechce mít žádnou odpovědnost, nechává rozhodovat ostatní a sám se drží v pozadí. Téma moci je tam stejně silné, protože člověk tu moc celou odevzdává ostatním."
  ],
  "3-13-10": [
    "Odmítnutí sebe",
    "Název zní velmi těžce a nemusí se Vás vůbec doslova týkat. Velmi často se tato karma projevuje tak, že člověk navenek žije úplně normálně, ale svoje přání a sny pořád odkládá, nežije svůj vlastní život a cítí se, jako by jen přežíval. I tohle je odmítání sebe, jen probíhá potichu."
  ],
  "21-10-16": [
    "Duchovní kněz / Průvodce",
    "Člověk by čekal někoho hluboce věřícího, kdo ostatní duchovně vede. Může to ale být i člověk, který duchovní věci úplně odmítá, ničemu nevěří a všechno si potřebuje ověřit rozumem. I takový člověk se ale pořád točí kolem otázky víry."
  ],
  "18-6-6": [
    "Milostná magie / Zbavení volby v lásce",
    "Podle názvu by člověk čekal někoho, kdo se snaží partnera k sobě připoutat za každou cenu. Může to ale být i člověk, který se lásky bojí, drží si od vztahů odstup a nikoho k sobě blízko nepustí, jen aby nemusel prožívat strach, že o lásku přijde."
  ],
  "9-3-21": [
    "Dozorce",
    "Člověk by čekal někoho, kdo se povyšuje a kontroluje ostatní. Může to ale být i člověk, který se sám cítí neustále sledovaný, hodnocený a omezovaný a celý život má pocit, že ho někdo drží zkrátka. Kontrola a oddělenost tam tedy jsou, jen je člověk zažívá na sobě."
  ],
  "15-8-11": [
    "Fyzická agrese",
    "Člověk by čekal někoho agresivního, kdo se pere a řeší věci silou. Může to ale být i člověk velmi mírný, který svůj vztek celý život potlačuje, nikdy se neozve a všechno spolkne. Síla, která nemůže ven, se potom často projeví v těle nebo ve vztazích."
  ],
  "18-3-12": [
    "Oběť a Zachránce",
    "Člověk by čekal někoho, kdo se lituje a hraje si na oběť. Velmi často to ale vypadá obráceně: člověk, který neustále zachraňuje ostatní, stará se o všechny kolem a sám o pomoc nikdy nepožádá. I za touhle rolí zachránce se ale pořád schovává oběť."
  ]
};
const KARMA_ALIASES = { "9-9-18": "18-9-9", "9-18-9": "18-9-9" };

const PROGRAM_EXAMPLES = {
  "Adopce": "Čekali byste, že budete neustále přebírat cizí starosti a zachraňovat druhé. Může to být i naopak: člověk, který se bojí do čehokoli cizího zasáhnout, nikdy si neřekne o místo, které mu patří, a svou práci i zásluhy raději nechá jiným.",
  "Inkvizice": "Čekali byste, že budete druhým něco zakazovat a kontrolovat je. Velmi často je to ale vnitřní hlas, který zakazuje hlavně Vám, takže si sami nedovolíte odpočinout, utratit peníze za sebe nebo udělat něco jen pro radost.",
  "Pohádkový svět. Spisovatel, režisér": "Čekali byste snílka a umělce, který píše nebo tvoří. Můžete být ale i velmi praktický člověk s obyčejnou prací, který svou fantazii nikomu neukazuje a nechává ji žít jen ve své hlavě, třeba když si představuje, jak by mohl jeho život vypadat.",
  "Odveta": "Podle názvu byste čekali člověka, který si pamatuje každou křivdu a čeká na odvetu. Může se to ale projevovat i tak, že všechno přejdete s úsměvem, a o to déle si to v sobě nesete a o to víc Vás to vyčerpává.",
  "Špatná společnost/dobrá společnost": "Čekali byste, že se dostanete do špatné společnosti nebo pod vliv silného vůdce. Můžete být ale i velmi samostatní, do žádné skupiny nepatřit a stranit se lidí právě proto, že se bojíte, že byste se v nich ztratili.",
  "Muzeum, nedostupnost / Přístup k cennostem": "Čekali byste, že si nebudete moct dovolit krásné věci a pohodlí. Může to být ale i tak, že doma krásné věci máte, a stejně je nepoužíváte, šetříte je na zvláštní příležitost a nedovolíte si je užít.",
  "Zbavit se starého": "Čekali byste člověka, který doma hromadí staré věci a nic nevyhodí. Velmi často je to ale v hlavě a ve vztazích: byt můžete mít úplně čistý a prázdný, a přitom se pořád držíte starých křivd, lidí nebo představ, které už dávno nefungují.",
  "Krása (fyzická nebo duchovní)": "Na první pohled by se zdálo, že se budete hodně zabývat vzhledem a tím, jak působíte. Může to ale být i úplně naopak: člověk, který o sebe skoro nepečuje, schovává se v pohodlném oblečení a nechce, aby se na něj někdo díval.",
  "Rukojmí": "Čekali byste, že se ocitnete v nějaké opravdu těžké situaci. Velmi často se ale program projeví mnohem tišeji, tím, že si přestanete vážit toho, co máte, zdraví, blízkých nebo klidu, a uvidíte to až ve chvíli, kdy hrozí, že o to přijdete.",
  "Manipulace s dětmi": "Čekali byste, že budete ovlivňovat děti nebo partnera. Může to ale být i opačně, že jste sami jako dítě žili podle cizí vůle nebo tak žijete teď ve vztahu, a to, co vytváříte, Vám nikdy úplně nepatří.",
  "Mimikry": "Čekali byste, že budete kopírovat úspěšné lidi. Může se to ale projevovat tak, že se v každé společnosti chováte jinak, přizpůsobíte se každému, a když jste sami, nevíte, kým vlastně jste.",
  "Beznaděj": "Čekali byste člověka smutného, který nevidí smysl. Můžete ale působit jako velký optimista, který všechny kolem povzbuzuje, a přitom sami sobě uvnitř moc nevěříte a o svých vlastních snech pochybujete.",
  "Soukromí": "Čekali byste, že budete nosit cizí tajemství. Může to ale být i tak, že sami nikomu nic neřeknete, své soukromí si hlídáte až přehnaně a nikoho k sobě opravdu blízko nepustíte.",
  "Imaginární svoboda": "Čekali byste člověka, který žije svobodně a podle sebe. Můžete ale žít úplně usazeně, mít stabilní práci i rodinu, a uvnitř mít pocit, že jste svobodu nikdy nezažili a jen o ní sníte.",
  "Veřejná hanba": "Čekali byste, že se Vám stane něco trapného na veřejnosti. Mnohem častěji se to ale projeví strachem: raději nic neřeknete, nevystoupíte a nezkusíte nic nového, jen abyste nevypadali směšně.",
  "Vtip/vážnost": "Čekali byste člověka, který všechno zlehčuje vtipem. Můžete být ale i velmi vážní, všechno berete do hloubky a humor si nedovolíte, protože máte pocit, že by Vás pak lidé nebrali vážně.",
  "Ticho": "Člověk by si představil někoho tichého, kdo málo mluví. Můžete ale mluvit hodně a rádi, a přesto o tom nejdůležitějším, o svých pocitech a o tom, co opravdu chcete, nikdy nic neřeknete.",
  "Čistý tok": "Čekali byste člověka duchovního, který pomáhá lidem. Program se ale může projevit i tak, že duchovní věci úplně odmítáte, a o to víc pak cítíte únavu a prázdnotu, protože Vaše energie nemá kam proudit.",
  "Vzrušení, rizika, adrenalin": "Podle názvu by to byl člověk, který vyhledává adrenalin a riziko. Můžete ale být i velmi opatrní, nic neriskovat a adrenalin si nevědomě dodávat jinak, třeba hádkami, dramaty ve vztazích nebo tím, že všechno děláte na poslední chvíli.",
  "Mučení, šikana": "Čekali byste, že budete v pozici někoho, kdo ubližuje, nebo komu ubližují. Velmi často se to ale děje uvnitř: k sobě jste přísnější, než by k Vám kdy byl kdokoli jiný, a za každou chybu se trestáte.",
  "Past": "Na první pohled by se zdálo, že se ocitnete v situaci, ze které není cesty ven. Můžete ale mít naopak tolik možností a nápadů, že se nedokážete pro žádnou rozhodnout, a právě to se stane Vaší pastí.",
  "Podvádění ze strany žen, problémy s mateřstvím": "Čekali byste zklamání od žen kolem sebe. Může se to ale projevit i tak, že péči a podporu nedokážete přijmout, nic si nevezmete a pomoc od druhých odmítnete dřív, než ji vůbec nabídnou.",
  "Vyhoření / Vzplanutí": "Čekali byste člověka, který jede naplno, až vyhoří. Může to ale být i člověk, který se do ničeho naplno nepustí, protože se bojí, že by se zase vyčerpal, a energie v něm pak zůstává nevyužitá.",
  "Zrada a zhýralost": "Čekali byste divoký život a zrady. Můžete ale žít velmi skromně a slušně, a přitom zrazovat hlavně sami sebe tím, že děláte malé věci, přestože máte sílu na velké.",
  "Strach ze zklamání, opakování podvodu": "Čekali byste, že Vás lidé budou opakovaně podvádět. Může to ale být i člověk, který se zklamání bojí natolik, že nikomu nedůvěřuje, všechno kontroluje a raději nic nečeká, aby nebyl zklamaný.",
  "Milionářský kód": "Podle názvu to vypadá, že budete bohatí. Může se ale stát, že peníze máte, a přesto se pořád cítíte v nedostatku, nebo naopak vyděláváte málo, protože se velkých peněz potají bojíte.",
  "Změna uspořádání / Cizí místo": "Čekali byste, že se budete často stěhovat a měnit prostředí. Můžete ale žít celý život na jednom místě a pořád mít pocit, že tam nepatříte a že Vaše místo je někde jinde.",
  "Mlha": "Čekali byste člověka zmateného, který neví, co chce. Můžete ale působit naprosto jasně a rozhodně, a přitom se rozhodovat podle domněnek a podle toho, co si myslíte, že si myslí ostatní.",
  "Ztráta autority": "Čekali byste, že nebudete respektovat starší a učitele. Může to být i naopak, že autority až přehnaně uznáváte, sami sebe za autoritu nikdy nepovažujete a svoje zkušenosti podceňujete.",
  "Strach z naplnění kariéry": "Čekali byste, že se budete bát kariéry. Můžete ale pracovat strašně moc a být v práci úspěšní, a přitom se pořád vyhýbat tomu jednomu kroku, který by Vás posunul na úplně novou úroveň.",
  "Speciální mise, exkluzivní": "Čekali byste člověka výjimečného a výrazného. Můžete se ale snažit být úplně obyčejní a nenápadní, svou jinakost schovávat, a právě proto se v obyčejném životě cítíte tak nesví.",
  "Trenér, krotící agresi": "Čekali byste klidného člověka, který zklidní každý konflikt. Může to ale být i člověk, který kolem sebe pořád přitahuje agresivní lidi a situace a ještě neví, že právě on je ten, kdo je umí zkrotit.",
  "Akademické znalosti": "Člověk by si řekl, že půjde o někoho, kdo studuje a má tituly. Můžete ale školu nesnášet nebo ji nedokončit, a přitom se celý život učíte sami, čtete a potřebujete všemu do hloubky rozumět.",
  "Vězeňský program": "Čekali byste, že budete v nějakém omezení nebo nesvobodě. Můžete ale působit úplně svobodně a přitom sami sebe svazovat pravidly, povinnostmi a tím, co se má, takže se necítíte volně ani ve vlastním domě.",
  "Konečnost bytí": "Čekali byste, že kolem Vás bude hodně konců a rozpadů. Může se to ale projevovat i tak, že nic nedokážete ukončit a táhnete vztahy, práce i projekty, které už dávno skončily.",
  "Pošlapat víru / Obnovit víru": "Čekali byste člověka, který hledá něco výjimečného a silně věří. Můžete ale působit jako člověk, který nevěří vůbec ničemu, a přitom v sobě nosíte velké zklamání z toho, čemu jste kdysi věřili.",
  "Škody na majetku": "Čekali byste, že budete přicházet o věci a majetek. Může to ale být i člověk, který se o své věci tak bojí, že je přehnaně hlídá, a strach o majetek mu bere víc radosti než samotná ztráta.",
  "Zmizení rodu. Degenerace / Síla rodu": "Podle názvu by se zdálo, že se rod bude zmenšovat nebo zanikat. Můžete ale mít velkou rodinu a hodně příbuzných, a přitom se v ní cítit úplně sami, bez opravdového spojení s předky.",
  "Sebedestrukce": "Čekali byste člověka, který si sám ničí život. Velmi často se to ale projevuje nenápadně, třeba přetěžováním, nedostatkem spánku nebo tím, že si nikdy nedovolíte odpočinout, dokud tělo samo neřekne dost.",
  "Harmonie, znamení": "Čekali byste, že budete výrazně jiní než ostatní. Můžete ale svou jinakost celý život potlačovat, snažit se zapadnout a být jako všichni, a právě to Vám bere přirozenou harmonii.",
  "Vina pro všechny": "Čekali byste, že se budete pořád cítit vinni. Může se to ale projevovat i jako zachraňování: pořád pomáháte, nesete za ostatní víc odpovědnosti, než musíte, a vinu cítíte až ve chvíli, kdy si dovolíte myslet na sebe.",
  "Znehodnocení": "Čekali byste, že budete znehodnocovat druhé. Velmi často ale znehodnocujete hlavně sami sebe, své výsledky, své tělo i to, co máte, a pochvalu od druhých nedokážete přijmout.",
  "Neplodnost": "Podle názvu byste čekali téma dětí. Program se ale velmi často týká výsledků: hodně pracujete, hodně dáváte, a přesto Vám práce nepřináší plody, které by odpovídaly tomu, kolik jste do ní vložili.",
  "Systémová chyba, viry": "Čekali byste člověka, který všude vidí chyby. Může to ale být i člověk, který chyby vidí, jenže na ně nikdy nahlas neupozorní, aby nikoho neurazil, a sám pak trpí v systému, který nefunguje.",
  "Tajná láska": "Čekali byste, že budete mít tajný vztah. Mnohem častěji je to ale tajná láska ke svým vlastním touhám a snům, které si nikdy nedovolíte nahlas přiznat ani sami sobě.",
  "Strach z důvěry v Boha": "Čekali byste člověka, který nevěří ve vyšší sílu. Můžete ale být i velmi věřící, a přitom všechno kontrolovat a plánovat, protože v hloubi duše nevěříte, že se o Vás život postará.",
  "Lakomost": "Čekali byste člověka, který šetří a nerad dává. Může to být ale i člověk velmi štědrý k ostatním, který je lakomý hlavně k sobě, na sebe nikdy nic neutratí a vlastní potřeby odkládá.",
  "Vychloubání": "Čekali byste člověka, který se rád chlubí. Můžete ale naopak svoje úspěchy schovávat a zlehčovat, a přitom uvnitř velmi toužíte, aby je někdo viděl a ocenil.",
  "Posvátná oběť": "Čekali byste, že budete obětovat pohodlí kvůli vyšším hodnotám. Může to být ale i obráceně, že obětujete zdraví a vztahy kvůli práci a jistotám, a právě přes tento program se učíte, co je opravdu důležité.",
  "Komplex závislých vztahů / Komfort": "Čekali byste, že budete závislí na partnerovi. Můžete ale působit velmi nezávisle, nikoho nepotřebovat, a přitom se bát být sami se sebou, a proto pořád něco dělat, abyste nemuseli cítit prázdno.",
  "Strach z přijetí magické moci": "Čekali byste člověka, který se zajímá o energie a léčení. Můžete ale tyto věci úplně odmítat a smát se jim, a přitom mít silnou intuici, kterou si nedovolíte brát vážně.",
  "Přecenění síly, nespolehlivost upevnění/pojištění": "Čekali byste, že se budete spoléhat na to, co už máte. Může se to ale projevit i opačně, neustálou nejistotou, že nic nevydrží, a potřebou se pořád pojišťovat a hlídat.",
  "Mnohorozměrný úspěch/Dar jako těžké břemeno („dar krále Midase“, „Zlatý dar“)": "Čekali byste velký úspěch v mnoha oblastech. Můžete ale mít tolik talentů a cest, že žádnou nedotáhnete do konce, a úspěch, který by mohl být velký, se rozdrobí.",
  "Vysoká duchovní mise sjednocení": "Čekali byste člověka, který kolem sebe sjednocuje lidi. Můžete ale být i samotář, který se skupinám vyhýbá, a přitom se lidé přirozeně sbližují, když jste mezi nimi.",
  "Vyhoštění ze systému": "Čekali byste, že Vás odněkud vyhodí nebo vyloučí. Může to ale být i člověk, který se systému úplně přizpůsobí, potlačí svou vůdčí sílu a pak se v něm dusí.",
  "Nebezpečí na cestě, pohyb vpřed, rozhodování": "Čekali byste člověka, který se hodně pohybuje a riskuje. Můžete ale dlouho stát na místě a bát se jakéhokoli rozhodnutí, a právě to stání je pro Vás největší nebezpečí.",
  "Ochrana důležitých zájmů": "Čekali byste člověka, který si pevně hájí to, na čem mu záleží. Velmi často ale hájíte všechny kolem a svoje vlastní zájmy odsouváte, jako by nebyly důležité.",
  "Spiknutí, spiklenci": "Čekali byste, že budete něco tajně organizovat. Může to ale být i tak, že máte pocit, že se ostatní spikli proti Vám, a nevidíte, jak velký vliv sami máte na lidi kolem sebe.",
  "Skryté tajemství": "Čekali byste člověka, který něco skrývá před ostatními. Mnohem častěji ale něco tajíte sami před sebou, své stránky, které jste ještě neobjevili, protože se do sebe bojíte podívat.",
  "Imobilizace": "Čekali byste člověka, který zamrzne na jednom místě. Můžete ale působit velmi aktivně, pořád něco dělat, a přitom se roky točit v kruhu ve stejných názorech a reakcích.",
  "Chrám/znesvěcení": "Čekali byste, že si vytvoříte svůj uzavřený svět. Může to být ale i naopak, že žádný vlastní prostor nemáte, všichni k Vám chodí, jak chtějí, a Vy si nedokážete ohlídat své hranice.",
  "Paralelní láska": "Podle názvu byste čekali dva vztahy najednou. Velmi často se to ale týká zájmů a tvorby: máte rozdělanou spoustu věcí najednou a srdce se Vám trhá mezi několika směry.",
  "Apogeum (krach). Nejlepší/nejhorší": "Čekali byste člověka, který chce být ve všem nejlepší. Může to ale být i člověk, který se raději vůbec nepokusí, protože kdyby to nebylo na sto procent, bylo by to pro něj horší než nic.",
  "Nikdo": "Čekali byste, že budete bojovat proti systému a pravidlům. Můžete se ale systému tiše podřídit, splynout s davem a mít pocit, že jste nikdo, protože jste svou vlastní cestu nikdy nezkusili.",
  "Život v dostatku": "Čekali byste, že budete žít v dostatku. Může se ale stát, že naplno fungujete jen v krizi: když je zle, jste nejlepší, a když je klid, nevíte si se sebou rady a dostatek si nedovolíte užít.",
  "Neklidné duše": "Čekali byste, že se kolem Vás bude pořád něco dít. Můžete ale žít navenek velmi klidně a neklid nosit uvnitř, v hlavě, ve spánku nebo v pocitu, že Vám pořád něco chybí.",
  "Magické poznání. Idealizace rodiny": "Čekali byste, že rodinu budete idealizovat. Může to být i naopak, že jste z rodiny velmi zklamaní a přísně ji soudíte, a to jen proto, že jste od ní čekali příliš mnoho.",
  "Zapouzdření, pohřbení/rozbití, nebezpečné skladování": "Čekali byste, že budete věci dlouho nosit v sobě. Můžete ale naopak všechno hned vyslovit a hned řešit, a to nejdůležitější, co v sobě zraje, nenecháte dozrát a uspěcháte to.",
  "Skrývání pravdy": "Možná si řeknete, že přece nikdy nelžete. Přitom se program může projevovat tak, že o sobě mlčíte, nikomu neukážete, jak Vám opravdu je, a na otázku, jak se máte, vždycky odpovíte, že dobře. I tohle patří ke skrývání pravdy, i když přitom nikomu nelžete.",
  "Rozvod": "Podle názvu byste čekali rozvod. Program se ale často projeví tak, že zůstanete ve vztahu, kde se každý vyvíjí jinou rychlostí, a svůj vlastní růst zpomalíte, jen aby partner nezůstal pozadu.",
  "Falešný": "Čekali byste, že budete něco předstírat. Velmi často je to ale život, který navenek vypadá dobře a správně, a přitom necítíte, že je opravdu Váš.",
  "Přinášení dobra a přinášení štěstí": "Čekali byste, že budete druhým nosit štěstí. Může se ale stát, že dobro dáváte všem kromě sebe, a pak se cítíte prázdní a nedocenění.",
  "Porušení hierarchie": "Čekali byste, že budete porušovat pravidla a hierarchii. Můžete je ale dodržovat až přehnaně, a o to víc Vás pak rozčiluje, když je nedodržují ostatní.",
  "Zaměření/Rozptýlení": "Čekali byste člověka s velkými cíli. Můžete ale mít tolik plánů, že se rozptýlíte do všech stran, a z velkého cíle zbude jen spousta rozdělaných věcí.",
  "Vězeň / Návrat svobody": "Čekali byste, že budete něčím spoutaní. Můžete ale utíkat před každým závazkem a mít pocit svobody, a přitom Vás svazuje právě strach z toho, že byste se na něco opravdu zavázali.",
  "Krása, útulnost v domově": "Čekali byste krásný a útulný domov. Můžete ale mít doma chaos a nepořádek, a přesto cítit, jak moc Vás prostředí ovlivňuje a jak špatně se Vám v něm odpočívá.",
  "Diktátor / Otevření síly ve prospěch lidí": "Čekali byste někoho, kdo ostatní ovládá. Často je to ale člověk, který svou sílu schovává, protože se bojí, že by s ní někomu ublížil.",
  "Duše přinesená v oběť / Neopodstatněná oběť": "Čekali byste, že se budete obětovat pro druhé. Můžete ale působit jako člověk, kterému všechno jde lehce, a přitom uvnitř cítíte bolest, o které nikdo neví.",
  "Osamělá žena / Připoutání k matce": "Čekali byste osamělost. Můžete ale žít ve vztahu, a přitom nejsilnější citové pouto mít pořád s maminkou, takže partner stojí jakoby na druhém místě.",
  "Válečník / Odmítání touhy dobývat": "Čekali byste bojovníka, který jde tvrdě za cílem. Můžete se ale konfliktům vyhýbat a svou sílu schovávat, protože se jí sami bojíte.",
  "Fyzická agrese / Dokazování, navracení své pravdy": "Čekali byste agresi a boj. Můžete být ale velmi mírní, vztek v sobě potlačovat, a síla, která nemůže ven, se pak projeví v těle.",
  "Fyzické utrpení / Oběť a Zachránce": "Čekali byste roli oběti. Můžete ale být ten, kdo pořád zachraňuje ostatní a sám o pomoc nikdy nepožádá.",
  "Energetické působení na city / Milostná magie": "Čekali byste, že se budete snažit partnera k sobě připoutat. Můžete se ale lásky bát a držet si od vztahů odstup, jen abyste nemuseli cítit strach ze ztráty.",
  "Temný mág / Vládce vědomí": "Čekali byste, že budete ovlivňovat druhé. Může to ale být i opačně, že sami snadno podléháte cizímu vlivu a neumíte říct ne.",
  "Potlačená duše / Zapomenuté pravdy": "Čekali byste člověka, který se nechá ovládat. Můžete ale reagovat výbušně na každé omezení, a právě v tom se často ozývá stará bolest z potlačení.",
  "Rozklad a smrt mnoha Duší / Znovuzrození Duší": "Název zní těžce, v životě se ale často projevuje velkou potřebou pomáhat lidem v krizi nebo tím, že těžko snášíte nespravedlnost a násilí ve světě.",
  "Svobodné vztahy": "Čekali byste, že budete ve vztazích potřebovat hodně volnosti. Můžete ale žít ve velmi tradičním vztahu a uvnitř cítit, že se v něm dusíte, a nevědět proč.",
  "Lehkomyslný mluvka": "Čekali byste člověka, který řekne víc, než má. Můžete ale mlčet až přehnaně, hlídat každé slovo a bát se, že řeknete něco špatně.",
  "Překonávání obtíží": "Čekali byste, že Váš život bude těžký. Můžete ale mít život docela klidný a obtíže si nevědomě vytvářet sami, protože jen v boji cítíte, že opravdu žijete.",
  "Osamělý mudrc": "Čekali byste samotáře. Můžete být ale pořád mezi lidmi, a přesto se cítit sami, protože s nikým nemůžete mluvit o tom, co Vás opravdu zajímá.",
  "Asketa": "Čekali byste člověka, který si všechno odpírá. Může to ale být i opačně, že se do požitků vrháte až přehnaně, a přitom Vás nic opravdu nenasytí.",
  "Poutník": "Čekali byste člověka, který hodně cestuje. Můžete ale celý život žít na jednom místě a cítit neklid, protože Vaše duše potřebuje pohyb a nové obzory.",
  "Lídr": "Čekali byste člověka, který vede ostatní. Můžete se ale vedení bát, nechat rozhodovat druhé a pak se zlobit, že to dělají špatně.",
  "Inženýr": "Čekali byste člověka technického a přesného. Můžete ale působit chaoticky, a přitom v hloubi duše potřebovat všemu rozumět a mít věci pod kontrolou.",
  "Učený": "Čekali byste člověka, který hledá pravdu a hodně čte. Můžete ale dlouho žít podle cizích názorů a hotových odpovědí a teprve časem cítit, že Vám to nestačí.",
  "Ženské kouzlo": "Čekali byste přitažlivost a charisma. Může to být ale i naopak, že si svou přitažlivost nepřiznáte, schováváte se a myslíte si, že na Vás není nic zajímavého.",
  "Oběť lásky": "Čekali byste, že se pro lásku budete obětovat. Můžete ale lásku úplně odmítat a tvrdit, že ji nepotřebujete, protože jste se v ní kdysi příliš ztratili.",
  "Ambice, touha zvítězit": "Čekali byste člověka, který chce vždycky vyhrát. Můžete se ale soutěžení úplně vyhýbat, protože prohra by pro Vás byla tak bolestivá, že raději vůbec nezačnete.",
  "Duchovní stagnace": "Čekali byste, že se zastavíte v duchovním růstu. Můžete ale naopak pořád hledat nové metody, kurzy a učitele, a přitom přešlapovat na místě.",
  "Interakce": "Čekali byste člověka, který je pořád mezi lidmi. Můžete se ale lidem vyhýbat, a přitom Vás kontakt s nimi nabíjí víc, než si myslíte.",
  "Vůdčí potenciál": "Čekali byste přirozeného vůdce. Můžete ale stát v pozadí, poslouchat ostatní a pak se cítit nespokojení, protože víte, že byste to udělali lépe.",
  "Ideální láska": "Čekali byste, že budete hledat dokonalý vztah. Může se to ale projevit i tak, že ve vztahu jste, a přesto ho pořád porovnáváte s ideálem ve své hlavě, který žádný skutečný člověk nesplní.",
  "Pevnost vědění": "Čekali byste člověka s pevnými principy. Můžete ale své názory pořád měnit podle ostatních a cítit, že Vám chybí vnitřní opora.",
  "Kyvadlo rovnováhy": "Čekali byste velké výkyvy nálad. Můžete ale působit naprosto vyrovnaně a kolísání nosit uvnitř, mezi tím, co chcete, a tím, co si myslíte, že byste měli.",
  "Mírotvůrce": "Čekali byste člověka, který urovnává konflikty. Může to být ale i člověk, který kvůli klidu ustoupí vždycky, i když je to proti jeho vlastnímu pocitu spravedlnosti.",
  "Transformace": "Čekali byste život plný velkých proměn. Můžete ale změnám vzdorovat a držet se starého, a proměny pak přicházejí prudčeji, než by musely.",
  "Vědomá samota": "Čekali byste, že budete rádi sami. Můžete se ale samoty bát, mít kolem sebe pořád lidi, a přitom se neumět opřít sami o sebe.",
  "Uspořádanost": "Čekali byste člověka, který má všechno uspořádané. Můžete mít ale v životě chaos, a o to víc toužit po řádu, který si zatím neumíte vytvořit.",
  "Pevnost ducha": "Čekali byste člověka, který všechno vydrží. Můžete ale působit křehce, a přitom mít v sobě sílu, kterou jste ještě nevyzkoušeli.",
  "Idealista": "Čekali byste snílka, který věří v lepší svět. Můžete ale působit velmi cynicky a nevěřit ničemu, a přitom být uvnitř jen hluboce zklamaní ve svých ideálech.",
  "Hledání svobody": "Čekali byste člověka, který bojuje za svobodu. Můžete se ale přizpůsobovat a snášet tlak, a svobodu hledat jen ve snech nebo v únicích.",
  "Ambice a energie": "Čekali byste člověka plného ohně a ambicí. Můžete ale působit unaveně a bez chuti, protože svůj oheň už dlouho nemáte kde uplatnit.",
  "Vykonavatel osudů": "Čekali byste, že budete měnit osudy druhých. Můžete se ale vlivu bát a zůstávat neutrální, a přitom lidé kolem Vás reagují na Vaši přítomnost víc, než tušíte.",
  "Nepřijetí vlastního těla (krásy)": "Čekali byste, že se nebudete mít rádi. Můžete ale o své tělo až přehnaně pečovat, cvičit a hlídat se, a přesto se v něm necítit dobře.",
  "Patriarcha": "Čekali byste člověka, který drží řád a vede rodinu. Můžete ale odpovědnost odmítat a nechávat ji druhým, a cítit, že Vám chybí pevná půda pod nohama.",
  "Mrcha": "Podle názvu byste čekali výraznou a provokativní osobnost. Můžete být ale tichí a nenápadní, svou energii schovávat, a o to silněji v sobě cítit napětí, které nemůže ven.",
  "Diplomat": "Čekali byste člověka, který umí najít správná slova. Může to být ale i člověk, který kvůli klidu mlčí a svůj názor nikdy neřekne.",
  "Oběť pro sen": "Čekali byste, že kvůli snu obětujete pohodlí. Můžete ale sen úplně odložit, žít pohodlně, a přitom cítit, že Vám něco důležitého chybí.",
  "Vědomá oběť": "Čekali byste člověka, který jde vědomě přes těžkosti. Můžete se ale těžkostem vyhýbat, a život Vás k nim pořád vrací, dokud jimi neprojdete.",
  "Trenér": "Čekali byste člověka, který posouvá ostatní. Můžete ale tlačit hlavně sami sebe, být k sobě přísní a k ostatním jen jemní.",
  "Pán svého osudu": "Čekali byste člověka, který má život pevně v rukou. Můžete ale žít podle ostatních, čekat, až za Vás rozhodnou, a mít pocit, že Váš život řídí někdo jiný.",
  "Osvícený": "Čekali byste člověka hlubokého, který jde pod povrch věcí. Můžete ale žít velmi rychle a povrchně a hloubku k sobě nepouštět, protože by Vás mohla zabolet.",
  "Bezhlavý romantik": "Čekali byste velkou emocionalitu a romantiku. Můžete ale působit velmi rozumně a chladně a city schovávat, aby Vás nemohly zranit.",
  "Osvobození": "Čekali byste člověka, který touží po svobodě. Můžete ale žít v závislosti na lidech, zvycích nebo strachu a ani si nevšimnout, jak moc Vás svazují.",
  "Nedostatek víry v sebe sama": "Čekali byste nejistého člověka. Můžete ale působit velmi sebevědomě, a přitom uvnitř pořád pochybovat a potřebovat potvrzení od druhých.",
  "Zvrat osudu": "Čekali byste náhlé zvraty. Můžete ale žít velmi předvídatelně a vyhýbat se změnám, a pak přijde zvrat, který jste si nevybrali.",
  "Cesta pokušení": "Čekali byste, že budete podléhat pokušení. Můžete se ale hlídat tak přísně, že si nedovolíte ani obyčejnou radost, a tak s pokušením vlastně bojujete pořád.",
  "Promarněná šance": "Čekali byste, že Vám šance budou utíkat. Může to ale být i tak, že šance pořád přicházejí, a Vy čekáte na lepší chvíli, až budete připravení.",
  "Metamorfózy osudu": "Čekali byste život plný proměn. Můžete se ale snažit, aby se nic neměnilo, a o to bolestivěji pak prožíváte změny, které přijdou samy.",
  "Oheň lásky": "Čekali byste velkou vášeň a lásku. Můžete ale své city tlumit, žít vztah klidně a rozumně a cítit, že v něm chybí oheň.",
  "Tvůrce nové reality": "Čekali byste člověka, který bourá staré a tvoří nové. Můžete ale žít úplně podle starých pravidel a uvnitř cítit, že Vás to dusí.",
  "Láska bez hranic": "Čekali byste otevřené srdce pro všechny. Může to být ale i člověk, který se kvůli zraněním uzavřel a nikoho k sobě nepustí.",
  "Úspěšný vládce": "Čekali byste člověka, který umí vést a vládnout. Můžete ale odpovědnost odmítat, nechat věci plynout v chaosu a pak se cítit bezmocní."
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
  CHAPTERS.forEach(function (ch) {
    const idx = out.indexOf(ch.marker);
    if (idx < 0) return;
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
