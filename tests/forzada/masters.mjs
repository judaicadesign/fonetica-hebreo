// g + h) Másters hebreos contra su fonética guardada, y controles automáticos. SOLO LECTURA.
// Uso: node tests/forzada/masters.mjs masters.json [salida.json]
// masters.json = {"Contenido||Nusaj||Capa": {body}} exportado de app_state/jd_master_cells. NO guardarlo en este repositorio (es público).
import fs from 'node:fs';import {loadEngine} from './motor.mjs';import {impossible,permutations} from './controles.mjs';
const e=loadEngine(process.env.MOTOR?new URL('file://'+process.env.MOTOR):undefined);
const cells=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const W=/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ'’\-]*[A-Za-zÁÉÍÓÚÜÑáéíóúüñ][A-Za-zÁÉÍÓÚÜÑáéíóúüñ'’\-]*/g;
const flat=w=>w.toLowerCase().replace(/’/g,"'").replace(/^-+|-+$/g,'');
const plain=w=>flat(w).normalize('NFD').replace(/\u0301/g,'').normalize('NFC');
const out={cells:[],diffs:[],words:0,compared:0,imposibles:[],orden:[]};
const seen=new Map();
for(const key of Object.keys(cells).filter(k=>k.endsWith('||Hebreo')&&cells[k].body)){
  const heb=cells[key].body, r=e.phonetizeDetailed(heb);
  const gen=[];
  for(const it of r.items){ if(it.label)continue;
    const h=heb.slice(it.hs,it.he), o=r.out.slice(it.os,it.oe); out.words++;
    if(!seen.has(h)){seen.set(h,{o,n:0,key});} seen.get(h).n++;
    for(const m of o.matchAll(W))gen.push({w:m[0],h,at:it.hs});
  }
  const phk=key.replace('||Hebreo','||Fonética'), ph=cells[phk]?.body;
  if(!ph){out.cells.push({key,words:gen.length,sinFonetica:true});continue;}
  const sto=[...ph.matchAll(W)].flatMap(m=>[{w:m[0]}]);
  // LCS por bloques (Myers simple): ancla por igualdad sin tildes
  const A=gen,B=sto,n=A.length,m=B.length,ka=A.map(x=>plain(x.w)),kb=B.map(x=>plain(x.w));
  let i=0,j=0;const pairs=[];const LOOK=60;
  while(i<n&&j<m){
    if(ka[i]===kb[j]){pairs.push([i++,j++]);continue;}
    let best=null;
    for(let d=1;d<LOOK*2&&!best;d++)for(let x=0;x<=d;x++){const y=d-x;if(i+x<n&&j+y<m&&ka[i+x]===kb[j+y]&&(d<3||(ka[i+x+1]===kb[j+y+1]))){if(!best||Math.abs(x-y)<Math.abs(best[0]-best[1]))best=[x,y];}}
    const [x,y]=best||[1,1];
    if(x===y)for(let q=0;q<x;q++)pairs.push([i+q,j+q]);
    else out.diffs.push({key,tipo:'segmento',gen:A.slice(i,i+x).map(z=>z.w).join(' '),guardada:B.slice(j,j+y).map(z=>z.w).join(' '),h:A.slice(i,i+x).map(z=>z.h).join(' ')});
    i+=x;j+=y;
  }
  let same=0,d=0;
  for(const [a,b] of pairs){out.compared++;
    if(A[a].w.replace(/’/g,"'")===B[b].w.replace(/’/g,"'")){same++;continue;}
    d++;const tipo=ka[a]!==kb[b]?'letras':flat(A[a].w)!==flat(B[b].w)?'tilde':'mayúscula';
    out.diffs.push({key,tipo,h:A[a].h,gen:A[a].w,guardada:B[b].w,ctx:heb.slice(Math.max(0,A[a].at-15),A[a].at+25).replace(/\n/g,' ')});
  }
  out.cells.push({key,words:gen.length,comparadas:pairs.length,iguales:same,distintas:d});
}
out.formas=seen.size;
for(const [h,{o,n,key}] of seen){
  const iso=e.phonetize(h);
  for(const x of impossible(h,o,e))out.imposibles.push({h,o,n,key,x});
  for(const p of permutations(h)){const q=e.phonetize(p);if(q!==iso){out.orden.push({h,iso,q});break;}}
}
if(process.argv[3]){out.lista=[...seen].map(([h,v])=>({h,...v}));fs.writeFileSync(process.argv[3],JSON.stringify(out,null,1));}
const cnt={};for(const d of out.diffs)cnt[d.tipo]=(cnt[d.tipo]||0)+1;
console.log('celdas hebreas',out.cells.length,'· palabras',out.words,'· formas únicas',out.formas,'· comparadas',out.compared);
console.log('diferencias',cnt,'· resultados imposibles',out.imposibles.length,'· formas que cambian con el orden Unicode',out.orden.length);
