import fs from 'node:fs';import assert from 'node:assert/strict';
// 20/12/2026: la vista distingue kamats katán (U+05C7) de gadol (U+05B8).
// 21/12/2026 (decisión del titular): sin rojo; primero SBL Hebrew y FbFrankReal versión JD (katán y jataf kamats rectos), JD Hebreo Katan de respaldo.
const css=fs.readFileSync(new URL('../editor.css',import.meta.url),'utf8');
assert.match(css,/@font-face\{font-family:"JD Hebreo Katan";src:url\("assets\/fonts\/jd-hebreo-katan-400\.woff2"\)/);
assert.match(css,/--hebrew-font:"SBL Hebrew","FbFrankReal","JD Hebreo Katan"/);
assert.match(css,/#hebrew\{[^}]*font-family:var\(--hebrew-font\)/);
for(const w of ['400','700']){
 const b=fs.readFileSync(new URL(`../assets/fonts/jd-hebreo-katan-${w}.woff2`,import.meta.url));
 assert.equal(b.subarray(0,4).toString('latin1'),'wOF2',w);
}
console.log('PASS: fuente del generador con kamats katán distinguible, sin rojo');
