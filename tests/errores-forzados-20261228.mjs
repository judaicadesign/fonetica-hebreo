// 28/12/2026 (titular: «dale con todo»). La batería de tests/forzada completa, el rafé automático, los avisos y la copia del hebreo.
import assert from 'node:assert/strict';import {spawnSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
import {loadEngine} from './forzada/motor.mjs';
const r=spawnSync(process.execPath,[fileURLToPath(new URL('./forzada/correr.mjs',import.meta.url)),'--estricto'],{encoding:'utf8'});
assert.equal(r.status,0,r.stdout+r.stderr);
const e=loadEngine(),plain=x=>JSON.parse(JSON.stringify(x));
// El rafé automático sale de la misma regla que la fonética: kamats gadol átono + shevá = shevá na.
for(const [w,x] of [['וְיִלָּכְדוּ','וְיִלָּכְֿדוּ'],['נָתְנוּ','נָתְֿנוּ'],['וִיבָרְכֵנוּ','וִיבָרְֿכֵנוּ'],['לָרְשָׁעִים','לָרְֿשָׁעִים']])
  assert.equal(e.applyVisualMarks(w,{rafe:true}).normalize('NFD'),x.normalize('NFD'),w);
// Copiar hebreo no puede convertir en katán un gadol.
for(const w of ['לִזְמָן','לִקְרָב','לְלָיְלָה','וְשָׁבְתָּ','בָּרְכֵנוּ','בִּזְמָן'])assert.equal(e.hebrewForExport(w),w,'copiar '+w);
// Avisos: [palabra, tipo]
const tipo=w=>plain(e.readingAlerts(w)).map(a=>a.tipo).join();
for(const [w,t] of [['לִשְׁבָּת','katan'],['כָּל','katan'],['חָכְמָה','katan'],['לִזְמָן','ambigua'],['וְלִקְרָב','ambigua'],['כָּֽל','ambigua'],['עָרְלָה','ambigua'],['יָלְדָה','ambigua'],
  ['ערֶף','nikud'],['תִּמְלךְ','nikud'],['שֶׁלּא','nikud'],['אויֵב','nikud'],['וְלָשׁון','nikud'],['שְׁבר','nikud'],['חֻקּי','nikud'],['לְשָלוֹם','shin'],['שָֹפָה','sin'],['עָשִֹֽיתָ','sin'],['תְּחַפֵּשֹ','sin'],['הַמְבֹרָךְ','articulo'],
  // sin aviso
  ['לִשְׁבׇּת',''],['כׇּל',''],['לִזְמָֽן',''],['לִכְתָב',''],['יָלְֿדָה',''],['הָיְתָה',''],['לָיְלָה',''],['שָׁלוֹם',''],['שָׁלֹום',''],['יִשְׁתַּחֲווּ',''],['הִוא',''],['יָדָיו',''],['קַו',''],['שָׁוְא',''],
  ['וַיַּרְא',''],['רִאשׁוֹן',''],['יִשָּׂשכָר',''],['יְרוּשָׁלַ\u034Fִם',''],['יְיָ',''],['רוּחַ',''],['חַטֹּאות',''],['צֹאונֵֽנוּ',''],['גּוֹי',''],['מִצְוֹת',''],['לִפְנֵי',''],['בֵּית',''],['תּוֹרָה',''],['עָלַי',''],['נָבִיא',''],['מְלָאכָה','']])
  for(const f of [w,w.normalize('NFD')])assert.equal(tipo(f),t,'aviso '+w);
const m=plain(e.readingAlerts('שָׁלוֹם לִשְׁבָּת וְלִשְׁבָּת לִשְׁבָּת'));
assert.deepEqual(m.map(a=>[a.palabra,a.veces]),[['לִשְׁבָּת',2],['וְלִשְׁבָּת',1]]);
assert.match(m[0].texto,/Leí katán, pero está escrito gadol: revisá el hebreo/);
console.log('PASS: errores forzados del 28/12, rafé automático, copia del hebreo y avisos');
