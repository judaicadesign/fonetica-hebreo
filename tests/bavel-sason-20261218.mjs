import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import {extractEngine} from '../scripts/extract-engine.mjs';
const source=extractEngine(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'));
const stub=`const document={getElementById(){return {value:'rabbinic',addEventListener(){},focus(){},select(){}}},createElement(){return {appendChild(){},addEventListener(){},replaceChildren(){}}}};const window={addEventListener(){}};const navigator={clipboard:{}};const requestAnimationFrame=f=>f();`;
const api=vm.runInNewContext(stub+source+';({phonetize});',{}, {timeout:20000});
/* 18/12/2026, titular: la tilde sigue la regla del español, no una tabla.
   Aguda en l (Bavel) va sin tilde; aguda en n (sasón) va con tilde, sola o con prefijo. */
for(const [h,f] of [['בָּבֶל','Bavel'],['עַל נַהֲרוֹת בָּבֶל','\'Al naharot Bavel'],['בְּבָבֶל','BeVavel'],
  ['שָׂשׂוֹן','Sasón'],['שָׂשׂוֹן וְשִׂמְחָה','Sasón vesimjá'],['וְשָׂשׂוֹן','Vesasón'],
  /* contraejemplos: no se tocan */ ['שָׁלוֹם','Shalom'],['הֵיכָל','Hejal'],['גּוֹרָל','Goral']])
  assert.equal(api.phonetize(h),f,h);
console.log('PASS: Bavel sin tilde y sasón con tilde por regla, con contraejemplos');
