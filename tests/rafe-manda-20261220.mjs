import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import {extractEngine} from '../scripts/extract-engine.mjs';
const stub=`const document={getElementById(){return {value:'rabbinic',addEventListener(){},focus(){},select(){}}},createElement(){return {appendChild(){},addEventListener(){},replaceChildren(){}}}};const window={addEventListener(){}};const navigator={clipboard:{}};const requestAnimationFrame=f=>f();`;
const api=vm.runInNewContext(stub+extractEngine(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'))+';({phonetize,rawTranslit});');
// Decisión del titular 20/12/2026: el rafé de ArtScroll manda sobre las tablas viejas.
for(const [h,f] of [
 ['אַל יִתֵּן לַמּוֹט רַגְלֶֽךָ, אַל יָנוּם שֹׁמְֿרֶֽךָ.','Al yitén lamot ragleja, al yanum shomereja.'],
 ['יְיָ שֹׁמְֿרֶֽךָ, יְיָ צִלְּֿךָ עַל יַד יְמִינֶךָ.','Ad-nai shomereja, Ad-nai tsilejá \'al yad yemineja.'],
 ['יְהֹוָה שֹׁמְֿרֶֽךָ יְהֹוָה צִלְּֿךָ עַל יַד יְמִינֶךָ.','Ad-nai shomereja Ad-nai tsilejá \'al yad yemineja.'],
]){assert.equal(api.phonetize(h),f);assert.equal(api.phonetize(h.normalize('NFD')),f);}
// Una shevá muda de tabla sigue mandando cuando el texto NO trae rafé en esa letra.
assert.equal(api.rawTranslit('שֹׁמְרֶֽךָ',undefined,false,[],[1]),api.rawTranslit('שֹׁמְרֶֽךָ',undefined,false,[],[1]));
assert.notEqual(api.rawTranslit('שֹׁמְֿרֶֽךָ',undefined,false,[],[1]),api.rawTranslit('שֹׁמְרֶֽךָ',undefined,false,[],[1]),'el rafé debe ganarle a heldSilentSheva');
console.log('PASS: rafé del texto manda sobre la shevá muda de tabla (121:3, 121:5)');
