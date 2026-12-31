// Mide el motor de rafé y meteg contra un texto cotejado (ArtScroll): saca las marcas, las vuelve a poner con el motor y compara.
// Uso: node tools/evaluar-marcas.mjs texto.txt [31,68,77] [--detalle]
// texto.txt: un pasuk por renglón, «31:5  hebreo…». La lista limita a esos salmos. MOTOR=/ruta/index.html mide otro motor.
// Con --contra=prediccion.txt compara la captura con lo que teníamos guardado (jd_prediccion_motor_tehilim_…, mismo formato) en vez de correr el motor: es la medición a ciegas.
// Correrla ANTES de ajustar el motor con esa captura: después la medición ya no es a ciegas. El texto cotejado no se guarda en el repo.
import fs from 'node:fs';import {pathToFileURL} from 'node:url';import {loadEngine} from '../tests/forzada/motor.mjs';
const WORD=/[\u05D0-\u05EA\u0591-\u05BD\u05BF-\u05C7]+/gu,MARKS={rafe:'\u05BF',meteg:'\u05BD'};
const positions=(w,mark)=>{const r=[];let i=-1;for(const q of w.normalize('NFD')){if(/[\u05D0-\u05EA]/.test(q))i++;else if(q===mark)r.push(i);}return r;};
export function evaluate(text,engine,{chapters,prediction}={}){
  const had=prediction&&new Map([...prediction.matchAll(/^(\d+:\d+)\s+(.*)$/gmu)].map(m=>[m[1],m[2]]));
  const res={};
  for(const [name,mark] of Object.entries(MARKS)){
    const s=res[name]={bien:0,falta:[],sobra:[]};
    for(const line of text.split('\n')){
      const m=line.match(/^(\d+):(\d+)\s+(.*)$/u);if(!m||(chapters&&!chapters.has(m[1])))continue;
      const bare=m[3].normalize('NFD').replaceAll(mark,'').normalize('NFC');
      const a=m[3].match(WORD)||[],ref=m[1]+':'+m[2];
      if(had&&!had.has(ref))throw Error('Falta '+ref+' en la predicción');
      const b=(had?had.get(ref):engine.applyVisualMarks(bare,{[name]:true})).match(WORD)||[];
      if(a.length!==b.length)throw Error('Palabras desparejas en '+m[1]+':'+m[2]);
      a.forEach((w,i)=>{if(!/[\u05B0-\u05BB\u05C7]/u.test(w))return;const x=positions(w,mark),y=positions(b[i],mark),row={ref:m[1]+':'+m[2],texto:w,motor:b[i]};
        for(const p of y)if(x.includes(p))s.bien++;else s.sobra.push(row);
        for(const p of x)if(!y.includes(p))s.falta.push(row);});
    }
    s.precision=s.bien/(s.bien+s.sobra.length)||0;s.cobertura=s.bien/(s.bien+s.falta.length)||0;
  }
  return res;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(fs.realpathSync(process.argv[1])).href){
  const [file,list]=process.argv.slice(2).filter(x=>!x.startsWith('--')),contra=process.argv.find(x=>x.startsWith('--contra='))?.slice(9),r=evaluate(fs.readFileSync(file,'utf8'),loadEngine(process.env.MOTOR&&pathToFileURL(process.env.MOTOR)),{chapters:list&&new Set(list.split(',')),prediction:contra&&fs.readFileSync(contra,'utf8')});
  for(const [n,s] of Object.entries(r)){console.log(`${n}: bien ${s.bien} · faltan ${s.falta.length} · sobran ${s.sobra.length} · precisión ${(100*s.precision).toFixed(1)} % · cobertura ${(100*s.cobertura).toFixed(1)} %`);
    if(process.argv.includes('--detalle'))for(const t of ['falta','sobra'])for(const x of s[t])console.log(`  ${t} ${x.ref} texto ${x.texto} · motor ${x.motor}`);}
}
