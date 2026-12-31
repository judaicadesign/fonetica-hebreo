// Mide el meteg de la regla general (palabra suelta) contra el acento del Tanaj sin Tehilim.
// uso: node tools/acento_tehilim/medir_reglas.mjs formas.json [cuántos ejemplos]     MOTOR=/ruta/index.html mide otra versión
import fs from 'node:fs';import {pathToFileURL} from 'node:url';import {loadEngine} from '../../tests/forzada/motor.mjs';
const N=loadEngine(process.env.MOTOR?pathToFileURL(process.env.MOTOR):new URL('../../index.html',import.meta.url));
const c={bien:0,'bien sin':0,falta:0,sobra:0,otra:0},t={...c},det={falta:[],sobra:[],otra:[]};
for(const [w,n,a] of JSON.parse(fs.readFileSync(process.argv[2]))){
  const m=N.applyVisualMarks(w,{meteg:true}).normalize('NFD');let k=-1,p=-1;
  for(const ch of m){if(/[א-ת]/.test(ch))k++;else if(ch==='\u05BD'){p=k;break;}}
  const r=p===a?(a<0?'bien sin':'bien'):p<0?'falta':a<0?'sobra':'otra';c[r]++;t[r]+=n;det[r]?.push([n,w,N.phonetize(w)]);
}
const pc=(a,b)=>(100*a/(a+b)).toFixed(1)+' %';
console.log('formas',JSON.stringify(c),'\napariciones',JSON.stringify(t),'\nprecisión',pc(t.bien,t.sobra+t.otra),'· cobertura',pc(t.bien,t.falta+t.otra));
for(const k in det)if(+process.argv[3])console.log('##',k,det[k].sort((x,y)=>y[0]-x[0]).slice(0,+process.argv[3]).map(x=>`${x[1]}(${x[0]}) ${x[2]}`).join(' | '));
