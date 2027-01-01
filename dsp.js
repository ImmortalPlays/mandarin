// Listening tools. Everything here runs on the learner's own device.
// Used by the page, and by Node to prepare templates.json and to test.
(root=>{
const SR=16000,HOP=160,WIN=400,FFT=512,MEL=26,CEP=13;
function resample(x,from){if(from===SR)return Float32Array.from(x);const n=Math.floor(x.length*SR/from),y=new Float32Array(n),r=from/SR,h=Math.max(1,r/2);
 for(let i=0;i<n;i++){const c=i*r;let a=0,k=0;for(let j=Math.max(0,Math.ceil(c-h));j<=Math.min(x.length-1,Math.floor(c+h));j++){a+=x[j];k++}y[i]=k?a/k:x[Math.min(x.length-1,Math.round(c))]}return y}
function energies(x){const e=[];for(let i=0;i+WIN<=x.length;i+=HOP){let s=0;for(let j=0;j<WIN;j++)s+=x[i+j]*x[i+j];e.push(10*Math.log10(s/WIN+1e-10))}return e}
// Cut to the spoken part. Returns null when there's nothing loud enough.
function trim(x,gap=28){const e=energies(x);if(e.length<12)return null;const q=[...e].sort((a,b)=>a-b),floor=q[Math.floor(q.length*.1)],top=q[Math.floor(q.length*.97)];
 if(top<-55||top-floor<9)return null;const th=Math.max(floor+Math.min(12,(top-floor)*.35),top-32);
 let best=null,a=-1,last=-1;const seg=[];for(let i=0;i<e.length;i++)if(e[i]>th){if(a<0)a=i;else if(i-last>gap){seg.push([a,last]);a=i}last=i}if(a>=0)seg.push([a,last]);
 for(const s of seg){let w=0;for(let i=s[0];i<=s[1];i++)w+=e[i]-th;if(!best||w>best[2])best=[s[0],s[1],w]}
 if(!best||best[1]-best[0]<14)return null;return x.subarray(Math.max(0,(best[0]-3)*HOP),Math.min(x.length,(best[1]+4)*HOP+WIN))}
const ham=Float32Array.from({length:WIN},(_,i)=>.54-.46*Math.cos(2*Math.PI*i/(WIN-1)));
const mel=f=>2595*Math.log10(1+f/700),inv=m=>700*(10**(m/2595)-1);
const bank=(()=>{const lo=mel(80),hi=mel(7000),p=Array.from({length:MEL+2},(_,i)=>inv(lo+(hi-lo)*i/(MEL+1))*FFT/SR);
 return Array.from({length:MEL},(_,m)=>{const w=[];for(let k=Math.floor(p[m]);k<=Math.ceil(p[m+2]);k++){const v=k<p[m+1]?(k-p[m])/(p[m+1]-p[m]):(p[m+2]-k)/(p[m+2]-p[m+1]);if(v>0)w.push([k,v])}return w})})();
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}
 for(let l=2;l<=n;l<<=1){const a=-2*Math.PI/l;for(let i=0;i<n;i+=l)for(let k=0;k<l/2;k++){const c=Math.cos(a*k),s=Math.sin(a*k),p=i+k,q=p+l/2,r=re[q]*c-im[q]*s,t=re[q]*s+im[q]*c;re[q]=re[p]-r;im[q]=im[p]-t;re[p]+=r;im[p]+=t}}}
function mfcc(x){const F=[];for(let i=0;i+WIN<=x.length;i+=HOP){const re=new Float64Array(FFT),im=new Float64Array(FFT);for(let j=0;j<WIN;j++)re[j]=(x[i+j]-.97*(x[i+j-1]||0))*ham[j];fft(re,im);
  const L=bank.map(w=>{let s=0;for(const[k,v]of w)s+=v*(re[k]*re[k]+im[k]*im[k]);return Math.log(s+1e-9)});
  const c=[];for(let q=1;q<=CEP;q++){let s=0;for(let m=0;m<MEL;m++)s+=L[m]*Math.cos(Math.PI*q*(m+.5)/MEL);c.push(s)}F.push(c)}
 const n=F.length,mu=Array(CEP).fill(0),sd=Array(CEP).fill(0);for(const f of F)f.forEach((v,i)=>mu[i]+=v/n);for(const f of F)f.forEach((v,i)=>sd[i]+=(v-mu[i])**2/n);
 const Z=F.map(f=>f.map((v,i)=>(v-mu[i])/Math.sqrt(sd[i]+1e-6)));
 return Z.map((f,t)=>f.concat(f.map((_,i)=>{const a=Z[Math.min(n-1,t+3)][i]-Z[Math.max(0,t-3)][i];return a*.7})))}
function squeeze(F,n=40){return Array.from({length:n},(_,i)=>{const a=i*(F.length-1)/(n-1),l=Math.floor(a),h=Math.min(F.length-1,l+1),w=a-l;return F[l].map((v,k)=>v*(1-w)+F[h][k]*w)})}
function dtw(A,B){const n=A.length,m=B.length,R=Math.ceil(Math.max(n,m)*.28);let p=new Float64Array(m+1).fill(Infinity);p[0]=0;
 for(let i=1;i<=n;i++){const c=new Float64Array(m+1).fill(Infinity),jc=i*m/n;for(let j=Math.max(1,Math.floor(jc-R));j<=Math.min(m,Math.ceil(jc+R));j++){let d=0;const a=A[i-1],b=B[j-1];for(let k=0;k<a.length;k++){const z=a[k]-b[k];d+=z*z}d=Math.sqrt(d);c[j]=d+Math.min(p[j-1],p[j]+d*.15,c[j-1]+d*.15)}p=c}return p[m]/n}
// Which of the known phrases does this sound most like?
function match(F,T){const out=[];for(const k in T){const d=T[k].map(t=>dtw(F,t)).sort((a,b)=>a-b);out.push([k,(d[0]+d[1]+(d[2]??d[1]))/3])}return out.sort((a,b)=>a[1]-b[1])}
// Pitch in semitones around the speaker's own middle, one value per 10 ms, NaN when there is no clear pitch.
function pitch(x){const W=640,lo=Math.floor(SR/480),hi=Math.floor(SR/70),e=energies(x),mx=Math.max(...e);let P=[];
 for(let i=0,t=0;i+W+hi<=x.length;i+=HOP,t++){if((e[t]??-99)<mx-28){P.push(NaN);continue}const d=new Float64Array(hi+1);let run=0,f=NaN;
  for(let l=1;l<=hi;l++){let s=0;for(let j=0;j<W;j+=2){const z=x[i+j]-x[i+j+l];s+=z*z}run+=s;d[l]=s*l/(run||1)}
  let bl=0;for(let l=lo;l<hi;l++)if(d[l]<.18){while(l+1<hi&&d[l+1]<d[l])l++;bl=l;break}
  if(!bl){let m=9;for(let l=lo;l<hi;l++)if(d[l]<m){m=d[l];bl=l}if(m>.38)bl=0}
  if(bl){const a=d[bl-1],b=d[bl],c=d[bl+1]??b,q=a-2*b+c;f=SR/(bl+(q?(a-c)/(2*q):0))}P.push(f)}
 const v=P.filter(f=>f>0).sort((a,b)=>a-b);if(v.length<8)return null;const med=v[v.length>>1];
 P=P.map(f=>{if(!(f>0))return NaN;let s=12*Math.log2(f/med);if(s>9)s-=12;if(s<-13)s+=12;return s});
 P=P.map((_,i)=>{const w=P.slice(Math.max(0,i-2),i+3).filter(z=>z===z).sort((a,b)=>a-b);return P[i]===P[i]&&w.length>2?w[w.length>>1]:NaN});
 const a=P.findIndex(z=>z===z);let b=P.length-1;while(b>a&&P[b]!==P[b])b--;return{med,line:P.slice(a,b+1),at:a}}
// Shape of one syllable. low = the speaker's usual middle pitch in Hz, if known.
function tone(p,ref){const s=p.line.filter(z=>z===z),n=s.length;if(n<10)return{t:null};const av=(a,b)=>{const q=s.slice(Math.floor(a*n),Math.max(Math.floor(a*n)+1,Math.floor(b*n)));return q.reduce((x,y)=>x+y,0)/q.length};
 const a=av(.06,.24),m=av(.4,.62),z=av(.78,.96),slope=z-a,h=ref?12*Math.log2(p.med/ref):0,mn=Math.min(a,m,z),dip=Math.min(a,z)-m;
 let t=null;if(slope<=-4.2)t=h<-3.2&&slope>-7?'low':'fall';else if(slope>=2.6&&dip<1.6)t='rise';else if(dip>=1.5||h<-2.6)t='low';else if(Math.abs(slope)<1.8&&Math.abs(m-(a+z)/2)<1.5)t=ref&&h<-1.8?'low':'flat';
 return{t,slope,h,dip}}
// Tunes inside a two-part word. Returns numbers describing the pitch in each part, or null when it can't be read clearly.
const pts=v=>{const n=v.length,o=[];for(let i=0;i<5;i++){const p=(.06+.22*i)*(n-1),l=Math.floor(p),h=Math.min(n-1,l+1);o.push(v[l]*(1-p+l)+v[h]*(p-l))}return o},avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
function two(y){const p=pitch(y);if(!p)return null;const e0=energies(y),n=e0.length,e=e0.map((v,i)=>avg(e0.slice(Math.max(0,i-1),i+2))),mx=Math.max(...e),P=e.map((_,i)=>{const v=p.line[i-p.at];return v===v&&v!==undefined?v:NaN});
 let b=0,best=1e9;for(let i=Math.floor(n*.3);i<Math.floor(n*.66);i++){const c=e[i]-mx-(P[i]===P[i]?0:8)+9*Math.abs(i/n-.47);if(c<best){best=c;b=i}}
 const q=[P.slice(0,b),P.slice(b)].map(s=>{let v=s.filter(z=>z===z);if(!v.length)return v;const m=[...v].sort((a,b)=>a-b)[v.length>>1];return v.filter(z=>Math.abs(z-m)<9)});if(q.some(v=>v.length<6))return null;
 const[a,c]=q.map(pts),m=(avg(a)+avg(c))/2,d=[a[4]-a[0],c[4]-c[0],a[2]-(a[0]+a[4])/2,c[2]-(c[0]+c[4])/2],cl=v=>Math.max(-10,Math.min(10,v));
 return{f:[...a.map(v=>v-m),...c.map(v=>v-m),...d,q[0].length/40,q[1].length/40,...d.map(Math.abs)].map(cl),rise:[d[0],d[1]]}}
// Chance of each tune (flat, rise, low, fall) in part k, from a small model trained on real speakers (tunes.json).
function guess(x,M,k){const w=M[k],z=w.w[0].map((_,t)=>w.w.reduce((s,r,i)=>s+r[t]*(i<x.f.length?(x.f[i]-w.mu[i])/w.sd[i]:1),0)),m=Math.max(...z),p=z.map(v=>Math.exp(v-m)),s=p.reduce((a,b)=>a+b,0);return p.map(v=>v/s)}
// Verdict per part: 'good', 'up', 'down', 'level', or null when it isn't sure. Cut-offs set on real speakers the model hadn't heard.
function tunes(y,M,want){const x=two(y);if(!x)return null;return want.map((t,k)=>{if(!t)return null;const d=t=='rise'?1:-1,s=x.rise[k]*d,p=guess(x,M,k)[t=='rise'?1:3];if(s<(d>0||k?-1.5:-1))return d>0?'down':'up';if(p<.08)return Math.abs(s)<=1?'level':null;return p>.6&&s>.8?'good':null})}
// Where a known word's parts begin and end in this recording: line it up with the stored example (R) whose borders (bs) are known.
function borders(F,R,bs){const n=F.length,m=R.length,C=Array.from({length:n},()=>new Float64Array(m).fill(1e9)),d=(a,b)=>{let s=0;for(let k=0;k<13;k++){const z=a[k]-b[k];s+=z*z}return Math.sqrt(s)};
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const c=d(F[i],R[j]);C[i][j]=i||j?Math.min(i&&j?C[i-1][j-1]+c:1e9,i?C[i-1][j]+c*1.1:1e9,j?C[i][j-1]+c*1.1:1e9):c}
 let i=n-1,j=m-1;const at=Array(m);while(i||j){at[j]=i;const x=i&&j?C[i-1][j-1]:1e9,y=i?C[i-1][j]:1e9,z=j?C[i][j-1]:1e9;if(x<=y&&x<=z){i--;j--}else if(y<=z)i--;else j--}at[0]=0;return[0,...bs.map(b=>at[b]),n]}
// The voice line for drawing: one short, smooth piece per part, glitches removed. null where a part has no clear pitch.
function pieces(y,p,B){return B.slice(1).map((e,k)=>{let v=[];for(let t=B[k];t<e;t++){const z=p.line[t-p.at];if(z===z&&z!==undefined)v.push(z)}if(v.length<5)return null;
 const m=[...v].sort((a,b)=>a-b)[v.length>>1];v=v.filter(z=>Math.abs(z-m)<7.5);
 // keep the longest run without a sudden jump
 let best=[],run=[v[0]];for(let i=1;i<=v.length;i++){if(i<v.length&&Math.abs(v[i]-v[i-1])<2.6){run.push(v[i]);continue}if(run.length>best.length)best=run;run=[v[i]]}v=best;if(v.length<5)return null;
 const R=Math.max(1,Math.round(v.length/7)),w=v.map((_,i)=>avg(v.slice(Math.max(0,i-R),i+R+1)));return Array.from({length:7},(_,i)=>{const q=i/6*(w.length-1),l=Math.floor(q),h=Math.min(w.length-1,l+1);return+(w[l]*(1-q+l)+w[h]*(q-l)).toFixed(2)})})}
// A small word listener: three rounds of pattern matching over the sound, then a score per word. Weights are in words.json.
const openNet=J=>({c:J.c,nets:J.nets.map(openOne)});
function openOne(j){const A=k=>{const[s,b]=j.w[k],t=typeof atob=='function'?atob(b):Buffer.from(b,'base64').toString('binary'),o=new Float32Array(t.length);for(let i=0;i<t.length;i++)o[i]=((t.charCodeAt(i)<<24)>>24)*s;return o};const W={};for(const k in j.w)W[k]=A(k);return{W,b:j.b}}
function net(F,J){const r={};for(const M of J.nets){const p=netOne(F,M);J.c.forEach((c,i)=>r[c]=(r[c]||0)+p[i]/J.nets.length)}return r}
function netOne(F,M){const conv=(X,w,b,k,st)=>{const nin=X.length,nout=b.length,n=X[0].length,p=k>>1,L=Math.floor((n+2*p-k)/st)+1;return Array.from({length:nout},(_,o)=>{const y=new Float32Array(L);for(let t=0;t<L;t++){let s=b[o];for(let i=0;i<nin;i++){const x=X[i],z=(o*nin+i)*k;for(let q=0;q<k;q++){const u=t*st-p+q;if(u>=0&&u<n)s+=w[z+q]*x[u]}}y[t]=s>0?s:0}return y})};
 let X=F[0].map((_,k)=>Float32Array.from(F,f=>f[k]));X=conv(X,M.W.a,M.b.a,5,1);X=conv(X,M.W.b,M.b.b,5,2);X=conv(X,M.W.c,M.b.c,3,1);const v=[];for(let h=0;h<4;h++)for(const x of X){let s=0;for(let t=h*5;t<h*5+5;t++)s+=x[t];v.push(s/5)}
 const z=M.b.o.map((b,o)=>{let s=b;for(let i=0;i<v.length;i++)s+=M.W.o[o*v.length+i]*v[i];return s}),m=Math.max(...z),e=z.map(q=>Math.exp(q-m)),t=e.reduce((a,b)=>a+b,0);return e.map(v=>v/t)}
root.DSP={SR,openNet,net,resample,trim,mfcc,squeeze,dtw,match,pitch,tone,two,tunes,borders,pieces};
})(typeof module!=='undefined'?module.exports:window);
