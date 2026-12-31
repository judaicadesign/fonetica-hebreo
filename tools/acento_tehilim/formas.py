"""Formas del Tanaj SIN Tehilim con acento estable (3 o más veces, 90 % o más igual), para medir la regla general a ciegas.
Uso: python3 tools/acento_tehilim/formas.py /tmp/morphhb/package > /tmp/formas.json   (el corpus no se guarda en el repo)"""
import sys,json
from generar import *
F=collections.defaultdict(collections.Counter)
for r,t in load(sys.argv[1]).items():
    if r.startswith('Ps.'): continue
    for i,(w,mq) in enumerate(t):
        s=None if mq else stress(w,i==len(t)-1)
        if s is not None: F[u.normalize('NFC',re.sub('[^\u05d0-\u05ea\u05b0-\u05bc\u05c1\u05c2\u05c7]','',N(w)))][s]+=1
out=[]
for w,c in F.items():
    n=sum(c.values());a,k=c.most_common(1)[0];nn=nuc(cl(w))
    if n>=3 and k/n>=.9 and len(nn)>1: out.append([w,n,-1 if a==nn[-1] else a])
json.dump(out,sys.stdout,ensure_ascii=False)
