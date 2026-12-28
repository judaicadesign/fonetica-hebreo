// Batería para FORZAR errores del generador (28/12/2026). Cada caso: [causa, hebreo, esperado].
// causa '' = contraejemplo o regla vigente. 'S#' = error seguro corregido. 'D#' = era dudoso; decidido por el titular el 28/12/2026.
// Los valores esperados salen de la gramática o de decisiones ya registradas; NO de haber visto ArtScroll.
const l=(c,s)=>s.trim().split(/\s*\|\s*/).map(x=>{const k=x.lastIndexOf(' = ');return [c,x.slice(0,k),x.slice(k+3)];});
export const CAUSAS={
 S1:'Jolam sobre la consonante anterior a una vav muda',
 S2:'לִCְCָC: sustantivo leído como infinitivo',
 S3:'כל con dos o más prefijos delante',
 S4:'ר con shevá después de kamats gadol (artículo/preposición, piel)',
 S5:'וּ con dagesh + וּ: la primera vav es consonante',
 S6:'Preposición + CָCְCָה toma לָיְלָה y מָעְלָה como sustantivos con katán',
 S7:'Vav + perfecto de verbo hueco en pausa leído con katán',
 S8:'Caracteres hebreos precompuestos (U+FB1D–FB4F) cortan la palabra',
 S9:'הָיְתָה con prefijo pierde la shevá na',
 S10:'Katán bien leído en la palabra sola, perdido con tres prefijos',
 D1:'CָCְנוּ con nun de la raíz (נתן, טמן, שכן, זקן)',
 D2:'Nifal plural יִCָּCְCוּ',
 D3:'כָּֽל con meteg: gadol, se lee a (titular, 28/12/2026)',
 D4:'וִיבָרְכֵנוּ / וִיקָרְבֵנוּ y el máster sin rafé',
};
export const CASOS={
'a. kamats':[
 ...l('','כָּל = Kol | כׇּל = Kol | כָל = Jol | כׇל = Jol | וְכָל = Vejol | וְכׇל = Vejol | בְּכָל = Bejol | בְּכׇל = Bejol | לְכָל = Lejol | מִכָּל = Mikol | מִכׇּל = Mikol | וּמִכָּל = Umikol | שֶׁבְּכָל = Shebejol | שֶׁבְּכׇל = Shebejol | שֶׁכָּל = Shekol | כְּכָל = Kejol | וּבְכָל = Uvjol | וּלְכָל = Uljol | כֹּל = Kol | הַכֹּל = Hakol | כֻּלָּם = Kulam'),
 ...l('','הֵיכָלֶֽךָ = Hejaleja | הֵיכָלֶךָ = Hejaleja | הֵיכָל = Hejal | הֵיכָלוֹ = Hejaló | נִכָּלֵם = Nikalem | יִכָּלֵם = Yikalem | תִּכָּלֵם = Tikalem | כַּלְכָּלָה = Kalkalá | מַאֲכָל = Maajal | נֶאֱכָל = Neejal | יָכָל = Yajal | כָּלוּ = Kalú | כָּלָה = Kalá | כָּלֶה = Kalé'),
 ...l('','לִשְׁבָּת = Lishbot | לִשְׁבׇּת = Lishbot | בִּזְמָן = Bizmán | לִזְמָֽן = Lizmán | לִזְמַן = Lizmán | חָכְמָה = Jojmá | חׇכְמָה = Jojmá | קָדְשׁוֹ = Kodshó | קׇדְשׁוֹ = Kodshó | קָרְבָּן = Korbán | קׇרְבָּן = Korbán | לְחָכְמָה = Lejojmá | זָכְרֵנוּ = Zojrenu | זׇכְרֵנוּ = Zojrenu | חָנֵּנוּ = Jonenu | וַיָּקָם = Vayakom | וַיָּקׇם = Vayakom | וַיָּשָׁב = Vayashov | חָדְשֵׁי = Jodshé | חֳדָשִׁים = Jodashim | חָדָשִׁים = Jadashim | לְמָֽעְלָה = Lema\'la | שָׁמְרוּ = Shamerú | יָלְדָה = Yaledá | לָיְלָה = Laila | שָׁמָרְתָּ = Shamarta | בָּטָחְתִּי = Batajti'),
 ...l('S2','לִזְמָן = Lizmán | וְלִזְמָן = Velizmán | לִכְתָב = Lijtav | לִקְרָב = Likrav | לִשְׁלָל = Lishlal | לִסְפָר = Lisfar | לִפְרָט = Lifrat | לִגְבָר = Ligvar | לִדְבָר = Lidvar | לִכְלָל = Lijlal | לִנְהָר = Linhar | לִכְנָף = Lijnaf | לִשְׂכָר = Lisjar | לִזְהָב = Lizhav | לִבְשָׂר = Livsar'),
 ...l('S3','מִשֶּׁכָּל = Mishekol | וְשֶׁבְּכָל = Veshebejol | וְשֶׁמִּכָּל = Veshemikol | וּכְשֶׁכָּל = Ujshekol | לִכְשֶׁכָּל = Lijshekol'),
 ...l('S6','לְלָיְלָה = Lelaila | מִלָּיְלָה = Milaila | בְּלָיְלָה = Belaila | לְמָעְלָה = Lema\'la | מִמָּעְלָה = Mima\'la'),
 ...l('S7','וְקָמְתָּ = Vekamta | וְשָׁבְתָּ = Veshavta | וְשָׂמְתָּ = Vesamta | וְקָמְתִּי = Vekamti'),
 ...l('S10','וּכְשֶׁחָכְמָה = Ujshejojmá | מִשֶּׁחָכְמָה = Mishejojmá | וְשֶׁבְּחָכְמָה = Veshebejojmá | וְשֶׁבְּקָדְשׁוֹ = Veshebekodshó'),
 ...l('D3','כָּֽל = Kal | וְכָֽל = Vejal'),
],
'b. jolam y shuruk':[
 ...l('S1','לִכְתֹּוֽב = Lijtov | לִכְתֹּוב = Lijtov | שָׁלֹוֽם = Shalom | שָׁלֹום = Shalom | טֹוֽב = Tov | טֹוב = Tov | אָבֹות = Avot | כֹּוחַ = Kóaj | יָבֹוא = Yavó | אֹור = Or | אֹורָה = Orá | תֹּורָה = Torá | קָדֹושׁ = Kadosh | מֹושִׁיעַ = Moshía\' | יֹושֵׁב = Yoshev | יֹושְׁבֵי = Yoshevé | גֹּוי = Goy | גֹּויִם = Goyim | אֹוי = Oi | הֹולֵךְ = Holej | חֹומֹות = Jomot | צְבָאֹות = Tsevaot | גָּבֹוהַּ = Gavóah | רֹועֶה = Ro\'é | רֹועִי = Ro\'í | עֹושֶׂה = \'Osé | שֹׁופָר = Shofar | חַטֹּאות = Jatot | לֹוט = Lot'),
 ...l('','לִכְתּוֹב = Lijtov | לִכְתּוֹֽב = Lijtov | שָׁלוֹם = Shalom | שָׁלֽוֹם = Shalom | טוֹב = Tov | עָוֹן = \'Avón | עָוֺן = \'Avón | וְעָוֹן = Ve\'avón | עֲוֹנוֹת = \'Avonot | מִצְוֹת = Mitsvot | מִצְוֺת = Mitsvot | לֹוֶה = Lové | קוֹוֵי = Kové | הֹוֶה = Hové | הַוּוֹת = Havot | מְצֻוּוֹת = Metsuvot | כֹּחַ = Kóaj | יָבֹא = Yavó | יָבוֹא = Yavó'),
 ...l('','קוּם = Kum | קֽוּם = Kum | קֻם = Kum | מְצֻוֶּה = Metsuvé | צִוָּה = Tsivá | צַוֵּה = Tsavé | חַוָּה = Javá | יְשׁוּעָה = Yeshu\'á | רוּחַ = Rúaj | רֽוּחַ = Rúaj | מָוֶת = Mávet | תִּקְוָה = Tikvá | אֵלָיו = Elav | פִּיו = Piv | יַחְדָּו = Yajdav | חַיּוּת = Jayut'),
 ...l('S5','צִוּוּי = Tsivúi | כִּוּוּן = Kivún | קִוּוּ = Kivú | צִוּוּ = Tsivú | יְצַוּוּ = Yetsavú | נִוּוּל = Nivul | לִוּוּי = Livúi'),
],
'd. shevá, dagesh, furtivo, mapik, shin/sin':[
 ...l('','הָרְשָׁעִים = Haresha\'im | וְלָרְשָׁעִים = Velaresha\'im | הָֽרְשָׁעִים = Háresha\'im | שֹׁמְרֵי = Shomeré | יוֹשְׁבֵי = Yoshevé | הַלְלוּ = Halelú | יִשְׁמְרוּ = Yishmerú | יְבָרְכֵנוּ = Yevarejenu | דְּבָרְךָ = Devarejá | גָּבֹהַּ = Gavóah | אֱלֽוֹהַּ = Elóah | שָׂמֵחַ = Saméaj | מָשִׁיחַ = Mashíaj | לָהּ = Lah | אַרְצָהּ = Artsáh | יָהּ = Yah | יִשְׂרָאֵל = Yisrael | שָׂשׂוֹן = Sasón | מֹשֶׁה = Moshé | חֹשֶׁךְ = Jóshej | נָתְֿנוּ = Natenú | טָמְֿנוּ = Tamenú | יִכָּלְֿמוּ = Yikalemú | הָיְתָה = Hayetá | בָּרְכוּ = Barejú | כַּרְמֶל = Karmel'),
 ...l('S4','לָרְשָׁעִים = Laresha\'im | בָּרְשָׁעִים = Baresha\'im | לָרְעֵבִים = Lare\'evim | לָרְבִיעִי = Larevi\'í | בָּרְקִיעַ = Barekía\' | שֶׁבָּרְקִיעַ = Shebarekía\' | לָרְוָיָה = Larevayá | בָרְחָבָה = Varejavá | בָּרְכֵנוּ = Barejenu | בָּרְכֵם = Barejem | בָּרְכֵנִי = Barejeni | קָרְבֵנוּ = Karevenu'),
 ...l('S9','וְהָיְתָה = Vehayetá | שֶׁהָיְתָה = Shehayetá'),
 ...l('D1','נָתְנוּ = Natenú | וְנָתְנוּ = Venatenú | שֶׁנָּתְנוּ = Shenatenú | טָמְנוּ = Tamenú | שָׁכְנוּ = Shajenú | זָקְנוּ = Zakenú'),
 ...l('','לִשְׁבָּת = Lishbot | לִכְתָּב = Lijtov | מָתְנוּ = Matnu | צְרָפָתְהוּ = Tserafathu | וִיבָרְכֶֽנּוּ = Vivarejenu | יִקָּרְבֶנּוּ = Yikarevenu | קָמְנוּ = Kamnu | שָׁבְנוּ = Shavnu | בָּטָחְנוּ = Batajnu | אָמָרְנוּ = Amarnu | נָתַנּוּ = Natanu'),
 ...l('D2','יִלָּכְדוּ = Yilajedú | וְיִכָּלְמוּ = Veyikalemú | יִזָּכְרוּ = Yizajerú | יִכָּנְסוּ = Yikanesú | וַיִּצָּמְדוּ = Vayitsamedú | יֵחָלְצוּן = Yejaletsún | וַיִּתְעָרְבוּ = Vayit\'arevú | יִתְבָּרְכוּ = Yitbarejú'),
 ...l('D4','וִיבָרְכֵנוּ = Vivarejenu | וִיקָרְבֵנוּ = Vikarevenu'),
],
'c. Unicode raro':[
 ...l('S8','\uFB2A\u05B8\u05DC\u05D5\u05B9\u05DD = Shalom | \u05E9\u05C1\u05B8\u05DC\uFB4B\u05DD = Shalom | \uFB31\u05B8\u05E8\uFB35\u05DA\u05B0 = Baruj'),
 ...l('','יְרוּשָׁלַ\u034Fִם = Yerushaláyim | שָׁלוֹם\u00A0רַב = Shalom\u00A0rav'),
],
};
export const PREFIJOS=['וְ','הַ','בְּ','כְּ','לְ','מִ','שֶׁ','וּבְ','וְהַ','שֶׁבְּ','וְשֶׁ','כְּשֶׁ','וּכְשֶׁ','מִשֶּׁ','וְלַ','וּמִ','שֶׁהַ','וְשֶׁבְּ','לִכְשֶׁ'];
// Fuera זְמַן y נְשָׁמָה: con הַ/מִ/שֶׁ exigen dagesh; sin él ya existe el aviso de shevá tras artículo.
export const BASES=['שָׁלוֹם','מֶלֶךְ','דָּבָר','כֹּחַ','תּוֹרָה','יוֹם','רָשָׁע','אָדָם','עוֹלָם','חָכְמָה','חׇכְמָה','קָדְשׁוֹ','קָרְבָּן','אֱמֶת','לָיְלָה','שָׂרָה','צִיּוֹן','מִצְוָה','מִצְוֹת','עָוֹן','רוּחַ','פָּנִים','גָּדוֹל','הֵיכָלֶךָ','כָּל','כׇּל','טׇהֳרָה','טָהֳרָה','עָשְׁרוֹ'];
export const VECINOS=[['coma',w=>w+','],['paréntesis',w=>'('+w+')'],['corchetes',w=>'['+w+']'],['fin de renglón',w=>w+'\n'],['principio de renglón',w=>'\n'+w],['espacios',w=>'  '+w+'  '],['sof pasuk',w=>w+'׃'],['maqaf después',w=>w+'־אֶת',/-et$/],['maqaf antes',w=>'אֶת־'+w,/^et-/]];
