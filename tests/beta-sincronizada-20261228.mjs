// La beta usa siempre el mismo motor que la página principal. Si falla: node scripts/sync-beta.mjs
import fs from 'node:fs';import assert from 'node:assert/strict';import {buildBeta} from '../scripts/sync-beta.mjs';
const f=p=>fs.readFileSync(new URL(p,import.meta.url),'utf8');
assert.ok(f('../beta/index.html')===buildBeta(f('../index.html')),'beta/index.html atrasada: correr node scripts/sync-beta.mjs');
console.log('PASS: beta sincronizada');
