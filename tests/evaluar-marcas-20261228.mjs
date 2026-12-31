import assert from 'node:assert/strict';import {evaluate} from '../tools/evaluar-marcas.mjs';import {loadEngine} from './forzada/motor.mjs';
// Falta a propósito el rafé de la 1.ª, sobra uno en la 2.ª y la 3.ª está bien.
const r=evaluate('1:1  נָתְנוּ\n1:2  קָמְֿנוּ\n2:1  טָמְֿנוּ',loadEngine());
assert.deepEqual([r.rafe.bien,r.rafe.falta.map(x=>x.ref),r.rafe.sobra.map(x=>x.ref)],[1,['1:2'],['1:1']]);
assert.equal(evaluate('1:1  נָתְנוּ\n2:1  טָמְֿנוּ',loadEngine(),{chapters:new Set(['2'])}).rafe.sobra.length,0);
// --contra: la captura se mide contra lo que ya estaba guardado, no contra el motor de hoy
{const p=evaluate('12:3  שָֽׁוְא יְדַבְּֿרוּ',null,{prediction:'12:3  שָׁוְא יְדַבְּֿרֽוּ'});
 assert.deepEqual([p.rafe.bien,p.rafe.falta.length,p.rafe.sobra.length,p.meteg.bien,p.meteg.falta.length,p.meteg.sobra.length],[1,0,0,0,1,1]);
 assert.throws(()=>evaluate('12:4  שָֽׁוְא',null,{prediction:'12:3  שָׁוְא'}),/Falta 12:4/);}
console.log('PASS: evaluador de marcas');
