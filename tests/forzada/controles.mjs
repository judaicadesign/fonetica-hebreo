// h) Controles automáticos de resultados imposibles; c) permutaciones de marcas Unicode.
const MARK=/[\u0591-\u05BD\u05BF-\u05C7]/u;
export function permutations(word){
  const groups=[];for(const ch of word.normalize('NFD')){if(MARK.test(ch)&&groups.length)groups.at(-1).push(ch);else groups.push([ch]);}
  const rev=groups.map(g=>[g[0],...g.slice(1).reverse()].join('')).join('');
  const rot=groups.map(g=>g.length>2?[g[0],g.at(-1),...g.slice(1,-1)].join(''):g.join('')).join('');
  return [word.normalize('NFC'),word.normalize('NFD'),rev,rot];
}
export function impossible(h,o,e){
  const r=[],t=o.trim();if(!t)return r;
  if(!/[\u05B0-\u05BB\u05C7]/u.test(h.normalize('NFD')))return r; // sin nikud: queda en hebreo a propósito
  const s=t.toLowerCase();
  if(/([bcdfgjklmnpqrstvyz])\1['’]?$/.test(s))r.push('consonante doble final');
  if(!/[aeiouáéíóú]/.test(s))r.push('sin vocal');
  for(const p of s.split(/[\s-]+/))if((p.match(/[áéíóú]/g)||[]).length>1)r.push('dos acentos');
  if(/[\u05D0-\u05EA]/u.test(t))r.push('letra hebrea');
  if(/v[bcdfghjklmnpqrstvxz]$/.test(s))r.push('v + consonante final');
  // Vocal perdida: cada vocal escrita tiene que dar un sonido vocálico.
  const a=e.clusters(h);let n=0;
  a.forEach((c,i)=>{const v=e.vowel(c)||(e.isShuruk(c)&&a[i+1]?.b!=='ו');if(v)n++; /* וּ antes de otra ו es consonante (הַוּוֹת) */});
  const got=(s.replace(/gu(?=[eéií])/g,'g').match(/[aeiouáéíóú]/g)||[]).length;
  if(got<n)r.push('vocal perdida ('+n+' escritas, '+got+' leídas)');
  return r;
}
