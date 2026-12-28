// Corre la batería contra el motor real. No forma parte de «npm test» mientras queden errores por decidir.
// Uso: node tests/forzada/correr.mjs            (informa) · --estricto (sale con error si algo falla)
import {loadEngine} from './motor.mjs';import {CASOS,CAUSAS,PREFIJOS,BASES,VECINOS} from './casos.mjs';import {permutations,impossible} from './controles.mjs';
const e=loadEngine(process.env.MOTOR?new URL('file://'+process.env.MOTOR):undefined),p=e.phonetize;
let total=0,fail=0;const porCausa={};
const flat=s=>s.toLowerCase().normalize('NFD').replace(/\u0301/g,'').normalize('NFC');
const limpio=s=>flat(s).replace(/[^a-zñ'\-]/g,'').replace(/^-+|-+$/g,'');
const words=[];
for(const [g,cs] of Object.entries(CASOS)){let n=0,f=0;
  for(const [c,h,x] of cs){n++;words.push(h);const o=p(h);if(o!==x){f++;(porCausa[c||'SIN CLASIFICAR']??=[]).push(h+' → '+o+' (esperado '+x+')');}}
  console.log(g.padEnd(46),'casos',n,'· fallan',f);total+=n;fail+=f;}
{let n=0,b=[];for(const h of words){if(/[\uFB1D-\uFB4F]/.test(h))continue;const o=p(h);for(const q of permutations(h)){n++;if(p(q)!==o)b.push(h);}}
  console.log('c. orden de marcas, NFC y NFD'.padEnd(46),'casos',n,'· fallan',b.length,b.join(' '));total+=n;fail+=b.length;}
{const beg={b:'v',k:'j',p:'f'};let n=0,b=[];for(const w of BASES){const x=flat(p(w));for(const q of PREFIJOS){n++;const o=flat(p(q+w));if(!(o.endsWith(x)||beg[x[0]]&&o.endsWith(beg[x[0]]+x.slice(1))))b.push(q+w+' → '+p(q+w));}}
  console.log('e. prefijos × palabras'.padEnd(46),'casos',n,'· fallan',b.length);if(b.length)console.log('   ',b.join(' | '));total+=n;fail+=b.length;}
{let n=0,b=[];const eq=(w,f,re)=>{const c=limpio(p(f(w)));return limpio(p(w))===(re?c.replace(re,''):c);};
  if(eq('שָׁלוֹם',w=>w+'ךָ'))throw Error('el control de vecinos no detecta diferencias');
  for(const w of words){if(/[\uFB1D-\uFB4F\s\u00A0]/.test(w))continue;for(const [k,f,re] of VECINOS){n++;if(!eq(w,f,re))b.push(k+': '+w);}}
  console.log('f. signos vecinos'.padEnd(46),'casos',n,'· fallan',b.length,b.slice(0,8).join(' | '));total+=n;fail+=b.length;}
{let n=0,b=[];for(const w of words){n++;const r=impossible(w,p(w),e);if(r.length)b.push(w+' → '+p(w)+' ['+r+']');}
  console.log('h. resultados imposibles'.padEnd(46),'casos',n,'· saltan',b.length);if(b.length)console.log('   ',b.join(' | '));}
console.log('\nPOR CAUSA');for(const c of Object.keys(porCausa).sort((a,b)=>a.localeCompare(b,'es',{numeric:true})))console.log(c+' · '+(CAUSAS[c]||'')+' · '+porCausa[c].length+'\n    '+porCausa[c].join('\n    '));
console.log('\nTOTAL casos',total,'· fallan',fail);
if(process.argv.includes('--estricto')&&fail)process.exitCode=1;
