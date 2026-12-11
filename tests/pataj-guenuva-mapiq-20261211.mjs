// 11/12/2026 (regla gramatical, nivel 3; ArtScroll Tehilim 18:29, 18:32, 50:22, 103:11, 114:7, 138:6, 139:19
// visto por el titular): pataj bajo ה final con mapiq es pataj guenuvá, como en ח y ע.
// אֱלוֹהַּ es nombre divino: Elóah con mayúscula.
import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
import {extractEngine} from '../scripts/extract-engine.mjs';
const stub=`const document={getElementById(){return {value:'rabbinic',addEventListener(){},focus(){},select(){}}},createElement(){return {appendChild(){},addEventListener(){},replaceChildren(){}}}};const window={addEventListener(){}};const navigator={clipboard:{}};const requestAnimationFrame=f=>f();`;
const api=vm.runInNewContext(stub+extractEngine(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'))+';({phonetize});');
const s=t=>api.phonetize(t);
for(const [h,f] of [
 ['אֱלֽוֹהַּ','Elóah'],['גָּבֹֽהַּ','Gavóah'],['וְגָבֹֽהַּ','Vegavóah'],['יַגִּֽיהַּ','Yaguíah'],['כִגְבֹֽהַּ','Jigvóah'],
 // contraejemplos: qamats + mapiq (sufijo), ה sin mapiq, ח y ע siguen igual
 ['בָּהּ','Bah'],['מְלֹאָהּ','Meloáh'],['רוּחַ','Rúaj'],['יַצְלִֽיחַ','Yatslíaj']
])assert.equal(s(h),f,h);
assert.equal(s('מִלִּפְנֵי אָדוֹן חֽוּלִי אָֽרֶץ, מִלִּפְנֵי אֱלֽוֹהַּ יַעֲקֹב.'),"Milifné Adón juli árets, milifné Elóah Ya'akov.");
assert.equal(s('אִם תִּקְטֹל אֱלֽוֹהַּ רָשָׁע'),"Im tiktol Elóah rashá'");
console.log('PASS: pataj guenuvá bajo ה con mapiq (Elóah, gavóah, yaguíah); bah/meloáh sin cambio (11/12)');
