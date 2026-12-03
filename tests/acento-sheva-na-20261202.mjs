/** 02/12/2026 · Familia 1 de las alertas meteg/acento: el acento nunca cae sobre una shevá na.
 * Perfecto 3pl con shevá na antes de la última consonante y 3fs en -ְתָה son milrá (nivel 3, Gesenius §§40, 44, 51).
 * Contraejemplos: formas pausales con meteg, verbos huecos, Hifil con jirik male, 2ms -תָּה y ה paragógica. */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {extractEngine} from '../scripts/extract-engine.mjs';
const stub=`const document={getElementById(){return {value:'rabbinic',addEventListener(){},focus(){},select(){}}},createElement(){return {appendChild(){},addEventListener(){},replaceChildren(){}}}};const window={addEventListener(){}};const navigator={clipboard:{}};const requestAnimationFrame=f=>f();`;
const a=vm.runInNewContext(stub+extractEngine(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'))+';({phonetize});',{}, {timeout:20000});
const cases=[
 // Corregidas: milrá
 ['יָדְעוּ',"Yade'ú"],['יָרְדוּ','Yaredú'],['נִשְׁמְדוּ','Nishmedú'],['נִשְׁבְּרוּ','Nishberú'],['נִדְרוּ','Nidrú'],
 ['הִמְרוּ','Himrú'],['הִשָּׁמְרוּ','Hishamerú'],['נֶאֶסְפוּ','Neesfú'],['כָּלְתָה','Kaletá'],['קִוְּתָה','Kivetá'],['וְנִחֲתָה','Venijatá'],
 // Contraejemplos que no cambian
 ['יָֽדְעוּ',"Yáde'u"],['נִשְׁבָּֽרוּ','Nishbaru'],['יָקוּמוּ','Yakumu'],['יָשׁוּבוּ','Yashuvu'],['הִשְׁלִיכוּ','Hishliju'],
 ['תָּשׁוּבוּ','Tashuvu'],['שָׁמַרְתָּה','Shamarta'],['עָשִׂיתָה',"'Asita"],['רָאִתָה','Raíta'],
 ['עֶזְרָתָה',"'Ezrata"],['סַכֹּתָה','Sakota'],['בַּיְתָה','Bayta'],
];
for(const [w,exp] of cases)for(const f of [w,w.normalize('NFD')])assert.equal(a.phonetize(f),exp,w);
assert.equal(a.phonetize('הֲלֹא יָדְֿעוּ כׇּל פֹּֽעֲלֵי אָֽוֶן'),"Haló yade'ú kol pó'ale aven");
console.log('PASS: acento fuera de la shevá na (perfecto 3pl y 3fs -ְתָה), 12 contraejemplos, NFC/NFD y versículo');
