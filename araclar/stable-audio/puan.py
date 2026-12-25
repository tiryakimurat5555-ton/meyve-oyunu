# her adayı ölç: CLAP benzerliği + teknik ölçüler → /tmp/sa/puan.json
import json,os,glob,sys,importlib.util,numpy as np,onnxruntime as ort
from transformers import AutoTokenizer
M=glob.glob('/root/.cache/huggingface/hub/models--Xenova--larger_clap_general/snapshots/*')[0]
K='/home/claude/meyve-oyunu/'
sp=importlib.util.spec_from_file_location('k',K+'araclar/sesleri-kayipsiz.py');k=importlib.util.module_from_spec(sp);sp.loader.exec_module(k)
from scipy.signal import resample_poly
o=ort.SessionOptions();o.intra_op_num_threads=2
A=ort.InferenceSession(M+'/onnx/audio_model.onnx',o);T=ort.InferenceSession(M+'/onnx/text_model.onnx',o)
tk=AutoTokenizer.from_pretrained(M)
def _h(f): return np.where(f>=1000,15+np.log(np.maximum(f,1e-9)/1000)*27/np.log(6.4),3*f/200)
def _f(m): return np.where(m>=15,1000*np.exp(np.log(6.4)/27*(m-15)),200*m/3)
fq=np.linspace(0,24000,513);mf=_f(np.linspace(_h(np.array(50.)),_h(np.array(14000.)),66));df=np.diff(mf)
sl=mf[None]-fq[:,None];FB=np.maximum(0,np.minimum(-sl[:,:-2]/df[:-1],sl[:,2:]/df[1:]))*(2/(mf[2:]-mf[:-2]))[None]
def fe(z,**_):
    n=480000;z=np.tile(z,n//len(z)) if len(z)<n else z[:n];z=np.pad(z,(0,n-len(z)));z=np.pad(z,512,mode='reflect')
    w=np.hanning(1025)[:-1];X=np.stack([z[i:i+1024]*w for i in range(0,len(z)-1023,480)])
    P_=np.abs(np.fft.rfft(X,axis=1))**2@FB
    return {'input_features':(10*np.log10(np.maximum(P_,1e-10)))[None,None]}
fl='/tmp/sa/puan.json';D=json.load(open(fl)) if os.path.exists(fl) else {}
def nz(x): return x/np.linalg.norm(x,axis=-1,keepdims=True)
for l in open(sys.argv[1]):
    if l[0]=='#' or not l.strip(): continue
    ad,s,sn,pr=l.strip().split('|')
    W=[f for f in sorted(glob.glob(f'{sys.argv[2]}/{ad}_*.wav')) if os.path.basename(f)[:-4].rsplit('_',1)[0]==ad and f not in D]
    if not W: continue
    json.dump(D,open(fl,'w'))
    e=tk([pr],return_tensors='np');te=nz(T.run(None,{i.name:e[i.name].astype(np.int64) for i in T.get_inputs()})[0])[0]
    for f in W:
        y=k.oku(f);a=k.kirp(y,-40);z=resample_poly(y/(abs(y).max()+1e-9)*.7,160,147)
        ft=fe(z.astype(np.float32),sampling_rate=48000,return_tensors='np')
        inp={i.name:(ft[i.name] if i.name in ft else np.zeros((1,1),bool)) for i in A.get_inputs()}
        inp={n:(v.astype(np.float32) if v.dtype!=bool else v) for n,v in inp.items()}
        ae=nz(A.run(None,inp)[0])[0]
        S=np.abs(np.fft.rfft(a))**2;fr=np.fft.rfftfreq(len(a),1/44100);E=np.abs(y);pk=E.max()
        env=np.sqrt(np.convolve(y**2,np.ones(441)/441,'same'))[::441];ep=env.max()
        D[f]=dict(ad=ad,clap=round(float(te@ae),3),tepe=round(float(20*np.log10(pk+1e-9)),1),lufs=round(float(k.lufs(np.r_[a,np.zeros(17640)])),1),
          sure=round(len(a)/44100,2),bas=round(float(np.argmax(env>.25*ep)*.01),2),son=round(float(env[-6:-1].mean()/ep),3),
          tiz=round(100*float(S[fr>5000].sum()/S.sum()),1),f0=int(fr[S.argmax()]),dolu=round(float((env>.3*ep).mean()),2))
json.dump(D,open(fl,'w'))
if len(sys.argv)>3:
    for f,d in D.items(): print(os.path.basename(f)[:-4],{q:v for q,v in d.items() if q!='ad'})
