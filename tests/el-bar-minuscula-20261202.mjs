/** 02/12/2026 · Decisión del titular: sin excepción léxica para אֵל ni בַּר.
 * El dios ajeno y bar (hijo, trigo) van en minúscula; אֵל referido a Hashem conserva la mayúscula por regla. */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {extractEngine} from '../scripts/extract-engine.mjs';
const stub=`const document={getElementById(){return {value:'rabbinic',addEventListener(){},focus(){},select(){}}},createElement(){return {appendChild(){},addEventListener(){},replaceChildren(){}}}};const window={addEventListener(){}};const navigator={clipboard:{}};const requestAnimationFrame=f=>f();`;
const a=vm.runInNewContext(stub+extractEngine(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'))+';({phonetize,APPROVED});',{}, {timeout:20000});
for(const k of ['אֵל','בַּר'])assert.ok(!a.APPROVED.has(k),'sin excepción: '+k);
for(const [h,f] of [
 ['לֹא יִהְיֶה בְךָ אֵל זָר','Lo yihyé vejá el zar'],
 ['לְכׇל־בַּר יִשְׂרָאֵל','Lejol-bar Yisrael'],
 ['יְהִי פִסַּת בַּר בָּאָֽרֶץ','Yehí fisat bar baárets'],
 ['כִּי הוּא אֵל זָן','Ki Hu El zan'],
 ['יְיָ אֵל אֱמֶת','Ad-nai El émet'],
]){const out=a.phonetize(h);assert.equal(out,f,h);}
console.log('PASS: אֵל / בַּר sin excepción; dios ajeno y bar en minúscula, El de Hashem con mayúscula');
