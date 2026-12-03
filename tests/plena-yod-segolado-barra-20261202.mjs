/** 02/12/2026 · Decisión del titular.
 * 1) Ortografía plena de Nakdan: yod consonántica doble (אַיֶּיֽלֶת) no rompe el segolado → Ayélet (nivel 3).
 * 2) Alternativa tras barra: se escribe la palabra completa con nikud; un sufijo suelto sin nikud recibe aviso propio.
 */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {extractEngine} from '../scripts/extract-engine.mjs';
const source=extractEngine(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'));
const stub=`const document={getElementById(){return {value:'rabbinic',addEventListener(){},focus(){},select(){}}},createElement(){return {appendChild(){},addEventListener(){},replaceChildren(){}}}};const window={addEventListener(){}};const navigator={clipboard:{}};const requestAnimationFrame=f=>f();`;
const a=vm.runInNewContext(stub+source+';({phonetize});',{}, {timeout:20000});

const cases=[
  ['אַיֶּיֽלֶת','Ayélet'],            // salida real de Nakdan (con meteg en la yod extra)
  ['אַיֶּילֶת','Ayélet'],             // misma grafía sin meteg
  ['אַיֶּלֶת','Ayélet'],              // grafía defectiva, ya correcta
  ['וְאַיֶּיֽלֶת','Veayélet'],         // prefijo
  ['אַיֶּיֽלֶת הַשַּׁחַר','Ayélet hashájar'],
  ['עַל־אַיֶּילֶת','\'Al-ayélet'],
  // Contraejemplos: yod sin vocal que no duplica una yod; no cambian.
  ['עֲלֵיהֶם','\'Alehem'],['אֲבוֹתֵיהֶם','Avotehem'],['חַיֶּיךָ','Jayeja'],
  ['בַּיִת','Báyit'],['מֶלֶךְ','Mélej'],['דַּעַת','Dá\'at'],['חַיִּים','Jayim'],['תִּהְיֶינָה','Tihyená'],['וִהְיִיתֶם','Vihyitem'],
];
for(const [w,exp] of cases)for(const f of [w,w.normalize('NFD')])assert.equal(a.phonetize(f),exp,w);

// La palabra completa tras la barra ya se lee.
assert.equal(a.phonetize('כְּלִי/כֵּלִים'),'Kelí/kelim');
assert.equal(a.phonetize('מוֹדֶה/מוֹדָה'),'Modé/modá');

// Aviso específico para sufijo suelto (sin red: autoNikud apagado).
function status(text){
  const nodes=new Map();
  const el=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='nakdanGenre'?'rabbinic':'',checked:id!=='autoNikud',className:'',textContent:'',children:[],
    addEventListener(){},replaceChildren(){},appendChild(){},focus(){},select(){},setSelectionRange(){},classList:{add(){},remove(){},contains(){return false}}});return nodes.get(id);};
  const ctx={document:{getElementById:el,createElement:()=>({appendChild(){},addEventListener(){}})},window:{addEventListener(){}},navigator:{clipboard:{}},
    AbortController,setTimeout,clearTimeout,requestAnimationFrame:f=>f(),fetch:async()=>{throw Error('no network in test')}};
  const api=vm.runInNewContext(source+';({run});',ctx);
  el('hebrew').value=text;
  return api.run().then(()=>el('motorStatus').textContent);
}
assert.match(await status('כְּלִי/ם'),/tras la barra/);
assert.match(await status('כְּלִי/ים'),/tras la barra/);
assert.doesNotMatch(await status('כְּלִי/כֵּלִים'),/tras la barra/);
assert.doesNotMatch(await status('שָׁלוֹם עולם'),/tras la barra/);
console.log('PASS: yod doble de Nakdan en segolado (Ayélet), 9 contraejemplos (2 de másters), NFC/NFD, prefijo y maqaf; barra con palabra completa y aviso de sufijo suelto');
