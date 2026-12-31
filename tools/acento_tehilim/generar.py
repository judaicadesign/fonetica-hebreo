"""Acento de cada palabra de Tehilim según el Códice de Leningrado (WLC, dominio público, paquete npm morphhb 2.0.2).
Uso (desde la raíz del repo):
  npm pack morphhb@2.0.2 && mkdir /tmp/morphhb && tar -xzf morphhb-2.0.2.tgz -C /tmp/morphhb
  python3 tools/acento_tehilim/generar.py /tmp/morphhb/package     (escribe el bloque VERSE_ACCENT en index.html)
Por palabra: 2 caracteres de huella (letras + vocales) y 1 de acento: «-» sin dato, «0» última sílaba (sin meteg),
«1»… = consonante que lleva el meteg. No contiene el texto. Orden de decisión:
  1. teamim del pasuk; si la Masorá de MAPM (mismo paquete) marca otra sílaba, gana MAPM (22 palabras: silluq corrido en WLC);
  2. palabra unida por maqaf con meteg propio en el Códice: ese meteg, si es acento y no meteg musical (retracts);
  3. sin acento claro (maqaf, dejí, doble marca sin retroceso claro): la tónica de esa misma forma en el resto del Tanaj (75 % o más);
  4. nada: «-», decide la regla general del motor.
"""
import re,sys,glob,os,collections,unicodedata as u
N=lambda s:u.normalize('NFD',s)
FULL=set('\u05b4\u05b5\u05b6\u05b7\u05b8\u05b9\u05ba\u05bb\u05c7')
SKIP='\u05ad\u059d\u05ae\u05ab\u0598\u0592\u05a9\u05a0\u0599\u059a'  # no marcan la tónica por su lugar
def cl(w):
    r=[]
    for ch in N(w):
        if '\u05d0'<=ch<='\u05ea': r.append([ch,''])
        elif r: r[-1][1]+=ch
    return r
def nuc(c):
    """Consonantes con vocal plena (la vav de וּ / וֹ cuenta en la consonante anterior)."""
    out=[]
    for i,(b,m) in enumerate(c):
        prev=set(c[i-1][1])&(FULL|{'\u05b0'}) if i else True
        if b=='ו' and i>0 and not prev and ((('\u05bc' in m) and not set(m)&(FULL|{'\u05b0'})) or set(m)&{'\u05b9','\u05ba'}): out.append(i-1);continue
        if set(m)&FULL: out.append(i)
    return out
def place(c,k):
    n=nuc(c)
    if k in n: return k
    p=[i for i in n if i<k]
    return p[-1] if p else None
def stress(w,last):
    c=cl(w);met=[i for i,(b,m) in enumerate(c) if '\u05bd' in m]
    if last and met: return place(c,met[-1])
    acc=[i for i,(b,m) in enumerate(c) if any('\u0591'<=ch<='\u05ae' and ch not in SKIP for ch in m)]
    if not acc: return None
    k=place(c,acc[-1])
    if any(0<i-acc[-1]<=2 for i in met):
        # Doble marca (חָ֥פֵֽץ בּֽוֹ 22:9): el taam retrocedió a la penúltima y el meteg solo alarga la última. ArtScroll imprime el meteg en la
        # penúltima si es kamats o tseré (fotos: 10:11, 18:20, 18:45, 22:9) y no si es jirik o shuruk (139:6, dos veces). Jolam: sin foto todavía.
        # Con mahpaj (יָ֤אֵֽר 67:2, הָ֤יֽוּ 83:9) la primera marca es secundaria: no decide.
        n=nuc(c);return k if '\u05a4' not in c[acc[-1]][1] and len(n)>1 and k==n[-2] and place(c,met[-1])==n[-1] and set(c[k][1])&set('\u05b8\u05b5\u05b9\u05ba') else None
    if any('\u05ad' in m for b,m in c) and k!=nuc(c)[-1]: return None   # dejí + otro signo antes del final (מֵ֭אֹ֣יְבַי 119:98): no es la tónica segura
    return k
def retracts(c,k):
    """El meteg de una palabra unida por maqaf es acento (עֹֽשֵׂה־, נָֽפְלוּ־) solo si es la penúltima, con vocal larga o ante jataf,
    y la última sílaba es abierta. Si no (הֵֽיכַל־, אַֽשְׁרֵי־, תִּֽדְרוֹשׁ־) es un meteg musical que ArtScroll no imprime."""
    n=nuc(c)
    if len(n)<2 or k!=n[-2]: return False
    b,m=c[-1]; open_=b in 'הויא' and not (b=='ה' and '\u05bc' in m) and n[-1]>=len(c)-2
    long_=bool(set(c[k][1])&set('\u05b8\u05b5\u05b9\u05ba')) or c[k+1][0]=='ו' and bool(set(c[k+1][1])&set('\u05b9\u05ba\u05bc'))
    return open_ and (long_ or bool(set(c[k+1][1])&set('\u05b1\u05b2\u05b3')) and '\u05b7' in c[k][1])
bare=lambda w:re.sub('[^\u05d0-\u05ea]','',N(w))
def form(w): return re.sub('[^\u05d0-\u05ea\u05b0-\u05bb\u05c7]','',N(w)).replace('\u05c7','\u05b8').replace('\u05ba','\u05b9')
def key(w):
    b=bare(w); m=re.match('^([ולבמהשכ]*)(יי|יהוה|אדני)$',b)
    if m: return m.group(1)+'*'
    marks='\u05b0\u05b1\u05b2\u05b3\u05b4\u05b5\u05b6\u05b7\u05b8\u05b9\u05bb'
    return ''.join(x+''.join(ch for ch in marks if ch in f) for x,f in ((x,form(x+m)) for x,m in cl(w)))
B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_$'
def h2(s):
    h=2166136261
    for ch in s: h=((h^ord(ch))*16777619)&0xffffffff
    h^=h>>15; return B64[h&63]+B64[(h>>6)&63]
# וְרָעֵבוּ (34:11): los másters de Birkat Hamazón cotejados con ArtScroll difieren entre sí (Sefaradí y Jabad sin meteg; Ashkenazí y Sfard con meteg).
# 34:11 y 106:39: las fuentes difieren. 120:6: ArtScroll lo imprime sin meteg (foto del titular, 31/12/2026).
SIN_DATO={('Ps.34.11','ורעבו'),('Ps.106.39','ויזנו'),('Ps.120.6','שכנה')}
def load(root):
    out={}
    for f in sorted(glob.glob(root+'/wlc/*.xml')):
        if f.endswith('VerseMap.xml'): continue
        for ref,q in re.findall(r'<verse osisID="([^"]+)">(.*?)</verse>',open(f,encoding='utf8').read(),flags=re.S):
            q=re.sub(r'<w[^>]*type="x-ketiv"[^>]*>.*?</w>','',q,flags=re.S)
            q=re.sub(r'<note type="variant">.*?<rdg type="x-qere">(.*?)</rdg>\s*</note>',r'\1',q,flags=re.S); q=re.sub(r'<note.*?</note>','',q,flags=re.S)
            t=[]
            for w,s in re.findall(r'<w[^>]*>(.*?)</w>|<seg type="x-(maqqef)">',q,flags=re.S):
                if w: t.append([re.sub('<[^>]+>|/','',w),False])
                elif t: t[-1][1]=True
            out[ref]=t
    return out
def mapm(root):
    x=re.sub(r'<note.*?</note>','',open(root+'/MAPM/MAPM.xml',encoding='utf8').read(),flags=re.S);v=collections.defaultdict(str);ref=''
    for a,b in re.findall(r'osisID="([^"]+)"|>([^<>]+)<',x):
        if a: ref=a
        elif ref.startswith('Ps.'): v[ref]+=' '+b
    return {k:[w for w in re.findall('[\u05d0-\u05ea\u0591-\u05bd\u05bf\u05c1-\u05c7\u034f]+\u05be?',re.sub('[\u05c0\u05c3]',' ',t)) if bare(w)] for k,t in v.items()}
def table(root):
    W=load(root);M=mapm(root);F=collections.defaultdict(collections.Counter)
    for r,t in W.items():
        for i,(w,mq) in enumerate(t):
            s=None if mq else stress(w,i==len(t)-1)
            if s is not None: F[form(w)][s]+=1
    def nat(w):
        c=F.get(form(w))
        if not c: return None
        a,n=c.most_common(1)[0];t=sum(c.values());x=cl(w)
        # Con shevá tras la tónica (נָ֥טְפוּ מָֽיִם) el acento retrocede por la palabra siguiente: uno o dos casos no prueban la forma.
        if t<3 and a!=nuc(x)[-1] and '\u05b0' in x[a+1][1]: return None
        return a if n/t>=.75 else None
    rows=[]
    for r,t in W.items():
        if not r.startswith('Ps.'): continue
        m=M.get(r,[]);ok=len(m)==len(t)
        for i,(w,mq) in enumerate(t):
            last=i==len(t)-1;s=None if mq else stress(w,last);c=cl(w)
            if ok and not mq and bare(m[i])==bare(w) and not m[i].endswith('\u05be'):
                s2=stress(m[i],last); s=s2 if s2 is not None else s
            if s is None and mq:
                own=[k for k in (place(c,i) for i,(b,x) in enumerate(c) if '\u05bd' in x) if k is not None]
                if own and retracts(c,own[-1]): s=own[-1]
            if s is None: s=nat(w)
            n=nuc(c)
            if s is not None and n and s not in n[-2:]: s=None   # el acento hebreo solo cae en las dos últimas sílabas (יֹבִלֵנִי 108:11)
            # ־ִים, ־וֹת, ־וּת, ־וֹן: siempre agudas; ArtScroll no marca el acento que retrocede (הָאֹמְרִים 137:7)
            if s is not None and n and n[-1]+2<len(c) and c[n[-1]+1][0] in 'וי' and not set(c[-1][1])&(FULL|{'\u05b0'}): s=n[-1]
            code='-' if s is None or bare(w).endswith(('ירושלם','ירושלים')) else '0' if not [x for x in nuc(c) if x>s] else '0123456789ABCDEFGH'[s+1]
            if (r,bare(w)) in SIN_DATO: code='-'
            # HaleluYah se lee como una sola palabra (הַ֥לְלוּ יָ֨הּ 113:1): sin acento propio en cada mitad
            if (bare(w)=='הללו' and i+1<len(t) and bare(t[i+1][0])=='יה') or (bare(w)=='יה' and i and bare(t[i-1][0])=='הללו'): code='-'
            rows.append((r,w,mq,code))
    return rows
if __name__=='__main__':
    rows=table(sys.argv[1]);data=''.join(h2(key(w))+c for _,w,_,c in rows)
    p=os.path.join(os.path.dirname(__file__),'../../index.html');s=open(p,encoding='utf8').read()
    s,n=re.subn(r'(/\*VERSE_ACCENT:BEGIN\*/).*?(/\*VERSE_ACCENT:END\*/)',lambda m:m.group(1)+'\nconst VERSE_ACCENT="'+data+'";\n'+m.group(2),s,flags=re.S)
    assert n==1,'falta el bloque VERSE_ACCENT en index.html'
    open(p,'w',encoding='utf8').write(s);print(len(rows),'palabras ·',collections.Counter('sin dato' if r[3]=='-' else 'milrá' if r[3]=='0' else 'meteg' for r in rows))
