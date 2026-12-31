# Meteg según el acento del pasuk (31/12/2026)

## Qué cambió en el motor
1. **Tehilim:** con 3 o más palabras seguidas, el motor reconoce el pasuk y pone el meteg donde lo indican los teamim del Códice de Leningrado (tabla `VERSE_ACCENT`, sin texto, generada con `tools/acento_tehilim/generar.py`). La fonética usa ese mismo acento, también cuando la palabra es aguda. El meteg escrito por el usuario manda siempre.
2. **Otros textos:** `stressLaw` reúne leyes de acento por terminación (מִמֶּנִּי, הֵנָּה, וַיָּבֹאוּ, עָלַיִךְ, בָּהֶם, בְּרִיתִי, רוּחֲךָ, הַבַּיִת, הַמְּדִינָה, הַשָּׁמַיְמָה, וַיִּבֶן). No es una lista de palabras; los casos ambiguos quedan afuera y anotados en el código.
3. Nunca se pone meteg sobre un jataf (אֱמֶת). La grafía «émet» no cambia.
4. **Prioridad del acento:** meteg escrito → pasuk → lista de cotejos de octubre → leyes. Antes la lista de octubre ganaba siempre.

## Medición
Meteg en los 55 salmos FINAL (el motor recibe el hebreo sin marcas y se compara con el máster):

| Motor | Bien | Faltan | Sobran | De lo que pone, acierta | De lo que va, encuentra |
| --- | --- | --- | --- | --- | --- |
| 05/11/2026 | 1.127 | 312 | 35 | 97,0 % | 78,3 % |
| Antes de hoy | 1.141 | 302 | 29 | 97,5 % | 79,1 % |
| Ahora | 1.421 | 22 | 2 | 99,9 % | 98,5 % |

(La fila del 05/11 se midió contra el máster sin corregir el salmo 2.) No es del todo a ciegas: algunas reglas se ajustaron mirando estos salmos. Los teamim son una fuente independiente.
Rafé: 511 bien, 5 faltan, 5 sobran.
Fuera de Tehilim (`tools/acento_tehilim/medir_reglas.mjs`, Tanaj sin Tehilim, palabras sueltas): cobertura 83,4 % → 95,3 %, precisión 95,1 % → 97,9 %.
Fonética generada contra la fonética FINAL, 6.301 palabras, sin contar mayúsculas: 0 diferencias con el meteg escrito (el motor anterior: 52); 15 si se borra el meteg del hebreo (el motor anterior: 215).

Por qué antes fallaba 1 de cada 5: el 93 % que se informó al entrenar contaba todas las palabras, incluidas las que no llevan meteg; el árbol decidía por palabra suelta, y ArtScroll marca el acento de ese pasuk; y el control «el meteg no cambia la fonética» frenaba 234 de 301 marcas porque la fonética también tenía mal el acento.

## ¿Es correcta la regla «sin meteg = aguda»?
Es la forma de imprimir de ArtScroll, no una preferencia de JD. Contra los teamim del Códice, en los salmos FINAL: 2.963 palabras de dos o más vocales sin meteg y con acento conocido; 2.961 son agudas y 2 son graves (145 más, sin dato).
Las 2 excepciones, vistas en foto sin meteg: 2:8 נַחֲלָתֶךָ «najalateja» y 9:5 עָשִׂיתָ «'asita». Se dejan como están.

## Errores corregidos en la fonética FINAL
33 palabras agudas escritas como graves. El hebreo FINAL no lleva meteg.
- **29, con OK del titular** (respaldo `jd_backup_20261231_*_pre_29_acentos`): 6:3 nivhalú · 10:5 bahem · 10:7 alá · 18:1 hashirá · 18:10 va'arafel · 18:24 me'avoní · 25:11 vesalajtá, la'avoní · 25:16 ve'aní · 26:6 mizbajajá · 27:4 shivtí · 29:2 hishtajavú · 30:10 beridtí · 31:10 'ení, uvitní · 31:11 ba'avoní · 50:5 verití · 50:16 verití · 50:21 ojijajá · 68:11 le'aní · 69:6 leivaltí · 69:22 bevarutí · 76:6 namú · 85:8 veyesh'ajá · 104:30 rujajá · 127:5 mehem · 139:2 shivtí · 139:16 bahem · 147:1 navá.
- **4 más de la misma clase, vistas en la foto** (respaldo `jd_backup_20261231_*_pre_4_acentos`): 17:3 zamotí · 69:20 uvoshtí · 130:4 haselijá · 139:7 aná.
- **Salmo 2**, leído en la foto (respaldo `jd_backup_20261231_*_pre_salmo_2`): 2:2 אֶֽרֶץ, 2:3 מִמֶּֽנּוּ, 2:7 יְלִדְתִּֽיךָ, 2:8 וְאֶתְּֿנָה y וַאֲחֻזָּתְֿךָ, 2:9 תְּנַפְּֿצֵם, 2:12 חֽוֹסֵי (fonética «jose»).
Las aprobaciones de los 55 salmos coinciden con el texto. Salmos 91, 112, 120 y 147: iguales a la foto.

## Excepciones viejas: auditoría
- **Lista de cotejos de octubre (389 versículos):** 565 acentos, 15 distintos del meteg del máster o del pasuk. 9 daban mal el acento: 5:10 nejoná, 5:11 mimo'atsotehem, 5:13 katsiná, 6:7 mitatí, 8:8 tsoné y sadái, 9:4 veyovedú, 17:3 zamotí, 19:14 etam. Los otros 6 no cambiaban la lectura. Ya no se aplica ninguno. De 159 palabras con shevá na, 11 se retiraron porque el máster FINAL no lleva rafé ahí: 4:5, 7:1, 7:3, 7:9, 7:10, 9:3, 10:10, 11:2, 16:1, 17:8, 18:41. Hoy la lista cambia 74 palabras, casi todas mayúsculas reverenciales, y las 74 coinciden con el FINAL.
- **Excepciones de lectura por palabra:** 30. Ninguna contradice el acento del Tanaj; 9 no cambian nada (el motor ya da lo mismo) y no molestan.
- **Listas de acento (47 formas):** ninguna contradice el Tanaj; 4 no aparecen en él.

## Pruebas viejas actualizadas (OK del titular, 31/12/2026)
- `artscroll-app-sheva`, `artscroll-app-second-batch`, `artscroll-app-third-batch`, `tehilim-reviewed-regression`: 48 palabras de los datos de octubre, iguales hoy al máster FINAL.
- `psalm1-marks-artscroll` (1:4 רֽוּחַ con meteg) y `tehilim-artscroll-five` (47:2 «hari'u»).
- `kol-hi-kamats-katan-20261105` y `errores-forzados-20261228`: «Vayákom», «Vatákom», «Vayáshov». Con kamats katán en la última sílaba, el acento no puede estar ahí.
- `psalm-14-live-audit`: el repositorio judaica-design-system sigue con el salmo 14 viejo; en tres palabras (14:4, 14:5) se compara con el FINAL.

## Decisiones anteriores que ninguna ley nueva pisa
- «émet» (02/12/2026), «Tihyená» suelta, «HaKoraj» (06/11) y «majar» (11/10).
- «vera'evú»: וְרָעֵבוּ sin meteg. Con meteg, וְרָעֵֽבוּ, «vera'evu». Los másters de Birkat tienen las dos formas.

## Límites
- 22 metegs FINAL que el motor no pone: יְרוּשָׁלַֽם, y palabras con maqaf, doble marca o acento distinto del Códice.
- Vav conversiva (וְאָמַרְתָּ) fuera de Tehilim: depende del contexto, no se decide.
- Salmos no FINAL y otros textos: la fonética guardada no se regeneró.

## Palabras de los másters que cambian al regenerar
447 apariciones, 312 formas, sobre 45.831 palabras, contra el motor publicado antes. La fonética guardada de los textos que no son FINAL no se tocó.

| Veces | Hebreo | Antes | Ahora | Dónde |
| --- | --- | --- | --- | --- |
| 7 | בָּהֶם | báhem | bahem | Tehilim; Kriat Shemá al Hamitá · Jabad; Kriat Shemá al Hamitá · Ashkenazí |
| 7 | לָמוֹ | lamó | lamo | Tehilim |
| 6 | אֲלֵהֶם | aléhem | alehem | Kriat Shemá al Hamitá · Jabad; Kriat Shemá de bolsillo · Jabad; Kriat Shemá al Hamitá · Sefaradí; Kriat Shemá al Hamitá · Ashkenazí; Kriat Shemá de bolsillo · Sefaradí; Kriat Shemá de bolsillo · Ashkenazí |
| 6 | אָנִי | aní | ani | Tehilim |
| 6 | בָּכֶם | bájem | bajem | Kriat Shemá al Hamitá · Jabad; Kriat Shemá de bolsillo · Jabad; Kriat Shemá al Hamitá · Sefaradí; Kriat Shemá al Hamitá · Ashkenazí; Kriat Shemá de bolsillo · Sefaradí; Kriat Shemá de bolsillo · Ashkenazí |
| 6 | חוּשָׁה | jushá | jusha | Tehilim |
| 6 | יְרַנֵּנוּ | yeranenú | yeranenu | Perek Shirá · General; Tehilim |
| 5 | הֶאָח | héaj | heaj | Tehilim |
| 5 | כְּשַׂמֵּחֲךָ | kesamejaja | kesamejajá | Sheva Berajot · Jabad; Sheva Berajot · Sfard; Sheva Berajot · Sefaradí; Sheva Berajot · Ashkenazí; Sheva Berajot · Ashkenazí + Sefaradí |
| 5 | לֶעָנִי | le'ani | le'aní | Eshet Jail · Jabad; Eshet Jail · Sfard; Eshet Jail · Sefaradí; Eshet Jail · Ashkenazí; Tehilim |
| 5 | עֵינִי | 'eni | 'ení | Tehilim |
| 4 | וִיהַלְֿלוּהָ | vihaleluhá | vihaleluha | Eshet Jail · Jabad; Eshet Jail · Sfard; Eshet Jail · Sefaradí; Eshet Jail · Ashkenazí |
| 4 | וַיְאַשְּֿׁרוּהָ | vaiasheruhá | vaiasheruha | Eshet Jail · Jabad; Eshet Jail · Sfard; Eshet Jail · Sefaradí; Eshet Jail · Ashkenazí |
| 4 | וַתָּקׇם | Vatakom | Vatákom | Eshet Jail · Jabad; Eshet Jail · Sfard; Eshet Jail · Sefaradí; Eshet Jail · Ashkenazí |
| 4 | לַכְּֿנַעֲנִי | lakena'ani | lakena'aní | Eshet Jail · Jabad; Eshet Jail · Sfard; Eshet Jail · Sefaradí; Eshet Jail · Ashkenazí |
| 4 | פִּיהָ | Pihá | Piha | Eshet Jail · Jabad; Eshet Jail · Sfard; Eshet Jail · Sefaradí; Eshet Jail · Ashkenazí |
| 4 | רוּמָה | Rumá | Ruma | Tehilim |
| 4 | תֶּחֱטָאוּ | tejetaú | tejetau | Kriat Shemá al Hamitá · Ashkenazí |
| 3 | בַּכֵּסֶה | bakesé | bakese | Kidush del día · Shabat y fiestas · Sfard; Kidush del día · Shabat y fiestas · Jabad + Sefaradí; Kidush del día · Shabat y fiestas · Ashkenazí + Sefaradí |
| 3 | וְנִוָּשֵׁעָה | venivashe'á | venivashe'a | Tehilim |
| 3 | וְעָנִי | ve'ani | ve'aní | Tehilim |
| 3 | וַיָּנַח | vayanaj | vayánaj | Kidush del día · Shabat y fiestas · Sfard; Kidush del día · Shabat y fiestas · Jabad + Sefaradí; Kidush del día · Shabat y fiestas · Ashkenazí + Sefaradí |
| 3 | כִּסְאֲךָ | Kisaja | Kisajá | Tehilim |
| 3 | לָמָּה | Lamá | Lama | Tehilim |
| 3 | מִזְבַּחֲךָ | mizbajaja | mizbajajá | Tehilim; Kriat Shemá al Hamitá · Jabad |
| 3 | נָאוָה | nava | navá | Perek Shirá · General; Tehilim |
| 3 | קֹרַח | Koraj | Kóraj | Birkat Hamazón · Jabad; Tehilim |
| 2 | בְרִיתִי | veriti | verití | Tehilim |
| 2 | דָּעַת | da'at | dá'at | Perek Shirá · General; Tehilim |
| 2 | הִשְׁתַּחֲווּ | hishtajavu | hishtajavú | Tehilim |
| 2 | הָבָה | Havá | Hava | Tehilim |
| 2 | וְהִשְׁתַּחֲווּ | vehishtajavu | vehishtajavú | Tehilim |
| 2 | וְחַטָּאתִי | vejatati | vejatatí | Tehilim; Kriat Shemá al Hamitá · Jabad |
| 2 | וְעֹשֶׂה | ve'osé | ve'ose | Birkat Hamazón · Jabad; Birkat Hamazón · Sfard |
| 2 | וְשַׂמְתִּי | Vesamti | Vesamtí | Tehilim |
| 2 | וִיסוֹבְֿבוּ | visovevú | visóvevu | Tehilim |
| 2 | וַעֲרָפֶל | va'aráfel | va'arafel | Tehilim |
| 2 | וּמֵחַטָּאתִי | umejatati | umejatatí | Tehilim; Kriat Shemá al Hamitá · Jabad |
| 2 | זְרוֹעֲךָ | zero'aja | zero'ajá | Tehilim |
| 2 | חַטָּאתִי | jatati | jatatí | Tehilim |
| 2 | חָטָאנוּ | jatanú | jatanu | Kriat Shemá al Hamitá · Jabad |
| 2 | יְדַבֵּרוּ | yedaberú | yedaberu | Tehilim |
| 2 | יְהַלֵּכוּ | yehalejú | yehaleju | Perek Shirá · General; Tehilim |
| 2 | יֶהֱמוּ | yehemu | yehemú | Tehilim |
| 2 | יָעַר | ya'ar | yá'ar | Tehilim |
| 2 | יֹאבֵדוּ | yovedú | yovedu | Tehilim |
| 2 | יֹאמְֿרוּ | Yomerú | Yómeru | Tehilim |
| 2 | לְעָנִי | le'ani | le'aní | Perek Shirá · General; Tehilim |
| 2 | לָמָּה | lamá | lama | Tehilim |
| 2 | מְלֶאכֶת | melejet | meléjet | Hadlakat Nerot · Sfard; Hadlakat Nerot · Ashkenazí |
| 2 | מֵהֶם | méhem | mehem | Tehilim |
| 2 | מֵעֲוֺנִי | me'avoni | me'avoní | Tehilim |
| 2 | מוֹצֵא | motsé | motse | Perek Shirá · General; Tehilim |
| 2 | נִבְהֲלוּ | nivhalu | nivhalú | Tehilim |
| 2 | נִדְמוּ | nidmu | nidmú | Tehilim |
| 2 | נֶאֶמְנוּ | neemnu | neemnú | Tehilim |
| 2 | נַחֲמוּ | najamu | najamú | Perek Shirá · General |
| 2 | עֹשֵׂה | 'osé | 'ose | Tehilim |
| 2 | עוּרָה | 'Urá | 'Ura | Tehilim |
| 2 | פֹּעֲלֵי | po'alé | pó'ale | Tehilim |
| 2 | צֹעַן | Tso'án | Tso'an | Tehilim |
| 2 | קָרָאוּ | karaú | karau | Tehilim |
| 2 | רוּחֲךָ | rujaja | rujajá | Tehilim |
| 2 | שִׁבְתִּי | shivti | shivtí | Tehilim |
| 2 | שִׁירוּ | Shirú | Shiru | Tehilim |
| 2 | שָּׁחַר | shajar | shájar | Tehilim |
| 2 | שָׁבַע | shavá' | shava' | Tehilim; Kriat Shemá al Hamitá · Jabad |
| 2 | שָׁמָרוּ | shamarú | shamaru | Tehilim |
| 2 | תְמוּתָה | temuta | temutá | Tehilim |
| 2 | תָּגֵלְֿנָה | taguelená | taguélena | Tehilim; Kriat Shemá al Hamitá · Jabad |
| 1 | אֱיָלוּתִי | eyaluti | eyalutí | Tehilim |
| 1 | אֱלֹהָיִךְ | Elohayij | Eloháyij | Kriat Shemá al Hamitá · Ashkenazí |
| 1 | אֲזַמֵּרָה | azamerá | azamera | Tehilim |
| 1 | אִוִּתִיהָ | ivitihá | ivitiha | Tehilim |
| 1 | אִמְרוּ | imerú | imrú | Tehilim |
| 1 | אֵבוֹשָׁה | evoshá | evosha | Tehilim |
| 1 | אֵיתָם | étam | etam | Tehilim |
| 1 | אֶעְלֹזָה | e'lozá | e'loza | Tehilim |
| 1 | אֶצֹּרָה | etsorá | etsora | Tehilim |
| 1 | אָבֹא | avó | avo | Tehilim |
| 1 | אָכְֿלָה | ajelá | ájela | Tehilim |
| 1 | אָלָה | Ala | Alá | Tehilim |
| 1 | אָנָּה | ana | aná | Tehilim |
| 1 | אָנָּה | Ana | Aná | Tehilim |
| 1 | אָנָה | Ana | Aná | Tehilim |
| 1 | אֹהֲבָיִךְ | ohavayij | ohaváyij | Tehilim |
| 1 | אׇזְנִי | ozni | ozní | Tehilim |
| 1 | אוֹדִיעֲךָ | odi'aja | odi'ajá | Tehilim |
| 1 | אוֹדֶה | odé | ode | Tehilim |
| 1 | אוֹכִיחֲךָ | ojijaja | ojijajá | Tehilim |
| 1 | בְּאַרְמְֿנוֹתָיִךְ | bearmenotayij | bearmenotáyij | Tehilim |
| 1 | בְּבָרוּתִי | bevaruti | bevarutí | Tehilim |
| 1 | בְּרִדְתִּי | beridti | beridtí | Tehilim |
| 1 | בְּרִיתִי | beriti | berití | Tehilim |
| 1 | בְקַשְׁתִּי | vekashti | vekashtí | Tehilim |
| 1 | בֵּיתִי | beti | betí | Tehilim |
| 1 | בַּלֹּתִי | baloti | balotí | Tehilim |
| 1 | בַּעֲוֺנִי | ba'avoni | ba'avoní | Tehilim |
| 1 | בָּאנוּ | banú | banu | Tehilim |
| 1 | בָּצַע | batsá' | batsa' | Tehilim |
| 1 | בֹּאוּ | boú | bou | Perek Shirá · General |
| 1 | בֹּאוּ | Boú | Bou | Tehilim |
| 1 | בֹּגְֿדֵי | boguedé | bóguede | Perek Shirá · General |
| 1 | בוֹשׁוּ | voshú | voshu | Tehilim |
| 1 | דִּבְרֵי | diveré | divré | Tehilim |
| 1 | דָרָשׁוּ | darashú | darashu | Tehilim |
| 1 | דּוֹמִּי | domí | domi | Tehilim |
| 1 | הִשְׁתַּחֲווּ | Hishtajavu | Hishtajavú | Tehilim |
| 1 | הֵיטִיבָה | hetivá | hetiva | Perek Shirá · General |
| 1 | הֵפֵרוּ | heferú | heferu | Perek Shirá · General |
| 1 | הַסְּֿלִיחָה | haselija | haselijá | Tehilim |
| 1 | הַצְדִּיקוּ | hatsdikú | hatsdiku | Tehilim |
| 1 | הַצְלִיחָה | hatslija | hatslijá | Tehilim |
| 1 | הַצִּילוּ | hatsilú | hatsilu | Tehilim |
| 1 | הַשְּׁכִינָה | hashejina | hashejiná | Igueret HaRamban · General |
| 1 | הַשִּׁירָה | hashira | hashirá | Tehilim |
| 1 | הַשָּׁחַת | hashajat | hashájat | Tehilim |
| 1 | הָיְֿתָה | Hayetá | Háyeta | Tehilim |
| 1 | הָיְֿתָה | hayetá | háyeta | Tehilim |
| 1 | הָיָה | hayá | haya | Tehilim |
| 1 | הָיוּ | hayú | hayu | Tehilim |
| 1 | הָלָכוּ | halajú | halaju | Tehilim |
| 1 | הָמוּ | Hamu | Hamú | Tehilim |
| 1 | הָקִיצָה | hakitsá | hakitsa | Perek Shirá · General |
| 1 | הָרִיעוּ | hari'ú | hari'u | Perek Shirá · General |
| 1 | הוֹדִיעוּ | hodi'ú | hodi'u | Perek Shirá · General |
| 1 | הוֹדוּ | hodú | hodu | Tehilim |
| 1 | הוֹשִׁיעָה | hoshi'a | hoshi'á | Tehilim |
| 1 | הוּלָּלוּ | hulalú | hulalu | Tehilim |
| 1 | וְאֶעֶלְצָה | vee'eletsá | vee'eltsá | Tehilim |
| 1 | וְאֶשְׁכֹּנָה | veeshkoná | veeshkona | Tehilim |
| 1 | וְגִילוּ | veguilú | veguilu | Tehilim |
| 1 | וְגוּרוּ | vegurú | veguru | Tehilim |
| 1 | וְהִשְׁתַּחֲוִי | vehishtajaví | vehishtájavi | Tehilim |
| 1 | וְהֵמָּה | vehemá | vehema | Tehilim |
| 1 | וְהוֹסַפְתִּי | vehosafti | vehosaftí | Tehilim |
| 1 | וְזַמֵּרוּ | vezamerú | vezameru | Tehilim |
| 1 | וְיִסָּחֲךָ | veyisajaja | veyisajajá | Tehilim |
| 1 | וְיִשְׂמָחוּ | veyismajú | veyismaju | Tehilim |
| 1 | וְיֶשְׁעֲךָ | veyesh'aja | veyesh'ajá | Tehilim |
| 1 | וְיַחֲלֹפוּ | veyajalofú | veyajalofu | Tehilim |
| 1 | וְיָשֻׁבוּ | Veyashuvú | Veyashuvu | Tehilim |
| 1 | וְיֹאבְֿדוּ | veyóvedu | veyovedú | Tehilim |
| 1 | וְיֹשְֿׁבֵי | veyoshevé | veyósheve | Perek Shirá · General |
| 1 | וְכַתּוֹתִי | Vejatoti | Vejatotí | Tehilim |
| 1 | וְנִכְרָעָה | venijra'á | venijra'a | Perek Shirá · General |
| 1 | וְנִקְרָאֲךָ | venikraaja | venikraajá | Perek Shirá · General |
| 1 | וְסָלַחְתָּ | vesalajta | vesalajtá | Tehilim |
| 1 | וְעֵדֹתִי | ve'edoti | ve'edotí | Tehilim |
| 1 | וְעֹשֶׂה | Ve'osé | Ve'ose | Birkat Hamazón · Sefaradí |
| 1 | וְקוּמָה | vekumá | vekuma | Tehilim |
| 1 | וְתוֹכַחְתִּי | vetojajti | vetojajtí | Tehilim |
| 1 | וִינַשְּֿׂאֲךָ | vinaseaja | vinaseajá | Igueret HaRamban · General |
| 1 | וַאֲזַמֵּרָה | vaazamerá | vaazamera | Tehilim |
| 1 | וַיִּֽבֶן | Vayivén | Vayiven | Tehilim |
| 1 | וַיִּחַר | Vayijar | Vayíjar | Tehilim |
| 1 | וַיִּצָּמְֿדוּ | Vayitsamedú | Vayitsámedu | Tehilim |
| 1 | וַיֵּרָגְנוּ | Vayeragnu | Vayeragnú | Tehilim |
| 1 | וַיַּגִּידוּ | vayaguidú | vayaguidu | Tehilim |
| 1 | וַיַּכְעִיסוּ | Vayaj'isú | Vayaj'isu | Tehilim |
| 1 | וַיַּקְצִיפוּ | Vayaktsifú | Vayaktsifu | Tehilim |
| 1 | וַיָּצִיצוּ | vayatsitsú | vayatsitsu | Tehilim |
| 1 | וַיֹּאמְֿרוּ | Vayomerú | Vayómeru | Tehilim |
| 1 | וַיּוֹכַח | vayojaj | vayójaj | Tehilim |
| 1 | וַיּוֹרֶד | vayored | vayóred | Tehilim |
| 1 | וַיּוֹשֶׁב | Vayoshev | Vayóshev | Tehilim |
| 1 | וַנָּעֻפָה | vana'ufá | vana'ufa | Tehilim |
| 1 | וַעֲוֺנִי | va'avoni | va'avoní | Tehilim |
| 1 | וַתְּֿפַלְּֿטֵמוֹ | vatefaletemó | vatefaletemo | Tehilim |
| 1 | וַתְּֿשֹׁקְֿקֶהָ | vateshokekehá | vateshokekeha | Tehilim |
| 1 | וַתִּטָּעֶהָ | vatita'ehá | vatita'eha | Tehilim |
| 1 | וָאֶתְקוֹטָטָה | vaetkotatá | vaetkotata | Tehilim |
| 1 | וּבְרִיתִי | uvriti | uvrití | Tehilim |
| 1 | וּבִטְנִי | uvitni | uvitní | Tehilim |
| 1 | וּבׇשְׁתִּי | uvoshti | uvoshtí | Tehilim |
| 1 | וּזְרוֹעֲךָ | uzro'aja | uzro'ajá | Tehilim |
| 1 | וּכְלָיוֹת | ujelayot | ujlayot | Tehilim |
| 1 | וּלְמֵזַח | ulmezaj | ulmézaj | Tehilim |
| 1 | וּמְשַׂנְאַי | umsaneái | umsanái | Tehilim |
| 1 | וּפָקַדְתִּי | Ufakadti | Ufakadtí | Tehilim |
| 1 | וּתְנוּ | utnu | utnú | Tehilim |
| 1 | זַמֵּרוּ | zamerú | zameru | Tehilim |
| 1 | זַמֹּתִי | zamoti | zamotí | Tehilim |
| 1 | זָרוּ | zarú | zaru | Tehilim |
| 1 | חַטָּאתִי | Jatati | Jatatí | Tehilim |
| 1 | חָזוּ | jazú | jazu | Perek Shirá · General |
| 1 | חָטְֿאוּ | jateú | játeu | Tehilim |
| 1 | חוֹסֵי | josé | jose | Kriat Shemá al Hamitá · Ashkenazí |
| 1 | חוּשָׁה | Jushá | Jusha | Tehilim |
| 1 | טַעֲמוּ | Ta'amu | Ta'amú | Tehilim |
| 1 | טָמְֿנוּ | tamenú | támenu | Tehilim |
| 1 | יְדֵכֶם | yedéjem | yedejem | Tehilim |
| 1 | יְכַחֲשׁוּ | yejajashú | yejájashu | Tehilim |
| 1 | יְלַחֵכוּ | yelajejú | yelajeju | Tehilim |
| 1 | יְנֻגָּעוּ | yenuga'ú | yenuga'u | Tehilim |
| 1 | יְסַפֵּרוּ | yesaperú | yesaperu | Tehilim |
| 1 | יְרַצֵּחוּ | yeratsejú | yeratseju | Tehilim |
| 1 | יְשַׁוֵּעוּ | yeshave'ú | yeshave'u | Perek Shirá · General |
| 1 | יִדְכֶּה | Yideké | Yidké | Tehilim |
| 1 | יִטְרֹף | yiterof | yitrof | Tehilim |
| 1 | יִירָאוּ | yiraú | yirau | Tehilim |
| 1 | יִירָשׁוּ | yirashú | yirashu | Tehilim |
| 1 | יִכָּרֵתוּ | yikaretú | yikaretu | Tehilim |
| 1 | יִנְצֹרוּ | yintsorú | yintsoru | Tehilim |
| 1 | יִקְרָאֲךָ | yikraaja | yikraajá | Igueret HaRamban · General |
| 1 | יִשְׁמֹרוּ | yishmorú | yishmoru | Tehilim |
| 1 | יִשְׂבָּעוּ | yisba'ú | yisba'u | Tehilim |
| 1 | יִשְׂחָקוּ | yisjakú | yisjaku | Tehilim |
| 1 | יִתְהַלָּלוּ | yithalalú | yithalalu | Tehilim |
| 1 | יִתְמֹלָלוּ | yitmolalú | yitmolalu | Tehilim |
| 1 | יִתְעַנּוּ | yit'anu | yit'anú | Tehilim |
| 1 | יֵבֹשׁוּ | yevoshú | yevoshu | Tehilim |
| 1 | יֵבֹשׁוּ | Yevoshú | Yevoshu | Tehilim |
| 1 | יֶהֱמוּ | Yehemu | Yehemú | Tehilim |
| 1 | יֶחְפָּרוּ | yejparú | yejparu | Tehilim |
| 1 | יַבִּיטוּ | yabitú | yabitu | Igueret HaRamban · General |
| 1 | יַגִּידוּ | yaguidú | yaguidu | Tehilim |
| 1 | יַגִּיעוּ | yagui'ú | yagui'u | Tehilim |
| 1 | יַחְגְּֿרֶהָ | yajguerehá | yajguereha | Tehilim |
| 1 | יַעֲלֹזוּ | ya'alozú | ya'alozu | Tehilim |
| 1 | יַפְרִיחוּ | yafrijú | yafriju | Tehilim |
| 1 | יַקְרִיבוּ | yakrivú | yakrivu | Tehilim |
| 1 | יַרְשִׁיעוּ | yarshi'ú | yarshi'u | Tehilim |
| 1 | יָעֲצוּ | ya'atsu | ya'atsú | Tehilim |
| 1 | יוֹרְֿדֵי | yoredé | yórede | Tehilim |
| 1 | יוּכָלוּ | yujalú | yujalu | Tehilim |
| 1 | כְּנָעַן | Kena'án | Kena'an | Tehilim |
| 1 | כַּאֲבֶל | kaável | kaavel | Tehilim |
| 1 | כַּצִּנָּה | katsina | katsiná | Tehilim |
| 1 | כָּלוּ | kalú | kalu | Tehilim |
| 1 | כָּרוּ | Karú | Karu | Tehilim |
| 1 | כּוֹכְֿבֵי | kojevé | kójeve | Tehilim |
| 1 | לְאִוַּלְתִּי | leivalti | leivaltí | Tehilim |
| 1 | לְבוּשִׁי | levushí | levushi | Tehilim |
| 1 | לְיִשְׁרֵי | leyisheré | leyishré | Tehilim |
| 1 | לִקְרָאתִי | likrati | likratí | Tehilim |
| 1 | לַעֲוֺנִי | la'avoni | la'avoní | Tehilim |
| 1 | לָּמוֹ | lamó | lamo | Tehilim |
| 1 | לָשֹׂבַע | lasová' | lasova' | Tehilim |
| 1 | מְחִתָּה | mejita | mejitá | Tehilim |
| 1 | מְלׇשְׁנִי | Meloshni | Meloshní | Tehilim |
| 1 | מְשָׁחֲךָ | meshajaja | meshajajá | Tehilim |
| 1 | מִטָּתִי | mitati | mitatí | Tehilim |
| 1 | מִיָּעַר | miya'ar | miyá'ar | Tehilim |
| 1 | מִמֹּעֲצוֹתֵיהֶם | mimo'atsotéhem | mimo'atsotehem | Tehilim |
| 1 | מִסָּעַר | misa'ar | misá'ar | Tehilim |
| 1 | מֵאֹיְֿבַי | Meoyevái | Meóyevai | Tehilim |
| 1 | מַחֲסִי | majasí | májasi | Tehilim |
| 1 | מָטָה | matá | mata | Tehilim |
| 1 | מָצְֿאָה | matseá | mátsea | Perek Shirá · General |
| 1 | מָצָאוּ | matsaú | matsau | Tehilim |
| 1 | מוֹסְֿדֵי | mosedé | mósede | Tehilim |
| 1 | מוֹצָאֵי | motsaé | motsae | Tehilim |
| 1 | נְכוֹנָה | nejona | nejoná | Tehilim |
| 1 | נִאֲצוּ | niatsu | niatsú | Tehilim |
| 1 | נִירָא | nirá | nira | Tehilim |
| 1 | נִסְתָּרָה | nistará | nistara | Tehilim |
| 1 | נִשְׁבָּרָה | nishbará | nishbara | Tehilim |
| 1 | נֵצַח | netsaj | nétsaj | Tehilim |
| 1 | נַחְלָה | najlá | najla | Tehilim |
| 1 | נָאָצוּ | naatsú | naatsu | Tehilim |
| 1 | נָמוּ | namu | namú | Tehilim |
| 1 | סוּרוּ | Surú | Suru | Tehilim |
| 1 | עֲוֺנִי | 'avoni | 'avoní | Tehilim |
| 1 | עִנּוּ | 'Inu | 'Inú | Tehilim |
| 1 | עֵינִי | 'Eni | 'Ení | Tehilim |
| 1 | עֵינֵי | 'Ené | 'Ene | Tehilim |
| 1 | עָבָרוּ | 'avarú | 'avaru | Tehilim |
| 1 | עָלָיְכִי | 'alaijí | 'alaiji | Tehilim |
| 1 | עָמָדוּ | 'amadú | 'amadu | Tehilim |
| 1 | עוּרָה | 'urá | 'ura | Tehilim |
| 1 | פִּיהָ | pihá | piha | Tehilim |
| 1 | פִּלְאֲךָ | pilaja | pilajá | Tehilim |
| 1 | פִּקּוּדֵי | pikudé | pikude | Tehilim |
| 1 | פָּחֲדוּ | pajadú | pájadu | Tehilim |
| 1 | פָּחַד | pájad | pajad | Tehilim |
| 1 | פָּנוּ | panu | panú | Tehilim |
| 1 | צְרָפָתְהוּ | tserafathu | tserafátehu | Tehilim |
| 1 | צֹנֶה | Tsone | Tsoné | Tehilim |
| 1 | קַרְנִי | karni | karní | Tehilim |
| 1 | רָבּוּ | rabú | rabu | Kriat Shemá al Hamitá · Ashkenazí |
| 1 | רָחָקוּ | rajakú | rajaku | Tehilim |
| 1 | רָמוּ | ramu | ramú | Tehilim |
| 1 | רׇדְפִי | rodfí | rodfi | Tehilim |
| 1 | שִׁירוּ | shirú | shiru | Perek Shirá · General |
| 1 | שִׁיתָה | Shita | Shitá | Tehilim |
| 1 | שִׂיחוּ | sijú | siju | Perek Shirá · General |
| 1 | שֶׁתִּקְרָאֶנָּה | shetikraená | shetikraena | Igueret HaRamban · General |
| 1 | שַׁתִּי | shati | shatí | Tehilim |
| 1 | שָׁחַת | shajat | shájat | Tehilim |
| 1 | שָׁמַע | shamá' | shama' | Perek Shirá · General |
| 1 | שָׁתוּ | shatú | shatu | Tehilim |
| 1 | שָׂבְֿעָה | save'á | sáve'a | Tehilim |
| 1 | שָׂדָי | sadai | sadái | Tehilim |
| 1 | שֹׂנַאֲךָ | sonaaja | sonaajá | Perek Shirá · General |
| 1 | שׁוּבוּ | shuvú | shuvu | Tehilim |
| 1 | שׇׁמְרֵֽנִי | shomereni | shomreni | Tehilim |
| 1 | שׇׁמְרֵֽנִי | Shomereni | Shomreni | Tehilim |
| 1 | שׇׁפְטֵֽנִי | shofeteni | shofteni | Tehilim |
| 1 | תְּכִינֶהָ | tejinehá | tejineha | Tehilim |
| 1 | תְּרוֹמַמְנָה | teromamná | teromamna | Tehilim |
| 1 | תְמִימֵי | temimé | temime | Tehilim |
| 1 | תִּפֹּלוּ | tipolú | tipolu | Tehilim |
| 1 | תִּשָּׁבַרְנָה | tishavarná | tishavarna | Tehilim |
| 1 | תִבְכֶּינָה | tivkená | tivkena | Tehilim |
| 1 | תִשְׁמָעוּ | tishma'ú | tishma'u | Tehilim |
| 1 | תַּחְגֹּרְֿנָה | tajgorená | tajgórena | Tehilim |
| 1 | תַּעֲבֹרְֿנָה | ta'avorená | ta'avórena | Tehilim |
| 1 | תַּשְׂכִּילוּ | taskilú | taskilu | Tehilim |
| 1 | תָּעוּ | ta'u | ta'ú | Tehilim |
| 1 | תָּעוּ | Ta'u | Ta'ú | Tehilim |
| 1 | תּוֹחַלְתִּי | tojalti | tojaltí | Tehilim |
