/** Zimún: «sheajalnu miSheló» se refiere a Hashem (decisión del titular 23/12/2026). */
import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
import {extractEngine} from '../scripts/extract-engine.mjs';
const src=fs.readFileSync(new URL('./mayuscula-reverencial-20261014.mjs',import.meta.url),'utf8');
const stub=eval(src.match(/const stub=(`[\s\S]*?`);/)[1]);
const a=vm.runInNewContext(stub+extractEngine(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'))+';({phonetize});',{}, {timeout:20000});
assert.equal(a.phonetize('נְבָרֵךְ (אֱלֹהֵינוּ) שֶׁאָכַלְנוּ מִשֶּׁלּוֹ.'),'Nevarej (Elohenu) sheajalnu miSheló.');
assert.equal(a.phonetize('בָּרוּךְ (אֱלֹהֵינוּ) שֶׁאָכַלְנוּ מִשֶּׁלּוֹ וּבְטוּבוֹ חָיִינוּ.'),'Baruj (Elohenu) sheajalnu miSheló uvtuvó jayinu.');
// El anfitrión: «lefanav» sigue en minúscula.
assert.match(a.phonetize('וְאַל יִזְדַּקֵּק לְפָנָיו שׁוּם דְּבַר חֵטְא'),/ lefanav /);
console.log('PASS: zimún sheajalnu miSheló');
