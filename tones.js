// Tone check for whole words. Needs dsp.js first. Works for one, two or three parts and all four tones.
// It splits the word where the lesson's example splits, then reads each part's pitch beside its neighbours and in the speaker's own range.
// numbers describing one part of a word: its own pitch line, how it sits beside its neighbours, and (if known) in the speaker's own range
(root=>{const avg=a=>a.reduce((x,y)=>x+y,0)/a.length,cl=(v,m=12)=>Math.max(-m,Math.min(m,v));
// p = DSP.pitch(word), B = borders in 10 ms frames [0,..,n]. Each part becomes 6 points, or null if there's too little voice in it.
root.contour=(p,B)=>B.slice(1).map((e,k)=>{let v=[],at=[];for(let t=Math.round(B[k]);t<Math.round(e);t++){const z=p.line[t-p.at];if(z===z&&z!==undefined){v.push(z);at.push(t)}}if(v.length<5)return null;
 // a creaky ending reads as a sudden drop of about an octave: when two clusters appear, trust the first one that lasts
 const md=a=>[...a].sort((p,q)=>p-q)[a.length>>1],cut=v.findIndex((z,i)=>i>4&&v.length-i>4&&Math.abs(md(v.slice(i,i+5))-md(v.slice(i-5,i)))>7);if(cut>0)v=v.slice(0,cut);const m=md(v);v=v.filter(z=>Math.abs(z-m)<8);if(v.length<5)return null;
 const s=v.map((_,i)=>avg(v.slice(Math.max(0,i-2),i+3))),q=Array.from({length:6},(_,i)=>{const u=(.04+.184*i)*(s.length-1),l=Math.floor(u),h=Math.min(s.length-1,l+1);return s[l]*(1-u+l)+s[h]*(u-l)});
 return{q,m:avg(q),n:v.length,len:e-B[k]}});
root.feats=(C,k,h,span)=>{const c=C[k];if(!c)return null;const o=C.filter(Boolean),mid=avg(o.map(x=>x.m)),a=C[k-1],z=C[k+1],q=c.q;
 const f=[...q.map(v=>v-c.m),q[5]-q[0],Math.max(...q)-Math.min(...q),q[2]-(q[0]+q[5])/2,q[5]-q[3],q[2]-q[0],c.m-mid,a?c.m-a.m:0,z?c.m-z.m:0,a?q[0]-a.q[5]:0,z?z.q[0]-q[5]:0,a?1:0,z?1:0,c.n/30,c.len/30,c.n/c.len*3];
 if(h!=null){const g=v=>(v+h)*9/Math.max(5,Math.min(16,span));f.push(c.m+h,q[0]+h,q[5]+h,Math.min(...q)+h,g(c.m),g(Math.min(...q)),g(Math.max(...q)))}return f.map(v=>+cl(v).toFixed(2))}
// Chance of flat, rise, low, fall: the average of five very small nets (tones.json)
root.toneNet=(f,M)=>{const o=[0,0,0,0];for(const n of M.nets){let x=f.map((v,i)=>(v-n.mu[i])/n.sd[i]);n.a.forEach((W,l)=>{const y=n.b[l].slice();x.forEach((v,i)=>{if(v)for(let j=0;j<y.length;j++)y[j]+=v*W[i][j]});x=l<n.a.length-1?y.map(v=>Math.max(0,v)):y});const m=Math.max(...x),e=x.map(v=>Math.exp(v-m)),s=e.reduce((a,b)=>a+b,0);e.forEach((v,i)=>o[i]+=v/s/M.nets.length)}return o};
// The speaker's own range from recordings so far. Each entry is [middle, low, high] in Hz, made by voiceOf(DSP.pitch(y)). null until there are three.
root.voiceOf=p=>{const h=p.line.filter(z=>z===z).map(z=>p.med*2**(z/12)).sort((a,b)=>a-b),q=f=>Math.round(h[Math.floor(f*(h.length-1))]);return[Math.round(p.med),q(.1),q(.9)]};
root.range=V=>{if(!V||V.length<3)return null;const m=i=>{const a=V.map(v=>v[i]).sort((x,y)=>x-y);return a[a.length>>1]};return{ref:m(0),span:12*Math.log2(m(2)/m(1))}};
// p = DSP.pitch(y), B = DSP.borders(...) for this word (or [0,length] for one part), want = tone name per part, null to skip, R = range(...).
// Per part: null = not sure, say nothing. {ok:1} = clearly right. {ok:0,how} = clearly off; how = up, down, level, small, high, low.
root.tones=(p,B,M,want,R)=>{if(!p||!R)return want.map(()=>null);const C=root.contour(p,B),K=Math.min(3,want.length)-1,h=12*Math.log2(p.med/R.ref);
 return want.map((t,k)=>{if(!M.fix[t])return null;const f=root.feats(C,k,h,R.span);if(!f)return null;const c=root.toneNet(f,M)[M.tones.indexOf(t)];const d=f[6];
 if(c>M.good[t][K])return t=='rise'&&d<.8||t=='fall'&&d>-.8?null:{ok:1,c};if(c>=M.fix[t][K]&&!(t=='fall'&&d>1.5&&c<.45||t=='rise'&&d<-1.5&&c<.15))return null;
 const lv=C[k].m+h;let how=d>1.5?'up':d<-1.5?'down':'level';
 if(t=='rise'&&how=='up'||t=='fall'&&how=='down')how='small';if(t=='flat'&&how=='level')how=lv<0?'low':null;if(t=='low'&&(how!='up'||k==want.length-1))how=lv>-1?'high':null;return how?{ok:0,how,c}:null})};
// One part of a recording on its own, so the learner can hear their part beside the example's. y = trimmed 16 kHz sound, B = borders. Soft edges so it doesn't click.
root.part=(y,B,k)=>{const a=Math.max(0,Math.round((B[k]-(k?1:0))*160)),z=Math.min(y.length,Math.round((B[k+1]+2)*160)),x=Float32Array.from(y.subarray(a,z)),n=Math.min(160,x.length>>2);for(let i=0;i<n;i++){x[i]*=i/n;x[x.length-1-i]*=i/n}return x};
})(typeof module!=='undefined'?module.exports:window.DSP);
