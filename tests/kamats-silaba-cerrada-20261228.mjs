// 28/12/2026 (titular): קָרְבָּן daba «Karbán». Kamats común ante shevá muda = katán (o) solo si la sílaba está cerrada y NO lleva el acento.
// Ante jataf kamats decide el signo: ׇ = o (Ashkenaz, Jabad, Sfard), ָ = a (Sefaradí). Medido contra todos los másters hebreos.
import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
import {extractEngine} from '../scripts/extract-engine.mjs';
const stub=`const document={getElementById(){return {value:'rabbinic',addEventListener(){},focus(){},select(){}}},createElement(){return {appendChild(){},addEventListener(){},replaceChildren(){}}}};const window={addEventListener(){}};const navigator={clipboard:{}};const requestAnimationFrame=f=>f();`;
const api=vm.runInNewContext(stub+extractEngine(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'))+';({phonetize});');
const cases=[
 // katán: dagesh después de la shevá
 ['קָרְבָּן','Korbán'],['הַקָּרְבָּן','Hakorbán'],['אָרְכּוֹ','Orkó'],['רָחְבּוֹ','Rojbó'],['וּבְשָׁכְבְּךָ','Uvshojbejá'],
 // katán: terminación
 ['תָּכְנִית','Tojnit'],['גָּפְרִית','Gofrit'],['יָקְטָן','Yoktán'],['אָמְנָם','Omnam'],['נָכְרִי','Nojrí'],['עָשְׁרוֹ',"'Oshró"],['וּלְעָבְדוֹ',"Ul'ovdó"],['זָכְרֵנִי','Zojreni'],
 // gadol: la sílaba lleva el acento
 ['לָיְלָה','Laila'],['לְמָֽעְלָה',"Lema'la"],['שָׁמָרְתָּ','Shamarta'],['בָּטָחְתִּי','Batajti'],['כּוֹנָנְתָּה','Konanta'],['כִּסָּתְנִי','Kisatni'],
 // gadol: shevá na
 ['הָיְתָה','Hayetá'],['נָפְלוּ','Nafelú'],['יָלְדָה','Yaledá'],['לְבָרְכוֹ','Levarejó'],['חָנְנֵנִי','Janeneni'],['עָלְמֵי',"'Almé"],['עָלְמַיָּא',"'Almayá"],
 // jataf kamats: decide el signo escrito
 ['וּבְטׇהֳרָה','Uvtohorá'],['וּבְטָהֳרָה','Uvtahorá'],['צׇהֳרָיִם','Tsohoráyim'],['צָהֳרָיִם','Tsahoráyim'],['בְּאׇהֳלֶךָ','Beoholeja'],['בְּאָהֳלֶךָ','Beaholeja'],
];
const bad=[];for(const [h,e] of cases)for(const f of [h,h.normalize('NFD')]){const g=api.phonetize(f);if(g!==e)bad.push(h+' → '+g+' (esperado '+e+')');}
assert.deepEqual(bad,[]);
console.log('PASS: kamats ante shevá según sílaba cerrada y acento; jataf kamats según el signo');
