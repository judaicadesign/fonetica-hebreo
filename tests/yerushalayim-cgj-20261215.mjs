/** 15/12/2026 · יְרוּשָׁלַ͏ִם con CGJ (U+034F): no corta la palabra y se lee -áyim, con o sin jirik, con o sin meteg.
 * Antes: «yerushalá͏ם» en Tehilim 122:3, 147:2, 147:12 y Kriat Shemá al Hamitá Ashkenazí («birushalá͏m»). */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {extractEngine} from '../scripts/extract-engine.mjs';
const stub=`const document={getElementById(){return {value:'rabbinic',addEventListener(){},focus(){},select(){}}},createElement(){return {appendChild(){},addEventListener(){},replaceChildren(){}}}};const window={addEventListener(){}};const navigator={clipboard:{}};const requestAnimationFrame=f=>f();`;
const a=vm.runInNewContext(stub+extractEngine(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'))+';({phonetize});',{}, {timeout:20000});
const cases=[
 ['בּוֹנֵה יְרוּשָׁלַ͏ִם יְיָ','Boné Yerushaláyim Ad-nai'],
 ['בּוֹנֵה יְרוּשָׁלַֽ͏ִם יְיָ','Boné Yerushaláyim Ad-nai'],
 ['בּוֹנֵה יְרוּשָׁלַ͏ם יְיָ','Boné Yerushaláyim Ad-nai'],
 ['שַׁבְּֿחִי יְרוּשָׁלַ͏ִם אֶת יְיָ','Shabejí Yerushaláyim et Ad-nai'],
 ['בִּירוּשָׁלָ͏ִם.','BiRushaláyim.'],
 ['יְרוּשָׁלִַם','Yerushaláyim'],
 ['יְרוּשָׁלַֽיִם','Yerushaláyim'],
 ['מִצְרָֽיִם','Mitsráyim'],
];
for(const [h,exp] of cases)for(const f of [h,h.normalize('NFD')])assert.equal(a.phonetize(f),exp,h);
for(const [h] of cases)assert.ok(!/[͏א-ת]/u.test(a.phonetize(h)),'sin restos: '+h);
console.log('yerushalayim-cgj OK');
// 15/12/2026 · הַשָּׂם (sin) no es Hashem (Tehilim 104:3, 147:14).
assert.equal(a.phonetize('הַשָּׂם עָבִים רְכוּבוֹ'),"Hasam 'avim rejuvó");
assert.equal(a.phonetize('הַשָּׂם גְּבוּלֵךְ שָׁלוֹם'),'Hasam guevulej shalom');
assert.equal(a.phonetize('בָּרוּךְ הַשֵּׁם'),'Baruj HaShem');
console.log('hasam OK');
