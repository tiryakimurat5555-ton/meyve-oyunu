// Hızlı kazanan (hamlelerin ≥%40'ı artan) kaç yıldız alıyor; 15'ten fazla artan hamle 100/200/300 puan sayılırsa ne olur. ADIL=5 bun araclar/yildiz-hizli-olc.mjs
import * as M from '../oyun/mantik.js';
import * as K from '../oyun/seviyeKaynagi.js';
import { egriOlc, tohumAyarla, rnd } from './bot.mjs';
const sabit=(t,e,oz,r,c)=>t[r][c]>5||t[r][c]<0||oz[r][c]||!M.serbestMi(e[r][c]);
function parti(x,n){const {t,oz,engel,zemin}=structuredClone(x.son);const ek=[];
 for(let k=0;k<Math.min(15,n);k++){const a=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(!sabit(t,engel,oz,r,c))a.push([r,c]);if(!a.length)break;const [r,c]=a[Math.floor(rnd()*a.length)];oz[r][c]=rnd()<.5?'satir':'sutun';}
 for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(oz[r][c])ek.push([r,c]);
 return ek.length?M.zincirCoz(t,oz,engel,zemin,{ek,rnd}).puan:0;}
const grup={};
function yaz(ad,sv,oyun){for(const x of oyun){if(x.gerek>sv.hamle)continue;const n=Math.max(0,sv.hamle-x.kullan);const p0=x.puan+parti(x,n)+Math.min(15,n)*100;const f=n/sv.hamle;const g=ad+(f>=.4?' hızlı(≥%40 artan)':f>=.2?' orta':' kıl payı');
 for(const [k,ex] of [['şimdi',100],['fazla200',200],['fazla300',300]]){const p=p0+Math.max(0,n-15)*ex;const y=p>=sv.yildiz[1]?3:p>=sv.yildiz[0]?2:1;(grup[g+' | '+k]??=[0,0,0])[y-1]++;}}}
const olc=(no,n)=>{const sv=K.seviyeAl(no);tohumAyarla(777+no);M.turSayisiAyarla(sv.tur);return [sv,egriOlc(sv,n,sv.hamle+2,1,12)];};
let [s,o]=olc(30,60);yaz('S30',s,o);console.log('30 geçme',o.filter(x=>x.gerek<=s.hamle).length,'/60 ort kullan',o.filter(x=>x.gerek<=s.hamle).reduce((a,x)=>a+x.kullan,0)/o.filter(x=>x.gerek<=s.hamle).length);
for(let i=11;i<=50;i++){[s,o]=olc(i,8);yaz('11-50',s,o);}
for(let i=0;i<70;i++){[s,o]=olc(51+i*182,5);yaz('51+',s,o);}
for(const k of Object.keys(grup).sort())console.log(k,grup[k].join('/'));
