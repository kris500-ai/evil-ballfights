/* ===== CORE ENGINE: arena, bouncing balls, damage, hazards, effects, HUD, main loop. Character moves live in attacks.js. ===== */
const E=window.E={t:0,sh:0,look:{},bk:1};
(function(){
const INSP=new URLSearchParams(location.search).get('inspect'),PVP=INSP?INSP+':__ins':new URLSearchParams(location.search).get('preview'),PV=PVP?{ch:PVP.split(':')[0],mv:PVP.split(':')[1]}:null;   /* ?preview=character:move = Moves page demo */
const QS=new URLSearchParams(location.search),PVL=QS.get('long')==='1',PVB=QS.get('boss')==='1',PVX=QS.get('plus')==='1';
const cfg=loadCfg()||{arena:'short',mode:'ffa',roster:[]};
if(cfg.roster){const SS0=loadStats();cfg.roster=cfg.roster.filter(e=>!isRndId(e.id)||rndPool(e.id,e.fl,SS0).length);}   /* V35.11: a Random whose filters match no character is not a fighter */
if(cfg.arena==='boss'){cfg.arena='short';cfg.mode='boss';}   /* V24: Boss became a game mode */
const TTQ=QS.has('tt'),EMB=QS.get('embed')==='1';if(EMB)document.body.classList.add('embed');   /* V30: Timer with two teams runs as two embedded single-box matches (duel.html) */
if(!PV&&cfg.mode==='timer'&&cfg.roster&&cfg.roster.length>1&&!TTQ){location.replace('duel.html');return;}
if(TTQ&&cfg.mode==='timer')cfg.roster=cfg.roster.filter(e=>(e.team||0)===+QS.get('tt'));
const ZOM=!PV&&cfg.mode==='zombies',EGG=!PV&&cfg.mode==='eggs',TMR=!PV&&cfg.mode==='timer',T1=!PV&&cfg.mode==='teams1',ZL=ZOM||EGG,FIX=ZL||TMR;E.ZOM=ZOM;E.EGG=EGG;E.TMR=TMR;E.T1=T1;E.TTQ=TTQ;E.BN={};E.act={};
if(!PV&&(!cfg.roster||cfg.roster.length<(FIX?1:2))){location.replace('index.html');return;}
const ST=E.ST=loadStats();
const BOSS=PV?PVB:cfg.mode==='boss',PLUS=PV?PVX:(!FIX&&!BOSS&&cfg.arena==='plus'),LONG=PV?(PVL||PVB||PVX):(BOSS||(!FIX&&cfg.arena!=='short')),SC=LONG?1:2,CW=LONG?1600:540,CH0=ZL?1090:BOSS?1240:(PLUS?1740:(LONG?960:880)),CH=CH0+((LONG&&!PV)?Math.max(0,Math.ceil(cfg.roster.length/6)-2)*58:0),FFAM=cfg.mode==='ffa'&&!BOSS&&!PV&&!FIX;E.CW=CW;
const D1V1=!PV&&!LONG&&!FIX&&!BOSS&&(cfg.roster||[]).length===2;E.D1V1=D1V1;   /* V51.1: a 1v1 in the small (shortform) arena */
if(CH>CH0)document.body.classList.add('tall');   /* more than 12 fighters: the page scrolls so every bar is reachable */
const isDup=f=>!!f&&(f.id==='dup'||f.id==='mutant');   /* Duplicator and Mutant share the splitting rules */
const isF=o=>o.id==='fusion'||o.id==='orbislam'||o.id==='speedy';
const bsOf=E.bsOf=f=>f&&f.boss&&!isDup(f)&&f.id!=='sword'&&f.id!=='ssword'&&f.id!=='axe'&&f.id!=='lance'&&f.id!=='dagger'&&f.id!=='sdagger'&&f.id!=='scepter'&&f.id!=='flail'&&f.id!=='xbow'?(ST.match.bk||1):1;   /* boss attacks and effects scale with the boss (not Duplicator or the Swords) */
const AR=E.AR=ZL?{x:30,y:180,w:480,h:640}:BOSS?{x:20,y:20,w:1560,h:1000}:PLUS?{x:20,y:20,w:1560,h:1560}:LONG?{x:20,y:20,w:1560,h:780}:{x:30,y:110,w:480,h:480};
const OB=E.OB=(LONG&&!BOSS&&!PLUS)?{cx:AR.x+AR.w/2,cy:AR.y+AR.h/2,s:100}:null;   /* square rotated 45 degrees = diamond; s = half side */
/* Longform (plus), V12.1: the wide arena (1560 x 780) extended up and down by 390 each way, so every arm is 780 wide.
   PHT = half the width of an arm. The four corner notches (VOIDS, [x0,y0,x1,y1]) are solid: balls bounce off them and nothing is drawn there. */
const PHT=390,PCX=AR.x+AR.w/2,PCY=AR.y+AR.h/2,VOIDS=E.VOIDS=PLUS?[[AR.x,AR.y,PCX-PHT,PCY-PHT],[PCX+PHT,AR.y,AR.x+AR.w,PCY-PHT],[AR.x,PCY+PHT,PCX-PHT,AR.y+AR.h],[PCX+PHT,PCY+PHT,AR.x+AR.w,AR.y+AR.h]]:[];E.PLUS=PLUS;E.PHT=PHT;
E.arPath=gx=>{gx.beginPath();if(!PLUS){gx.rect(AR.x,AR.y,AR.w,AR.h);return;}const x1=AR.x+AR.w,y1=AR.y+AR.h,a=PCX-PHT,b=PCX+PHT,c=PCY-PHT,d=PCY+PHT;gx.moveTo(a,AR.y);for(const p of [[b,AR.y],[b,c],[x1,c],[x1,d],[b,d],[b,y1],[a,y1],[a,d],[AR.x,d],[AR.x,c],[a,c]])gx.lineTo(p[0],p[1]);gx.closePath();};   /* arena outline (rectangle, or the plus) */
/* push a circle (o.x,o.y,r) out of a notch; returns the surface normal it was pushed along, or null */
const voidPush=E.voidPush=(o,r)=>{for(const v of VOIDS){const qx=Math.min(v[2],Math.max(v[0],o.x)),qy=Math.min(v[3],Math.max(v[1],o.y)),dx=o.x-qx,dy=o.y-qy,d=Math.hypot(dx,dy);if(d>=r)continue;let nx,ny;
  if(d<.001){const ex=o.x<PCX?v[2]-o.x:o.x-v[0],ey=o.y<PCY?v[3]-o.y:o.y-v[1];if(ex<ey){nx=o.x<PCX?1:-1;ny=0;o.x=nx>0?v[2]+r:v[0]-r;}else{nx=0;ny=o.y<PCY?1:-1;o.y=ny>0?v[3]+r:v[1]-r;}}   /* centre already inside: leave towards the plus */
  else{nx=dx/d;ny=dy/d;o.x=qx+nx*r;o.y=qy+ny*r;}
  return[nx,ny];}return null;};
/* nearest legal spot for a ball of radius r (inside the rectangle and, in the plus, outside the notches) */
E.fit=(x,y,r)=>{x=Math.min(AR.x+AR.w-r,Math.max(AR.x+r,x));y=Math.min(AR.y+AR.h-r,Math.max(AR.y+r,y));
 for(const v of VOIDS)if(x>v[0]-r&&x<v[2]+r&&y>v[1]-r&&y<v[3]+r){const px=x<PCX?v[2]+r-x:x-(v[0]-r),py=y<PCY?v[3]+r-y:y-(v[1]-r);if(px<py)x=x<PCX?v[2]+r:v[0]-r;else y=y<PCY?v[3]+r:v[1]-r;}
 return[x,y];};
const CLIP=()=>FIX?1e12:BOSS?ST.match.clipB:LONG?ST.match.clipL:ST.match.clip,PK=E.PK=[];let pkNext=0,pv=null;E.ts=1;
const cv=document.getElementById('c'),g=E.g=cv.getContext('2d');cv.width=CW*SC;cv.height=CH*SC;
const FONT=E.FONT='"Press Start 2P","Courier New",monospace',DT=1/120,SP=260;
const F=E.F=[],H=E.H=[],FX=E.FX=[],PT=E.PT=[],Q=E.Q=[],OR=E.OR=[];
let t=0,seed=1,over=0,win=null,ended=false,acc=0,last=0,speed=1,paused=false,LS={},dupT=0,dupTs={},R0=38,bpN=0;
const cl=E.cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const rnd=E.rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let x=Math.imul(seed^seed>>>15,1|seed);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296;};
/* ---- sprites (the effect sheets from the PVFX pack, same ones the shorts use) ---- */
const IM={};for(const k in SPRITES){const s=SPRITES[k];s.tot=s.d.reduce((a,b)=>a+b,0);IM[k]=new Image();IM[k].src='assets/'+k+'.png';}
/* ---- audio: every effect has an id in sfx.js (levels are set on settings.html) ---- */
const live=()=>Sfx.live(),jit=(b,w)=>b+(Math.random()-.5)*w;
const snd=(id,a,b)=>{const o=E.so;E.so=null;if(!E.ff&&live()&&t-(LS[id]??-1)>.05){LS[id]=t;Sfx.fire(id,a,b,o);}};   /* E.so = the character that owns this sound (set just before the call) */
E.thud=big=>snd(big?'thudB':'thudS');E.zap=()=>snd('zap');E.whoosh=()=>snd('whoosh');E.ratchet=()=>snd('ratchet');E.slash=v=>snd('slash',v);
/* V45.4: every Duplicator / Mutant child bounces at its own pitch: a few semitones away from its parent (a deterministic hash, so the match itself is untouched) */
const childPitch=p=>{const o=p.bk||0;bpN++;const h=Math.abs(Math.sin(bpN*12.9898+t*78.233)*43758.5453)%1;let d=h<.5?-1:1;if(o+d>2||o+d<-6)d=-d;return o+d;};   /* a child is one semitone above or below its parent, never more than 2 above or 6 below the original sound */
const slamSnd=f=>{if(E.ff||!live())return;if(t-(f.bsT===undefined?-9:f.bsT)<.06)return;f.bsT=t;Sfx.fire(f.id==='speedy'?'spBounce':'slSlam',1,1,f.id);};   /* Orbislam: slammy hit on every wall or enemy bounce */
const bounceSnd=f=>{if(E.ff||!live())return;if(t-(f.bsT===undefined?-9:f.bsT)<.06||t-(LS.dupBounce===undefined?-9:LS.dupBounce)<.015)return;f.bsT=t;LS.dupBounce=t;Sfx.fire('dupBounce',.8,Math.pow(2,((f.bk||0)-(f.id==='mutant'?4:0))/12),f.id);};
const cloneSnd=()=>snd('clone'),wallSnd=()=>snd('wall'),hitSnd=()=>snd('hit'),tickSnd=()=>snd('tick');
E.parry=()=>snd('parry');E.bump=()=>snd('bump');E.sfx=(id,v,r)=>snd(id,v,r);
function unlock(){Sfx.unlock();}
/* ---- helpers ---- */
const sched=E.sched=(d,fn)=>{const k=E.bk;Q.push({t:t+d,d:0,f:()=>{const p=E.bk;E.bk=k;fn();E.bk=p;}});};
E.schedF=(f,d,fn)=>{const g0=f.gen,k=E.bk;Q.push({t:t+d,d:0,o:f,f:()=>{if(f.dead||f.gen!==g0)return;const p=E.bk;E.bk=k;fn();E.bk=p;}});};
const fxp=E.fx=o=>{if(E.rfx&&o.low)return;if(FX.length<450)FX.push({t,...o});};
E.ring=(x,y,r,c,dur)=>fxp({k:'ring',x,y,r,c,dur});
E.line=(x1,y1,x2,y2,w,c,dur)=>fxp({k:'line',x1,y1,x2,y2,w,c,dur});
const spr=E.spr=(n,x,y,sc,r)=>fxp({k:'spr',n,x,y,sc,r:r||0,dur:SPRITES[n].tot/1000});
const FLK=/^(\+|-|\d|STUNNED|CHAOS EMERALD|SUBPHASE|TA-DA|POWER DOWN|NORMAL|SUPER SONIC)/;
const flt=E.flt=(s,c,b,blk)=>{if(!FLK.test(s))return 0;if(E.gmsDom&&E.gmsDom()&&/^-?\d/.test(s))return 0;let sz=12;const m=/^-(\d+)/.exec(s);if(m){const n=+m[1];sz=Math.max(12,Math.min(R0*2*.9,12+(ST.match.dnSc===undefined?.6:ST.match.dnSc)*Math.pow(n,.6)));const u=Math.min(1,Math.max(0,(n-15)/300)),a=[255,255,255],bb=[255,32,32];c='rgb('+a.map((v,i)=>Math.round(v+(bb[i]-v)*u)).join(',')+')';}const h=/^\+(\d+)/.exec(s);if(h){const n=+h[1];sz=Math.max(12,Math.min(R0*2*.9,12+(ST.match.dnSc===undefined?.6:ST.match.dnSc)*Math.pow(n,.6)));const u=Math.min(1,Math.max(0,(n-5)/120)),a=[190,255,190],bb=[0,215,30];c='rgb('+a.map((v,i)=>Math.round(v+(bb[i]-v)*u)).join(',')+')';}if(blk)c='#34e4ff';return fxp({k:'txt',s,c,sz,x:b.x,y:b.y-b.r-8-(sz-12)/2,dur:.7});};   /* V34.10: bigger hits show larger and redder, capped at 90% of a normal ball */
const burst=E.burst=(x,y,n,c,sp,sz,gr,life,ang)=>{for(let i=0;i<n&&PT.length<900;i++){const a=ang===undefined?Math.random()*6.283:ang+(Math.random()-.5)*1.6,v=sp*(.3+Math.random());
 PT.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:Array.isArray(c)?c[i%c.length]:c,s:sz*(.5+Math.random()),g:gr||0,l:life||.6,t,r:Math.random()*6});}};
{const R_=E.ring,L_=E.line,S_=E.spr,B_=E.burst;E.ring=(x,y,r,c,d)=>R_(x,y,r*E.bk,c,d);E.line=(a,b,c,d,w,col,dur)=>L_(a,b,c,d,w*E.bk,col,dur);E.spr=(n,x,y,sc,r)=>S_(n,x,y,sc*E.bk,r);E.burst=(x,y,n,c,sp,sz,gr,life,ang)=>B_(x,y,E.rfx?Math.ceil(n*.3):n,c,sp*Math.sqrt(E.bk),sz*Math.sqrt(E.bk),gr,life,ang);}
const prune=(a,keep)=>{let j=0;for(let i=0;i<a.length;i++)if(keep(a[i]))a[j++]=a[i];a.length=j;};
const alive=f=>!f.dead;
E.foes=f=>F.filter(o=>!o.dead&&o.tm!==f.tm&&!o.hid&&!o.domOut);
/* targeting: everyone aims only at the ORIGINAL Duplicator while it lives (clones still take area damage) */
let oaT=-1;const oa=new Set();
E.tgts=f=>{if(oaT!==t){oaT=t;oa.clear();for(const o of F)if(isDup(o)&&o.orig&&!o.dead)oa.add(o.tm);}return F.filter(o=>!o.dead&&o.tm!==f.tm&&!o.hid&&!o.untg&&!o.domOut&&!(o.id==='warden'&&f.blind>t)&&!(o.clone&&(o.id==='mutant'||oa.has(o.tm)||isF(o))));};
E.nearest=(f,l)=>{let b=null,d=1e12;for(const o of l){const k=(o.x-f.x)**2+(o.y-f.y)**2;if(k<d){d=k;b=o;}}return b;};
E.segd=(px,py,x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1,u=cl(((px-x1)*dx+(py-y1)*dy)/l2,0,1);return Math.hypot(px-(x1+dx*u),py-(y1+dy*u));};
E.jump=(b,nx,ny,col,n)=>{nx=cl(nx,AR.x+b.r,AR.x+AR.w-b.r);ny=cl(ny,AR.y+b.r,AR.y+AR.h-b.r);if(PLUS){const q=E.fit(nx,ny,b.r);nx=q[0];ny=q[1];}col=col||b.fill||'#fff';n=n||8;
 for(let i=0;i<n;i++)fxp({k:'ghost',x:b.x+(nx-b.x)*i/(n-1),y:b.y+(ny-b.y)*i/(n-1),r:b.r,c:col,dur:.15+.05*i*8/n});
 E.line(b.x,b.y,nx,ny,8,col,.2);spr('dust',b.x,b.y+b.r*.6,1.3);b.x=nx;b.y=ny;E.whoosh();};
let ds=1;
E.dodge=(b,from,d)=>{const dx=b.x-from.x,dy=b.y-from.y,l=Math.hypot(dx,dy)||1,px=-dy/l,py=dx/l;ds=-ds;let nx=b.x+px*d*ds,ny=b.y+py*d*ds;
 if(nx<AR.x+b.r||nx>AR.x+AR.w-b.r||ny<AR.y+b.r||ny>AR.y+AR.h-b.r){nx=b.x-px*d*ds;ny=b.y-py*d*ds;}E.jump(b,nx,ny);if(b.id==='sans')b.ifr=Math.max(b.ifr,t+ST.sans.dgIfr);if(b.id==='gerson')b.ifr=Math.max(b.ifr,t+ST.gerson.dgIfr);};
/* ---- fighters ---- */
function mkF(id,tm,ring,x,y,a,rm){const s=ST[id],sec=SECTIONS.find(q=>q.id===id)||{},sp=s.mv||(id==='dup'||id==='mutant'?190:SP),r=Math.round(R0*(id==='dup'?.684:id==='mutant'?.75:1)*(rm||1)*(s.sz||1));
 return{id,tm,ring,x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r,hp:s.hp,mx:s.hp,sp,ifrd:s.ifr||0,frz:0,ifr:0,flash:0,dead:0,tw:null,soul:0,sa:0,sw:null,pulse:0,dodges:s.dodges||0,
  kr:0,kt:0,dm:1,mut:null,psn:0,pk:0,pSrc:null,krEnd:0,wth:0,wk:0,arm:0,ad:0,imm:0,hits:0,wa:0,wtg:0,wt:0,hpTo:0,gen:0,qi:0,next:2.5+rnd()*1.5,n0:0,lab:'',orig:0,minion:0,clone:0,born:-9,at:0,tt:0,tgt:null,owner:null,
  home:s.turn||0,pool:0,dying:0,deathDone:0,dummy:id==='dummy'?1:0,root:null,boss:0,seen:id==='mah'?new Set():null,atkN:0,dealt:0,adDone:0,fill:sec.fill||'#16161b',line:sec.line||'#9a9aa8',text:sec.text||'#fff',name:sec.name||'Skeleton'};}
E.mkF=mkF;
let RNDP=[];   /* random characters stay the same on Rematch; Rematch with new seed rerolls them */
const pickRandom=(kind,fl)=>{const l=rndPool(kind,fl,ST);return l.length?l[(Math.random()*l.length)|0].id:null;};   /* normal Random skips characters with the blacklist toggle on; True Random picks from everyone */
function reset(){
 if(E.tlClear)E.tlClear();t=0;bpN=0;E.t=0;E.alT=0;E.sh=0;E.ts=1;E.ff=0;E.BN={};E.act={};E.tdone=null;E.dom=null;E.domFirst=null;E.domCdEnd=0;E.domCdLen=0;oaT=-1;for(const a of [F,H,FX,PT,Q,OR])a.length=0;over=0;win=null;ended=false;acc=0;LS={};seed=ST.match.seed|0;
 const cx=AR.x+AR.w/2,cy=AR.y+AR.h/2;
 if(INSP){R0=E.R0=38;cv.width=cv.height=420;const h=mkF(INSP,0,'#fff',cx,cy,Math.PI/2);h.sa=Math.PI/2;h.fa=Math.PI/2;h.orig=1;h.next=1e9;F.push(h);OR.push(h);E.insH=h;return;}   /* V33.4: ?inspect=id draws one character for the inspect menu */
 if(PV){applyPvOv();R0=E.R0=BOSS?34:(LONG?34:38);let h;if(BOSS){h=mkF(PV.ch,0,'#ff4d4d',cx,cy,rnd()*6.28,5.5);h.hp=h.mx=h.hp*100;h.boss=1;}else h=mkF(PV.ch,0,'#ffffff',AR.x+110,cy,0);h.orig=1;h.next=PV.ch==='stick'?.8:1e9;const d=mkF('dummy',1,'#888888',BOSS?AR.x+AR.w-150:(PV.ch==='sword'||PV.ch==='ssword'||PV.ch==='axe'||PV.ch==='lance'||(PV.ch==='dagger'||PV.ch==='sdagger'||PV.ch==='scepter'||PV.ch==='flail')||PV.ch==='xbow')?cx+AR.w*.1:AR.x+AR.w-110,cy,0);d.vx=d.vy=0;d.sp=0;d.home=0;d.next=1e9;F.push(h,d);OR.push(h);pv={ph:0,at:0,dur:0,t0:.8};}
 else{
  const ro=cfg.roster.map((r,i)=>isRndId(r.id)&&!rndPool(r.id,r.fl,ST).length?null:({...r,i,id:isRndId(r.id)?(RNDP[i]=RNDP[i]||pickRandom(r.id,r.fl)):r.id,tm:FIX?0:BOSS?(r.boss?0:1):(FFAM?i:r.team)})).filter(Boolean);   /* a Random whose filters match nothing is not a fighter */
  if(BOSS&&!ro.some(r=>r.tm===0)){ro[0].tm=0;}
  ro.sort((a,b)=>a.tm-b.tm);const n=ro.length,nAct=T1?new Set(ro.map(r=>r.tm)).size:n;   /* team 1v1: size follows the fighters on the field, not the whole roster */
  R0=E.R0=LONG?34:(nAct<=3?38:nAct<=6?30:24);
  ro.forEach((r,k)=>{let f;
   if(BOSS&&r.tm===0){f=mkF(r.id,0,'#ff4d4d',cx,cy,rnd()*6.28,5.5);f.hp=f.mx=f.hp*100;f.boss=1;f.name=f.name;}
   else{const pn=BOSS?n-1:n,pk=BOSS?k-1:k,a=6.283*pk/pn-1.57,fx2=BOSS?.42:PLUS?.3:.36,fy2=BOSS?.42:PLUS?.3:.36;
    f=mkF(r.id,r.tm,BOSS?'#2f6bff':ZL?'#ffffff':TMR?(TTQ?TEAMS[r.team===1?3:r.team].c:'#ffffff'):(FFAM?FFA[r.i%FFA.length]:TEAMS[r.team].c),ZL?cx+(pk-(pn-1)/2)*Math.min(110,AR.w*.8/pn):cx+Math.cos(a)*AR.w*fx2,ZL?AR.y+AR.h*.82:cy+Math.sin(a)*AR.h*fy2,ZL?-1.57+(rnd()-.5)*1.2:a+3.14+(rnd()-.5)*1.2);if(BOSS){f.hp*=ST.match.bossParty;f.mx=f.hp;}}
   f.orig=1;if(isF(r)&&E.fInit)E.fInit(f,r.id==='orbislam'?['slammy','orbital']:r.id==='speedy'?['speedy']:r.mods);OR.push(f);if(T1&&E.act[r.tm]){f.bench=1;f.spot=[f.x,f.y];(E.BN[r.tm]=E.BN[r.tm]||[]).push(f);}else{F.push(f);if(T1)E.act[r.tm]=f;}});   /* Teams 1v1: only each team's first fighter starts on the field */
  for(const f of OR)if(!f.bench&&E.onSpawn){E.bk=bsOf(f);E.onSpawn(f);E.bk=1;}
  if(E.soulInit)E.soulInit(OR);}
 dupT=ST.dup.int;dupTs={dup:ST.dup.int,mutant:ST.mutant.int};E.cloned=0;ds=1;E.MV=loadMv();pkNext=BOSS?0:PLUS?ST.match.pkPInt:ST.match.pkInt;PK.length=0;document.getElementById("pause").textContent='Pause';paused=false;
}
/* ---- V34.7 Timeline (longform): who defeated whom, and with what ---- */
const TLON=!PV&&!INSP&&LONG&&!ZL&&!TMR;let TLUI=null;
const tlTitle=x=>String(x||'').toLowerCase().replace(/(^|[\s(\-])([a-z])/g,(m,a,b)=>a+b.toUpperCase());
const tlRoot=o=>{let k=o,i=0;while(k&&(k.owner||k.root)&&(k.owner||k.root)!==k&&i++<4)k=k.owner||k.root;return k;};
function tlHit(src,tg){const k=tlRoot(src);if(!k||k===tg)return;tg.lk=k;tg.lkT=t;let lb='';if(k.id==='flowery'&&k.om)lb='Omega Flowery';else if(src===k&&!['sword','ssword','axe','lance','dagger','sdagger','scepter','flail','xbow','stick'].includes(k.id))lb=tlTitle(k.lab);tg.lkL=lb;}
const tlDot=f=>'<span class="dot'+(f.id==='soul'?' heart':f.id==='psoul'?' heart grey':'')+'" style="background:'+f.fill+';border-color:'+f.line+'"></span>';
function tlUI(){if(TLUI)return TLUI;TLUI=document.createElement('div');TLUI.id='timeline';TLUI.innerHTML='<button class="tlh" aria-expanded="true"><span class="tlc">\u25BE</span> Timeline</button><div class="tll" aria-live="polite"></div>';document.body.append(TLUI);TLUI.querySelector('.tlh').onclick=()=>{const c=TLUI.classList.toggle('col');TLUI.querySelector('.tlh').setAttribute('aria-expanded',!c);};if(innerWidth<1000)TLUI.classList.add('col');return TLUI;}
function tlDeath(f){const ui=tlUI(),k=f.lk&&t-f.lkT<12&&f.lk!==f?f.lk:null,box=ui.querySelector('.tll');
 const row=document.createElement('div');row.className='tle';const tc=o=>(!FFAM&&!BOSS&&o&&TEAMS[o.tm])?' style="color:'+TEAMS[o.tm].c+'"':'';
 row.innerHTML=tlDot(f)+' <b class="tlv"'+tc(f)+'>'+f.name+'</b>'+(k?' was slain by '+tlDot(k)+' <b class="tlk"'+tc(k)+'>'+k.name+'</b>'+(f.lkL?' using '+f.lkL:'')+'.':' was eliminated.')+' <i>'+Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')+'</i>';
 box.append(row);box.scrollTop=box.scrollHeight;}
E.tlClear=()=>{if(TLUI)TLUI.querySelector('.tll').innerHTML='';};
if(TLON)tlUI();
E.opmLS=tg=>{tg.hp=Math.max(1,tg.mx*ST.opm.lsHeal);tg.last=1;tg.flash=0;E.ring(tg.x,tg.y,140,'#ff2a2a',.5);burst(tg.x,tg.y,20,['#ff2a2a','#fff'],300,5,0,.7);E.sh=Math.max(E.sh,8);};
function die(f){if(f.dead||f.dying)return;if(PV&&f.pvk&&f.deathDone){f.pvk=0;f.dying=0;f.deathDone=0;f.as2=0;f.rage=0;f.om=0;f.col=0;if(f.pvmx)f.mx=f.pvmx;f.hp=f.mx;f.invT=0;f.frz=0;f.hid=0;f.untg=0;f.vx=f.vy=0;return;}   /* Moves page: preview characters come back so the move can repeat */E.sp=f;if(f.al&&E.fwAlDie)E.fwAlDie(f);   /* Flowery's Green leaves lingering flames */
 if(f.id==='flowery'&&!f.deathDone&&!over&&!f.minion&&E.fwDeath&&E.fwDeath(f))return;   /* Flowery becomes Omega Flowery */
if(E.domReady&&E.domReady(f)){f.hp=1;if(E.domCheck(f,true))return;}   /* Gojo and Sukuna cannot die while their domain is ready */
 if(f.id==='kaizo'&&!f.deathDone&&!over&&!f.minion&&E.mv('kaizo','desp')&&!E.dom&&t>=E.domCdEnd&&E.kDomain){E.kDomain(f);return;}   /* Kaizo Knight: Starfall (a domain) opens when he is killed */
 if(f.id==='wither'&&!f.deathDone&&!over&&!f.minion&&E.mv('wither','death')){f.dying=1;f.hp=0;f.gen++;f.frz=t+ST.wither.ddT+.3;f.chg=t;f.chgT=ST.wither.ddT;f.vx=f.vy=0;f.wth=0;(E.so='wither',E.sfx('wDeath',1,1,'wd'));
  E.bk=bsOf(f);sched(ST.wither.ddT,()=>{if(f.dead)return;E.expl(f,f.x,f.y,ST.wither.ddR,ST.wither.ddDmg,1);f.dying=0;f.deathDone=1;die(f);});E.bk=1;return;}
 if(f.id==='frieren'&&!f.deathDone&&!over&&!f.minion&&E.frDeath&&E.mv('frieren','death')){E.frDeath(f);return;}
 if(f.id==='wbee'&&!f.deathDone&&!over&&!f.minion&&E.wbDeath&&E.wbDeath(f))return;   /* Windy Bee: cloud that heals the final attacker */
 if(f.id==='asriel'&&!f.deathDone&&!over&&!f.minion&&E.asDeath&&E.asDeath(f))return;   /* Asriel: Hyper Goner between phases, Angel of Death before the end */
 if(f.egg&&!f.cnt){f.cnt=1;E.egKilled=(E.egKilled||0)+1;}   /* egg counter updates the instant an egg breaks */
 if(E.noDie&&E.noDie(f))return;   /* Timer: the tested character cannot die */
 if(!f.minion&&!f.clone&&window.Sfx&&Sfx.stopOwner&&!F.some(o=>o!==f&&!o.dead&&o.id===f.id))Sfx.stopOwner(f.id,.06);   /* V52.5: a character's sounds stop when it dies */
 f.dead=1;f.hp=0;f.gen++;oaT=-1;if(TLON&&f.orig&&!f.minion&&!f.clone)tlDeath(f);
 if(D1V1&&!f.clone&&!f.minion&&!f.owner&&!f.egg)snd('death1v1');   /* V51.1: death sound in 1v1 shortform matches */
 if(f.clone){if(F.length<250){burst(f.x,f.y,6,[f.fill,'#fff'],200,3,200,.4);}}
 else{spr('poof',f.x,f.y,(f.orig&&!f.var)?3:1.6);E.ring(f.x,f.y,(f.orig&&!f.var)?120:60,f.ring,.35);burst(f.x,f.y,(f.orig&&!f.var)?30:10,[f.ring,'#fff'],320,4,200,.7);E.thud(!!(f.orig&&!f.var));E.sh=Math.max(E.sh,(f.orig&&!f.var)?10:3);}
 if(f.id==='wither')for(const o of F)if(o.owner===f)die(o);
 if(f.id==='crystal'&&E.cxDie)E.cxDie(f);
 if((isDup(f)||isF(f))&&f.orig)for(const o of F)if(o.clone&&!o.dead&&o.root===f)die(o);}   /* killing the original duplicator kills every clone */
E.die=die;
/* status effects tint the HP number while active: [fill, outline] */
E.fmt=n=>Math.ceil(n).toLocaleString('en-US');
E.numCol=f=>{if(f.id==='mah'){if(f.hy>t)return['#ffd84a','#000'];if(f.hr>t)return['#ff2a2a','#000'];}if(f.last)return[Math.sin(t*12)>0?'#ff2a2a':'#8a0000','#000'];if(f.kr)return['#ff00ff','#000'];if(f.id==='kaizo'&&f.blk>0)return['#34e4ff','#000'];if(f.wth>t||f.blind>t)return['#2a2b30','#fff'];if(f.psn>t)return['#8dff9a','#000'];return null;};
/* One entry point for all damage: Sans dodges, Mahoraga adapts, Wither armors, immunity frames. */
const inVoid=tg=>!!(E.dom&&E.dom.kind==='gojo'&&E.dom.inside.has(tg));   /* Sans cannot dodge inside Unlimited Void */
E.dmg=(src,tg,n,o)=>{o=o||{};E.sp=tg;if(src&&src.noAtk>t&&src!==tg)return false;if(tg.dead||tg.dying||over||n<=0||tg.domOut||(tg.untg&&tg.id!=='flowery'&&tg.id!=='stickbug'))return false;
 if(src&&src.id&&src!==tg){if(TLON)tlHit(src,tg);else{const k0=tlRoot(src);if(k0&&k0!==tg){tg.lk=k0;tg.lkT=t;}}}   /* Flowery is untargetable while his allies live but area damage still hurts him */
 if(tg.pl&&E.soulParry&&E.soulParry(tg,src,n,o))return false;   /* the Soul's parry */
 if(tg.perch>t&&E.hh&&E.hh.r>0&&!o.sure&&E.dShield&&E.dShield(tg,E.hh))return false;   /* Ender Dragon: perched, ranged projectiles are deflected */
 if(tg.fwHide>t)return false;   /* Flowery invisible in Jarona Delta: nothing can touch her */
 if(!o.sure&&(tg.hid||tg.invT>t))return false;
 if(tg.id==='wrought'&&!(tg.wvul>t)&&!o.tru){E.wrBlock(tg,src);return false;}   /* Wroughtnaut negates all damage unless its axe is stuck */   /* sure-hit damage (domains, World-Cutting Slash) ignores dodges, barriers and invulnerability */   /* hidden fighters (afterimage moves, shadows) are invincible */
 if(tg.bub&&!o.sure&&E.pBub){E.pBub(tg,n);return false;}   /* Plasmidia's bubble takes the hit instead */
 if(tg.id==='sans'&&t<tg.ifr&&!o.sure&&!inVoid(tg))return false;   /* immunity frames after a dash */
 if(tg.id==='frieren'&&!o.tru&&E.frDef&&E.frDef(tg,src,n,o))return false;
 if(tg.id==='ghost'&&E.ghDef&&E.ghDef(tg,src,n,o))return false;   /* Ghost: dashes away from attacks; a hit breaks his focus */
 if(tg.id==='hornet'&&E.hoDef&&E.hoDef(tg,src,n,o))return false;   /* Hornet's Cross Stitch blocks and counters */   /* Frieren: dodges hazards, shields everything else */
 if(tg.id==='gojo'&&!o.sure&&!o.noinf&&E.infAbsorb){n=E.infAbsorb(tg,n);if(n<=0)return false;}   /* Infinity soaks up damage until it is overloaded; the excess gets through */
 if(tg.id==='sans'&&tg.dodges>0&&E.mv('sans','dodge')&&!o.sure&&!inVoid(tg)){tg.dodges--;E.dodge(tg,src||tg,130);return false;}
 if(tg.id==='gerson'&&t>=(tg.gdT||0)&&E.mv('gerson','dodge')&&!o.sure&&!inVoid(tg)&&!tg.hid){tg.gdT=t+ST.gerson.dgCd;E.dodge(tg,src||tg,ST.gerson.dgD);return false;}   /* unlimited dodges on a cooldown */
 const n00=n,key=o.key||(src&&src.id?src.id+':'+(src.lab||''):'');
 if(tg.id==='opm'&&tg.last)n*=1-ST.opm.lsDR/100;if(tg.id==='undyne'&&tg.last)n*=1-ST.undyne.udDR/100;if(tg.id==='zmart'&&!tg.brk)n*=1-ST.zmart.arDR/100;   /* Serious Mode: damage reduction */
 if(tg.pry>t&&!o.sure&&src&&src.id!==tg.id&&E.hkRiposte){E.hkRiposte(tg,src);return false;}   /* Hollow Knight / Pure Vessel: parry */
 if(!o.noifr&&!o.sure&&t<tg.ifr)return false;tg.ifr=t+tg.ifrd;
 if(tg.id==='stickbug'&&E.sbHit)E.sbHit(tg,src);   /* Stick Bug remembers who attacked him (Splinter Trap) */
 if(tg.id==='warden'&&E.wdHit)E.wdHit(tg,src);   /* Warden: counts hits per enemy until it enrages */
 if(tg.id==='mah'&&src&&src.id){tg.hb=tg.hb||{};tg.hb[src.id]=(tg.hb[src.id]||0)+1;}   /* hits taken per attacker type */
 if(tg.seen&&!tg.ad){if(o.karma)tg.seen.add('st:karma');if(o.wither)tg.seen.add('st:wither');if(o.poison)tg.seen.add('st:poison');}
 const zs=src&&src.zom;   /* Mahoraga never adapts to zombies */
 const adapted=!zs&&tg.ad&&tg.seen&&tg.seen.has(key);if(!zs&&tg.seen&&!tg.ad)tg.seen.add(key);
 if(tg.id==='mah'&&!zs){if(adapted)tg.hy=t+.45;else if(tg.ad)tg.hr=t+.45;}   /* yellow flash = adapted, red = not adapted */   /* Mahoraga remembers what hit him */
 if(tg.arm&&!o.pierce)n*=ST.wither.arMul;
 {const sf=src&&(src.own||src.root||src.owner||src);if(sf&&ST[sf.id]&&ST[sf.id].dmul)n*=ST[sf.id].dmul;if(sf&&sf.id==='zmart'&&sf.brk)n*=ST.zmart.brMul;if(sf&&sf.id==='radiance'&&sf.ph2)n*=ST.radiance.p2Mul;if(sf&&sf.wkN>0&&sf.wkT>t){n*=sf.wkn;sf.wkN--;}}   /* Flowery's Prism Blow: weakened hits */   /* Kaizo Knight: configurable damage multiplier */
 if(tg.pdr&&t<tg.pdr&&ST[tg.id]&&ST[tg.id].pfDR)n*=1-ST[tg.id].pfDR/100;   /* Grimm: damage reduction while puffed up */
 if(tg.id==='soul'&&tg.ym&&ST.soul.yVuln)n*=ST.soul.yVuln;   /* Yellow Soul: optional extra damage taken */
 if(tg.id==='wrought'&&tg.wvul>t)n=Math.min(ST.wrought.wCap,n*ST.wrought.wMul);   /* vulnerable: takes multiplied damage, capped per hit */
 if(ST[tg.id]&&ST[tg.id].dr)n*=1-ST[tg.id].dr/100;if(tg.id==='stickbug'&&tg.sbDR)n*=1-ST.stickbug.dtDR/100;if(tg.jst&&tg.id==='lance')n*=1-ST.lance.jdr/100;if(tg.id==='asriel'&&tg.as2)n*=1-ST.asriel.p2dr/100;   /* Asriel's second phase: heavy damage resistance */   /* innate damage reduction (Knight) */
 if((tg.id==='assbear'||tg.id==='cybear')&&n>0)n=ST[tg.id].flat;   /* bears take a flat amount per hit */
 let kzb=0;if(tg.id==='kaizo'&&!o.tru&&!tg.dying&&ST.kaizo.blkN>0){const K=ST.kaizo;   /* Kaizo Knight block: some hits normally, then the next few at a high damage reduction */
  if(tg.blk>0){kzb=1;n*=1-K.blkDR/100;tg.blk--;tg.bhit=t+.3;E.ring(tg.x,tg.y,tg.r+22,'#cfe0ff',.3);burst(tg.x,tg.y,10,['#fff','#85a2fd'],260,3,0,.4);(E.so='kaizo',E.sfx('kzMetal',1,.92+Math.random()*.16));if(tg.blk<=0){tg.bbrk=t;E.sh=Math.max(E.sh,4);}}
  else{tg.bc=(tg.bc||0)+1;if(tg.bc>=K.blkAfter){tg.bc=0;tg.blk=Math.round(K.blkN);tg.bup=t;E.ring(tg.x,tg.y,tg.r+30,'#85a2fd',.4);}}}
 if(tg.domActive&&ST[tg.id]&&ST[tg.id].domDR)n*=1-ST[tg.id].domDR/100;   /* domain casters take reduced damage instead of being invulnerable */
 if(o.tru)n=n00;   /* true damage (Unlife Redeath): ignores every damage reduction and block */
 n=Math.max(1,Math.round(n));   /* V45.10.6: damage is always a whole number */
 tg.hp-=n;if(tg.zom&&E.zHit)E.zHit(tg,n);if(tg.pl&&E.soulHurt)E.soulHurt(tg);{const ow=src&&(src.own||src.root||src.owner||src);if(ow&&ow.dealt!==undefined)ow.dealt+=n;}   /* damage done this match, shown in the HUD */
 if(adapted){tg.pool+=n;spr('spark',tg.x,tg.y,1.2);}tg.flash=t+.12;if(!o.snd&&!kzb)hitSnd();if(!tg.clone)flt('-'+Math.round(n),'#fff',tg,kzb||(tg.jst&&tg.id==='lance')||(tg.pdr&&t<tg.pdr&&ST[tg.id]&&ST[tg.id].pfDR)||(tg.id==='zmart'&&!tg.brk)||(tg.arm&&!o.pierce));
 if(tg.dummy&&tg.hp<1)tg.hp=1;
 if(o.wither&&E.mv('wither','decay')&&tg.id!=='wither'&&tg.id!=='skel'){tg.wth=t+ST.wfx.dur;tg.wSrc=src&&(src.own||src.root||src.owner||src);}if(o.poison&&E.mv('mutant','poison')){tg.psn=t+ST.pfx.dur;tg.pSrc=src&&(src.own||src.root||src.owner||src);}if(0)tg.wth=0;   /* Withers and Wither Skeletons are immune to the Wither effect */
 if(o.karma&&E.mv('sans','karma')){tg.kSrc=src&&(src.own||src.root||src.owner||src);if(!tg.kr)tg.kt=0;tg.kr=Math.min(ST.sans.krMax,tg.kr+1);tg.krEnd=t+ST.sans.krDur;burst(tg.x,tg.y,12,'#ff00ff',220,4,0,.7);E.ring(tg.x,tg.y,40+tg.kr*6,'#ff00ff',.5);}
 if(o.kb&&src){const a=Math.atan2(tg.y-src.y,tg.x-src.x);tg.vx+=Math.cos(a)*o.kb;tg.vy+=Math.sin(a)*o.kb;}
 if(tg.id==='opm'&&!tg.last&&tg.hp<=1&&E.mv('opm','laststand')){E.opmLS(tg);return true;}if(tg.id==='undyne'&&!tg.last&&tg.hp<=1&&E.mv('undyne','undying')){E.undyneLS(tg);return true;}if(tg.id==='zmart'&&!tg.brk&&tg.hp<=1&&E.mv('zmart','armor')){E.zmBreak(tg);return true;}
 if(E.domCheck&&E.domCheck(tg))return true;   /* Gojo / Sukuna: cannot die before their domain */
 if(tg.hp<=0){die(tg);return true;}
 if(E.onHit)E.onHit(tg);return true;};
E.blast=(src,x,y,r,n,o)=>{r*=E.bk;for(const e of E.foes(src))if(Math.hypot(e.x-x,e.y-y)<r+e.r*.5)E.dmg({x,y,id:src.id,lab:src.lab,own:src.own||src.root||src.owner||src},e,n,o);};
E.addH=h=>{h.bk=E.bk;if(E.bk>1&&h.r>0)h.r*=E.bk;h.t0=t;h.grp=h.grp||new Set();h.tm=h.src?h.src.tm:h.tm;h.life=h.life||3;if(H.length<1600)H.push(h);return h;};
/* ---- spatial grid ---- */
const CS=80,GW=Math.ceil(AR.w/CS)+1,GH=Math.ceil(AR.h/CS)+1,head=new Int32Array(GW*GH),nxt=new Int32Array(4096);
const gx=x=>cl(((x-AR.x)/CS)|0,0,GW-1),gy=y=>cl(((y-AR.y)/CS)|0,0,GH-1);
function grid(){head.fill(-1);const n=Math.min(F.length,4096);for(let i=0;i<n;i++){const f=F[i];if(f.dead)continue;const c=gy(f.y)*GW+gx(f.x);nxt[i]=head[c];head[c]=i;}}
function near(x,y,r,cb){const x0=gx(x-r-40),x1=gx(x+r+40),y0=gy(y-r-40),y1=gy(y+r+40);for(let cy=y0;cy<=y1;cy++)for(let cx=x0;cx<=x1;cx++)for(let j=head[cy*GW+cx];j>=0;j=nxt[j])cb(F[j]);}
/* ---- movement ---- */
function wall(f){let h=0,r=f.r;
 if(f.x<AR.x+r){f.x=AR.x+r;f.vx=Math.abs(f.vx);h=1;}if(f.x>AR.x+AR.w-r){f.x=AR.x+AR.w-r;f.vx=-Math.abs(f.vx);h=1;}
 if(f.y<AR.y+r){f.y=AR.y+r;f.vy=Math.abs(f.vy);h=1;}if(f.y>AR.y+AR.h-r){f.y=AR.y+AR.h-r;f.vy=-Math.abs(f.vy);h=1;}
 if(OB){const C=.70711,rx=f.x-OB.cx,ry=f.y-OB.cy,lx=(rx+ry)*C,ly=(ry-rx)*C,px=cl(lx,-OB.s,OB.s),py=cl(ly,-OB.s,OB.s);let dx=lx-px,dy=ly-py,d=Math.hypot(dx,dy);
  if(d<r){if(d<.001){dx=0;dy=-1;d=1;}const nx=dx/d,ny=dy/d,qx=px+nx*r,qy=py+ny*r,gx=(nx-ny)*C,gy=(nx+ny)*C;f.x=OB.cx+(qx-qy)*C;f.y=OB.cy+(qx+qy)*C;const vn=f.vx*gx+f.vy*gy;if(vn<0){f.vx-=2*vn*gx;f.vy-=2*vn*gy;}h=1;}}

 if(PLUS){const n=voidPush(f,r);if(n){const vn=f.vx*n[0]+f.vy*n[1];if(vn<0){f.vx-=2*vn*n[0];f.vy-=2*vn*n[1];}h=1;}}
 if(h&&f.kb){E.sh=Math.max(E.sh,5);burst(f.x,f.y,12,['#ff3b3b','#ff8a8a','#fff'],300,4,200,.6);E.bump();E.dmg(f.kb.src,f,f.kb.wd,{noifr:1,snd:1});   /* each wall hit hurts */
  if(f.dead||f.dying)f.kb=null;}
 if(h&&f.kb){f.kb.n--;if(f.kb.n<=0){f.kb=null;const s1=Math.hypot(f.vx,f.vy)||1;f.vx*=f.sp/s1;f.vy*=f.sp/s1;E.thud(1);}}
 if(h){if(f.id==='dup'||f.id==='mutant')bounceSnd(f);else if(f.id==='orbislam'||f.id==='speedy')slamSnd(f);else wallSnd();if(isF(f)&&E.onBounce)E.onBounce(f);if(f.clone){const j=(rnd()-.5)*.14,c=Math.cos(j),s=Math.sin(j),ux=f.vx*c-f.vy*s,uy=f.vx*s+f.vy*c;f.vx=ux;f.vy=uy;}}}
function move(f,dt){
 if(f.tw){let k=(t-f.tw.t0)/f.tw.d;if(k>=1){f.x=f.tw.x1;f.y=f.tw.y1;f.tw=null;}else{k*=k;f.x=f.tw.x0+(f.tw.x1-f.tw.x0)*k;f.y=f.tw.y0+(f.tw.y1-f.tw.y0)*k;}return;}
 if(f.jst){const ox=f.vx,oy=f.vy;f.x+=f.vx*dt;f.y+=f.vy*dt;wall(f);if(f.vx*ox<0||f.vy*oy<0)f.jwall=1;return;}   /* V40: Lance joust: straight lunge until a wall */
 if(f.kb&&(!f.minion||f.zom||f.id==='tball')){const s0=Math.hypot(f.vx,f.vy)||1;f.vx*=f.kb.v/s0;f.vy*=f.kb.v/s0;f.x+=f.vx*dt;f.y+=f.vy*dt;wall(f);return;}   /* Stick launch: constant speed until the wall count runs out */
 if(f.frz>t||f.minion)return;
 if((f.id==='plasmidia'||f.id==='radiance')&&!f.kb){f.vx=f.vy=0;return;}   /* V45.10: Plasmidia and the Radiance hold still between attacks */
 if(f.pl&&E.soulIn){const [ix,iy,v]=E.soulIn(f),k=Math.exp(-dt*7);f.vx*=k;f.vy*=k;const kx=f.vx,ky=f.vy;f.x+=(kx+ix*v)*dt;f.y+=(ky+iy*v)*dt;wall(f);f.vx=kx;f.vy=ky;return;}   /* SOUL: moved by the player */
 if(f.sp>0&&!(Math.hypot(f.vx,f.vy)>1)){const a0=rnd()*6.2832;f.vx=Math.cos(a0)*f.sp;f.vy=Math.sin(a0)*f.sp;}   /* never get stuck at zero velocity after a dead-on collision */
 if(f.home&&f.tgt&&!f.tgt.dead){let d=Math.atan2(f.tgt.y-f.y,f.tgt.x-f.x)-Math.atan2(f.vy,f.vx);d=Math.atan2(Math.sin(d),Math.cos(d));const m=f.home*dt,rot=Math.max(-m,Math.min(m,d)),c=Math.cos(rot),s2=Math.sin(rot),ux=f.vx*c-f.vy*s2,uy=f.vx*s2+f.vy*c;f.vx=ux;f.vy=uy;}
 const sp=Math.hypot(f.vx,f.vy)||1,ns=sp+(f.sp-sp)*Math.min(1,dt*6);f.vx*=ns/sp;f.vy*=ns/sp;f.x+=f.vx*dt;f.y+=f.vy*dt;wall(f);}
function stMah(f,n,key){if(f.id!=='mah')return;if(f.ad&&f.seen&&f.seen.has(key)){f.pool+=n;f.hy=t+.3;}else if(f.ad)f.hr=t+.3;}   /* status ticks: adapted ones are regenerated */
function status(f,dt){
 if(f.id==='mah'&&f.ad&&f.hp>0&&f.hp<f.mx)f.hp=Math.min(f.mx,f.hp+(LONG?ST.mah.nregL:ST.mah.nreg)*dt);   /* slow natural regeneration while adapted */
 if(f.kr){if(t>f.krEnd)f.kr=0;else if(f.hp>1){const iv=ST.sans.krInt/(1+ST.sans.krStack*(f.kr-1));f.kt+=dt;if(f.kt>=iv){f.kt-=iv;f.hp=Math.max(1,f.hp-ST.sans.krTick);if(E.soulTint)E.soulTint(f,'#ff3bd4');if(E.domCheck)E.domCheck(f);if(f.kSrc&&f.kSrc.dealt!==undefined)f.kSrc.dealt+=ST.sans.krTick;stMah(f,ST.sans.krTick,'st:karma');tickSnd();if(f.id==='opm'&&f.hp<=1)f.last=1;}}}
 if(f.wth>t&&!f.dying){f.wk+=dt;if(f.wk>=ST.wfx.int){f.wk-=ST.wfx.int;if(!(f.clone||f.minion)||ST.wfx.minions){tickSnd();if(f.last)return;f.hp-=ST.wfx.tick;if(E.soulTint)E.soulTint(f,'#9a9aa8');if(E.domCheck)E.domCheck(f);if(f.wSrc&&f.wSrc.dealt!==undefined)f.wSrc.dealt+=ST.wfx.tick;stMah(f,ST.wfx.tick,'st:wither');if(!f.clone)flt('-'+ST.wfx.tick,'#cfcfd8',f);if(f.id==='opm'&&f.hp<=1){f.hp=1;f.last=1;}else if(f.hp<=0){die(f);return;}}}}
 if(f.psn>t&&!f.dying){f.pk+=dt;if(f.pk>=ST.pfx.int){f.pk-=ST.pfx.int;if(!(f.clone||f.minion)||ST.pfx.minions){tickSnd();if(f.last)return;f.hp-=ST.pfx.tick;if(E.soulTint)E.soulTint(f,'#6bff7a');if(E.domCheck)E.domCheck(f);if(f.pSrc&&f.pSrc.dealt!==undefined)f.pSrc.dealt+=ST.pfx.tick;stMah(f,ST.pfx.tick,'st:poison');if(!f.clone)flt('-'+ST.pfx.tick,'#6bff7a',f);if(f.id==='opm'&&f.hp<=1){f.hp=1;f.last=1;}else if(f.hp<=0){die(f);return;}}}}   /* Poison (Mutant) */
 if(f.mut&&f.mut.regen&&f.hp>0&&f.hp<f.mx)f.hp=Math.min(f.mx,f.hp+ST.mutant.regen*dt);   /* Regen mutation */
 if(f.pool>0){const h=Math.min(f.pool,ST.mah.regen*dt);f.hp=Math.min(f.mx,f.hp+h);f.pool-=h;}   /* Mahoraga regains damage from attacks he adapted to */
 f.wa+=(f.wtg-f.wa)*Math.min(1,dt*14);
 if(!f.clone&&t>=f.tt){f.tt=t+.3;f.tgt=(f.lock&&!f.lock.dead&&!f.lock.dying)?f.lock:E.nearest(f,E.tgts(f));}
 if(f.minion&&!f.noai&&f.id!=='anchor'&&f.id!=='crystal'&&f.id!=='golem'&&!f.al&&!f.zom){const tg=f.tgt;if(tg&&!tg.dead&&f.frz<=t){const dx=tg.x-f.x,dy=tg.y-f.y,d=Math.hypot(dx,dy)||1;f.sa=Math.atan2(dy,dx);f.x+=dx/d*150*dt;f.y+=dy/d*150*dt;f.x=cl(f.x,AR.x+f.r,AR.x+AR.w-f.r);f.y=cl(f.y,AR.y+f.r,AR.y+AR.h-f.r);if(PLUS){const q=E.fit(f.x,f.y,f.r);f.x=q[0];f.y=q[1];}
  if(d<f.r+tg.r+8&&t>=f.at){f.at=t+ST.skel.cd;f.sw=t;E.dmg(f,tg,ST.skel.sword,{wither:1});burst(tg.x,tg.y,5,['#555','#fff'],200,3,0,.4);E.thud();}}}
}
function begin(f){if(f.id==='soul'||f.id==='psoul')return;const en=f.id==='warden'&&E.wdEn?E.wdEn(f):E.tgts(f);if(!en.length)return;const tg=f.lock&&!f.lock.dead&&!f.lock.dying&&en.includes(f.lock)?f.lock:E.nearest(f,en),sq=E.seq(f);if(!sq.length){f.next=t+1;return;}const a=sq[f.qi%sq.length];f.qi++;
 f.lab=a[0];f.n0=t;f.atkN++;const ad=f.id==='mah'&&f.ad;f.frz=t+(ad?a[2]*.4:a[2]);const gap=ad?ST.mah.adGap:(f.id==='warden'&&f.rage?ST.warden.rgap||ST.warden.rgGap:ST[f.id].gap);f.next=t+(ad?Math.max(gap,a[2]*.5):Math.max(gap,a[2]+.4))*(f.domActive&&ST[f.id].domCd?ST[f.id].domCd:1);E.bk=bsOf(f);a[1](f,tg);E.bk=1;}   /* adapted Mahoraga: faster cooldowns */
const tintC=(c,to,k)=>c.map((v,i)=>Math.round(v+(to[i]-v)*k));
function mutate(c,p){const S=ST.mutant,u=(a,b)=>a+(b-a)*rnd(),hm=u(S.hpMin,S.hpMax);   /* each Mutant clone: random health, damage and size relative to its parent, and maybe a mutation */
 c.mx=p.mx*hm;c.hp=p.hp*hm;c.dm=p.dm*u(S.dmgMin,S.dmgMax);c.r=Math.max(7,Math.min(46,Math.round(p.r*u(S.szMin,S.szMax))));
 const m=c.mut={leech:E.mv('mutant','leech')&&rnd()<S.pLeech,regen:E.mv('mutant','regen')&&rnd()<S.pRegen,poison:E.mv('mutant','poison')&&rnd()<S.pPoison};
 let a=[38,197,56],b=[49,154,66];
 if(m.leech){a=tintC(a,[255,70,70],.28);b=tintC(b,[255,70,70],.28);}
 if(m.regen){a=tintC(a,[255,225,60],.32);b=tintC(b,[255,225,60],.32);}
 if(m.poison){a=tintC(a,[0,0,0],.38);b=tintC(b,[0,0,0],.38);}
 c.cf='rgb('+a+')';c.cl='rgb('+b+')';c.mp=t+.7;burst(c.x,c.y,14,['#3dff5a','#26c538'],240,4,0,.6);}   /* green pulse whenever a clone mutates */
const lsb=k=>{try{return localStorage.getItem(k)!=='0';}catch(e){return true;}};
E.noHp=f=>(TMR&&f.id!=='tball'&&lsb('ballfights.hideHpTimer'))||(EGG&&lsb('ballfights.hideHpEgg'));   /* V34.10: settings, both on by default */
const MASS=f=>f.id==='speedy'?.005:f.id==='tball'?4:1;
function dupHit(a,b){if(isF(a)){if(E.fHit)E.fHit(a,b);return;}if(a.id==='dup'){E.dmg(a,b,ST.dup.contact);return;}if(a.id!=='mutant')return;const S=ST.mutant,m=a.mut||{},n=S.contact*a.dm;
 const ok=E.dmg(a,b,n,m.poison?{poison:1}:undefined);if(ok&&m.leech&&!a.dead)a.hp=Math.min(a.mx,a.hp+n*S.leech);}   /* Leech heals the clone by a share of the damage it dealt */
function cloneAll(id){id=id||'dup';let made=0;E.cloned=1;for(const q of OR)if(q.id===id&&!q.dead)q.atkN++;let cnt=0;for(const f of F)if(f.id===id&&!f.dead)cnt++;const n=F.length,cap=ST[id].cap;
 for(let i=0;i<n;i++){const p=F[i];if(p.id!==id||p.dead)continue;
  for(let k=0;k<ST[id].per&&cnt<cap;k++){cnt++;const c=mkF(id,p.tm,p.ring,p.x,p.y,0),a=Math.atan2(p.vy,p.vx),j1=p.orig?0:(rnd()-.5)*.35,j2=(rnd()-.5)*.35;
   c.hp=p.hp;c.mx=p.mx;c.clone=1;c.bk=childPitch(p);c.root=p.orig?p:p.root;if(id==='mutant'){mutate(c,p);if(c.mut.leech||c.mut.regen||c.mut.poison){c.clone=0;c.orig=1;c.var=1;c.root=null;}}   /* a mutated variant becomes an original of its own (targetable, with its own clones) */p.vx=Math.cos(a+.9+j1)*p.sp;p.vy=Math.sin(a+.9+j1)*p.sp;c.vx=Math.cos(a-.9+j2)*c.sp;c.vy=Math.sin(a-.9+j2)*c.sp;p.born=c.born=t;F.push(c);made++;}
  if(i<24){E.ring(p.x,p.y,40,id==='mutant'?'#26c538':'#ff00ff',.35);spr('dust',p.x,p.y,1);}}
 if(made)(E.so=id,snd('dupFlesh'));}   /* V46.1: only when something actually split (not after death, not at the clone cap) */
E.mv=(c,id)=>moveOn(c,id,E.MV);
E.cancelAtk=f=>{f.gen++;f.frz=0;f.chg=0;f.hid=0;f.pulse=0;f.stk=null;f.sw=null;};   /* knocked out of whatever it was doing */
E.SINGLE=new Set(['sword','ssword','axe','lance','dagger','sdagger','scepter','flail','xbow','speedy','orbislam']);   /* characters with one way of attacking: Mahoraga counts hits from them instead of attacks */
E.madReq=f=>{const os=OR.filter(o=>o!==f&&!o.dead&&!o.bench);if(os.length<=1)return os;const rest=os.filter(o=>!E.SINGLE.has(o.id)&&!isDup(o));return rest.length?rest:os;};   /* Sword and Duplicator hit counts only matter in a 1v1 */
E.mcnt=(f,o)=>{const m=ST.mah,h=f.hb||{};if(E.SINGLE.has(o.id))return[h[o.id]||0,m.adSwHit];if(isDup(o))return[h[o.id]||0,m.adDupHit];return[o.atkN-((f.mb&&f.mb.get(o))||0),LONG?m.adAtkL:m.adAtk];};   /* [progress, needed] for one opponent */
E.mrd=(f,o)=>{const c=E.mcnt(f,o);return c[0]>=c[1];};   /* has this opponent done enough to be adapted to? */
function drawPk(k){g.save();g.translate(k.x,k.y);g.fillStyle='#19e619';g.fillRect(-22,-22,44,44);g.lineWidth=3;g.strokeStyle='#000';g.strokeRect(-22,-22,44,44);g.restore();txt('+'+k.v,k.x,k.y+1,10,'#000','center');}
function pickups(){if((!LONG&&!ZOM)||PV)return;
 if(ZOM){if(E.zPk)E.zPk();}
 else if(BOSS){if(t>=pkNext){pkNext+=ST.match.pkBInt;for(const [px,py] of [[AR.x+60,AR.y+60],[AR.x+AR.w-60,AR.y+60],[AR.x+60,AR.y+AR.h-60],[AR.x+AR.w-60,AR.y+AR.h-60]])if(!PK.some(k=>k.x===px&&k.y===py))PK.push({x:px,y:py,v:ST.match.pkB});}}
 else if(PLUS){if(t>=pkNext){pkNext+=Math.max(.5,ST.match.pkPInt);const N=Math.max(0,Math.round(ST.match.pkP)),arm=PHT*2-120;   /* pickups per end of the plus, spread across the end of each arm */
  for(const [ax,ay,vert] of [[PCX,AR.y+60,0],[PCX,AR.y+AR.h-60,0],[AR.x+60,PCY,1],[AR.x+AR.w-60,PCY,1]])for(let i=0;i<N;i++){const o=N>1?(i/(N-1)-.5)*arm:0,px=vert?ax:ax+o,py=vert?ay+o:ay;if(!PK.some(k=>Math.abs(k.x-px)<30&&Math.abs(k.y-py)<30))PK.push({x:px,y:py,v:ST.match.pk});}}}
 else if(t>=pkNext){pkNext+=ST.match.pkInt;for(let i=0;i<30;i++){const x=AR.x+60+rnd()*(AR.w-120),y=AR.y+60+rnd()*(AR.h-120),dx=x-OB.cx,dy=y-OB.cy;if(Math.abs(dx+dy)*.7071>OB.s+40||Math.abs(dy-dx)*.7071>OB.s+40){PK.push({x,y,v:ST.match.pk});break;}}}
 for(let i=PK.length-1;i>=0;i--){const k=PK[i];for(const f of F){if(f.dead||f.clone||f.minion||f.last)continue;if(Math.abs(f.x-k.x)<f.r+22&&Math.abs(f.y-k.y)<f.r+22&&Math.hypot(f.x-cl(f.x,k.x-22,k.x+22),f.y-cl(f.y,k.y-22,k.y+22))<f.r){f.hp=Math.min(f.mx,f.hp+k.v);if(f.pl&&E.soulHeal)E.soulHeal(f);flt('+'+k.v,'#19e619',f);spr('spark',k.x,k.y,1.5);burst(k.x,k.y,12,['#19e619','#fff'],260,4,0,.6);PK.splice(i,1);break;}}}}
function t1Deploy(){for(const k in E.BN){const bn=E.BN[k];if(!bn.length)continue;const cur=E.act[k];if(cur&&!cur.dead&&!cur.clone)continue;if(cur&&cur.dead){if(cur.deadT===undefined)cur.deadT=t;if(t-cur.deadT<.8)continue;}
  const n=bn.shift(),foes=F.filter(o=>!o.dead&&o.tm!==n.tm&&!o.minion);let best=n.spot,bd=-1;for(let i=0;i<16;i++){const a=i*6.2832/16,px=AR.x+AR.w/2+Math.cos(a)*AR.w*.34,py=AR.y+AR.h/2+Math.sin(a)*AR.h*.34,d=foes.length?Math.min(...foes.map(o=>Math.hypot(o.x-px,o.y-py))):0;if(d>bd){bd=d;best=[px,py];}}
  n.x=best[0];n.y=best[1];n.bench=0;if(n.id==='mah'){n.mb=new Map();n.hb={};for(const o of F)if(o!==n&&!o.dead&&!o.bench)n.mb.set(o,o.atkN||0);}for(const m of F)if(m.id==='mah'&&m.mb&&m!==n)m.mb.set(n,n.atkN||0);   /* Mahoraga only counts moves made after he (or the fighter) steps in */
  n.frz=t+.5;n.next=t+1.2;n.flash=t+.4;F.push(n);E.act[k]=n;E.ring(n.x,n.y,70,n.ring,.4);E.spr('poof',n.x,n.y,1.6);E.bk=bsOf(n);if(E.onSpawn)E.onSpawn(n);E.bk=1;}}
function winCheck(){if(T1)t1Deploy();
 if(TMR){const b=E.tball&&E.tball();if(b&&b.dead&&!over){over=t;E.tdone=t;win={label:'TIME '+t.toFixed(1)+'s',col:'#ffffff'};if(E.tmEnd)E.tmEnd(t);}return;}
 if(EGG){if((E.egKilled||0)>=ST.egg.egGoal&&!over){over=t;E.tdone=t;win={label:'TIME '+t.toFixed(1)+'s',col:'#DED8C2'};if(E.egEnd)E.egEnd(t);}return;}
 if(ZOM){if(!over&&!F.some(f=>!f.dead&&!f.minion)){over=t;win={label:'WAVE '+(E.zw||0),col:'#2fd14a'};if(E.zEnd)E.zEnd();}return;}
 const al=new Set();for(const f of F)if(!f.dead&&!f.minion)al.add(f.tm);if(T1)for(const k in E.BN)if(E.BN[k].length)al.add(+k);
 const nm=f=>BOSS?(f.tm===0?'THE BOSS':'THE PARTY'):(FFAM?f.name.toUpperCase():TEAMS[f.tm].n.toUpperCase()+' TEAM');
 if(al.size===0){over=t;win={label:'DRAW',col:'#ffffff'};return;}
 if(al.size===1){const w=F.find(f=>!f.dead&&!f.minion&&!f.dying);if(!w)return;   /* a Wither still charging its Death Detonation can still draw the match */
  /* V52.5: every enemy ally (summon) must be defeated before the win; safety cut-off after 25s so an unkillable summon can never stall a match */
  if(F.some(m=>m.minion&&!m.dead&&!m.dying&&m.owner&&m.tm!==w.tm&&!m.untg&&!m.egg&&m.id!=='anchor'&&m.id!=='crystal'&&m.id!=='stotem'&&m.id!=='tball'&&m.id!=='zombie')){if(!E.alT)E.alT=t;if(t-E.alT<25)return;}
  over=t;win={label:nm(w),col:w.ring};return;}
 if(t>=CLIP()){const sc={};for(const f of F)if(!f.dead&&!f.minion)sc[f.tm]=(sc[f.tm]||0)+f.hp;
  const s=Object.entries(sc).sort((a,b)=>b[1]-a[1]);over=t;const w=F.find(f=>!f.dead&&!f.minion&&f.tm==s[0][0]);
  win=s.length>1&&s[0][1]===s[1][1]?{label:'DRAW',col:'#ffffff'}:{label:'TIME UP: '+nm(w),col:w.ring};}}
const PVOV='ballfights.pv.v1';
function applyPvOv(){try{const o=JSON.parse(localStorage.getItem(PVOV)||'{}')[PV.ch];if(o&&ST[PV.ch])Object.assign(ST[PV.ch],o);}catch(e){}}
function pvStep(){const h=OR[0],d=F.find(f=>f.dummy);
 if(PV.ch==='sword'||PV.ch==='ssword'||PV.ch==='axe'||PV.ch==='lance'||(PV.ch==='dagger'||PV.ch==='sdagger'||PV.ch==='scepter'||PV.ch==='flail')||PV.ch==='xbow'||PV.ch==='stick'||h.dead)return;   /* weapon previews simply keep fighting; only Restart resets */
 if(pv.ph===0&&t>=pv.t0){pv.ph=1;pv.at=t;const mi=(MOVES[PV.ch]||[]).find(m=>m.id===PV.mv)||{},im=E.IMPL[PV.ch]&&E.IMPL[PV.ch][PV.mv],w=mi.when||'';
  if(/armor/.test(w))h.arm=1;if(/serious mode|undying phase/i.test(w))h.last=1;if(/plating broken/i.test(w)){h.brk=1;h.rage=1;}if(/adapting/.test(w)){h.ad=t;h.adDone=1;}if(mi.needAtk)h.atkN=mi.needAtk;
  const lowHp=/below (\d+)%/i.exec(w),pvDeath=PV.ch+':'+PV.mv;
  if(lowHp&&!/domain/i.test(w)&&PV.mv!=='domain')h.hp=Math.min(h.hp,h.mx*(+lowHp[1]/100)*.9);else if(/below half/i.test(w))h.hp=Math.min(h.hp,h.mx*.45);   /* moves that only unlock at low health */
  if(pvDeath==='asriel:final'){h.pvk=1;h.pvmx=h.mx;h.as2=1;h.rage=1;h.mx=ST.asriel.p2hp;h.hp=1;h.deathDone=0;pv.dur=ST.asriel.fbT+2;E.die(h);}else if(pvDeath==='flowery:omega'){h.pvk=1;h.deathDone=0;h.hp=1;pv.dur=16;E.die(h);}else
  if(PV.mv==='desp'){if(LONG&&d){d.x=AR.x+AR.w/2+300;d.y=AR.y+AR.h/2;}h.deathDone=0;h.pvd=1;h.hp=1;E.dom=null;E.domCdEnd=0;pv.dur=E.kdTotal()+ST.kaizo.domExp+1.5;E.die(h);}else if(PV.mv==='death'){E.die(h);pv.dur=ST.wither.ddT+1;}else if(im){pv.dur=im[1](ST[PV.ch]);h.lab=mi.name;h.frz=t+pv.dur;E.bk=bsOf(h);im[0](h,d);E.bk=1;}}
 else if(pv.ph===1&&t>pv.at+pv.dur+.4&&!E.dom&&((H.length===0&&Q.length===0)||t>pv.at+pv.dur+9)){pv.ph=0;pv.t0=t+1.2;E.ts=1;}   /* it just keeps repeating the move */
}
/* Reduced effects: on by hand, or automatically while at least N fighters are alive (0 = never) */
E.rfxCfg=()=>{let m='0',n=8;try{m=localStorage.getItem('ballfights.rfx')||'0';const v=localStorage.getItem('ballfights.rfxAt');if(v!==null&&v!=='')n=Math.max(0,Math.round(+v)||0);}catch(e){}return{manual:m==='1',at:n};};
let rfxC=null,rfxN=0;
function step(dt){if(!rfxC||(rfxN++%60)===0)rfxC=E.rfxCfg();{let n=0;if(rfxC.at>0)for(const f of F)if(!f.dead&&!f.hid)n++;E.rfx=rfxC.manual||(rfxC.at>0&&n>=rfxC.at);}if(E.rfx&&E.sh>4)E.sh=4;
 t+=dt;E.t=t;E.bk=1;E.sp=null;   /* E.sp = where the current sound comes from (Focus Mode volume) */
 for(const e of Q)if(!e.d&&t>=e.t){if(e.o&&e.o.domHold){e.t+=dt;continue;}e.d=1;E.sp=e.o||null;e.f();}   /* time is stopped for fighters held by a domain */prune(Q,e=>!e.d);
 if(!over)for(const id of ['dup','mutant'])if(OR.some(o=>o.id===id)&&t>=dupTs[id]){dupTs[id]+=ST[id].int;if(E.mv(id,'split'))cloneAll(id);}
 for(const f of F){if(f.dead||f.domHold)continue;E.sp=f;status(f,dt);if(f.dead)continue;move(f,dt);
  if(!over&&!f.minion&&!isDup(f)&&f.id!=='xbow'&&f.id!=='lance'&&t>=f.next&&f.frz<=t&&!f.tw&&!f.kb)begin(f);}
 E.sp=null;E.tick&&E.tick(dt);E.sp=null;
 grid();pickups();
 for(const f of OR)if(f.id==='mah'&&!f.dead&&!f.bench&&!f.ad&&!f.adDone&&t>1&&!PV&&E.mv('mah','adapt')){if(ZOM){if((E.zw||0)>=10)E.adapt(f);}else if(TMR||EGG){if((f.atkN||0)>=ST.mah.adAtk)E.adapt(f);}else{const rq=E.madReq(f);if(rq.length&&rq.every(o=>E.mrd(f,o)))E.adapt(f);}}   /* zombies: he adapts at wave 10 */
 for(let i=0;i<F.length&&i<4096;i++){const a=F[i];if(a.dead||a.hid||a.domOut)continue;const cx=gx(a.x),cy=gy(a.y);
  for(let y=Math.max(0,cy-1);y<=Math.min(GH-1,cy+1);y++)for(let x=Math.max(0,cx-1);x<=Math.min(GW-1,cx+1);x++)for(let j=head[y*GW+x];j>=0;j=nxt[j]){
   if(j<=i)continue;const b=F[j];if(b.dead||b.hid||b.domOut||a.jst||b.jst||a.gPass||b.gPass)continue;   /* a jousting Lance passes through everyone */if((a.clone||a.var)&&(b.clone||b.var)&&(t-a.born<.4||t-b.born<.4))continue;
   const dx=b.x-a.x,dy=b.y-a.y,m=a.r+b.r,r2=dx*dx+dy*dy;if(r2>=m*m)continue;
   const d=Math.sqrt(r2)||.01,nx=dx/d,ny=dy/d,ov=(m-d)/2,za=(a.domHold&&E.dom&&E.dom.kind==='gojo')||(a.id==='calamitas'&&a.bh),zb=(b.domHold&&E.dom&&E.dom.kind==='gojo')||(b.id==='calamitas'&&b.bh);   /* Gojo's domain: frozen fighters (and clones) are never pushed around */
   if(za&&zb){if(a.tm!==b.tm){dupHit(a,b);dupHit(b,a);}continue;}
   const wa=MASS(a),wb=MASS(b),ma=(za?0:zb?2:1)*2*wb/(wa+wb),mb=(zb?0:za?2:1)*2*wa/(wa+wb);a.x-=nx*ov*ma;a.y-=ny*ov*ma;b.x+=nx*ov*mb;b.y+=ny*ov*mb;   /* V34.10: Speedy is very light, the Timer ball heavy */
   const p=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(p>0){const ia=2*wb/(wa+wb)*p,ib=2*wa/(wa+wb)*p;if(!za){a.vx-=ia*nx;a.vy-=ia*ny;}if(!zb){b.vx+=ib*nx;b.vy+=ib*ny;}E.sp=a;if(a.id==='orbislam'||a.id==='speedy'||b.id==='orbislam'||b.id==='speedy')slamSnd(a.id==='orbislam'||a.id==='speedy'?a:b);else hitSnd();E.sp=null;}
   if(a.tm!==b.tm){dupHit(a,b);dupHit(b,a);}}}
 if(F.length<=80)for(let it=0;it<3;it++){let mv=0;   /* V52.6: anti-clipping relaxation, so dashes, teleports and wall clamps never leave two balls overlapping */
  for(let i=0;i<F.length;i++){const a=F[i];if(a.dead||a.hid||a.domOut||a.jst||a.gPass)continue;for(let j=i+1;j<F.length;j++){const b=F[j];if(b.dead||b.hid||b.domOut||b.jst||b.gPass)continue;if((a.clone||a.var)&&(b.clone||b.var)&&(t-a.born<.4||t-b.born<.4))continue;
   const dx=b.x-a.x,dy=b.y-a.y,m=a.r+b.r-.5;if(Math.abs(dx)>=m||Math.abs(dy)>=m)continue;const r2=dx*dx+dy*dy;if(r2>=m*m)continue;
   const za=(a.domHold&&E.dom&&E.dom.kind==='gojo')||(a.id==='calamitas'&&a.bh),zb=(b.domHold&&E.dom&&E.dom.kind==='gojo')||(b.id==='calamitas'&&b.bh);if(za&&zb)continue;
   const d=Math.sqrt(r2)||.01,nx=dx/d,ny=dy/d,ov=m-d,wa=MASS(a),wb=MASS(b),ma=za?0:zb?1:wb/(wa+wb),mb=zb?0:za?1:wa/(wa+wb);a.x-=nx*ov*ma;a.y-=ny*ov*ma;b.x+=nx*ov*mb;b.y+=ny*ov*mb;mv=1;}}
  if(!mv)break;for(const f of F)if(!f.dead&&!f.hid&&!f.domOut&&!f.noClamp&&isFinite(f.x)&&isFinite(f.y)){const q=E.fit(f.x,f.y,f.r);f.x=q[0];f.y=q[1];}}
 for(const f of F)if(!f.dead&&!f.hid&&!f.domOut&&!f.noClamp&&isFinite(f.x)&&isFinite(f.y)){const q=E.fit(f.x,f.y,f.r);if(q[0]!==f.x||q[1]!==f.y){f.x=q[0];f.y=q[1];}}   /* V33.1: nobody is ever left outside the arena after a dash, shove or collision */
 if(PLUS)for(const f of F)if(!f.dead&&!f.hid&&!f.domOut)voidPush(f,f.r);   /* plus arena: nobody is left inside a corner notch (collisions can shove frozen balls into one) */
 for(const h of H){if(E.domFrozenH&&E.domFrozenH(h))continue;E.sp=isFinite(h.x)?h:(h.src||null);E.bk=h.bk||1;let ns=1;if(!h.upd){const sp=Math.hypot(h.vx,h.vy);ns=Math.max(1,Math.min(14,Math.ceil(sp*dt/24)));}   /* fast hazards move in sub-steps so they cannot skip over targets */
  for(let q=0;q<ns&&h.life>0;q++){if(h.upd){E.hu=h;h.upd(h,dt);E.hu=null;}else{h.x+=h.vx*dt/ns;h.y+=h.vy*dt/ns;}
   if(h.r>0&&!h.off&&h.life>0)near(h.x,h.y,h.r,e=>{if(e.dead||e.hid||e.tm===h.tm||h.grp.has(e)||h.life<=0)return;if(Math.hypot(e.x-h.x,e.y-h.y)<e.r+h.r){h.grp.add(e);E.hh=h;h.ok=E.dmg(h.src,e,h.dmg,h.o);E.hh=null;if(h.hit)h.hit(h,e);if(h.die)h.life=0;}});}
  h.life-=dt;}
 E.bk=1;E.sp=null;
 if(E.domStep)E.domStep(dt);
 prune(H,h=>h.life>0);prune(F,f=>!f.dead||(f.orig&&!f.var));
 for(const f of FX)if(f.vx!==undefined){f.x+=f.vx*dt;f.y+=f.vy*dt;}
 prune(FX,f=>t-f.t<f.dur);for(const p of PT){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.vx*=.995;}prune(PT,p=>t-p.t<p.l);
 E.sh*=Math.pow(.02,dt);
 if(PV)pvStep();else if(!over)winCheck();else if(t>over+2.5)ended=true;
}
/* ---- drawing ---- */
const txt=E.txt=(s,x,y,sz,col,al,st)=>{g.font=sz+'px '+FONT;g.textAlign=al||'left';g.textBaseline='middle';if(st){g.lineWidth=Math.max(3,sz/3);g.strokeStyle=st;g.lineJoin='round';g.strokeText(s,x,y);}g.fillStyle=col;g.fillText(s,x,y);};
const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();};
function drawFx(f){const k=(t-f.t)/f.dur,a=Math.max(0,1-k);if(k<0)return;g.globalAlpha=a;
 if(f.k==='ring'){g.lineWidth=5;g.strokeStyle=f.c;g.beginPath();g.arc(f.x,f.y,f.r*(.2+.8*k),0,7);g.stroke();}
 else if(f.k==='line'){g.lineCap='round';g.lineWidth=f.w;g.strokeStyle=f.c;g.beginPath();g.moveTo(f.x1,f.y1);g.lineTo(f.x2,f.y2);g.stroke();}
 else if(f.k==='ghost'){g.globalAlpha=a*.55;g.fillStyle=f.c;g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fill();}
 else if(f.k==='txt')txt(f.s,f.x,f.y-k*30,f.sz||12,f.c,'center','#000');
 else if(f.draw)f.draw(g,k,a,f);
 g.globalAlpha=1;}
function drawSpr(f){const s=SPRITES[f.n],ms=(t-f.t)*1000;let i=0,a=0;while(i<s.d.length-1&&a+s.d[i]<=ms){a+=s.d[i];i++;}
 g.save();g.translate(f.x,f.y);g.rotate(f.r);g.scale(f.sc,f.sc);g.drawImage(IM[f.n],(i%s.cols)*s.cw,((i/s.cols)|0)*s.ch,s.cw,s.ch,-s.pv[0],-s.pv[1],s.cw,s.ch);g.restore();}
function drawClones(){const gr={};for(const f of F)if(f.clone&&!f.dead&&!isF(f)){const k=f.ring+'|'+(f.cf||'#ff00ff')+'|'+(f.cl||'#000');(gr[k]=gr[k]||[]).push(f);}
 for(const key in gr){const l=gr[key],[c,cf,cl2]=key.split('|');g.fillStyle=cf;g.beginPath();for(const d of l){if(t<d.flash)continue;g.moveTo(d.x+d.r,d.y);g.arc(d.x,d.y,d.r,0,7);}g.fill();g.lineWidth=3;g.strokeStyle=cl2;g.stroke();
  g.fillStyle='#fff';g.beginPath();for(const d of l){if(t>=d.flash)continue;g.moveTo(d.x+d.r,d.y);g.arc(d.x,d.y,d.r,0,7);}g.fill();
  if(!FFAM){g.strokeStyle=c;g.lineWidth=3;g.beginPath();for(const d of l){g.moveTo(d.x+d.r+4,d.y);g.arc(d.x,d.y,d.r+4,0,7);}g.stroke();}
  if(F.length<=70){for(const d of l){if(E.noHp(d))continue;const nc=E.numCol(d);txt(String(Math.ceil(d.hp)),d.x,d.y+1,8,nc?nc[0]:'#000','center',nc?nc[1]:0);}}}}
function drawF(f){if(f.dead||f.clone||f.hid)return;
 if(!FFAM&&f.id!=='soul'&&f.id!=='psoul'){g.save();g.beginPath();g.arc(f.x,f.y,f.r+6,0,7);g.lineWidth=4;g.strokeStyle=f.ring;g.stroke();g.restore();}   /* team ring (team mode only) */
 E.look[f.id](f);
 if(f.kb)txt('FLYING '+f.kb.n,f.x,f.y-f.r-14,9,'#ff4a4a','center','#000');
 if(!f.minion&&!f.var&&!f.bDorm&&!f.jhd&&!(E.gmsDom&&E.gmsDom()))txt(f.name.toUpperCase()+(f.id==='sans'?'  D'+f.dodges:''),f.x,f.y+f.r+16,8,'#fff','center','#000');
 if(f.id==='soul'||f.id==='psoul'){const w=Math.max(30,f.r*2.4),x=f.x-w/2,y=f.y+f.r+24,q=cl(f.hp/f.mx,0,1);g.save();g.fillStyle='#000';g.fillRect(x-2,y-2,w+4,9);g.fillStyle=f.id==='psoul'?'#2e2e36':'#c0001a';g.fillRect(x,y,w,5);g.fillStyle=f.id==='psoul'?'#e4e4ee':'#ffe600';g.fillRect(x,y,w*q,5);if(f.pOn){const pq=cl(1-(f.pN-t)/f.pL,0,1);g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x,y+7,w,2);g.fillStyle='#fff';g.fillRect(x,y+7,w*pq,2);}g.restore();}   /* the Soul's little health bar */
}
let HOVF=null;const HUDR=[];E.hudr=HUDR;E.focusOn=()=>!!FOC;   /* clickable cooldown bars (Focus Mode) */
const fmtDmg=v=>v<1000?String(Math.round(v)):(v<10000?(v/1000).toFixed(1).replace(/\.0$/,''):Math.round(v/1000))+'K';
const hudDark=f=>{const c=/^#([0-9a-f]{6})$/i.exec(f.fill||'');if(!c)return false;const n=parseInt(c[1],16);return(.299*(n>>16)+.587*((n>>8)&255)+.114*(n&255))<60;};
function hud(one){const hc=f=>f.id==='stickbug'?'#ffffff':FFAM?(f.id==='knight'?'#ffffff':f.fill):f.ring,ors=one?[one]:(over&&LONG)?[...OR].sort((a,b)=>(b.dealt||0)-(a.dealt||0)):OR,cols=LONG?6:2,w=LONG?(AR.w-10*(cols-1))/cols:220,y0=AR.y+AR.h+(LONG?34:30),x0=AR.x;HUDR.length=0;
 ors.forEach((f,i)=>{const x=one?CW/2-w/2:x0+(i%cols)*(w+(LONG?10:20)),y=one?CH-72:y0+((i/cols)|0)*(LONG?58:60);   /* Focus Mode: just the focused fighter's bar, bottom centre */
 
  const dd=isDup(f),cyc=ST[f.id].int,crowd=dd?F.filter(o=>o.id===f.id&&!o.dead&&o.tm===f.tm).length:0,gone=dd?crowd===0:f.dead,pr=dd?((t%cyc)/cyc):((f.id==='soul'||f.id==='psoul'||isF(f))?cl(f.hp/f.mx,0,1):f.dead?1:f.id==='axe'?cl((f.crit===undefined?ST.axe.crit0:f.crit)/100,0,1):(f.id==='dagger'||f.id==='sdagger'||f.id==='flail')?cl(f.hp/f.mx,0,1):f.id==='lance'?(f.jst?0:cl((t-f.n0)/Math.max(.1,f.jn-f.n0),0,1)):f.id==='hornet'?cl((f.silk||0)/ST.hornet.silkMax,0,1):(f.id==='bee'||f.id==='wbee'||f.id==='stickbug')?cl(f.bP||0,0,1):f.id==='nameless'?cl(f.gnP===undefined?1:f.gnP,0,1):f.id==='ghost'?cl((f.soulN||0)/ST.ghost.soulMax,0,1):cl((t-f.n0)/Math.max(.1,f.next-f.n0),0,1));
  g.save();if(gone&&OR.length>2)g.globalAlpha=.3;   /* defeated fighters fade when there are more than 2 */
  rr(x,y,w,28,9);g.fillStyle=f.id==='soul'?'#5a000d':f.id==='psoul'?'#2a2a30':hudDark(f)?'#7a7e8a':'#141414';g.fill();g.save();rr(x,y,w,28,9);g.clip();g.fillStyle=gone?'#333':(f.id==='soul'?'#ffe600':f.id==='psoul'?'#e4e4ee':f.id==='knight'?'#ffffff':f.fill);g.globalAlpha*=.55;g.fillRect(x,y,w*pr,28);g.restore();
  if(HOVF===f&&!FOC&&!gone){g.save();rr(x,y,w,28,9);g.clip();g.fillStyle='rgba(255,255,255,.3)';g.fillRect(x,y,w,28);g.restore();}   /* hover = click to focus */
  rr(x,y,w,28,9);g.lineWidth=2;g.strokeStyle=hc(f);g.stroke();
  txt(gone?'DEFEATED':(dd?(f.id==='mutant'?'MULTIPLY':'DUPLICATE'):E.nextName(f)),x+w/2,y+15,LONG?8:9,'#fff','center','#000');
  let cnt='';if(dd)cnt='  x'+crowd;else if(f.id==='sans')cnt='  DODGE '+f.dodges;else if(f.id==='frieren')cnt='  MANA '+Math.round(f.mana===undefined?0:f.mana);else if(f.id==='kaizo'&&f.blk>0)cnt='  BLOCK x'+f.blk;else if(f.id==='gojo')cnt=f.domActive?'  DOMAIN':'  INF '+Math.round(100*(f.inf===undefined?1:f.inf/ST.gojo.infMax))+'%';else if(f.id==='sukuna'&&f.domActive)cnt='  DOMAIN';else if(f.id==='mah'&&(TMR||EGG))cnt=f.ad?'  ADAPTED':'  ADAPT '+Math.min(f.atkN||0,ST.mah.adAtk)+'/'+ST.mah.adAtk;else if(f.id==='mah'){let b=null;for(const o of E.madReq(f)){const c=E.mcnt(f,o);if(!b||c[0]/c[1]<b[0]/b[1])b=c;}cnt=f.ad?'  ADAPTED':'  ADAPT '+(b?Math.min(b[0],b[1]):0)+'/'+(b?b[1]:ST.mah.adAtk);}   /* attacks the slowest opponent has made so far */
  const sz=LONG?8:8,segs=[[(f.boss?'BOSS ':'')+f.name.toUpperCase()+'  DMG ','#fff'],[fmtDmg(f.dealt||0),(f.dealt||0)>=1000?'#ff9e90':'#fff'],[cnt,'#fff']];   /* damage done this match; 1000+ gets a redder tint */
  g.font=sz+'px '+FONT;const ws=segs.map(q=>g.measureText(q[0]).width);let tx=x+w/2-ws.reduce((a,b)=>a+b,0)/2;segs.forEach((q,k)=>{if(q[0])txt(q[0],tx,y+46,sz,q[1],'left');tx+=ws[k];});
  g.restore();HUDR.push({f,x,y,w,h:28});});
 if(one)return;
 const mm=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');txt(FIX?mm(t):mm(Math.min(t,CLIP()))+' / '+mm(CLIP()),CW-30,AR.y+AR.h+14,9,'#aaa','right');
 if(E.domCdEnd>t){const cdl=E.domCdLen||1;txt('DOMAIN COOLDOWN '+mm(Math.ceil(E.domCdEnd-t))+' / '+mm(cdl),CW-30,AR.y+AR.h+26,8,'#b46bff','right');}}
function lum(c){const m=/^#([0-9a-f]{6})$/i.exec(c);if(!m)return 255;const n=parseInt(m[1],16);return .299*(n>>16)+.587*((n>>8)&255)+.114*(n&255);}
function titleDraw(){let segs;
 if(PV){const c=CHARS.find(q=>q.id===PV.ch)||{name:'',fill:'#fff'},mi=(MOVES[PV.ch]||[]).find(m=>m.id===PV.mv);segs=[[c.name.toUpperCase(),c.fill]];if(mi)segs.push([': '+mvName(PV.ch,mi.id,mi.name),'#fff']);}
 else if(OR.length<=3){segs=[];OR.forEach((f,i)=>{if(i)segs.push([' vs ','#fff']);segs.push([f.name.toUpperCase(),/^rgba/.test(f.fill)?'#000000':f.fill]);});}
 else segs=[[OR.length+' FIGHTERS','#fff']];
 const len=segs.reduce((a,s)=>a+s[0].length,0),sz=len>36?8:len>26?10:len>18?14:20;g.font=sz+'px '+FONT;
 const ws=segs.map(s=>g.measureText(s[0]).width),tot=ws.reduce((a,b)=>a+b,0);let x=CW/2-tot/2;
 segs.forEach((s,i)=>{txt(s[0],x,60,sz,s[1],'left',lum(s[1])<110?'#fff':0);x+=ws[i];});   /* name colour follows the body colour; dark ones get a white outline */
 const TS=window.__tourScore;if(TS&&!PV){   /* V51.3 tournament points above the title: same size, white; only the number of whoever just won a point flashes gold and swells */
  const age=(performance.now()-TS.t)/1000,pu=TS.side>=0?Math.max(0,1-age/1.3):0,mid=' - ';g.font=sz+'px '+FONT;const wn=[0,1].map(i=>g.measureText(String(TS.n[i])).width),wm=g.measureText(mid).width,tw=wn[0]+wm+wn[1];let px=CW/2-tw/2;
  const num=i=>{const p=TS.side===i?pu:0,ss=sz*(1+.35*p);txt(String(TS.n[i]),px+wn[i]/2,60-sz-22,ss,'rgb(255,'+Math.round(216+39*(1-p))+','+Math.round(74+181*(1-p))+')','center');px+=wn[i];};
  num(0);txt(mid,px,60-sz-22,sz,'#fff','left');px+=wm;num(1);}
 if(PV)txt('PREVIEW AGAINST A DUMMY',CW/2,88,9,'#aaa','center');}
/* ---- Focus Mode: click a cooldown bar to follow one fighter; zoom slider, fighter list and an X to leave ---- */
let FOC=null,FOCBACK=null,ZOOM=1,FUI=null,focKey='';const CAM={x:0,y:0};
const focAlive=()=>OR.filter(f=>isDup(f)?F.some(o=>o.id===f.id&&!o.dead&&o.tm===f.tm):!f.dead);
const focTarget=f=>isDup(f)&&f.dead?(F.find(o=>o.id===f.id&&!o.dead&&o.tm===f.tm)||f):f;
function focCur(){return OR.find(o=>o===FOC||(isDup(o)&&FOC&&FOC.id===o.id&&o.tm===FOC.tm));}
function focList(){const al=focAlive(),cur=focCur(),key=al.map(f=>OR.indexOf(f)).join(',')+'|'+OR.indexOf(cur);if(key===focKey||!FUI)return;focKey=key;
 const box=FUI.querySelector('#fl');box.innerHTML='';for(const f of al){const b=document.createElement('button');b.className=f===cur?'on':'';b.innerHTML='<span class="dot'+(f.id==='soul'?' heart':f.id==='psoul'?' heart grey':'')+'" style="background:'+f.fill+';border-color:'+f.line+'"></span> '+f.name;b.onclick=()=>{FOC=focTarget(f);CAM.x=FOC.x;CAM.y=FOC.y;};box.append(b);}}
function focUI(show){if(!FUI){FUI=document.createElement('div');FUI.id='focusui';
  FUI.innerHTML='<div class="fz"><span>ZOOM</span><input type="range" class="v" min="0.5" max="5" step="0.05" value="'+ZOOM+'" aria-label="Camera zoom"><b>'+ZOOM+'x</b></div><div class="fl"><h3>Fighters</h3><div id="fl"></div></div><button class="fxb" aria-label="Exit Focus Mode" title="Exit Focus Mode (Esc)">X</button>';
  document.body.append(FUI);const sl=FUI.querySelector('input'),ou=FUI.querySelector('.fz b');sl.oninput=()=>{ZOOM=+sl.value;ou.textContent=ZOOM.toFixed(1).replace(/\.0$/,'')+'x';};FUI.querySelector('.fxb').onclick=exitFocus;
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&FOC)exitFocus();});
  document.addEventListener('mousemove',e=>{if(!FOC)return;const sh=document.body.classList.contains('showbar');document.body.classList.toggle('showbar',e.clientY<(sh?90:18));});}   /* top controls slide down when the mouse touches the top edge */
 FUI.style.display=show?'block':'none';}
function enterFocus(f){if(over||!f)return;FOCBACK=null;FOC=focTarget(f);CAM.x=FOC.x;CAM.y=FOC.y;focKey='';document.body.classList.add('focus');focUI(true);focList();}
function exitFocus(){FOC=null;FOCBACK=null;document.body.classList.remove('focus');document.body.classList.remove('showbar');if(FUI)FUI.style.display='none';}
/* Focus Mode: sounds get quieter with distance from the focused fighter and are silent far away */
E.sndGain=()=>{if(!FOC||!E.sp||!isFinite(E.sp.x))return 1;const d=Math.hypot(E.sp.x-FOC.x,E.sp.y-FOC.y),r0=CW/ZOOM*.5,r1=r0*2.6,k=cl((d-r0)/(r1-r0),0,1);return k>=1?0:Math.pow(1-k,2);};
{const g0=Sfx.gain;if(typeof g0==='function')Sfx.gain=function(id,o){return g0.call(Sfx,id,o)*E.sndGain();};}
function focusTick(){if(!FOC)return null;if(over){exitFocus();return null;}   /* match over: full arena comes back */
 const D=E.dom,domIn=(o)=>o===D.f||(D.ph==='active'?D.inside.has(o):Math.hypot(o.x-D.cx,o.y-D.cy)<D.Rmax+o.r*.3);
 if(D&&!D.f.dead){   /* a domain is up: stay with someone inside it; if the focused fighter is outside, watch the caster until it ends */
  if(FOC.dead||FOC.dying){const c=focAlive().filter(domIn).sort((a,b)=>Math.hypot(a.x-FOC.x,a.y-FOC.y)-Math.hypot(b.x-FOC.x,b.y-FOC.y))[0];if(c)FOC=focTarget(c);}
  if(!(FOC.dead||FOC.dying)&&!domIn(FOC)){if(!FOCBACK)FOCBACK=focCur()||FOC;FOC=D.f;}
 }else if(FOCBACK){const b=FOCBACK;FOCBACK=null;if(!b.dead&&!b.dying)FOC=focTarget(b);}   /* domain over: back to the original fighter if still alive */
 if(FOC.dead||FOC.dying){const n=focAlive()[0];if(n){FOC=focTarget(n);}else{exitFocus();return null;}}
 CAM.x+=(FOC.x-CAM.x)*.25;CAM.y+=(FOC.y-CAM.y)*.25;focList();return FOC;}
function insDraw(){const h=E.insH;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,420,420);if(!h)return;if(!h.fus&&(h.id==='orbislam'||h.id==='fusion'||h.id==='speedy')){try{E.tick(.016);E.tick(.016);}catch(e){}}const S=Math.min(1.75,66/h.r);g.setTransform(S,0,0,S,210-h.x*S,210-h.y*S);g.imageSmoothingEnabled=false;E.look[h.id](h);}
function draw(){
 if(INSP){insDraw();return;}
 const foc=focusTick();
 g.setTransform(SC,0,0,SC,0,0);g.imageSmoothingEnabled=false;g.fillStyle='#000';g.fillRect(0,0,CW,CH);
 if(!LONG&&!foc&&!FIX){titleDraw();}
 if(0){const mi=PV&&(MOVES[PV.ch]||[]).find(m=>m.id===PV.mv),nm=PV?((CHARS.find(c=>c.id===PV.ch)||{name:''}).name.toUpperCase()+(mi?': '+mi.name:'')):cfg.roster.length<=3?cfg.roster.map(r=>(CHARS.find(c=>c.id===r.id)||{name:'?'}).name.toUpperCase()).join(' vs '):cfg.roster.length+' FIGHTERS';txt(nm,CW/2,60,nm.length>36?8:nm.length>26?10:nm.length>18?14:20,'#fff','center');if(PV)txt('PREVIEW AGAINST A DUMMY',CW/2,88,9,'#aaa','center');}
 let zf=1,zx=0,zy=0;{const Z=E.zm,nw=performance.now();if(Z&&Z.until>nw){const k=nw<Z.hold?Math.min(1,(nw-Z.t0)/120):1-(nw-Z.hold)/(Z.until-Z.hold);zf=1+(Z.z-1)*Math.max(0,k)*(2-Math.max(0,k));zx=Z.x;zy=Z.y;}else if(Z)E.zm=null;}   /* cinematic zoom (Omega Flowery's final dash) */
 if(foc){g.save();g.translate(CW/2,CH/2);g.scale(ZOOM*zf,ZOOM*zf);g.translate(-CAM.x,-CAM.y);}
 else if(zf>1){g.save();g.translate(CW/2,CH/2);g.scale(zf,zf);g.translate(-zx,-zy);}
 g.fillStyle='#000';E.arPath(g);g.fill();
 const sx=(Math.random()-.5)*E.sh,sy=(Math.random()-.5)*E.sh;
 g.save();E.arPath(g);g.clip();g.translate(sx,sy);
 if(E.domBg)E.domBg(g);
 if(OB){g.save();g.translate(OB.cx,OB.cy);g.rotate(.7854);g.fillStyle='#000';g.fillRect(-OB.s,-OB.s,OB.s*2,OB.s*2);g.lineWidth=5;g.strokeStyle='#fff';g.strokeRect(-OB.s,-OB.s,OB.s*2,OB.s*2);g.restore();}
 for(const f of FX)if(f.k==='shatter')drawFx(f);   /* domain glass sits behind everything else */
 for(const k of PK)drawPk(k);
 for(const f of FX)if(f.low)drawFx(f);   /* pixel VFX sit under everything: attack indicators, hitboxes and fighters */
 for(const h of H)if(h.draw)h.draw(g,h);
 for(const f of FX)if(f.k!=='spr'&&f.k!=='txt'&&f.k!=='shatter'&&!f.top&&!f.low)drawFx(f);
 for(const p of PT){const k=(t-p.t)/p.l;g.save();g.globalAlpha=1-k*k;g.translate(p.x,p.y);g.rotate(p.r+k*4);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/2,p.s,p.s);g.restore();}
 for(const f of FX)if(f.k==='spr')drawSpr(f);
 drawClones();for(const f of F){const sil=E.silh&&E.silh(f);if(sil)g.filter='brightness(0) invert(1)';drawF(f);if(sil){g.filter='none';E.silTxt(f);}if(E.frostDraw)E.frostDraw(f);}   /* Silk Web domain: white silhouettes with black health text */
 for(const f of FX)if(f.top)drawFx(f);
 for(const f of FX)if(f.k==='txt')drawFx(f);
 if(E.domMask)E.domMask(g);   /* during a domain everything outside the black circle is hidden */
 g.restore();g.lineWidth=LONG?5:3;g.strokeStyle='#fff';E.arPath(g);g.stroke();
 if(foc){g.restore();hud(focCur());}else{if(zf>1)g.restore();hud();}
 if(!Sfx.live())txt('CLICK OR PRESS ANY KEY FOR SOUND',CW/2,14,8,'#777','center');
 if(ZOM&&E.zHud)E.zHud(g);if((EGG||TMR)&&E.mHud)E.mHud(g);
 if(over&&t>over+.3){g.fillStyle='rgba(0,0,0,.65)';g.fillRect(0,AR.y+AR.h/2-70,CW,140);txt(win.label,CW/2,AR.y+AR.h/2-16,win.label.length>14?(LONG?30:13):(LONG?36:20),win.col,'center','#000');if(win.label!=='DRAW'&&win.label.indexOf('TIME')<0&&win.label.indexOf('WAVE')<0)txt('WINS',CW/2,AR.y+AR.h/2+30,LONG?24:16,'#fff','center');}
}
function frame(now){if(paused&&!E.ff){if(Sfx.ac&&Sfx.ac.state==='running')try{Sfx.ac.suspend();}catch(e){}}else if(!Sfx.live())Sfx.unlock();   /* Pause stops all audio too */
const d=Math.min(now-last,100)/1000;last=now;if(E.ff){if(ended||paused){E.ff=0;skipBtn();}else{const t1=performance.now();while(!ended&&performance.now()-t1<12)step(DT);if(ended){E.ff=0;skipBtn();}}}else if(!INSP&&!paused&&!ended&&!(E.hsT>now)){acc+=d*speed*E.ts;let n=0;while(acc>=DT&&n++<90){step(DT);acc-=DT;}}draw();requestAnimationFrame(frame);}
document.getElementById('rematch').onclick=reset;
cv.addEventListener('click',e=>{if(FOC||over)return;const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*CW,py=(e.clientY-r.top)/r.height*CH;for(const q of HUDR)if(px>=q.x&&px<=q.x+q.w&&py>=q.y&&py<=q.y+q.h){enterFocus(q.f);break;}});
cv.addEventListener('mousemove',e=>{if(FOC){cv.style.cursor='';return;}const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*CW,py=(e.clientY-r.top)/r.height*CH;const hq=HUDR.find(q=>px>=q.x&&px<=q.x+q.w&&py>=q.y&&py<=q.y+q.h);HOVF=hq?hq.f:null;cv.style.cursor=hq?'pointer':'';});
cv.addEventListener('mouseleave',()=>{HOVF=null;});
document.getElementById('newseed').onclick=()=>{const o=loadOv();o.match=o.match||{};o.match.seed=(Math.random()*1e9)|0;saveOv(o);ST.match.seed=o.match.seed;RNDP=[];reset();};
const skipBtn=()=>{const b=document.getElementById('skip');if(b)b.textContent=E.ff?'Skipping...':'Skip to end';};E.skip=()=>{if(ended||PV)return;paused=false;E.ff=1;skipBtn();};{const b=document.getElementById('skip');if(b)b.onclick=()=>E.skip();}
document.getElementById('pause').onclick=e=>{paused=!paused;e.target.textContent=paused?'Resume':'Pause';};
{const SPDS=[.25,.5,1,2,4,8,16],SPC={.25:'#8aa0b8',.5:'#4fc3f7',1:'#ffd84a',2:'#7dff6a',4:'#ff9d2e',8:'#ff4a4a',16:'#d36bff'},sl=document.getElementById('spd'),rd=document.getElementById('spdv');   /* V12.1: speed slider, six fixed stops */
 sl.min=0;sl.max=SPDS.length-1;sl.step=1;sl.value=SPDS.indexOf(speed);rd.textContent=speed+'x';
 const sc=()=>{rd.style.color=SPC[speed]||'';};sc();sl.oninput=()=>{speed=SPDS[+sl.value]||1;rd.textContent=speed+'x';sc();};}
if(INSP)document.body.classList.add('insp');
if(PV&&!INSP){const bar=document.querySelector('.bar'),bk=bar.querySelector('a');for(const id of ['rematch','newseed','pause','skip'])document.getElementById(id).style.display='none';bk.href='moves.html';bk.firstChild.textContent='Back to Moves';
 const mk=(txt,cls,fn)=>{const b=document.createElement('button');b.textContent=txt;b.className=cls;b.onclick=fn;bar.append(b);return b;},tog=k=>{const q=new URLSearchParams(location.search),on=q.get(k)==='1';for(const x of ['long','plus','boss'])q.delete(x);if(!on)q.set(k,'1');location.search=q.toString();};
 bar.append(bk);mk('Medium',PVL?'on':'',()=>tog('long'));mk('Large',PVX?'on':'',()=>tog('plus'));mk('Boss',PVB?'on':'',()=>tog('boss'));
 const pp=mk('Pause','pvo',()=>{paused=!paused;sync();}),sync=()=>{pp.textContent=paused?'Play':'Pause';pp.className=paused?'pvg':'pvo';};mk('Restart','pvr',()=>{reset();sync();});bar.append(document.getElementById('spdw'));
 /* arrows to step through every move, in the same order as the Moves page */
 const stage=document.querySelector('.stage'),cv=document.getElementById('c'),list=[];for(const c of CHARS)for(const m of (MOVES[c.id]||[]))if(m.kind!=='passive'||PVPAS.includes(c.id+':'+m.id))list.push([c.id,m.id,c.name+': '+mvName(c.id,m.id,m.name)]);
 const ix=Math.max(0,list.findIndex(q=>q[0]===PV.ch&&q[1]===PV.mv)),go=d=>{const n=list[(ix+d+list.length)%list.length],q=new URLSearchParams(location.search);q.set('preview',n[0]+':'+n[1]);location.search=q.toString();};
 const nav=document.createElement('div');nav.className='pvnav';const ab=(tx,d,ti)=>{const b=document.createElement('button');b.textContent=tx;b.title=ti;b.setAttribute('aria-label',ti);b.onclick=()=>go(d);return b;};
 const lb=document.createElement('span');lb.textContent=(list[ix]?list[ix][2].toUpperCase():'')+'  ('+(ix+1)+'/'+list.length+')';nav.append(ab('\u25C0',-1,'Previous move'),lb,ab('\u25B6',1,'Next move'));stage.insertBefore(nav,cv);
 /* weapon previews: scaling sliders under the cooldown bars */
 const SL={lance:[['dmg0','Base damage',1,100],['dmgInc','Damage added per enemy hit',0,50]],axe:[['dmg0','Hit damage',1,100],['critInc','Crit chance gained per hit',0,20]],sword:[['dmg0','Initial damage',1,100],['dmgInc','Damage added per hit',0,50]],scepter:[['dmg0','Initial damage',1,100],['dmgInc','Damage added per hit',0,50]],dagger:[['dmg0','Hit damage',1,100],['spinGain','Spin speed gained per hit',0,5]],sdagger:[['dmg0','Hit damage',1,100],['spinGain','Spin speed gained per hit',0,5]],flail:[['dmg0','First hit damage',1,100],['dmgInc','Damage added per hit',0,50]],ssword:[['dmg0','Initial damage',1,100],['dmgInc','Damage added per hit',0,50]],xbow:[['dmg0','Initial damage',1,100],['dmgInc','Damage added per hit',0,50]],stick:[['bnc0','Initial bounces',1,12],['bncInc','Bounces added per hit',0,4]]}[PV.ch];
 if(SL){const box=document.createElement('div');box.className='pvsl';for(const [k,lab,mn,mx] of SL){const w=document.createElement('label'),o=document.createElement('b'),r=document.createElement('input');r.type='range';r.min=mn;r.max=mx;r.step=1;r.value=ST[PV.ch][k];o.textContent=r.value;
   r.oninput=()=>{o.textContent=r.value;};r.onchange=()=>{const v=+r.value;try{const all=JSON.parse(localStorage.getItem(PVOV)||'{}');all[PV.ch]=Object.assign(all[PV.ch]||{},{[k]:v});localStorage.setItem(PVOV,JSON.stringify(all));}catch(e){}ST[PV.ch][k]=v;reset();};
   w.append(lab+': ',o,r);box.append(w);}cv.after(box);}}
E.start=()=>{reset();(document.fonts&&document.fonts.load?document.fonts.load('12px "Press Start 2P"'):Promise.resolve()).catch(()=>{}).then(()=>requestAnimationFrame(frame));};
E.over=()=>over;E.isF=isF;E.ffam=()=>FFAM;E.ctl={setSpeed:v=>{speed=v;},setPaused:v=>{paused=v;},reset:()=>reset(),isOver:()=>over,time:()=>t,ended:()=>ended};E.focus=()=>FOC;E.enterFocus=enterFocus;E.exitFocus=exitFocus;E.reset=reset;E.step=step;E.draw=draw;E.state=()=>({F,H,over,win,t});
})();
