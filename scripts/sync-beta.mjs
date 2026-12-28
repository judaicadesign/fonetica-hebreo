// beta/index.html = index.html + cartel de beta. Correr después de cambiar index.html: node scripts/sync-beta.mjs
import fs from 'node:fs';
const root=new URL('../',import.meta.url);
export function buildBeta(html){
  const once=(s,a,b)=>{if(s.split(a).length!==2)throw Error('sync-beta: se esperaba una sola vez: '+a);return s.replace(a,()=>b);};
  let s=html.replace(/(href|src)="(editor\.css|assets\/|jd-embed\.js|editor-state\.js|jd-bridge\.js)/g,'$1="../$2');
  s=s.replace(/<title>[^<]*<\/title>/,'<title>BETA — Fonética Hebrea</title>');
  return once(s,'<main id="editor" tabindex="-1">','<div role="status" style="background:#fff3df;border:1px solid #ce9b45;border-radius:10px;padding:12px 16px;margin-bottom:12px;color:#493512;font-size:13px"><strong>VERSIÓN BETA.</strong> Usa el mismo motor que la página principal. <a href="./pruebas.html">Pruebas de copia para InDesign</a></div>\n<main id="editor" tabindex="-1">');
}
if(process.argv[1]&&import.meta.url===new URL('file://'+fs.realpathSync(process.argv[1])).href)
  fs.writeFileSync(new URL('beta/index.html',root),buildBeta(fs.readFileSync(new URL('index.html',root),'utf8')));
