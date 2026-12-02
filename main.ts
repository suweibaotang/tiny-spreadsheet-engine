import fs from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const[V,D,R,N,Z,U,C]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}))
const isE=v=>v?.e
function P(s){s=s.replaceAll('$','')
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|([A-Z]\d+(?::[A-Z]\d+)?)|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
let t=[],m,i=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m)
const o=v=>t[i]?.[5]===v
const B=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a}
const q=()=>{const e=t[i++]
if(e[1])return['l',+e[1]]
if(e[2])return['l',e[2].slice(1,-1).replaceAll('""','"')]
if(e[3]){const[p,r=p]=e[3].split(':').map(A);return['g',[Math.min(p[0],r[0]),Math.min(p[1],r[1]),Math.max(p[0],r[0]),Math.max(p[1],r[1])],p===r]}
if(e[4]){const w=e[4].toUpperCase(),a=[];if(!o('('))return w=='TRUE'?['l',1>0]:w=='FALSE'?['l',!1]:['m',w];for(i++;!o(')');o(',')&&i++)a.push(c());i++;return['f',w,a]}
const z=c();i++;return z}
const u=()=>o('-')||o('+')?['n',t[i++][5],u()]:q()
const p=()=>{let a=u();for(;o('%');i++)a=['p',a];return a}
const c=B(B(B(B(B(p,'^'),'*/'),'+-'),'&'),'<><=>==')
return c()}
const Fn=x=>Number.isFinite(x)?x:U,Wh=v=>isE(v)?v:Math.trunc(v)
const Rk=v=>typeof v=='number'?0:typeof v=='string'?1:2
const Nr=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
function Wb(t){
const M={},Od=[]
for(const l of t.split('\n')){if(!l)continue
const[a,s]=l.split('\t'),[c,r]=A(a),x={c,r,f:a}
if(s[0]=='='){x.a=P(s.slice(1));Od.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?1>0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s
M[r*32+c]=x}
for(const f of Od){const o=new Set()
const w=n=>{if(Array.isArray(n)){if(typeof n[0]=='number'){for(const g of Od)if(g.c>=n[0]&&g.c<=n[2]&&g.r>=n[1]&&g.r<=n[3])o.add(g)}else for(const x of n)w(x)}}
w(f.a);f.d=[...o]}
const Kc=new Set()
L:for(const f of Od){const s=new Set([f]),q=[f]
while(q.length){const v=q.pop();for(const u of v.d)if(u===f){Kc.add(f);continue L}else if(!s.has(u)){s.add(u);q.push(u)}}}
const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(Kc.has(x))return C;if(x.v===undefined&&(x.v=Ev(x.a))===null)x.v=0;return x.v}
const Tn=v=>typeof v=='number'?v:v===null?0:isE(v)?v:v===!0?1:v===!1?0:(m=>m?m[2]?+m[1]/100:+m[1]:V)(Nr.exec(v))
const Tx=v=>typeof v=='string'?v:v===null?'':isE(v)?v:v===!0?'TRUE':v===!1?'FALSE':String(+v.toPrecision(15))
const Tb=v=>v===!0||v===!1?v:isE(v)?v:v===null?!1:typeof v=='number'?v!==0:(u=>u=='TRUE'?1>0:u=='FALSE'?!1:V)(v.toUpperCase())
const Bl=v=>typeof v=='number'?0:typeof v=='string'?'':!1
const Or=(a,b)=>{if(a===null)a=Bl(b);if(b===null)b=Bl(a)
const x=Rk(a),y=Rk(b);if(x-y)return x<y?-1:1
if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0
return a<b?-1:a>b?1:0}
const Rc=n=>n[0]=='g'?n[1]:null
const Al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o}
const Nm=a=>{const o=[];for(const n of a){const q=Rc(n);for(const v of q?Al(q):[Ev(n)]){const w=q?v:Tn(v);if(isE(w))return w;if(typeof w=='number')o.push(w)}}return o}
const Lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||Rk(x)-Rk(v))continue;const o=Or(x,v);if(t?t>0?o<=0:o>=0:o===0){if(!t)return k;f=k}else if(t)break}return f}
const G2=(a,f,z)=>{const x=Nm(a);return isE(x)?x:x.length?f(x):z}
const Sm=x=>x.reduce((s,y)=>s+y,0),Wi=(a,i)=>Wh(Tn(Ev(a[i]))),Ch=(a,l,h)=>a.length<l||a.length>h
const Pt=(a,k)=>{if(Ch(a,1,1))return V;let n=Wi(a,0);if(isE(n))return n;if(n<61||n>2958465)return U;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const Sd=(a,l)=>{if(Ch(a,1,2))return V;const t=Tx(Ev(a[0]));if(isE(t))return t;const n=a.length==2?Wi(a,1):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)}
const Fs={
SUM:a=>G2(a,x=>Fn(Sm(x)),0),
AVERAGE:a=>G2(a,x=>Fn(Sm(x)/x.length),D),
MIN:a=>G2(a,x=>Math.min(...x),0),
MAX:a=>G2(a,x=>Math.max(...x),0),
COUNT:a=>{let n=0;for(const x of a){const q=Rc(x);for(const v of q?Al(q):[Ev(x)]){if(typeof v=='number')n++;else if(!q&&(v===!0||v===!1||Nr.test(v)))n++}}return n},
IF:a=>{if(Ch(a,2,3))return V;const c=Tb(Ev(a[0]));return isE(c)?c:c?Ev(a[1]):a.length==3?Ev(a[2]):!1},
VLOOKUP:a=>{if(Ch(a,3,4))return V;const v=Ev(a[0]);if(isE(v))return v;if(v===null)return Z;const q=Rc(a[1]);if(!q)return V;const c=Wi(a,2);if(isE(c))return c;const p=a.length==4?Tb(Ev(a[3])):1>0;if(isE(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;q[2]=q[0];const k=Lk(v,Al(q),p?1:0);return k<0?Z:g(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(Ch(a,2,3))return V;const q=Rc(a[0]);if(!q)return V;let r=Wi(a,1);if(isE(r))return r;let c=1;if(a.length==3){c=Wi(a,2);if(isE(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(Ch(a,2,3))return V;const v=Ev(a[0]);if(isE(v))return v;if(v===null)return Z;const q=Rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=Wi(a,2);if(isE(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return Z;const k=Lk(v,Al(q),t);return k<0?Z:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=Rc(x);for(const v of q?Al(q):[Ev(x)]){const t=Tx(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>Sd(a,1>0),RIGHT:a=>Sd(a,!1),
LEN:a=>{if(Ch(a,1,1))return V;const t=Tx(Ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(Ch(a,3,3))return V;const p=a.map((_,i)=>Wi(a,i));const e=p.find(isE);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return U;const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?U:s},
YEAR:a=>Pt(a,0),MONTH:a=>Pt(a,1),DAY:a=>Pt(a,2)}
function Bi(o,a,b){if(o=='&'){const s=Tx(a);if(isE(s))return s;const t=Tx(b);return isE(t)?t:s+t}
if('=<>'.includes(o[0])){if(isE(a))return a;if(isE(b))return b;const r=Or(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
const x=Tn(a);if(isE(x))return x;const y=Tn(b);if(isE(y))return y
if(o!='^')return{'+':Fn(x+y),'-':Fn(x-y),'*':Fn(x*y),'/':y===0?D:Fn(x/y)}[o]
if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=x**y;return p!==p?U:Fn(p)}
function Ev(n){const[k,a,b,c]=n
if(k=='l')return a
if(k=='g')return b?g(a[0],a[1]):V
if(k=='m')return N
if(k=='n'){if(a=='+')return Ev(b);const x=Tn(Ev(b));return isE(x)?x:x===0?0:-x}
if(k=='p'){const x=Tn(Ev(a));return isE(x)?x:x/100}
if(k=='f')return Fs[a]?Fs[a](b):N
return Bi(a,Ev(b),Ev(c))}
const Fm=v=>typeof v=='string'?JSON.stringify(v):v===!0?'TRUE':v===!1?'FALSE':isE(v)?v.e:(v||0)+''
return Od.map(x=>x.f+'\t'+Fm(g(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',Wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
