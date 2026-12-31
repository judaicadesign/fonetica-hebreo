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
  /* no cambian */ ['הוֹדוּ','Hodú'],['בָּתִּים','Batim'],['עָשׂוּ',"'Asú"],['כָּתַבְתִּי','Katavti'],['שִׁירוּ','Shirú'],['אֱמֶת','Émet'],['וְרָעֵבוּ',"Vera'evú"],['בִּדְחִילוּ','Bidjilú']]){
  assert.equal(E.phonetize(w),f,w);n++;}
for(const w of ['הַבַּֽיִת','יַֽיִן'])assert.equal(nfc(E.applyVisualMarks(sin(w),{meteg:true})),nfc(w));
// 7. nunca meteg sobre un jataf
assert.doesNotMatch(E.applyVisualMarks('אֱמֶת',{meteg:true}).normalize('NFD'),/\u05BD/);
console.log('PASS: acento del pasuk y leyes de acento ('+n+' casos)');
