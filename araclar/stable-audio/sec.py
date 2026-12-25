import json,os,collections,glob
D={}
for f in glob.glob('/tmp/sa/puan*.json'): D.update(json.load(open(f)))
G=collections.defaultdict(list)
C={}
for q in('liste.txt','liste2.txt','liste3.txt'):
    if os.path.exists('/tmp/sa/'+q):
        for l in open('/tmp/sa/'+q):
            if '|' in l and l[0]!='#': C[l.split('|')[0]]=l.split('|')
def puan(d,s):
    p=d['clap'];t=d['tiz']
    p-=max(0,t-35)/65*(.10 if s in('meyve','ui') else .08)
    if d['tepe']<-16:p-=.1
    if d['tepe']<-24:p-=.3
    if d['son']>.08:p-=.05
    if d['sure']<.05:p-=.2
    if s in('meyve','ui') and d['bas']>.15:p-=.05
    if s=='nesne' and d['dolu']<.03:p-=.04
    return p
for f,d in D.items(): G[d['ad']].append((round(puan(d,C[d['ad']][1]),3),os.path.basename(f)[:-4].rsplit('_',1)[1],d))
if __name__=='__main__':
    for p,a in sorted(((max(x[0] for x in v),a) for a,v in G.items())):
        v=sorted(G[a],key=lambda x:-x[0]);print(f'{a:16s}',' '.join(f"{n}:{q}({d['tepe']:.0f}dB {d['sure']}s tiz{d['tiz']:.0f} f{d['f0']})" for q,n,d in v[:2]),len(v))
