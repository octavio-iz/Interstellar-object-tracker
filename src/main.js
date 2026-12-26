/* ===== What to edit by hand ===== */
/* The "Right now" box. When a real candidate appears, set candidate to {found:'3 Jan 2027', by:'Rubin Observatory'}. */
const STATUS={checked:'26 Dec 2026',candidate:null,note:'3 confirmed so far. A possible fourth was withdrawn in June 2026.',src:'s-forum'};
/* Published forecasts: objects found over Rubin's 10-year survey */
const FORECAST={start:[2026,6,29],end:[2036,6,29],low:6,high:51,mid:15};
const OBJ={
'1I':{name:'1I/ʻOumuamua',e:1.2011,q:.2559,i:122.74,N:24.597,w:241.81,tp:2458006.0,near:'9 Sep 2017',found:[2017,10,19],seen:[[2017,10,19],[2018,1,2]],from:[279.55,33.9,'Lyra'],to:'Pegasus',seenT:'seen Oct 2017 to Jan 2018',by:'the Pan-STARRS survey in Hawaiʻi',about:'The first known interstellar object. It had no coma or tail, yet it sped up slightly as it left. Escaping hydrogen gas is the leading explanation. It is roughly 100 m across.',src:['s-1i','s-micheli','s-bergner']},
'2I':{name:'2I/Borisov',e:3.357,q:2.0066,i:44.053,N:308.15,w:209.12,tp:2458826.0,near:'8 Dec 2019',found:[2019,8,30],seen:[[2019,8,30],[2020,9,15]],from:[32.8,59.5,'Cassiopeia'],to:'Telescopium',seenT:'seen Aug 2019 to Sep 2020',by:'Gennadiy Borisov, an amateur, with a telescope he built',about:'The first interstellar comet. It is far richer in carbon monoxide than our own comets. Its nucleus is 0.4 km across or less.',src:['s-2i']},
'3I':{name:'3I/ATLAS',e:6.1414,q:1.3565,i:175.12,N:322.17,w:128.02,tp:2460977.995,near:'29 Oct 2025',found:[2025,7,1],seen:[[2025,5,8],[2026,5,15]],from:[295.2,-19.1,'Sagittarius'],to:'Gemini',seenT:'found Jul 2025',by:'the ATLAS survey in Chile',about:'The largest and fastest visitor yet: a dark nucleus about 2.2 km across, rich in carbon dioxide, methanol and nitrogen. It is likely more than twice as old as the Sun.',src:['s-jpl3i','s-nucleus','s-eso']}};
const HALLEY={e:.9679359956953211,q:.5748638313743413,i:162.1905300439129,N:59.09894720612437,w:112.2414314637764,tp:2446469.973616};
const KEYS=['1I','2I','3I'];
/* ===== Orbits ===== */
const D=Math.PI/180,MU=2.9591220828559093e-4,KMS=1731.45684,{sin,cos,sqrt,abs,min,max,hypot,atan2,PI}=Math;
const J=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+2440587.5;
const NOW=Date.now()/864e5+2440587.5;
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dstr=j=>{const d=new Date((j-2440587.5)*864e5);return d.getUTCDate()+' '+MON[d.getUTCMonth()]+' '+d.getUTCFullYear()};
const clamp=(v,a,b)=>max(a,min(b,v));
const dotp=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{const n=hypot(...a);return a.map(x=>x/n)},mix=(a,b,s,t)=>a.map((x,i)=>x*s+b[i]*t);
function axes(o){const i=o.i*D,N=o.N*D,w=o.w*D,cN=cos(N),sN=sin(N),cw=cos(w),sw=sin(w),ci=cos(i),si=sin(i);
 return [[cN*cw-sN*sw*ci,sN*cw+cN*sw*ci,sw*si],[-cN*sw-sN*cw*ci,-sN*sw+cN*cw*ci,cw*si]]}
const at=(o,x,y)=>mix(o.ax[0],o.ax[1],x,y);
function setup(o){o.ax=axes(o);o.a=o.q/abs(1-o.e);o.b=o.a*sqrt(abs(o.e*o.e-1));o.n=sqrt(MU/o.a**3);return o}
function hypF(o,F){return at(o,o.a*(o.e-Math.cosh(F)),o.b*Math.sinh(F))}
function solveF(o,j){const M=o.n*(j-o.tp);let F=Math.asinh(M/o.e);for(let k=0;k<60;k++){const d=(o.e*Math.sinh(F)-F-M)/(o.e*Math.cosh(F)-1);F-=d;if(abs(d)<1e-11)break}return F}
const pos=(o,j)=>hypF(o,solveF(o,j));
const jdF=(o,F)=>o.tp+(o.e*Math.sinh(F)-F)/o.n;
const Fr=(o,r)=>Math.acosh(max(1,(r/o.a+1)/o.e));
function ellE(o,E){return at(o,o.a*(cos(E)-o.e),o.b*sin(E))}
function ell(o,j){const M=((o.n*(j-o.tp)+PI)%(2*PI)+2*PI)%(2*PI)-PI;let E=o.e<.8?M:PI*Math.sign(M);for(let k=0;k<80;k++){const d=(E-o.e*sin(E)-M)/(1-o.e*cos(E));E-=d;if(abs(d)<1e-10)break}return ellE(o,E)}
const ring=(o,n)=>Array.from({length:n},(_,k)=>ellE(o,2*PI*k/n));
const speed=(o,r)=>KMS*sqrt(MU*(2/r+1/o.a)),esc=r=>KMS*sqrt(2*MU/r),vinf=o=>KMS*sqrt(MU/o.a),bend=o=>2*Math.asin(1/o.e)/D;
const sky=(ra,de)=>{ra*=D;de*=D;const e=23.4392911*D,x=cos(de)*cos(ra),y=cos(de)*sin(ra),z=sin(de);return [x,y*cos(e)+z*sin(e),-y*sin(e)+z*cos(e)]};
const NGP=sky(192.859,27.128),GC0=sky(266.405,-28.936),GC=unit(mix(GC0,NGP,1,-dotp(GC0,NGP))),GY=cross(NGP,GC);
for(const k of KEYS){const o=setup(OBJ[k]);o.k=k;o.gb=Math.asin(dotp(sky(o.from[0],o.from[1]),NGP))/D;
 const f=Fr(o,900);o.path=[];for(let s=-420;s<=420;s++){const F=f*s/420;o.path.push({p:hypF(o,F),j:jdF(o,F)})}
 o.sj=o.seen.map(d=>J(...d));o.seenP=Array.from({length:121},(_,s)=>pos(o,o.sj[0]+(o.sj[1]-o.sj[0])*s/120));o.now=pos(o,NOW);o.r=hypot(...o.now)}
setup(HALLEY);HALLEY.ring=ring(HALLEY,400);
const PL=PLANETS.map(([name,a,e,i,L,W,N,dL])=>{const o=setup({e,q:a*(1-e),i,N,w:W-N,name});const M=((L+dL*(NOW-2451545)/36525-W)%360);o.tp=NOW-M*D/(sqrt(MU/a**3));o.a0=a;o.ring=ring(o,200);return o});
/* ===== Small helpers ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const V=n=>getComputedStyle(document.documentElement).getPropertyValue('--'+n).trim();
/* ===== Light and dark: colors and fonts live in theme.css; drawing weights live here ===== */
const dark=matchMedia('(prefers-color-scheme: dark)');
const T={bold:600,lw:1,seen:6,mk:8,cp:0,gap:48,rx:0};let FNT='';
const C={},CS={},CI={};
function readTheme(){T.lw=dark.matches?.85:.78;for(const k of ['bg','ink','mut','line','edge','fill','gal','orb'])C[k]=V(k);C['1I']=V('c1');C['2I']=V('c2');C['3I']=V('c3');Object.assign(CS,C,{bg:V('sky')});Object.assign(CI,C,{bg:V('ins')});FNT=getComputedStyle(document.body).fontFamily}
const still=matchMedia('(prefers-reduced-motion: reduce)'),phone=matchMedia('(max-width:699px)');
const say=t=>{$('#live').textContent=t};
const cls=k=>'c'+k[0];
const SN=Object.fromEntries(SOURCES.map((s,i)=>[s.id,i+1]));
const cite=ids=>[].concat(ids).map(i=>`<sup><a href="#src-${SN[i]}" data-src="${SN[i]}" aria-label="Source ${SN[i]}">[${SN[i]}]</a></sup>`).join('');
const f1=(v,n=1)=>v.toFixed(n).replace('-','−');
/* ===== State ===== */
const HOME={az:200,el:61},S={cam:null,view:'3d',gal:false,inner:false,moved:false,jd:NOW,sel:null,playing:false,tab:'map'};
function basis(az,el){az*=D;el*=D;const v=[cos(el)*cos(az),cos(el)*sin(az),sin(el)],r=[-sin(az),cos(az),0];return {v,r,u:cross(v,r)}}
const isNow=()=>abs(S.jd-NOW)<.5;
/* where the map should sit so that all three fit */
function fit(W0,H0){const W=W0,H=H0,t0=0;
 const g=S.gal,view=S.view;let az=HOME.az,el=HOME.el;
 if(view==='top')el=90;else if(view==='side')el=0;else if(g){az=255;el=30}
 const ph=phone.matches,ins=!ph;
 if(S.inner){const k=min(W/(ph?3.7:4.6),(H-t0-(ph?110:60))/4);return {az,el,k,cx:W/2,cy:(H+t0)/2+(ph?-14:14)}}
 const b=basis(az,el),pts=KEYS.map(k=>OBJ[k].now).concat(PL[7].ring);
 if(g)for(let a=0;a<360;a+=15)pts.push(mix(GC,GY,60*cos(a*D),60*sin(a*D)));
 let x0=0,x1=0,y0=0,y1=0;for(const p of pts){const x=dotp(p,b.r),y=-dotp(p,b.u);x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y)}
 const L=ph?26:min(150,W*.14),R=ph?W-28:max(W-344-(g?70:80),W*.5),Tp=t0+(ph?62:64),B=H-(ph?92:g?84:100);
 const k=min((R-L)/(x1-x0),(B-Tp)/(y1-y0));
 return {az,el,k,cx:(L+R)/2-k*(x0+x1)/2,cy:min((Tp+B)/2,Tp+k*(y1-y0)/2+30)-k*(y0+y1)/2};
}
let anim=0;
function goTo(c,ms=650){cancelAnimationFrame(anim);const a={...S.cam};let da=((c.az-a.az+540)%360)-180;
 if(still.matches||!ms){S.cam={...c};return draw()}
 const t0=performance.now();(function f(t){const x=clamp((t-t0)/ms,0,1),e=x<.5?4*x*x*x:1-(-2*x+2)**3/2;
  S.cam={az:a.az+da*e,el:a.el+(c.el-a.el)*e,k:a.k*(c.k/a.k)**e,cx:a.cx+(c.cx-a.cx)*e,cy:a.cy+(c.cy-a.cy)*e};draw();if(x<1)anim=requestAnimationFrame(f);else S.cam={...c}})(t0)}
/* ===== Drawing ===== */
function canvas(id){const el=$(id),x=el.getContext('2d');return {el,x,size(){const r=el.getBoundingClientRect(),d=min(3,devicePixelRatio||1);const w=Math.round(r.width*d),h=Math.round(r.height*d);if(el.width!==w||el.height!==h){el.width=w;el.height=h}x.setTransform(d,0,0,d,0,0);this.W=r.width;this.H=r.height}}}
const M=canvas('#sky'),I=canvas('#inner');
let hits=[];
const memory={};
function scene(cv,cam,big,C=big?CS:CI){
 const {x,W,H}=cv,b=basis(cam.az,cam.el),P=p=>[cam.cx+cam.k*dotp(p,b.r),cam.cy-cam.k*dotp(p,b.u)],k=cam.k,ph=phone.matches,closeUp=k>25,now=isNow();
 const top=big?0:40,pd={t:0,r:0,b:0},HB=H,obst=[],boxes=[],anchors=[];
 x.clearRect(0,0,W,H);x.save();if(!big){x.beginPath();x.rect(0,top,W,H-top);x.clip()}
 x.lineJoin='round';
 const stroke=(pts,c,w,close,halo,a=1,dash)=>{if(pts.length<2)return;w*=T.lw;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));if(close)x.closePath();x.setLineDash(dash||[]);
  if(halo){x.globalAlpha=1;x.strokeStyle=C.bg;x.lineWidth=w+4;x.stroke()}x.globalAlpha=a;x.strokeStyle=c;x.lineWidth=w;x.stroke();x.globalAlpha=1;x.setLineDash([])};
 const inside=p=>p[0]>2&&p[0]<W-2&&p[1]>top+2&&p[1]<H-2;
 const block=(pts,own,close)=>{const q=close?pts.concat([pts[0]]):pts;let last=null;for(let i=1;i<q.length;i++){const a=q[i-1],c=q[i];if(!inside(a)&&!inside(c)&&hypot(a[0]-c[0],a[1]-c[1])<60)continue;const L=hypot(c[0]-a[0],c[1]-a[1]);if(L>6e4)continue;for(let s=0;s<L;s+=7){const p=[a[0]+(c[0]-a[0])*s/L,a[1]+(c[1]-a[1])*s/L];if(!inside(p)||(last&&hypot(p[0]-last[0],p[1]-last[1])<6))continue;obst.push([p[0],p[1],own]);last=p}}};
 const circ=(p,r,c,ring)=>{x.beginPath();x.arc(p[0],p[1],r,0,7);x.fillStyle=c;x.fill();if(ring){x.lineWidth=ring[1];x.strokeStyle=ring[0];x.stroke()}};
 const head=(q,u,c,s,halo,a=1)=>{const d=z=>{const n=[-u[1],u[0]];x.beginPath();x.moveTo(q[0]+u[0]*z,q[1]+u[1]*z);x.lineTo(q[0]-u[0]*z*.6+n[0]*z*.62,q[1]-u[1]*z*.6+n[1]*z*.62);x.lineTo(q[0]-u[0]*z*.6-n[0]*z*.62,q[1]-u[1]*z*.6-n[1]*z*.62);x.closePath();x.fill()};if(halo){x.fillStyle=C.bg;d(s+5)}x.globalAlpha=a;x.fillStyle=c;d(s);x.globalAlpha=1};
 /* orbits */
 const plan=[];
 for(const p of PL){const R=p.a0*k;if(R<10||(!big&&p.a0>2))continue;const pts=p.ring.map(P);stroke(pts,C.orb,1.3,true);block(pts,'orb',true);plan.push([p,P(ell(p,S.jd)),R])}
 /* galactic plane */
 let gc=null;
 if(big&&S.gal){const R=60,c=[];for(let a=0;a<360;a+=3)c.push(P(mix(GC,GY,R*cos(a*D),R*sin(a*D))));x.beginPath();c.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fillStyle=C.gal;x.globalAlpha=.13;x.fill();x.globalAlpha=1;stroke(c,C.gal,1.6,true);
  for(let a=0;a<360;a+=30){const g=mix(GC,GY,cos(a*D),sin(a*D));stroke([P(g.map(v=>v*R)),P(g.map(v=>v*R*.94))],C.gal,1.6)}
  const o=P([0,0,0]);gc=P(GC.map(v=>v*R));const L=hypot(gc[0]-o[0],gc[1]-o[1])||1,u=[(gc[0]-o[0])/L,(gc[1]-o[1])/L];if(L>20){stroke([o,gc],C.gal,2);head([gc[0]-u[0]*9,gc[1]-u[1]*9],u,C.gal,9)}block(c,'gal',true)}
 /* Halley */
 if(big){const h=HALLEY.ring.map(P);stroke(h,C.mut,1.5,true);block(h,'hal',true)}
 /* the three paths */
 const objs=KEYS.map(key=>{const o=OBJ[key],F=solveF(o,S.jd),p=hypF(o,F),fade=S.sel&&S.sel!==key?.4:1;return {key,o,p,q:P(p),r:hypot(...p),F,fade}});
 for(const m of objs){const done=[],rest=[];for(const s of m.o.path){if(s.j<=S.jd)done.push(P(s.p));else if(s.j<=NOW)rest.push(P(s.p))}
  const end=P(m.o.now);done.push(m.q);
  if(!now){rest.unshift(m.q);if(m.r!==m.o.r)rest.push(end);stroke(rest,C[m.key],2,false,false,.4*m.fade);block(rest,m.key)}
  m.done=done;stroke(done,C[m.key],big?2.8:2.6,false,true,m.fade);block(done,m.key)}
 for(const m of objs){const s=m.o.seenP.filter((_,i)=>m.o.sj[0]+(m.o.sj[1]-m.o.sj[0])*i/120<=S.jd).map(P);if(s.length>1)stroke(s,C[m.key],T.seen/T.lw*(phone.matches?.85:1),false,false,m.fade)}
 /* arrows: in, out, and onward from the marker */
 const f=Fr,arrowAt=(m,F)=>{const a=P(hypF(m.o,F-.004)),c=P(hypF(m.o,F+.004)),L=hypot(c[0]-a[0],c[1]-a[1]);if(L<.02)return;const u=[(c[0]-a[0])/L,(c[1]-a[1])/L],q=P(hypF(m.o,F));if(!inside(q)||hypot(q[0]-m.q[0],q[1]-m.q[1])<34)return;head([q[0]-u[0]*4,q[1]-u[1]*4],u,C[m.key],ph?8:big?9:10,true,m.fade);anchors.push([q[0]-u[0]*4,q[1]-u[1]*4]);return q};
 for(const m of objs){const rin=big?({'1I':250,'2I':215,'3I':230}[m.key]*(ph?.72:1))/k:{'1I':2,'2I':2.12,'3I':2.1}[m.key],rout=big?125*(ph?.7:1)/k:{'1I':1.8,'2I':2.6,'3I':2.1}[m.key];
  let F=-Fr(m.o,max(rin,m.o.q*1.05));if(F<m.F)m.ain=arrowAt(m,F);F=Fr(m.o,max(rout,m.o.q*1.05));if(F<m.F)m.aout=arrowAt(m,F)}
 /* what the close-up covers */
 if(big&&!phone.matches&&!$('#inset').hidden&&k<25){const o=P([0,0,0]),z=max(9,2.1*k),R=M.el.getBoundingClientRect(),q=$('#inset').getBoundingClientRect(),X=q.left-R.left,Y=q.top-R.top;x.globalAlpha=.75;stroke([[o[0]-z,o[1]-z],[o[0]+z,o[1]-z],[o[0]+z,o[1]+z],[o[0]-z,o[1]+z]],C.edge,1.2,true);if(o[0]+z<X)stroke([[o[0]+z,o[1]-z],[X,Y]],C.orb,1)}
 /* planets, Sun, Halley marker */
 for(const [p,q] of plan){circ(q,big&&!closeUp?4:5,big&&!closeUp?C.mut:C.ink);anchors.push(q)}
 const sun=P([0,0,0]);circ(sun,6,C.ink,[C.bg,1.5]);anchors.push(sun);
 let hq=null;if(big){hq=P(ell(HALLEY,S.jd));circ(hq,4.5,C.bg,[C.mut,2]);anchors.push(hq)}
 for(const m of objs){const q=m.q;if(!big&&!inside(q))continue;const a=P(hypF(m.o,m.F)),c=P(hypF(m.o,m.F+.004)),L=hypot(c[0]-a[0],c[1]-a[1]),u=L>.004?[(c[0]-a[0])/L,(c[1]-a[1])/L]:null;m.u=u;
  if(u&&big&&S.view!=='x'){const z=ph?12:20,e=[q[0]+u[0]*(13+z),q[1]+u[1]*(13+z)];stroke([[q[0]+u[0]*13,q[1]+u[1]*13],e],C[m.key],2.8,false,false,m.fade);head(e,u,C[m.key],ph?7:9,false,m.fade);block([q,[e[0]+u[0]*9,e[1]+u[1]*9]],'tail')}
  x.globalAlpha=m.fade;x.fillStyle=C[m.key];x.strokeStyle=C.bg;x.lineWidth=2;x.beginPath();const s=T.mk-(ph?1:0);
  if(m.key==='1I'){x.moveTo(q[0],q[1]-s);x.lineTo(q[0]+s,q[1]);x.lineTo(q[0],q[1]+s);x.lineTo(q[0]-s,q[1])}else if(m.key==='2I'){x.moveTo(q[0],q[1]-s);x.lineTo(q[0]+s,q[1]+s*.8);x.lineTo(q[0]-s,q[1]+s*.8)}else x.arc(q[0],q[1],s,0,7);
  x.closePath();x.stroke();x.fill();x.globalAlpha=1;anchors.push(q);if(big)hits.push({key:m.key,x:q[0]-24,y:q[1]-24,w:48,h:48})}
 /* labels: try places round each point, keep the clearest */
 const avoid=[];if(big){const R=M.el.getBoundingClientRect();for(const e of $$('.ctl,#inset,#side,#strip,header h1,nav')){const r=e.getBoundingClientRect();if(!r.width)continue;avoid.push([r.left-R.left-4,r.top-R.top-4,r.width+8,r.height+8])}if(pd.t)avoid.push([0,0,W,pd.t]);avoid.push(ph?[0,0,130,S.gal?72:36]:[0,HB-(S.gal?84:40),360,84])}
 const over=(a,b)=>max(0,min(a[0]+a[2],b[0]+b[2])-max(a[0],b[0]))*max(0,min(a[1]+a[3],b[1]+b[3])-max(a[1],b[1]));
 const put=(id,q,lines,gap,prio)=>{ /* lines: [text,font,size,color] */
  let w=0,h=0;for(const l of lines){x.font=`${l[1]>500?T.bold:l[1]} ${l[2]}px ${FNT}`;l.w=x.measureText(l[0]).width;w=max(w,l.w);h+=l[2]*1.2}
  const g=gap,c=[['l',q[0]+g,q[1]-h*.42],['r',q[0]-g-w,q[1]-h*.42],['l',q[0]+g*.8,q[1]-h-3],['r',q[0]-g*.8-w,q[1]-h-3],['l',q[0]+g*.8,q[1]+4],['r',q[0]-g*.8-w,q[1]+4],['c',q[0]-w/2,q[1]-h-g],['c',q[0]-w/2,q[1]+g],['l',q[0]+g+22,q[1]-h*.42],['r',q[0]-g-w-24,q[1]-h*.42],['r',q[0]-w-g*.5,q[1]-h-g*1.2],['l',q[0]+g*.5,q[1]+g*1.2]];
  let best=null,bs=1e9;c.forEach((v,i)=>{const B=[v[1]-2,v[2]-1,w+4,h+2];let s=i*.6;
   if(B[0]<4||B[0]+B[2]>W-4||B[1]<top+3||B[1]+B[3]>H-4)s+=400;
   for(const o of boxes)s+=over(B,o)*2;for(const o of avoid)s+=over(B,o)*.9;
   for(const o of obst){const g=o[2]==='tail'?6:0;if(o[0]>B[0]-g&&o[0]<B[0]+B[2]+g&&o[1]>B[1]-g&&o[1]<B[1]+B[3]+g)s+=o[2]==='orb'||o[2]==='hal'||o[2]==='gal'?3:g?40:14}
   for(const o of anchors)if(o!==q&&o[0]>B[0]-6&&o[0]<B[0]+B[2]+6&&o[1]>B[1]-6&&o[1]<B[1]+B[3]+6)s+=60;
   if(memory[id]===i)s-=9;if(s<bs){bs=s;best=[v,B,i]}});
  if(bs>(prio?1e8:170))return;memory[id]=best[2];const [v,B]=best;boxes.push(B);let y=v[2];x.textBaseline='alphabetic';
  for(const l of lines){x.font=`${l[1]>500?T.bold:l[1]} ${l[2]}px ${FNT}`;const X=v[0]==='l'?v[1]:v[0]==='r'?v[1]+w-l.w:v[1]+(w-l.w)/2;y+=l[2]*1.2;write(l[0],X,y-l[2]*.25,l[3],l[4])}
  return B};
 const write=(t,X,Y,c,a=1)=>{x.lineWidth=5;x.strokeStyle=C.bg;x.strokeText(t,X,Y);x.globalAlpha=a;x.fillStyle=c;x.fillText(t,X,Y);x.globalAlpha=1};
 if(big){
  const hal=()=>{if(inside(hq)&&!closeUp&&!(ph&&S.gal))put('hal',hq,ph?[['Halley’s Comet',400,14,C.mut]]:[['Halley’s Comet',400,15,C.ink],['returns every 76 years',400,14,C.mut]],12);};if(S.gal)hal();
  for(const m of objs){if(!inside(m.q)||avoid.some(o=>m.q[0]>o[0]&&m.q[0]<o[0]+o[2]&&m.q[1]>o[1]&&m.q[1]<o[1]+o[3]))continue;const B=put('o'+m.key,m.q,[[m.o.name,600,ph?17:19,C[m.key],m.fade],[f1(m.r,m.r<10?1:0)+(ph?' AU':' AU from the Sun'),400,15,C.ink,m.fade]],16,true);if(B)hits.push({key:m.key,x:B[0],y:B[1],w:B[2],h:B[3]})}
  if(!S.gal)hal();
  if(gc&&!closeUp)put('gc',gc,[['To the galactic center',600,15,C.gal]],10);
  /* arrival direction, written along each line */
  for(const m of objs){const pts=m.done;let A=null,Z=null;for(let i=1;i<pts.length;i++){if(m.o.path[i]&&m.o.path[i].j>m.o.tp-40)break;const a=pts[i-1],c=pts[i],n=max(1,Math.ceil(hypot(c[0]-a[0],c[1]-a[1])/14));if(n>4000)continue;for(let s=0;s<=n;s++){const p=[a[0]+(c[0]-a[0])*s/n,a[1]+(c[1]-a[1])*s/n];if(inside(p)&&!avoid.some(o=>p[0]>o[0]&&p[0]<o[0]+o[2]&&p[1]>o[1]&&p[1]<o[1]+o[3])){A=A||p;Z=p}}}
   if(!A)continue;let dx=Z[0]-A[0],dy=Z[1]-A[1],L=hypot(dx,dy);const con=m.o.from[2],g=m.o.gb;
   const tx=S.gal?`${con}, ${abs(g).toFixed(0)}° ${g>0?'above':'below'}${ph?'':' the plane'}`:ph?'from '+con:'from the direction of '+con;x.font=`400 15px ${FNT}`;const w=x.measureText(tx).width;if(L<w+30)continue;
   dx/=L;dy/=L;let ang=atan2(dy,dx);if(abs(ang)>PI/2)ang+=PI;const e=[cos(ang),sin(ang)],n=[e[1],-e[0]];let bs=1e9,bb=null;
   for(const s of [.3,.4,.5,.6,.7,.8,.2])for(const side of [1,-1]){const c=[A[0]+dx*L*s,A[1]+dy*L*s];if(L*min(s,1-s)<w/2+6)continue;const o=side>0?8:-19;let sc=side>0?0:5;sc+=abs(s-.5)*10;const smp=[];for(let t=-w/2;t<=w/2;t+=9)for(const u of [2,7,12])smp.push([c[0]+e[0]*t+n[0]*(o+u-2),c[1]+e[1]*t+n[1]*(o+u-2)]);
    for(const p of smp){if(!inside(p))sc+=30;for(const B of boxes.concat(avoid))if(p[0]>B[0]&&p[0]<B[0]+B[2]&&p[1]>B[1]&&p[1]<B[1]+B[3])sc+=20;for(const a of anchors)if(hypot(p[0]-a[0],p[1]-a[1])<12)sc+=20;for(const a of obst)if(abs(p[0]-a[0])<5&&abs(p[1]-a[1])<5)sc+=a[2]===m.key?1:a[2].length<3?6:.8}
    if(memory['d'+m.key]===s*side)sc-=8;if(sc<bs){bs=sc;bb=[c,o,s*side,smp]}}
   if(!bb||bs>260)continue;memory['d'+m.key]=bb[2];const [c,o,,smp]=bb;for(const p of smp)boxes.push([p[0]-5,p[1]-5,10,10]);x.save();x.translate(c[0]+n[0]*o,c[1]+n[1]*o);x.rotate(ang);x.textAlign='center';write(tx,0,0,C[m.key],m.fade);x.restore()}
 }else{
  const m=objs[0];if(m.aout)put('iout',m.aout,[['1I out',600,15,C['1I']],['first seen here, leaving',400,14,C.ink]],14,true);if(m.ain)put('iin',m.ain,[['1I in',600,15,C['1I']]],13,true);
 }
 for(const [p,q,R] of plan){if(R<18||!inside(q)||(big&&!closeUp&&p.a0<2))continue;put('p'+p.name,q,[[p.name,400,closeUp?16:14,closeUp?C.ink:C.mut]],10,!big||R>30)}
 x.restore();
 if(big){ /* scale bar */
  const steps=[.1,.2,.5,1,2,5,10,20,50],v=steps.reduce((a,c)=>abs(c*k-55)<abs(a*k-55)?c:a),y=ph?22:HB-20,L=v*k;let X=ph?16:24;stroke([[X,y],[X+L,y]],C.ink,2);x.font=`400 14px ${FNT}`;write(`${v} AU`+(ph?'':', true scale (1 AU is Earth to the Sun)'),X+L+8,y+5,C.ink);
  if(S.gal){x.font=`400 15px ${FNT}`;const a=ph?['The disk of the Milky Way.','Direction only, not size.']:['The disk of the Milky Way, drawn through the Sun.','It shows direction only, not size.'];a.forEach((t,i)=>write(t,ph?16:24,ph?46+i*18:HB-62+i*19,C.gal))}}
}
let queued=0;
function draw(){if(queued)return;queued=requestAnimationFrame(()=>{queued=0;paint()})}
function paint(){if(S.tab!=='map')return;M.size();if(!M.W)return;if(!S.cam)S.cam=fit(M.W,M.H);hits=[];scene(M,S.cam,true);
 const ins=$('#inset');if(!ins.hidden){I.size();const c=S.cam,off=S.gal&&S.view==='3d'?20:-6;scene(I,{az:c.az,el:c.el,k:min((I.H-44)/3.95,(I.W-20)/4.4),cx:I.W/2+off,cy:I.H/2+18},false)}
 M.el.setAttribute('aria-label','True-scale map on '+dstr(S.jd)+'. '+KEYS.map(k=>`${OBJ[k].name} is ${f1(hypot(...pos(OBJ[k],S.jd)))} AU from the Sun`).join('. ')+'.')}
function setPressed(){for(const b of $$('#ctlV button'))b.setAttribute('aria-pressed',String(b.dataset.v===S.view&&!S.moved));$('#gal').setAttribute('aria-pressed',String(S.gal));$('#inset').hidden=S.inner&&!phone.matches;$('#zo').disabled=false;
 const g=$('#grow');g.textContent=S.inner?'−':'+';g.setAttribute('aria-label',S.inner?'Show the whole map':'Show the inner planets on the big map')}
function home(){S.moved=false;setPressed();goTo(fit(M.W,M.H))}
function setView(v){S.view=v;S.inner=false;home()}
function setGal(on){S.gal=on;S.view='3d';S.inner=false;home();say(on?'Galactic plane on':'Galactic plane off')}
function zoom(f,x=S.cam.cx,y=S.cam.cy,ms=0){cancelAnimationFrame(anim);const c=S.cam,k=clamp(c.k*f,1.2,600),r=k/c.k;goTo({...c,k,cx:x+(c.cx-x)*r,cy:y+(c.cy-y)*r},ms);if(S.inner&&k<30||!S.inner&&k>70){S.inner=k>70;setPressed()}}
function turn(dx,dy){cancelAnimationFrame(anim);S.cam={...S.cam,az:S.cam.az-dx,el:clamp(S.cam.el+dy,-90,90)};if(!S.moved){S.moved=true;setPressed()}draw()}
$('#ctlV').onclick=e=>{const v=e.target.dataset.v;if(v){S.gal=v==='3d'?S.gal:S.gal;setView(v)}};
$('#gal').onclick=()=>setGal(!S.gal);
$('#zi').onclick=()=>zoom(1.6,undefined,undefined,220);$('#zo').onclick=()=>zoom(1/1.6,undefined,undefined,220);
$('#grow').onclick=()=>{S.inner=!S.inner;home();if(S.inner)M.el.focus({preventScroll:true})};
{const ptr=new Map();let last=null,moved=0,pinch=0;const el=M.el;
 el.onpointerdown=e=>{ptr.set(e.pointerId,[e.offsetX,e.offsetY]);el.setPointerCapture(e.pointerId);last=[e.offsetX,e.offsetY];moved=0;el.classList.add('drag')};
 el.onpointermove=e=>{if(!ptr.has(e.pointerId)){const h=hits.some(h=>e.offsetX>h.x&&e.offsetX<h.x+h.w&&e.offsetY>h.y&&e.offsetY<h.y+h.h);el.style.cursor=h?'pointer':'';return}
  const p=[e.offsetX,e.offsetY],o=ptr.get(e.pointerId);ptr.set(e.pointerId,p);moved+=hypot(p[0]-o[0],p[1]-o[1]);
  if(ptr.size===2){const [a,b]=[...ptr.values()],d=hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(d/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=d;moved=99}
  else if(moved>5)turn((p[0]-o[0])*.4,(p[1]-o[1])*.4)};
 const up=e=>{if(e.type==='pointerup'&&moved<=5&&ptr.size===1){const h=hits.find(h=>e.offsetX>h.x&&e.offsetX<h.x+h.w&&e.offsetY>h.y&&e.offsetY<h.y+h.h);if(h)select(h.key);else if(S.sel)select(null)}ptr.delete(e.pointerId);pinch=0;if(!ptr.size)el.classList.remove('drag')};
 el.onpointerup=up;el.onpointercancel=up;
 el.addEventListener('wheel',e=>{const scrolls=document.documentElement.scrollHeight>innerHeight+2;if(scrolls&&!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)),e.offsetX,e.offsetY)},{passive:false});
 el.onkeydown=e=>{const k=e.key;if(k==='ArrowLeft')turn(6,0);else if(k==='ArrowRight')turn(-6,0);else if(k==='ArrowUp')turn(0,5);else if(k==='ArrowDown')turn(0,-5);else if(k==='+'||k==='=')zoom(1.25);else if(k==='-'||k==='_')zoom(.8);else if(k==='0'){S.view='3d';S.inner=false;home()}else return;e.preventDefault()}}
/* ===== Forecast graph and timeline ===== */
const FOUND=KEYS.map(k=>J(...OBJ[k].found)),n0=KEYS.length;
const pth=(p,c)=>'M'+p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join('L')+(c?'Z':'');
const tx=(x,y,t,o={})=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${o.c||C.ink}" font-size="${o.s||14}"${o.b?` font-weight="${T.bold}"`:''}${o.a?` text-anchor="${o.a}"`:''}${o.h?` paint-order="stroke" stroke="${o.h===1?C.bg:o.h}" stroke-width="5" stroke-linejoin="round"`:''}>${t}</text>`;
const svg=(w,h,s,alt)=>`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="${FNT.replace(/"/g,"'")}"${alt?` role="img" aria-label="${alt}"`:' aria-hidden="true"'}>${s}</svg>`;
function fan(X,Y,x0,x1,t0){const a=J(...FORECAST.start),y=n0,r=X(a),q=[[x0,Y(0)]];FOUND.forEach((j,i)=>q.push([X(j),Y(i)],[X(j),Y(i+1)]));q.push([r,Y(y)]);
 let s=`<path d="${pth([[r,Y(y)],[x1,Y(y+FORECAST.high)],[x1,Y(y+FORECAST.low)]],1)}" fill="${C.ink}" fill-opacity=".16"/>`;
 for(const [v,w,d] of [[FORECAST.high,1.6,''],[FORECAST.low,1.6,''],[FORECAST.mid,2,' stroke-dasharray="6 4"']])s+=`<path d="${pth([[r,Y(y)],[x1,Y(y+v)]])}" stroke="${C.ink}" stroke-width="${w}"${d}/>`;
 s+=`<path d="${pth(q)}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;KEYS.forEach((k,i)=>s+=`<circle cx="${X(FOUND[i])}" cy="${Y(i+1)}" r="5" fill="${C[k]}" stroke="${C.bg}" stroke-width="1.5"/>`);
 return s+tx(x1+7,Y(y+FORECAST.high)+5,FORECAST.high+' more',{s:15,b:1})+tx(x1+7,Y(y+FORECAST.mid)+2,FORECAST.mid,{s:15,c:C.mut})+tx(x1+7,Y(y+FORECAST.low)+9,FORECAST.low+' more',{s:15,b:1})}
const RATE=`${(FORECAST.low/10).toFixed(1)} to ${Math.round(FORECAST.high/10)} a year`,ALT=`Total interstellar objects found: 3 from 2017 to 2025. Published forecasts for Rubin Observatory’s survey add ${FORECAST.low} to ${FORECAST.high} more by 2036. An earlier study says about ${FORECAST.mid}.`;
const T0=J(2017,1,1),T1=J(...FORECAST.end);
function trend(w,h){const x0=24,x1=w-74,base=h-26,top=16,X=j=>x0+(j-T0)/(T1-T0)*(x1-x0),Y=n=>base-n/(n0+FORECAST.high)*(base-top);let s='';
 for(let y=2018;y<2037;y+=6)s+=tx(X(J(y,1,1)),h-5,y,{c:C.mut,a:'middle'});for(const v of [0,25,50])s+=`<path d="M${x0},${Y(v)}H${x1}" stroke="${C.line}"/>`+tx(x0-8,Y(v)+5,v,{c:C.mut,a:'end'});
 s+=fan(X,Y,x0,x1)+`<path d="M${X(NOW)},${top}V${base}" stroke="${C.mut}" stroke-width="1.5"/>`+tx(X(NOW)-6,top+11,'Today',{a:'end',h:1});return svg(w,h,s,ALT)}
let TL={};
function timeline(){const box=$('#tl'),w=box.clientWidth,h=box.clientHeight,ph=phone.matches;if(!w)return;const T0_=ph?J(2017,7,1):T0,x0=ph?38:42,x1=w-(ph?14:76),end=ph?J(2028,3,1):T1,base=h-(ph?24:26),X=j=>x0+(j-T0_)/(end-T0_)*(x1-x0),gap=ph?16:26,y0=ph?10:20,n=X(NOW),Y=v=>base-v/(n0+FORECAST.high)*(base-16);let s='';
 for(let y=2018;y<=(ph?2026:2036);y+=ph?3:w<760?4:2)s+=tx(X(J(y,1,1)),h-4,y,{c:C.mut,a:'middle'});
 if(!ph)for(const v of [0,25,50])s+=`<path d="M${v?n:x0},${Y(v)}H${x1}" stroke="${C.line}"/>`;else s+=`<path d="M${x0},${base}H${n}" stroke="${C.line}"/>`;
 if(!ph){s+=fan(X,Y,x0,x1)+`<g id="tot">${tx(x0,Y(n0)-24,'Total found: 3 in the first 8 years',{s:15,b:1})}</g>`;const g=n+14,small=w<760;s+=tx(g,16,`Predicted: ${FORECAST.low} to ${FORECAST.high} more by 2036`,{s:small?16:18,b:1,h:1})+(small?['Rubin Observatory’s survey,',RATE+'.','Dashed: an earlier study.']:['with Rubin Observatory’s 10-year survey,',`or ${RATE}.`,'Dashed: an earlier study.']).map((t,i)=>tx(g,36+i*17,t,{c:C.mut,h:1})).join('')}
 KEYS.forEach((k,i)=>{const o=OBJ[k],y=y0+i*gap,p=X(o.sj[0]),z=X(o.sj[1]);s+=`<path d="M${x0},${y}H${n}" stroke="${C[k]}" stroke-width="1.4"/><path d="M${p},${y}H${z}" stroke="${C[k]}" stroke-width="8"/>`;if(!ph&&w>760)s+=k==='3I'?tx(p-9,y-6,o.seenT,{a:'end'}):tx(z+9,y-6,o.seenT)});
 s+=`<g id="ph"></g>`;
 box.innerHTML=svg(w,h,s,ph?'When each object was seen by telescopes, 2017 to today':ALT)+KEYS.map((k,i)=>`<button class="ob ${cls(k)}" data-k="${k}" style="top:${y0+i*gap-13}px;height:${min(26,gap)}px" aria-label="${OBJ[k].name}">${k}</button>`).join('')+`<input type="range" id="time" min="${J(2017,7,1)}" max="${Math.floor(NOW)}" step="1" aria-label="Date shown on the map">`;
 const t=$('#time'),a=X(J(2017,7,1));t.style.left=a-12+'px';t.style.width=n-a+24+'px';t.style.top=base-13+'px';TL={X,base,n,ph};
 t.oninput=()=>{stop();setTime(+t.value>=Math.floor(NOW)?NOW:+t.value)};
 $$('#tl .ob').forEach(b=>b.onclick=()=>select(S.sel===b.dataset.k?null:b.dataset.k));marker()}
function marker(){const t=$('#time');if(!t)return;const now=isNow(),x=TL.X(S.jd),lab=now?'Today':dstr(S.jd),right=x>TL.n-90&&!TL.ph||x>200;t.value=now?t.max:Math.round(S.jd);t.setAttribute('aria-valuetext',now?'Today':dstr(S.jd));
 if($('#tot'))$('#tot').style.display=now?'':'none';
 $('#ph').innerHTML=`<path d="M${x},0V${TL.base}" stroke="${C.ink}" stroke-width="2"/>`+(TL.ph&&now?tx(x+8,10,lab):tx(x+(right?-9:9),TL.ph?TL.base-3:now?11:TL.base-34,lab,{a:right?'end':'start',h:1,b:!now}))}
function setTime(j){S.jd=j;marker();draw();if(S.sel)live()}
/* ===== Play ===== */
let raf=0;const icon=on=>`<svg width="13" height="16" aria-hidden="true"><path d="${on?'M1 1h4v14H1zM8 1h4v14H8z':'M1 1v14l11-7z'}" fill="currentColor"/></svg><span>${on?'Pause':'Play'}</span>`;
function stop(){if(!S.playing)return;S.playing=false;cancelAnimationFrame(raf);clearTimeout(raf);$('#play').innerHTML=icon(false);$('#play').setAttribute('aria-label','Play')}
function play(from,to,slow=1){S.playing=true;$('#play').innerHTML=icon(true);$('#play').setAttribute('aria-label','Pause');
 if(still.matches){ /* no motion: step between moments */
  const ev=[...KEYS.flatMap(k=>[J(...OBJ[k].found),OBJ[k].tp]),NOW].filter(j=>j>=from&&j<=to).sort((a,b)=>a-b);if(!ev.length||ev[ev.length-1]<to)ev.push(to);(function n(){const j=ev.shift();setTime(j);if(ev.length)raf=setTimeout(n,1600);else stop()})();return}
 let j=from,t0=performance.now();setTime(j);(function f(t){const dt=min(.05,max(0,(t-t0)/1000));t0=t;const r=min(...KEYS.map(k=>hypot(...pos(OBJ[k],j))));j+=dt*slow*(60+440*clamp((r-2.5)/6,0,1));if(j>=to){setTime(to);stop();if(to===NOW)say('Today');return}setTime(j);raf=requestAnimationFrame(f)})(t0)}
$('#play').onclick=()=>{if(S.playing)return stop();play(isNow()?J(2017,7,1):S.jd,NOW)};
/* ===== Side panel ===== */
const ic={dir:()=>svg(72,56,KEYS.map(k=>`<path d="${{'2I':'M16,2L34,30L60,50','1I':'M64,6L34,30L30,2','3I':'M68,26L34,30L4,32'}[k]}" fill="none" stroke="${C[k]}" stroke-width="2.4"/>`).join('')+`<circle cx="34" cy="30" r="5" fill="${C.ink}"/>`),
 fast:()=>{const v=speed(OBJ['3I'],OBJ['3I'].r);return svg(72,56,`<rect x="2" y="12" width="66" height="12" fill="${C['3I']}"/><rect x="2" y="32" width="${66*esc(OBJ['3I'].r)/v}" height="12" fill="${C.ink}"/>`)},
 seen:()=>svg(72,56,`<path d="M2,28H60" stroke="${C['3I']}" stroke-width="2.4"/><path d="M8,28H30" stroke="${C['3I']}" stroke-width="8"/><circle cx="42" cy="28" r="7" fill="${C['3I']}" stroke="${C.bg}" stroke-width="2"/><path d="M70,28L57,22.4V33.6Z" fill="${C['3I']}"/>`)};
function statusBox(){const c=STATUS.candidate;return `<section class="now${c?' hot':''}" aria-label="Right now"><div class="r"><span>Right now</span><span>Checked ${STATUS.checked}</span></div><div class="b"><svg width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="${c?C.ink:'none'}" stroke="${C.ink}" stroke-width="2"/></svg><div><h2>${c?'Possible fourth visitor':'No new candidate'}</h2><p>${c?`Not confirmed yet. Astronomers are checking its orbit. Found ${c.found} by ${c.by}.`:STATUS.note}${cite(STATUS.src)}</p></div></div></section>`}
function side(){const el=$('#side'),o=S.sel&&OBJ[S.sel],a=OBJ['3I'];
 el.innerHTML=statusBox()+(o?`<div class="card"><h2 class="${cls(o.k)}">${o.name}</h2><p>${o.about}${cite(o.src)}</p><dl><dt>Found</dt><dd>${dstr(J(...o.found))}</dd><dt>Closest to the Sun</dt><dd>${o.near}, ${o.q.toFixed(2)} AU</dd><dt>From the Sun <span id="when"></span></dt><dd id="dist"></dd><dt>Speed</dt><dd id="spd"></dd><dt>Came from, going to</dt><dd>${o.from[2]}, ${o.to}</dd></dl><p class="m">Found by ${o.by}.</p></div><div class="two"><button class="pri" id="fly">Play its flyby</button><button id="back">Back</button></div>`
 :`<h2 class="lead">Three visitors from other stars, all leaving</h2><div class="step">${ic.dir()}<div><h3>They came from outside</h3><p>Each colored line comes in from a different part of the sky. Halley’s Comet belongs to the Sun, so it loops back.</p></div></div><div class="step">${ic.fast()}<div><h3>Too fast to catch</h3><p>3I/ATLAS is doing ${speed(a,a.r).toFixed(0)} km/s. From where it is, ${esc(a.r).toFixed(0)} km/s is enough to escape the Sun.</p></div></div><div class="step">${ic.seen()}<div><h3>Now on their way out</h3><p>Arrows show which way they went. Thick line: seen by telescopes. Thin line: worked out from the orbit.</p></div></div><div class="two"><button class="pri" data-go="explained">How do we know?</button><button data-go="data">See the numbers</button></div>`);
 if(o){live();$('#back').onclick=()=>select(null);$('#fly').onclick=()=>{stop();S.inner=true;S.gal=false;S.view='3d';home();play(o.tp-170,o.tp+(o.k==='1I'?110:190),.8);if(phone.matches)$('#stage').scrollIntoView({block:'start'})}}}
function live(){const o=OBJ[S.sel],r=hypot(...pos(o,S.jd));if(!$('#dist'))return;$('#when').textContent=isNow()?'today':'on '+dstr(S.jd);$('#dist').textContent=f1(r)+' AU';$('#spd').textContent=f1(speed(o,r))+' km/s'}
function select(k){const had=S.sel;S.sel=k;if(had&&!k&&S.inner){S.inner=false;stop();setTime(NOW);home()}side();draw();$$('#tl .ob').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===k)));if(k){say(OBJ[k].name+' selected');if($('#side').scrollTo)$('#side').scrollTo(0,0)}}
/* ===== Tabs ===== */
const TABS=['map','explained','data','news','sources'],made={};
function show(t,o={}){if(!TABS.includes(t))t='map';S.tab=t;document.documentElement.dataset.tab=t;for(const n of TABS){const on=n===t,b=$('#t-'+n);b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;$('#v-'+n).hidden=!on}
 if(t!=='map'){stop();if(PAGES[t]&&(!made[t]||made[t]!==innerWidth)){$('#v-'+t).innerHTML=PAGES[t]();made[t]=innerWidth;if(t==='news')newsList()}}else layout();
 if(!o.keep)scrollTo(0,0);if(o.push!==false&&location.hash!=='#'+t)try{history.replaceState(null,'','#'+t)}catch(e){}}
$('nav').onclick=e=>{const b=e.target.closest('[role=tab]');if(b)show(b.id.slice(2))};
$('nav').onkeydown=e=>{const i=TABS.indexOf(S.tab),n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:4}[e.key];if(n==null)return;e.preventDefault();show(TABS[(n+5)%5]);$('#t-'+S.tab).focus()};
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]'),s=e.target.closest('[data-src]');
 if(g){show(g.dataset.go);$('#t-'+S.tab).focus({preventScroll:true});if(g.dataset.act==='gal')setGal(true);if(g.dataset.act==='inner'){S.gal=false;S.view='3d';S.inner=true;home()}if(g.dataset.act==='all'){S.gal=false;S.view='3d';S.inner=false;home()}}
 if(s){e.preventDefault();show('sources');const l=$('#src-'+s.dataset.src);l.scrollIntoView({block:'center'});l.focus({preventScroll:true})}});
