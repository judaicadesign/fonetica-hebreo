/** Diptongo con i también tras el artículo (decisión del titular 23/12/2026). */
import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
import {extractEngine} from '../scripts/extract-engine.mjs';
const src=fs.readFileSync(new URL('./mayuscula-reverencial-20261014.mjs',import.meta.url),'utf8');
const stub=eval(src.match(/const stub=(`[\s\S]*?`);/)[1]);
const a=vm.runInNewContext(stub+extractEngine(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'))+';({phonetize});',{}, {timeout:20000});
for(const [h,e] of [['כִּי אַתָּה הוּא בַּעַל הַיְשׁוּעוֹת','Ki Atá Hu ba\'al haishu\'ot'],['עַד הַיְסוֹד בָּהּ',"'Ad haisod bah"],['אוֹר לַיְשָׁרִים','Or laisharim'],['וַיְדַבֵּר','Vaidaber'],['לַיְלָה','Laila'],['חַיִּים','Jayim']])
 assert.equal(a.phonetize(h).replace(/bá'al/,"ba'al"),e,h);
console.log('PASS: diptongo con i tras el artículo');
