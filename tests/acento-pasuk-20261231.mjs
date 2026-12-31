/** Meteg según el acento del pasuk (31/12/2026). Tehilim usa los teamim del Códice de Leningrado; el resto, leyes de acento.
 * Los fragmentos con «foto» se leyeron en capturas de ArtScroll subidas por el titular (salmos 2, 91, 112, 120 y 147). */
import assert from 'node:assert/strict';
import {loadEngine} from './forzada/motor.mjs';
const E=loadEngine(new URL('../index.html',import.meta.url)),nfc=s=>s.normalize('NFC');
const sin=s=>nfc(s.normalize('NFD').replace(/[\u05BD\u05BF]/g,''));
let n=0;
// 1. foto: el texto sin marcas recupera las marcas impresas
for(const t of ['מַלְכֵי אֶֽרֶץ','וְנַשְׁלִֽיכָה מִמֶּֽנּוּ עֲבֹתֵֽימוֹ','אֲנִי הַיּוֹם יְלִדְתִּֽיךָ','שְׁאַל מִמֶּֽנִּי וְאֶתְּֿנָה גוֹיִם','כִּכְלִי יוֹצֵר תְּנַפְּֿצֵם','אַשְׁרֵי כׇּל חֽוֹסֵי בוֹ']){
  const ctx={'מַלְכֵי אֶֽרֶץ':'יִתְיַצְּֿבוּ '}[t]||'';
  assert.equal(nfc(E.applyVisualMarks(sin(ctx+t),{meteg:true,rafe:true})),nfc(ctx+t));n++;
}
// 2. la misma palabra cambia según el pasuk; suelta decide la regla
const pasuk=(t,w)=>nfc(E.applyVisualMarks(sin(t),{meteg:true})).split(' ').includes(nfc(w));
for(const [t,w] of [['כְּגֹבַהּ אַפּוֹ בַּל יִדְרֹשׁ','כְּגֹֽבַהּ'],['פָּחֲדוּ פָחַד כִּי אֱלֹהִים','פָּֽחֲדוּ'],['תִּדְּפֶנּוּ רוּחַ עַל כֵּן','רֽוּחַ'],['וְחַנּוּן אַתָּה אֵל מֶלֶךְ','אַתָּה']]){assert.ok(pasuk(t,w),t+' → '+w);n++;}
// 3. palabras agudas del pasuk: ni meteg ni acento de más en la fonética
for(const [t,w] of [['כׇּל צוֹרְרָיו יָפִיחַ בָּהֶם','bahem'],['כִּי נִבְהֲלוּ עֲצָמָי','nivhalú'],['אֶת דִּבְרֵי הַשִּׁירָה הַזֹּאת','hashirá'],['וָאֶשְׁתַּמֵּר מֵעֲוֹנִי','me\'avoní']]){
  const f=E.phonetize(t).toLowerCase().split(/\s+/);assert.ok(f.includes(w),t+' → '+f.join(' '));n++;}
// 4. la casilla de meteg no cambia la fonética; lo que escribe el usuario manda; NFC = NFD
for(const t of ['אַשְׁרֵי כׇּל חוֹסֵי בוֹ','יִתְיַצְּבוּ מַלְכֵי אֶרֶץ וְרוֹזְנִים נוֹסְדוּ יָחַד','וָאֶשְׁתַּמֵּר מֵעֲוֹנִי','טָמְנוּ גֵאִים פַּח לִי']){
  const f=E.phonetize(t);
  assert.equal(E.phonetize(E.applyVisualMarks(t,{meteg:true,rafe:true})),f,t);
  assert.equal(E.phonetize(t.normalize('NFD')),f,t+' NFD');n+=2;
}
assert.match(E.phonetize('יִתְיַצְּבוּ מַלְכֵֽי אֶרֶץ וְרוֹזְנִים'),/maljé/);
// HaleluYah sigue siendo una sola palabra (113:1)
assert.match(E.phonetize('הַלְלוּ יָהּ הַלְלוּ עַבְדֵי יְיָ הַלְלוּ אֶת שֵׁם יְיָ'),/^HaleluYah halelú 'avdé/);n++;
// 5. dos palabras no alcanzan para reconocer un pasuk
assert.equal(E.phonetize('מַלְכֵי אֶרֶץ'),'Maljé érets');assert.equal(E.phonetize('כׇּל חוֹסֵי'),'Kol josé');
// 6. leyes de acento fuera de Tehilim (medidas con el Tanaj) y sus contraejemplos
for(const [w,f] of [['מִמֶּנִּי','Mimeni'],['הֵנָּה','Hena'],['לָמָּה','Lama'],['אָנִי','Ani'],['מְלֶאכֶת','Meléjet'],['הַבַּיִת','Habáyit'],['וַיָּבֹאוּ','Vayavou'],['הֵבִיאוּ','Heviu'],['עָלַיִךְ',"'Aláyij"],['מִגְרָשֶׁהָ','Migrasheha'],
  ['אֲלֵהֶם','Alehem'],['עִמָּכֶם',"'Imajem"],['בְּרִיתִי','Berití'],['בִּתִּי','Bití'],['הַשֵּׁנִי','Hashení'],['נִבְהֲלוּ','Nivhalú'],['רוּחֲךָ','Rujajá'],['עֵינִי',"'Ení"],
  /* no cambian */ ['הוֹדוּ','Hodú'],['בָּתִּים','Batim'],['עָשׂוּ',"'Asú"],['כָּתַבְתִּי','Katavti'],['שִׁירוּ','Shirú'],['אֱמֶת','Emet'],['וְרָעֵבוּ',"Vera'evú"],['בִּדְחִילוּ','Bidjilú']]){
  assert.equal(E.phonetize(w),f,w);n++;}
for(const w of ['הַבַּֽיִת','יַֽיִן'])assert.equal(nfc(E.applyVisualMarks(sin(w),{meteg:true})),nfc(w));
// 7. nunca meteg sobre un jataf
assert.doesNotMatch(E.applyVisualMarks('אֱמֶת',{meteg:true}).normalize('NFD'),/\u05BD/);
// 8. leyes agregadas al medir contra el Tanaj sin Tehilim: [sin marcas, fonética, con marcas]
for(const [w,f,h] of [['רוּחַ','Rúaj','רֽוּחַ'],['הָרוּחַ','Harúaj','הָרֽוּחַ'],['שׁוּבוּ','Shuvu','שֽׁוּבוּ'],['וַיִּבֶן','Vayiven','וַיִּֽבֶן'],['וַיִּחַר','Vayíjar','וַיִּֽחַר'],
  ['הַשָּׁמַיְמָה','Hashamaima','הַשָּׁמַֽיְמָה'],['לְמַעְלָה',"Lema'la",'לְמַֽעְלָה'],['שֹׁחַד','Shójad','שֹֽׁחַד'],['כָּמוֹנִי','Kamoni','כָּמֽוֹנִי'],['אֱלוֹהַּ','Elóah','אֱלֽוֹהַּ'],
  /* agudas: sin meteg */ ['הַמְּדִינָה','Hamediná','הַמְּדִינָה'],['בֶּחָג','Bejag','בֶּחָג'],['הַפְּלִשְׁתִּי','Hapelishtí','הַפְּלִשְׁתִּי'],['חַטָּאתִי','Jatatí','חַטָּאתִי'],['וּבׇשְׁתִּי','Uvoshtí','וּבׇשְׁתִּי'],['צוּרִי','Tsurí','צוּרִי']]){
  assert.equal(E.phonetize(w),f,w);assert.equal(nfc(E.applyVisualMarks(w,{meteg:true})),nfc(h),w);n+=2;}
/* decisiones anteriores del titular: no las pisa ninguna ley nueva */
for(const [w,f] of [['תִּהְיֶינָה','Tihyená'],['הַקֹּרַח','HaKoraj'],['אֱמֶת','Emet'],['וְרָעֵבוּ',"Vera'evú"],['וְרָעֵֽבוּ',"Vera'evu"]]){assert.equal(E.phonetize(w),f,w);n++;}
// 9. el pasuk y el meteg escrito mandan sobre la lista de cotejos de octubre (foto: 17:3, 130:4 y 139:7 sin meteg)
for(const [t,w] of [['תִּמְצָא זַמֹּתִי בַּל יַעֲבׇר פִּי','zamotí'],['כִּי עִמְּךָ הַסְּלִיחָה לְמַעַן תִּוָּרֵא','haselijá'],['אָנָה אֵלֵךְ מֵרוּחֶךָ וְאָנָה מִפָּנֶיךָ אֶבְרָח','aná']]){
  assert.ok(E.phonetize(t).toLowerCase().split(/\s+/).includes(w),t+' → '+E.phonetize(t));n++;}
// 10. אֱמֶת es aguda (45 de 45 formas con prefijo en el Tanaj): «emet», con cualquier prefijo. OK del titular, 31/12/2026
for(const [t,f] of [['בֶּאֱמֶת','Beemet'],['וֶאֱמֶת','Veemet'],['הָאֱמֶת','Haemet'],['תּוֹרַת אֱמֶת','Torat emet'],['יְיָ אֵל אֱמֶת','Ad-nai El emet']]){assert.equal(E.phonetize(t),f,t);n++;}
// 11. dejí con otro signo en la misma palabra no dice dónde va el acento: decide la regla (119:98, 106:28, 94:7)
for(const [t,w] of [['מֵאֹיְבַי תְּחַכְּמֵנִי מִצְוֺתֶךָ כִּי לְעוֹלָם','meoyevái'],['וַיִּצָּמְדוּ לְבַעַל פְּעוֹר','vayitsamedú'],['וַיֹּאמְרוּ לֹא יִרְאֶה יָּהּ','vayomerú']]){
  assert.ok(E.phonetize(t).toLowerCase().split(/\s+/).includes(w),t+' → '+E.phonetize(t));n++;}
// 12. ־ָֽתְהוּ como ־ָֽתְנִי: shevá muda después de la tónica (105:19)
for(const [t,f] of [['צְרָפָֽתְהוּ','Tserafathu'],['אֲכָלָֽתְהוּ','Ajalathu'],['שְׁטָפָֽתְנִי','Shetafatni']]){assert.equal(E.phonetize(t),f);assert.equal(nfc(E.applyVisualMarks(t,{rafe:true})),nfc(t));n+=2;}
// 13. dos marcas en el Códice (חָ֥פֵֽץ בּֽוֹ): el acento retrocede a la primera si es kamats, tseré o jolam. Foto: 22:9, 10:11, 18:20, 18:45; con jirik o shuruk ArtScroll no lo imprime (139:6)
for(const [t,w,f] of [['יַצִּילֵהוּ כִּי חָפֵץ בּוֹ','חָֽפֵץ','jáfets'],['אָמַר בְּלִבּוֹ שָׁכַח אֵל','שָֽׁכַח','shájaj'],['יְחַלְּצֵנִי כִּי חָפֵץ בִּי','חָֽפֵץ','jáfets'],['לְשֵׁמַע אֹזֶן יִשָּׁמְעוּ לִי','לְשֵֽׁמַע','leshema\'']]){
  assert.ok(pasuk(t,w),t+' → '+E.applyVisualMarks(sin(t),{meteg:true}));assert.ok(E.phonetize(t).toLowerCase().split(/\s+/).includes(f),E.phonetize(t));n+=2;}
for(const [t,w] of [['פְּלִיאָה דַעַת מִמֶּנִּי נִשְׂגְּבָה לֹא אוּכַל לָהּ','פְּלִיאָה'],['פְּלִיאָה דַעַת מִמֶּנִּי נִשְׂגְּבָה לֹא אוּכַל לָהּ','אוּכַל'],/* mahpaj: la primera marca es secundaria */['אֱלֹהִים יְחָנֵּנוּ וִיבָרְכֵנוּ יָאֵר פָּנָיו אִתָּנוּ סֶלָה','יָאֵר'],['נִלְוָה עִמָּם הָיוּ זְרוֹעַ לִבְנֵי לוֹט סֶלָה','הָיוּ']]){assert.ok(pasuk(t,w),t);n++;}
// 14. vav conversiva en citas bíblicas de los másters, agudas en los teamim: Bamidbar 15:38 (Shemá), Shemot 15:26, Mishlé 3:24. El pasado (Al Hanisim) sigue grave
for(const [t,w,f] of [['וְאָמַרְתָּ אֲלֵהֶם','וְאָמַרְתָּ','veamartá'],['וְהַאֲזַנְתָּ לְמִצְוֹתָיו','וְהַאֲזַנְתָּ','vehaazantá'],['וְשָׁמַרְתָּ כׇּל חֻקָּיו','וְשָׁמַרְתָּ','veshamartá'],['וְשָׁכַבְתָּ וְעָרְבָה שְׁנָתֶֽךָ','וְשָׁכַבְתָּ','veshajavtá'],['וְקִלְקַלְתָּ אֶת מַחֲשַׁבְתּוֹ','וְקִלְקַֽלְתָּ','vekilkalta']]){
  assert.ok(pasuk(t,w),t+' → '+E.applyVisualMarks(sin(t),{meteg:true}));assert.ok(E.phonetize(t).toLowerCase().split(/\s+/).includes(f),E.phonetize(t));n+=2;}
console.log('PASS: acento del pasuk y leyes de acento ('+n+' casos)');
