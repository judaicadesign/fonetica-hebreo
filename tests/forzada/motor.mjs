// Carga el motor REAL de index.html (no una copia de las reglas). No modifica nada.
import fs from 'node:fs';import vm from 'node:vm';
import {extractEngine} from '../../scripts/extract-engine.mjs';
const stub=`const document={getElementById(){return {value:'rabbinic',addEventListener(){},focus(){},select(){}}},createElement(){return {appendChild(){},addEventListener(){},replaceChildren(){}}}};const window={addEventListener(){}};const navigator={clipboard:{}};const requestAnimationFrame=f=>f();`;
export function loadEngine(file=new URL('../../index.html',import.meta.url)){
  return vm.runInNewContext(stub+extractEngine(fs.readFileSync(file,'utf8'))+
    ';({readingAlerts:typeof readingAlerts==="function"?readingAlerts:()=>[],applyVisualMarks,hebrewForExport,phonetize,phonetizeDetailed,clusters,isQamatzQatan,shevaVocalized,rawTranslit,vowel,isShuruk,isHolamMale,norm,wordOutput});');
}
