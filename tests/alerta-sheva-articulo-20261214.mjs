/** 14/12/2026 · Alerta: הַ + letra con shevá sin dagesh ni rafé (E-24 ד, dagesh jazak omitido).
 * Solo avisa; no cambia la lectura (hifil e interrogativa son naj y la forma escrita es igual).
 * Casos del titular (ArtScroll): הַמְבֹרָךְ (Barjú), וְהַמְפֹאָר (Shajarit, pág. 86). Fuera: יְ (E-34), dos letras iguales (regla ה) e hifil con jirik male o tsere. */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {extractEngine} from '../scripts/extract-engine.mjs';
const stub=`const document={getElementById(){return {value:'rabbinic',addEventListener(){},focus(){},select(){}}},createElement(){return {appendChild(){},addEventListener(){},replaceChildren(){}}}};const window={addEventListener(){}};const navigator={clipboard:{}};const requestAnimationFrame=f=>f();`;
const load=f=>vm.runInNewContext(stub+extractEngine(fs.readFileSync(new URL(f,import.meta.url),'utf8'))+';({phonetize,articleShevaAlerts});',{}, {timeout:20000});
for(const f of ['../index.html','../beta/index.html']){
  const a=load(f);
  // Avisa
  for(const w of ['הַמְבֹרָךְ','וְהַמְפֹאָר','הַמְיַחֲלִים','הַמְקָרֶה','שֶׁהַמְלָכִים','מֵהַמְלָכִים','הַלְעוֹלָם'])
    for(const x of [w,w.normalize('NFD')])assert.deepEqual([...a.articleShevaAlerts(x)],[w.normalize('NFC')],f+' '+w);
  // No avisa: rafé, dagesh, יְ, hifil reconocible, ה sin patach, sin shevá, guturales
  for(const w of ['הַמְֿבֹרָךְ','הַמְּבֹרָךְ','הַמְּֿבֹרָךְ','הַיְשׁוּעָה','הַיְסוֹד','הַצְלִיחָה','הַשְׁכִּיבֵנוּ','הַשְׁלֵךְ','הַסְתֵּר','מֵהַשְׁחִית',
    'הֲלֹא','הָאָרֶץ','הַמֶּלֶךְ','הַרְבֵּה','הַלְלוּ','הַלְלוּיָהּ','הַעְבֵּר','לְהַשְׁמִיד','בָּרוּךְ','שָׁלוֹם'])
    assert.deepEqual([...a.articleShevaAlerts(w)],[],f+' '+w);
  // Varias en un texto, sin repetir
  assert.deepEqual([...a.articleShevaAlerts('בָּרְכוּ אֶת יְיָ הַמְבֹרָךְ. בָּרוּךְ יְיָ הַמְבֹרָךְ לְעוֹלָם וָעֶד. וְהַמְפֹאָר')],['הַמְבֹרָךְ','וְהַמְפֹאָר'],f);
  // La alerta no cambia la fonética
  assert.equal(a.phonetize('הַמְבֹרָךְ'),'Hamvoraj',f);
  assert.equal(a.phonetize('הַמְֿבֹרָךְ'),'Hamevoraj',f);
}
console.log('alerta-sheva-articulo OK');
