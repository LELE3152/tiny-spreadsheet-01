const fs=require('fs');
const VE='#VALUE!',DE='#DIV/0!',RE='#REF!',NE='#NAME?',NA='#N/A',UE='#NUM!',CE='#CIRC!';
const E=c=>[c],I=v=>Array.isArray(v),RX=/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?%?$/,D0=Date.UTC(1899,11,30);
const {MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
let C={},S='',P=0,RL=[];
const Y=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const Z=(v,o)=>v===undefined?(o===undefined||typeof o==='number'?0:typeof o==='string'?'':false):v;
function K(a,b){a=Z(a,b);b=Z(b,a);const x=Y(a),y=Y(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;}
function N(v){if(typeof v!=='string')return v===undefined?0:+v;const t=v.trim();if(!RX.test(t))throw E(VE);return t.endsWith('%')?+t.slice(0,-1)/100:+t;}
function T(v){if(typeof v!=='string')return v===undefined?'':v===true?'TRUE':v===false?'FALSE':+v.toPrecision(15)+'';return v;}
function B(v){if(typeof v!=='string')return v===undefined?false:!!v;const u=v.toLowerCase();if(u!=='true'&&u!=='false')throw E(VE);return u==='true';}
function A(a,l,h){if(a.length<l||a.length>h)throw E(VE);}
function G(k){const c=C[k];if(!c||!c.f)return c&&c.v;if(c.y)return E(CE);if(c.m)return c.v;try{c.v=V(c.f);}catch(e){c.v=I(e)?e:E(VE);}c.m=1;return c.v;}
function CY(k){const st=[k],seen=new Set([k]);while(st.length){const x=st.pop();for(const r of (C[x]||{}).refs||[]){if(r===k)return true;if(!seen.has(r)){seen.add(r);st.push(r);}}}return false;}
function CO(g){if(g[0]==='r')return [G(g[1]*1000+g[2])];if(g[0]==='R'){const o=[];for(let r=g[2];r<=g[4];r++)for(let x=g[1];x<=g[3];x++)o.push(G(x*1000+r));return o;}return null;}
function TB(g){if(g[0]!=='r'&&g[0]!=='R')throw E(VE);return g[0]==='r'?[g[1],g[2],g[1],g[2]]:g.slice(1);}
function LK(v,cs,ty){let f=-1,k=-1;for(const c of cs){k++;if(I(c)||typeof c!==typeof v)continue;const m=K(c,v);if(!ty&&!m)return k;if(ty&&m*ty>0)break;if(ty)f=k;}return f;}
function GI(x){return Math.trunc(N(V(x)));}
function SC(s){if(s<61||s>2958465)throw E(UE);return s;}
function YMD(a,i,j){A(a,1,1);return +new Date(D0+SC(Math.floor(N(V(a[0]))))*864e5).toISOString().slice(i,j);}
function RD(a,nm){A(a,1,99);let s=0,c=0,mn=Infinity,mx=-Infinity,t='';const H=v=>{s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v;};for(const g of a){const cs=CO(g);if(cs){for(const v of cs){if(I(v)&&nm!=='COUNT')throw v;if(nm==='CONCAT')t+=T(v);else if(nm==='COUNT'){if(typeof v==='number')c++;}else if(typeof v==='number')H(v);}}else{let v;if(nm==='COUNT'){try{v=V(g);}catch(e){continue;}}else v=V(g);if(nm==='CONCAT')t+=T(v);else if(nm==='COUNT'){if(typeof v==='string'){if(RX.test(v.trim()))c++;}else if(v!==undefined)c++;}else H(N(v));}}if(nm==='COUNT')return c;if(nm==='CONCAT')return t;if(nm==='AVERAGE'&&!c)throw E(DE);const r=nm==='SUM'?s:nm==='AVERAGE'?s/c:nm==='MIN'?(c?mn:0):c?mx:0;if(!isFinite(r))throw E(UE);return r;}
function F(n){const a=n[2];if(['SUM','AVERAGE','MIN','MAX','COUNT','CONCAT'].includes(n[1]))return RD(a,n[1]);switch(n[1]){
case 'IF':A(a,2,3);return B(V(a[0]))?V(a[1]):a.length>2?V(a[2]):false;
case 'VLOOKUP':{A(a,2,4);const v=V(a[0]);if(v===undefined)throw E(NA);const q=TB(a[1]);const ci=GI(a[2]);const ap=a.length>3?B(V(a[3])):true;if(ci<1)throw E(VE);if(ci>q[2]-q[0]+1)throw E(RE);const ix=LK(v,CO(['R',q[0],q[1],q[0],q[3]]),ap?1:0);if(ix<0)throw E(NA);return G((q[0]+ci-1)*1000+q[1]+ix);}
case 'INDEX':{A(a,2,3);const q=TB(a[0]);const r=GI(a[1]),c=a.length>2?GI(a[2]):1;if(r<1||r>q[3]-q[1]+1||c<1||c>q[2]-q[0]+1)throw E(RE);return G((q[0]+c-1)*1000+q[1]+r-1);}
case 'MATCH':{A(a,2,3);const v=V(a[0]);if(v===undefined)throw E(NA);const q=TB(a[1]);const ty=a.length>2?GI(a[2]):1;if(ty>1||ty<-1)throw E(VE);const ix=LK(v,CO(['R',q[0],q[1],q[0],q[3]]),ty);if(ix<0)throw E(NA);return ix+1;}
case 'LEFT':{A(a,1,2);const s=T(V(a[0]));return s.slice(0,a.length>1?GI(a[1]):1);}
case 'RIGHT':{A(a,1,2);const s=T(V(a[0]));const n=a.length>1?GI(a[1]):1;return n<=0?'':s.slice(-n);}
case 'LEN':A(a,1,1);return T(V(a[0])).length;
case 'DATE':{A(a,3,3);return SC((Date.UTC(Math.round(N(V(a[0]))),Math.round(N(V(a[1])))-1,Math.round(N(V(a[2]))))-D0)/864e5);}
case 'YEAR':return YMD(a,0,4);
case 'MONTH':return YMD(a,5,7);
case 'DAY':return YMD(a,8,10);
}
throw E(NE);}
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function V(n){const t=n[0];if(n.length===2){if(t==='w')throw E(NE);return n[1];}if(t==='r'){const v=G(n[1]*1000+n[2]);if(I(v))throw v;return v;}if(t==='R')throw E(VE);if(t==='u'){const a=V(n[2]);return {'%':N(a)/100,'-':-N(a)}[n[1]]??a;}if(t==='o'){const a=V(n[2]),b=V(n[3]),o=n[1];if(o==='&')return T(a)+T(b);if(PR[o]===1){const c=K(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;}const x=N(a),y=N(b);if(o==='/'&&y===0)throw E(DE);if(o==='^'&&x===0&&y<=0)throw E(y===0?UE:DE);const r={'+':x+y,'-':x-y,'*':x*y,'/':x/y,'^':Math.pow(x,y)}[o];if(!isFinite(r))throw E(UE);return r;}const r=F(n);if(I(r))throw r;return r;}
function sp(){while(S[P]===' ')P++;}
function E2(p){let n=P6();for(;;){sp();let o=S.slice(P,P+2);if(o!=='<>'&&o!=='<='&&o!=='>=')o=o[0];const pr=PR[o];if(pr===undefined||pr<=p)break;P+=o.length;n=['o',o,n,E2(pr)];}return n;}
function P6(){sp();const c=S[P];if(c==='-'||c==='+'){P++;const n=P6();return c==='-'?['u','-',n]:n;}let n=P7();for(;;){sp();if(S[P]!=='%')break;P++;n=['u','%',n];}return n;}
function P7(){sp();const c=S[P],z=S.slice(P);if(c==='('){P++;const n=E2(0);sp();P++;return n;}if(c==='"'){const m=/^"((?:""|[^"])*)"/.exec(z);P+=m[0].length;return ['s',m[1].replace(/""/g,'"')];}if(c>='0'&&c<='9'){const m=/^\d+(\.\d*)?/.exec(z);P+=m[0].length;return ['n',+m[0]];}const m=/^\$?([A-Za-z])\$?(\d+)/.exec(z);if(m){P+=m[0].length;const cl=parseInt(m[1],36)-10,rw=+m[2];sp();if(S[P]===':'){P++;sp();const m2=/^\$?([A-Za-z])\$?(\d+)/.exec(S.slice(P));P+=m2[0].length;const c2=parseInt(m2[1],36)-10,r2=+m2[2];const a=Math.min(cl,c2),b=Math.min(rw,r2),e=Math.max(cl,c2),f=Math.max(rw,r2);for(let r=b;r<=f;r++)for(let x=a;x<=e;x++)RL.push(x*1000+r);return ['R',a,b,e,f];}RL.push(cl*1000+rw);return ['r',cl,rw];}const w=/^[A-Za-z]+/.exec(z)[0],u=w.toUpperCase();P+=w.length;if(u==='TRUE'||u==='FALSE')return ['b',u==='TRUE'];sp();if(S[P]==='('){P++;const a=[];sp();while(S[P]!==')'){a.push(E2(0));sp();if(S[P]!==',')break;P++;}sp();P++;return ['c',u,a];}return ['w',u];}
const W=v=>v===undefined?'0':v===true?'TRUE':v===false?'FALSE':typeof v==='string'?JSON.stringify(v):v+'';
function run(id){C={};const txt=fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8');const order=[];txt.replace(/([A-Z])(\d+)\t(.*)/g,(m,cc,rr,ct)=>{const k=(parseInt(cc,36)-10)*1000+rr*1;if(ct[0]==='='){S=ct.slice(1);P=0;RL=[];let f;try{f=E2(0);}catch(e){f=['w',''];RL=[];}C[k]={f,refs:RL,rf:cc+rr};order.push(k);}else C[k]={v:ct==='TRUE'?true:ct==='FALSE'?false:ct[0]==="'"?ct.slice(1):ct!==''&&!isNaN(ct)?+ct:ct};return '';});for(const k of order)C[k].y=CY(k);let out='';for(const k of order)out+=C[k].rf+'\t'+W(G(k))+'\n';const d=OU+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',out);}
fs.readdirSync(IN).forEach(run);
