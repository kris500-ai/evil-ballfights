/* ===== CHARACTERS: each ball's look and its real attacks from the shorts, driven by the numbers in the Stats page. ===== */
(function(){
const {ST,AR,F,tgts,sched,schedF,ring,line,spr,flt,burst,jump,dodge,dmg,blast,segd,foes,nearest,rnd,cl,addH,fx,thud,zap,whoosh,slash,txt,mkF,g}=E;
const OW=(x,d)=>x&&x.id||d;   /* which character a sound belongs to (per-character volume sliders) */
const play=(id,v,r)=>{const o=E.so;E.so=null;if(!E.ff&&window.Sfx&&Sfx.live())Sfx.fire(id,v,r,o);};   /* sound-bank sounds (js/sfx.js) */
const T=()=>E.t,sh=v=>{E.sh=Math.max(E.sh,v);},GOLD='#ffd84a',BLU='#1f3dff',RED='#ff2a3a',YEL='#f2c933',KAR={karma:1};
const bmp=(rows,c,col)=>{const k=document.createElement('canvas');k.width=rows[0].length*c;k.height=rows.length*c;const x=k.getContext('2d');x.fillStyle=col;rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='X')x.fillRect(i*c,j*c,c,c);});return k;};
const HEART=bmp([".XXX.XXX.","XXXXXXXXX","XXXXXXXXX","XXXXXXXXX",".XXXXXXX.","..XXXXX..","...XXX...","....X...."],9,BLU);
const BONE=bmp(["XX..XX","XXXXXX","XXXXXX",".XXXX.","..XX..","..XX..","..XX..","..XX..","..XX..","..XX..","..XX..","..XX..","..XX..","..XX..",".XXXX.","XXXXXX","XXXXXX","XX..XX"],2,'#fff');
const SKULL=bmp(["XX...............XX","XXX.....XXX.....XXX","XXXXXXXXX.XXXXXXXXX","XXXXXXXXX.XXXXXXXXX","XXX..XXXX.XXXX..XXX","XX.XX.XXX.XXX.XX.XX","XXX..XXXX.XXXX..XXX","XXXXXXXXX.XXXXXXXXX","XXXXXXXX...XXXXXXXX",".XXXXXXX...XXXXXXX.",".XX.XX.XX.XX.XX.XX."],3,'#fff');
const JAW=bmp([".XX.XX.XX.XX.XX.XX.","..XXXXXXXXXXXXXXX..","...XXXXXXXXXXXXX...","....XXXXXXXXXXX...."],3,'#fff');
const eN=f=>nearest(f,tgts(f));
function star6(x,y,r,rot){g.beginPath();for(let i=0;i<12;i++){const a=rot+i*.5236,rr=i%2?r*.52:r*(i%4?.9:1);g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}g.closePath();}
const jit=(b,w)=>b+(Math.random()-.5)*w;
function spSword(x,y,ang,col,len,wm,fill){g.save();g.translate(x,y);g.rotate(ang);g.fillStyle=fill||'#000';g.strokeStyle=col;g.lineWidth=2.5;const bw=Math.max(5,len*.06)*(wm||1);
 g.fillRect(-14,-3,14,6);g.strokeRect(-14,-3,14,6);g.fillRect(0,-12-bw*.4,7,24+bw*.8);g.strokeRect(0,-12-bw*.4,7,24+bw*.8);
 g.beginPath();g.moveTo(7,-bw);g.lineTo(7+len*.8,-bw);g.lineTo(7+len,0);g.lineTo(7+len*.8,bw);g.lineTo(7,bw);g.closePath();g.fill();g.stroke();g.restore();}
const swingOff=(f,k0)=>{if(!f.sw)return 0;const k=(T()-f.sw.t0)/(k0||.14);return k<1?f.sw.dir*(1.1-2.2*k):0;};
const aim=f=>f.sw&&f.sw.a!==undefined&&T()-f.sw.t0<.3?f.sw.a:(f.tgt&&!f.tgt.dead?Math.atan2(f.tgt.y-f.y,f.tgt.x-f.x):f.sa);
const LONG=AR.w>1000;
const body=(f,fill,ln,lw)=>{g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fillStyle=T()<f.flash?'#fff':fill;g.fill();g.lineWidth=lw||3;g.strokeStyle=ln;g.stroke();};
const hpt=(f,col,st)=>{if(E.noHp&&E.noHp(f))return;const nc=E.numCol(f),str=E.fmt(f.hp);txt(str,f.x,f.y+2,Math.round(Math.min(f.r*.47,f.r*1.7/str.length)),nc?nc[0]:col,'center',nc?nc[1]:st);};
const heart=f=>{const s=f.r/38;g.drawImage(HEART,f.x-38*s,f.y-34*s,76*s,68*s);};
/* ---------- looks (colors copied from the shorts) ---------- */
const L=E.look;
L.dummy=f=>{body(f,'#E4D96F','#444');g.fillStyle='#444';g.fillRect(f.x-f.r*.45,f.y-f.r*.5,f.r*.9,f.r*.14);hpt(f,'#000');};
L.sans=f=>{if(T()<f.soul)heart(f);else body(f,'#fff','#777');hpt(f,'#000');};
const dupL=(f,fc,lc)=>{body(f,f.cf||fc,f.cl||lc);mutPulse(f);hpt(f,'#000');if(E.cloned&&f.orig&&!f.clone){const x=f.x,y=f.y-f.r-16;g.beginPath();for(let i=0;i<10;i++){const a=-1.5708+i*.6283,rr=i%2?8.5:17;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}g.closePath();g.fillStyle=g.strokeStyle='#ffd23f';g.lineJoin='round';g.lineWidth=5;g.fill();g.stroke();g.lineJoin='miter';}};
const mutPulse=f=>{if(f.mp>T()){const k=1-(f.mp-T())/.7;g.save();g.globalAlpha=.85*(1-k);g.strokeStyle='#3dff5a';g.lineWidth=6*(1-k)+1;g.shadowColor='#3dff5a';g.shadowBlur=16;g.beginPath();g.arc(f.x,f.y,f.r+4+k*f.r*1.7,0,7);g.stroke();g.globalAlpha=.35*(1-k);g.fillStyle='#3dff5a';g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fill();g.restore();}};
L.dup=f=>dupL(f,'#ff00ff','#000');L.mutant=f=>dupL(f,'#26c538','#319a42');
const KP=f=>f&&f.id==='kaizo'?{z:1,fl:'#ffffff',ln:'#85a2fd',hot:'#ffffff',d1:'#85a2fd',d2:'#b8c9ff',d3:'#ffffff',tel:'rgba(133,162,253,.45)'}:{z:0,fl:'#000',ln:'#fff',hot:RED,d1:'#e0001a',d2:'#ff5a5a',d3:'#ffd0d0',tel:'rgba(255,128,128,.55)'};   /* attack colours: Kaizo uses his body colours (white inside, blue outline) */
const KS=f=>f&&f.id==='kaizo'?ST.kaizo:ST.knight;   /* Kaizo Knight reads its own copy of every Knight stat */
function knightTrail(f){const kz=f.id==='kaizo',low=kz&&f.hp<f.mx*.1;f.tr=f.tr||[];const nowt=T(),sp=Math.hypot(f.vx,f.vy);if(sp>40&&(!f.tr.length||nowt-f.tr[f.tr.length-1].t>.035))f.tr.push({x:f.x,y:f.y,a:aim(f)+swingOff(f,.22)*1.35,t:nowt});
 while(f.tr.length&&nowt-f.tr[0].t>.3)f.tr.shift();
 for(const q of f.tr){const al=.4*(1-(nowt-q.t)/.3);g.save();g.globalAlpha=al;const col=kz?(low?'#ffffff':'hsl('+Math.floor((q.t*500)%360)+',100%,62%)'):'#fff';g.beginPath();g.arc(q.x,q.y,f.r,0,7);g.fillStyle=kz?col:'#000';g.fill();g.lineWidth=3;g.strokeStyle=col;g.stroke();g.translate(q.x,q.y);g.rotate(q.a);g.translate(f.r*.7,0);spSword(0,0,0,col,85*f.r/38,0,kz?'#fff':0);g.restore();}}   /* afterimage trail while moving */
L.grimm=f=>{if(T()<f.gh)return;const k=f.scD?cl((T()-f.scT)/f.scD,0,1):1,sc=f.scD?f.scA+(f.scB-f.scA)*k:1,nk=f.id==='ngrimm';g.save();g.translate(f.x,f.y);g.scale(sc,sc);g.translate(-f.x,-f.y);
 if(T()<f.soul)heart(f);else{if(f.spk){const n=16,L=f.r*.55*cl((sc-1)/1.3,0,1),rot=T()*.6;g.fillStyle=nk?'#7b1231':'#2a2d33';g.strokeStyle='#e85a5c';g.lineWidth=2;for(let i=0;i<n;i++){const a=rot+i*6.2832/n;g.beginPath();g.moveTo(f.x+Math.cos(a-.11)*f.r*.95,f.y+Math.sin(a-.11)*f.r*.95);g.lineTo(f.x+Math.cos(a)*(f.r+L),f.y+Math.sin(a)*(f.r+L));g.lineTo(f.x+Math.cos(a+.11)*f.r*.95,f.y+Math.sin(a+.11)*f.r*.95);g.closePath();g.fill();g.stroke();}}body(f,T()<f.flash?'#6a6f7a':(nk?'#7b1231':'#2a2d33'),'#e85a5c',3);}
 g.restore();hpt(f,'#fff','#000');};
L.ngrimm=L.grimm;
L.kaizo=f=>{knightTrail(f);const low=f.hp<f.mx*.1||f.dying,p=.5+.5*Math.sin(T()*20);if(T()<f.soul)heart(f);else{g.save();if(low){g.shadowColor='#fff';g.shadowBlur=24+16*p;}body(f,T()<f.flash?'#cfd8ff':'#ffffff','#85a2fd',low?5+3*p:3);g.restore();}
 if(f.blk>0&&!f.dying){const N=Math.max(1,Math.round(ST.kaizo.blkN)),R2=f.r+9,tt=T();g.save();g.translate(f.x,f.y);g.rotate(tt*.8);g.lineCap='round';for(let i=0;i<N;i++){const a0=i*6.2832/N+.12,a1=(i+1)*6.2832/N-.12,on=i<f.blk;g.globalAlpha=on?.95:.18;g.lineWidth=on?6:3;g.strokeStyle=on?'#cfe0ff':'#85a2fd';g.shadowColor='#85a2fd';g.shadowBlur=on?14:0;g.beginPath();g.arc(0,0,R2+(T()<f.bhit?4:0),a0,a1);g.stroke();}g.restore();}   /* block shield: one arc per remaining absorbed hit */
 g.save();g.translate(f.x,f.y);g.rotate(aim(f)+swingOff(f,.22)*1.35);g.translate(f.r*.7,0);if(low){g.shadowColor='#fff';g.shadowBlur=16;}spSword(0,0,0,'#85a2fd',85*f.r/38,0,'#fff');g.restore();hpt(f,'#000','#fff');};
L.knight=f=>{knightTrail(f);const p=.5+.5*Math.sin(T()*20),on=f.pulse>T();if(T()<f.soul)heart(f);else{g.save();if(on){g.shadowColor='#fff';g.shadowBlur=12+10*p;}body(f,T()<f.flash?'#555':'#000','#fff',on?4+4*p:3);g.restore();}
 g.save();g.translate(f.x,f.y);g.rotate(aim(f)+swingOff(f,.22)*1.35);g.translate(f.r*.7,0);spSword(0,0,0,'#fff',85*f.r/38);g.restore();hpt(f,'#fff','#000');};
L.opm=f=>{const on=f.pulse>T(),lp=.5+.5*Math.sin(T()*12),sc=on?1+.1*Math.sin(T()*60):1;
 if(T()<f.soul)heart(f);else{g.beginPath();g.arc(f.x,f.y,f.r*sc,0,7);g.fillStyle=on&&Math.sin(T()*60)>0?'#fff4b0':(T()<f.flash?'#fff':YEL);g.fill();g.lineWidth=f.last?5+3*lp:3;g.strokeStyle=f.last?'rgb('+(170+85*lp|0)+','+(20+30*lp|0)+',20)':'rgba(0,0,0,.45)';g.stroke();}hpt(f,'#fff','#000');};
L.skel=f=>{body(f,T()<f.flash?'#555':'#16161b','#9a9aa8',2);const sw=(T()-(f.sw?f.sw.t0:-9))<.2?(1-(T()-f.sw.t0)/.1):0,r=f.r;
 g.save();g.translate(f.x,f.y);g.rotate(f.sa+sw*.9);g.fillStyle='#5b4a3a';g.fillRect(r*.7,-4,10,8);g.fillStyle='#8e8e96';g.strokeStyle='#000';g.lineWidth=2;g.fillRect(r*.7+10,-6,36,12);g.strokeRect(r*.7+10,-6,36,12);g.restore();hpt(f,'#fff','#000');};
L.wither=f=>{const pl=.5+.5*Math.sin(T()*9),ch=f.chg?(T()-f.chg)/(f.chgT||3):0,sc=f.chg?1+.1*Math.sin(T()*(10+14*ch)):1;
 g.save();g.translate(f.x,f.y);g.scale(sc,sc);g.beginPath();g.arc(0,0,f.r,0,7);g.fillStyle=f.chg&&Math.floor(T()*(6+10*ch))%2?'#cfe6ff':(T()<f.flash?'#555660':'#24252b');g.fill();g.lineWidth=3;g.strokeStyle='#7a7d8a';g.stroke();g.restore();
 if(f.arm){g.save();g.globalAlpha=.55+.25*pl;g.strokeStyle='#dfe3f5';g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,f.r*1.5,0,7);g.stroke();g.fillStyle='rgba(210,220,255,.10)';g.fill();
  for(let i=0;i<4;i++){const a=i*1.5708+T()*2;g.beginPath();g.arc(f.x+Math.cos(a)*f.r*1.5,f.y+Math.sin(a)*f.r*1.5,7,a,a+4);g.stroke();}g.restore();}
 hpt(f,'#fff','#000');};
function wheel(x,y,rot,s,ad){g.save();g.translate(x,y);g.scale(s,s);g.rotate(rot);const c=ad?'#ffe27a':'#d9a73a';g.strokeStyle=c;g.fillStyle=c;g.lineWidth=4;if(ad){g.shadowColor=GOLD;g.shadowBlur=14;}
 g.beginPath();g.arc(0,0,17,0,7);g.stroke();g.lineWidth=3;for(let i=0;i<8;i++){const a=i*.7854,c1=Math.cos(a),s1=Math.sin(a);g.beginPath();g.moveTo(c1*6,s1*6);g.lineTo(c1*24,s1*24);g.stroke();g.beginPath();g.arc(c1*26,s1*26,4,0,7);g.fill();}g.beginPath();g.arc(0,0,5,0,7);g.fill();g.restore();}
L.mah=f=>{const ad=f.ad>0,pl=.5+.5*Math.sin(T()*8),r=f.r;
 if(ad){g.save();g.strokeStyle='rgba(255,216,74,'+(.5+.3*pl)+')';g.lineWidth=2;g.beginPath();g.arc(f.x,f.y,r*1.55,0,7);g.stroke();for(let i=0;i<16;i++){const a=i*.3927+T()*.3,c=Math.cos(a),s=Math.sin(a);g.beginPath();g.moveTo(f.x+c*r*1.8,f.y+s*r*1.8);g.lineTo(f.x+c*r*2.2,f.y+s*r*2.2);g.stroke();}g.restore();}
 if(T()<f.soul)heart(f);else{g.save();if(ad){g.shadowColor=GOLD;g.shadowBlur=20+8*pl;}body(f,ad?'#f6efcf':'#cfcfcf',ad?GOLD:'#777');g.restore();}
 g.save();g.translate(f.x,f.y);g.rotate(aim(f)+swingOff(f));g.scale(r/38,r/38);if(ad){g.shadowColor=GOLD;g.shadowBlur=16;}const x0=24;g.translate(x0,0);g.scale(.72,.72);g.translate(-x0,0);   /* V45.13: blade 28% smaller */
 g.fillStyle=ad?'#d9a93a':'#9a9a9a';g.fillRect(x0,-13,24,26);g.fillStyle=ad?'#8a6417':'#5f5f5f';for(let i=0;i<3;i++)g.fillRect(x0+4+i*7,-13,2,26);
 const bx=x0+24;g.fillStyle=ad?'#c9972a':'#5d6f86';g.beginPath();g.moveTo(bx,-10);g.lineTo(bx+40,-12);g.lineTo(bx+118,0);g.lineTo(bx+40,12);g.lineTo(bx,10);g.closePath();g.fill();
 g.fillStyle=ad?'#fff0a0':'#cfe0f0';g.beginPath();g.moveTo(bx+2,-3);g.lineTo(bx+40,-5);g.lineTo(bx+112,0);g.lineTo(bx+40,2);g.lineTo(bx+2,2);g.closePath();g.fill();g.restore();
 if(f.hits>0)wheel(f.x,f.y-r-32*r/38,f.wa,Math.min(1,(T()-f.wt)/.2)*r/38,ad);hpt(f,'#fff','#000');};
E.seq=f=>{const ph=(f.ad||f.arm||f.last||f.rage)?'post':'pre',ord=ORDER[f.id]||{},base=(ord[ph]||ord.pre||[]).slice(),ms=MOVES[f.id]||[],names={};
 for(const m of ms){names[m.id]=mvName(f.id,m.id,m.name);if(m.kind!=='passive'&&m.when!=='On spawn'&&m.when!=='On death'&&!Object.values(ord).some(l=>l.includes(m.id)))base.push(m.id);}   /* moves added later join the rotation */
 {const co=loadMvOrder()[f.id]||[];if(co.length){const set=new Set(base),nb=[];for(const id of co)if(set.has(id)&&!nb.includes(id))nb.push(id);for(const id of base)if(!nb.includes(id))nb.push(id);base.length=0;base.push(...nb);}}   /* custom attack order from the Moves page */
 const need=id=>{const m=ms.find(q=>q.id===id);return !m||!m.needAtk||f.atkN>=m.needAtk;};   /* e.g. Sans' stronger moves unlock after 5 attacks */
 return base.filter(id=>E.mv(f.id,id)&&need(id)&&(!E.cond||E.cond(f,id))&&IMPL[f.id]&&IMPL[f.id][id]).map(id=>{const im=IMPL[f.id][id];return[names[id]||id,im[0],im[1](ST[f.id])];});};
E.onSpawn=f=>{if(f.id==='wither'&&E.mv('wither','birth')){f.lab='BIRTH DETONATION';f.n0=0;f.frz=3.2;f.next=3.2+ST.wither.gap;wBirth(f);}};
E.nextName=f=>{if(f.id==='soul'||f.id==='psoul')return'HP '+Math.ceil(f.hp)+' / '+f.mx;if(f.id==='stick'){return 'BOUNCES '+(ST.stick.bnc0+ST.stick.bncInc*(f.sN||0));}if(f.id==='xbow')return 'BOLT '+Math.round(f.xdmg===undefined?ST.xbow.dmg0:f.xdmg);if(f.id==='ghost')return 'SOUL '+Math.floor(f.soulN||0)+' / '+ST.ghost.soulMax;if(f.id==='hornet')return 'SILK '+(f.silk||0)+' / '+ST.hornet.silkMax+(hoBindOK(f)?'  BIND':'');if(f.id==='lance')return 'JOUST DMG '+Math.round(ST.lance.dmg0+ST.lance.dmgInc*(f.lh||0));if(f.id==='axe')return 'CRIT '+Math.round(f.crit===undefined?ST.axe.crit0:f.crit)+'%';if((f.id==='dagger'||f.id==='sdagger'))return 'SPIN '+(ST[f.id].spin+ST[f.id].spinGain*(f.shits||0)).toFixed(1);if(f.id==='flail')return 'DAMAGE '+Math.round(f.sdmg===undefined?ST.flail.dmg0:f.sdmg);if(f.id==='sword'||f.id==='ssword'||f.id==='scepter')return 'DAMAGE '+Math.round(f.sdmg===undefined?ST[f.id].dmg0:f.sdmg);const q=E.seq(f);return q.length?q[f.qi%q.length][0]:'NO MOVES';};
/* ---------- shared fx ---------- */
const cres=(f,a,col)=>fx({k:'cres',dur:.2,x:f.x,y:f.y,draw:(g,k,al)=>{g.save();g.translate(f.x,f.y);g.rotate(a);g.lineCap='round';g.strokeStyle=col||'#bfe9ff';g.lineWidth=18*al;g.beginPath();g.arc(-20+k*70,0,110,-.9+k*.3,.9-k*.3);g.stroke();g.strokeStyle='#fff';g.lineWidth=6*al;g.stroke();g.restore();}});
const wave=(x,y,a,c,dur)=>{for(let w=0;w<3;w++)fx({k:'wave',dur,t:T()+w*.05,draw:(g,k,al)=>{g.globalAlpha=al*(1-w*.25);g.lineWidth=7-w*2;g.strokeStyle=w%2?'#fff':c;g.beginPath();g.arc(x,y,700*Math.pow(k,.8),a-.5,a+.5);g.stroke();}});};
const domPt=(f,x,y)=>{const D=E.dom;if(!D||D.ph!=='active'||!D.inside.has(f))return[x,y];const dx=x-D.cx,dy=y-D.cy,d=Math.hypot(dx,dy),lim=D.Rmax-f.r;return d>lim&&d>0?[D.cx+dx/d*lim,D.cy+dy/d*lim]:[x,y];};   /* fighters caught in a domain cannot teleport out of it */
const wallPos=(e,r)=>{const q=E.fit(e.x,e.y,r);return{x:q[0],y:q[1]};};
/* ===================== SANS ===================== */
const drawBone=(g,h)=>{const k=(T()-h.t0)/h.life0;g.save();g.globalAlpha=h.fade?Math.max(0,1-(T()-h.t0)/h.life0):1;g.translate(h.x,h.y);if(h.rot)g.rotate(1.5708);g.drawImage(BONE,-6,-18,12,36);g.restore();};
function bones(f,n,dmgv,top){const s=top?.45:.35;for(let w=0;w<n;w++)schedF(f,w*s,()=>{const e=eN(f);if(!e)return;const grp=new Set(),sp=top?560:720,span=top?AR.w:AR.h,gap=span/2,lo=(top?AR.x:AR.y)+gap/2,hi=(top?AR.x+AR.w:AR.y+AR.h)-gap/2;
 if(!top){const x0=AR.x-20,tt=(e.x-x0)/sp,gc=cl(rnd()<.5?e.y+e.vy*tt:e.y+(rnd()<.5?-1:1)*gap*.45,lo,hi);
  for(let y=AR.y;y<AR.y+AR.h;y+=38){if(Math.abs(y+19-gc)<gap/2)continue;addH({k:'bone',src:f,x:x0,y:y+19,vx:sp,vy:0,r:15,dmg:dmgv,o:KAR,grp,life:(AR.w+60)/sp,life0:(AR.w+60)/sp,draw:drawBone});}}
 else{const y0=AR.y-20,tt=(e.y-y0)/sp,gc=cl(rnd()<.5?e.x+e.vx*tt:e.x+(rnd()<.5?-1:1)*gap*.45,lo,hi);
  for(let x=AR.x;x<AR.x+AR.w;x+=38){if(Math.abs(x+19-gc)<gap/2)continue;addH({k:'bone',src:f,x:x+19,y:y0,vx:0,vy:sp,r:15,dmg:dmgv,o:KAR,grp,rot:1,life:(AR.h+60)/sp,life0:(AR.h+60)/sp,draw:drawBone});}}
 (E.so='sans',E.slash(.4));});}
function sBarrage(f){bones(f,ST.sans.bbN,ST.sans.bbDmg,0);}
function sWall(f){bones(f,ST.sans.bwN,ST.sans.bwDmg,1);}
function gbDraw(g,b){const t=T(),k0=Math.min(1,(t-b.start)/.45),al=Math.max(0,Math.min(1,(t-b.start)/.12)*(t>b.end-.15?(b.end-t)/.15:1)),ca=Math.cos(b.a),sa=Math.sin(b.a),fk=b.fired?(t-b.fire)/.3:0;g.save();g.globalAlpha=al;
 if(b.fired){const h=30*(1-.6*Math.min(1,fk))*(1+.06*Math.sin(t*90));g.save();g.translate(b.x+ca*34,b.y+sa*34);g.rotate(b.a);g.fillStyle='rgba(200,200,200,.5)';g.fillRect(0,-h,1500,h*2);g.fillStyle='#fff';g.fillRect(0,-h*.6,1500,h*1.2);g.restore();}
 g.translate(b.x,b.y);g.rotate(b.a-1.5708);const gap=b.fired?15:15*k0;g.translate(0,b.fired?-9*Math.max(0,1-fk*2):0);g.drawImage(SKULL,-28,-20);g.drawImage(JAW,-28,13+gap);
 g.fillStyle='rgba(255,255,255,'+(b.fired?1:.3+.6*k0)+')';g.beginPath();g.arc(0,30+gap/2,b.fired?10+6*Math.random():3+11*k0,0,7);g.fill();g.restore();}
function gbUpd(h){if(!h.fired){if(h.tg.dead){const n=eN(h.src);if(n)h.tg=n;}const e=h.tg;const rd=h.rad||170;h.x=h.rad?e.x+Math.cos(h.ang0)*rd:cl(e.x+Math.cos(h.ang0)*rd,AR.x+28,AR.x+AR.w-28);h.y=h.rad?e.y+Math.sin(h.ang0)*rd:cl(e.y+Math.sin(h.ang0)*rd,AR.y+28,AR.y+AR.h-28);h.a=Math.atan2(e.y-h.y,e.x-h.x);
 if(T()>=h.fire){h.fired=1;if(!h.noifr||h.idx%3===0)(E.so='sans',play('sansFire'));sh(3);burst(h.x,h.y,8,'#fff',200,3,0,.4);const ex=Math.cos(h.a),ey=Math.sin(h.a);
  for(const o of foes(h.src))if(segd(o.x,o.y,h.x+ex*34,h.y+ey*34,h.x+ex*1500,h.y+ey*1500)<30*E.bk+o.r*.6)dmg(h.src,o,h.dm!==undefined?h.dm:ST.sans.gbDmg,h.noifr?{karma:1,noifr:1}:KAR);}}}
function sBlast(f){for(let i=0;i<ST.sans.gbN;i++)schedF(f,i*.3,()=>{const e=eN(f);if(!e)return;(E.so='sans',play('sansSummon'));addH({k:'gb',src:f,tg:e,ang0:rnd()*6.283,x:e.x,y:e.y,a:0,r:0,start:T(),fire:T()+.6,end:T()+.9,life:.9,fired:0,upd:gbUpd,draw:gbDraw});});}
const DIRS=[[-1,0],[1,0],[0,-1],[0,1]];   /* left, right, up, down */
/* where a ball slammed towards (nx,ny) meets the wall; in the plus arena that depends on which arm it is in */
const wallPt=(e,nx,ny)=>{const P=E.PLUS,H=E.PHT,cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,inH=Math.abs(e.y-cy)<=H,inV=Math.abs(e.x-cx)<=H;
 return{x:nx<0?(P&&!inH?cx-H:AR.x)+e.r:nx>0?(P&&!inH?cx+H:AR.x+AR.w)-e.r:e.x,y:ny<0?(P&&!inV?cy-H:AR.y)+e.r:ny>0?(P&&!inV?cy+H:AR.y+AR.h)-e.r:e.y};};
function sSlam(f){for(let i=0;i<ST.sans.gsN;i++)schedF(f,i*.9,()=>{const e=eN(f);if(!e)return;e.soul=T()+1;(E.so='sans',play('sansSoul'));
 fx({k:'tether',dur:.6,draw:(g,k,a)=>{g.globalAlpha=.35+.5*a;g.lineWidth=3;g.strokeStyle='#fff';g.beginPath();g.moveTo(f.x,f.y);g.lineTo(e.x,e.y);g.stroke();}});
 const d=DIRS[(rnd()*4)|0],nx=d[0],ny=d[1];
 schedF(f,.6,()=>{if(e.dead)return;const wp=wallPt(e,nx,ny),wx=wp.x,wy=wp.y;
  for(let j=0;j<8;j++)fx({k:'ghost',x:e.x+(wx-e.x)*j/7,y:e.y+(wy-e.y)*j/7,r:e.r,c:BLU,dur:.15+.05*j});e.tw={x0:e.x,y0:e.y,x1:wx,y1:wy,t0:T(),d:.2};
  sched(.2,()=>{
   spr('slam',wx+nx*20,wy+ny*20,2.2,nx<0?-1.57:nx>0?1.57:ny<0?3.1416:0);burst(wx,wy,14,['#fff','#999'],280,5,400,.8);sh(6);(E.so='sans',play('sansImpact'));
   if(!e.dead){dmg(f,e,ST.sans.gsDmg,KAR);const sp=Math.hypot(e.vx,e.vy)||150;e.vx=-nx*sp*.7;e.vy=-ny*sp*.7;}});});});}
/* Blaster Circle (after 5 attacks): dozens of blasters ring the nearest enemy and all fire at it */
function sCircle(f){const e=eN(f),S=ST.sans;if(!e)return;const N=S.bcN,R=Math.min(340,Math.max(AR.w,AR.h)*.3);(E.so='sans',play('sansSummon'));   /* one summon sound for the whole circle */
 for(let i=0;i<N;i++){const fire=T()+S.bcCh+i*.03;addH({k:'gb',src:f,tg:e,ang0:i*6.2832/N,rad:R,x:e.x,y:e.y,a:0,r:0,start:T(),fire,end:fire+.35,life:S.bcCh+i*.03+.35,fired:0,upd:gbUpd,draw:gbDraw,dm:S.bcDmg,noifr:1,idx:i});}}
/* Gravity Pierce (after 5 attacks): red boxes warn, the target is slammed into a wall, bones pierce through and trap it */
function sPierce(f){const S=ST.sans;for(let i=0;i<S.gpN;i++)schedF(f,i*(S.gpTrap+1.1),()=>{const e=eN(f);if(!e)return;e.soul=T()+1.2;(E.so='sans',play('sansSoul'));const d=DIRS[(rnd()*4)|0],nx=d[0],ny=d[1];
 const spot=()=>wallPt(e,nx,ny);let sp=spot();
 fx({k:'tether',dur:.6,draw:(g,k,a)=>{g.globalAlpha=.35+.5*a;g.lineWidth=3;g.strokeStyle='#fff';g.beginPath();g.moveTo(f.x,f.y);g.lineTo(e.x,e.y);g.stroke();}});
 fx({k:'rbox',dur:.9,draw:(g,k)=>{sp=spot();const z=e.r+24;g.globalAlpha=Math.floor(k*16)%2?.35:.95;g.strokeStyle='#ff2a2a';g.lineWidth=4;g.strokeRect(sp.x-z,sp.y-z,z*2,z*2);g.strokeRect(sp.x-z*.6,sp.y-z*.6,z*1.2,z*1.2);}});
 schedF(f,.6,()=>{if(e.dead)return;sp=spot();for(let j=0;j<8;j++)fx({k:'ghost',x:e.x+(sp.x-e.x)*j/7,y:e.y+(sp.y-e.y)*j/7,r:e.r,c:BLU,dur:.15+.05*j});e.tw={x0:e.x,y0:e.y,x1:sp.x,y1:sp.y,t0:T(),d:.2};
  sched(.2,()=>{spr('slam',sp.x+nx*20,sp.y+ny*20,2.6,nx<0?-1.57:nx>0?1.57:ny<0?3.1416:0);burst(sp.x,sp.y,18,['#fff','#999'],320,5,400,.8);sh(9);(E.so='sans',play('sansImpact',1.15));if(e.dead)return;
   e.frz=T()+S.gpTrap;e.vx=e.vy=0;   /* pinned against the wall, inside the red box */
   e.soul=Math.max(e.soul,T()+S.gpTrap+.15);
   {const z=e.r+24,Lb=e.r*2+34,wx=sp.x+nx*e.r,wy=sp.y+ny*e.r,tx=Math.abs(ny),ty=Math.abs(nx),n=Math.max(3,Math.floor(z*2/16));
    fx({k:'bones',dur:S.gpTrap,draw:(g,k)=>{const u=Math.min(1,k*9,(1-k)*9);g.save();g.strokeStyle='#ff2a2a';g.lineWidth=4;g.globalAlpha=.9;g.strokeRect(sp.x-z,sp.y-z,z*2,z*2);
     g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=8;g.lineCap='round';g.globalAlpha=1;
     for(let q=0;q<n;q++){const off=-z+10+q*(z*2-20)/(n-1),bx=wx+tx*off,by=wy+ty*off,ex=bx-nx*Lb*u,ey=by-ny*Lb*u;g.beginPath();g.moveTo(bx,by);g.lineTo(ex,ey);g.stroke();g.beginPath();g.arc(ex,ey,6,0,7);g.fill();}g.restore();}});   /* bones erupt out of the wall through the red box */
    sched(.1,()=>{if(!e.dead){dmg(f,e,S.gpDmg,KAR);burst(e.x,e.y,14,['#fff','#ddd'],260,4,0,.5);sh(5);}});}
   sched(S.gpTrap,()=>{if(!e.dead){e.vx=-nx*260;e.vy=-ny*260;}});});});});}
/* ===================== MAHORAGA ===================== */
function mReach(f,e){if(Math.hypot(e.x-f.x,e.y-f.y)>200){const a=Math.atan2(f.y-e.y,f.x-e.x);jump(f,e.x+Math.cos(a)*140,e.y+Math.sin(a)*140,'#8a8a9a',12);}}
function mStrike(f,e,dir,dm){const a=Math.atan2(e.y-f.y,e.x-f.x),tx=e.x,ty=e.y;f.sw={t0:T(),dir};cres(f,a);
 schedF(f,.07,()=>{spr('punch',tx,ty,3.2,a);spr('spark',tx,ty,1.7);spr('rock',tx,ty+14,1.6);burst(tx,ty,18,['#cfcfcf','#fff','#8a8a9a'],380,5,500,.7,a);ring(tx,ty,ST.mah.spR,'#bfe9ff',.18);sh(4);(E.so='mah',thud());
  if(!e.dead)dmg(f,e,dm);for(const o of foes(f))if(o!==e&&Math.hypot(o.x-tx,o.y-ty)<ST.mah.spR+o.r)dmg(f,o,ST.mah.spDmg);});}
function mSword(f){for(let i=0;i<ST.mah.swN;i++)schedF(f,i*.45,()=>{const e=eN(f);if(!e)return;mReach(f,e);mStrike(f,e,i%2?1:-1,ST.mah.swDmg);});}
const pool=(x,y)=>fx({k:'pool',x,y,dur:.9,draw:(g,k)=>{const sz=k<.2?k/.2:(k>.7?(1-k)/.3:1);g.globalAlpha=.9;g.fillStyle='#16161f';g.strokeStyle='#6a6a88';g.lineWidth=2;g.beginPath();g.ellipse(x,y,E.R0*1.2*sz,E.R0*.42*sz,0,0,7);g.fill();g.stroke();}});
/* Shadow Emergence: sink into a shadow, rise beside the target and cut */
function mShadow(f){for(let i=0;i<ST.mah.shN;i++)schedF(f,i*.6,()=>{const e=eN(f);if(!e)return;let ex,ey;pool(f.x,f.y+f.r*.6);f.hid=1;
 schedF(f,.2,()=>{const an=i*1.7+.5;ex=cl(e.x+Math.cos(an)*110,AR.x+f.r,AR.x+AR.w-f.r);ey=cl(e.y+Math.sin(an)*110,AR.y+f.r,AR.y+AR.h-f.r);{const q=domPt(f,ex,ey);ex=q[0];ey=q[1];}pool(ex,ey+f.r*.6);});
 schedF(f,.45,()=>{f.x=ex;f.y=ey;f.hid=0;burst(ex,ey,18,['#5a5a6e','#8a8a9e','#fff'],320,6,500,.7,-1.57);spr('dust',ex,ey+f.r*.6,1.6);const t2=e.dead?eN(f):e;if(t2)mStrike(f,t2,i%2?1:-1,ST.mah.shDmg);});});}
function slamAt(f,tx,ty,R,gold,dm,a){f.sw={t0:T(),dir:1};spr('slam',tx,ty+22,gold?4.5:3.2);spr('rock',tx,ty+10,gold?3.4:2.6);ring(tx,ty,R,gold?GOLD:'#fff',.4);if(gold){ring(tx,ty,R*.6,'#fff',.35);spr('ring',tx,ty,3);}
 for(let k=0;k<8;k++){const ca=k*.785+.3,l=110+(k%3)*30;line(tx,ty,tx+Math.cos(ca)*l,ty+Math.sin(ca)*l,3,gold?GOLD:'#aaa',.6);}
 burst(tx,ty,gold?50:34,gold?[GOLD,'#fff','#c9a227']:['#9a9a9a','#fff','#6a6a6a'],gold?700:520,6,600,1,a);sh(gold?20:12);(E.so='mah',thud(1));blast(f,tx,ty,R,dm);}
function mRush(f){for(let i=0;i<ST.mah.rsN;i++)schedF(f,i*.6,()=>{const e=eN(f);if(!e)return;const a=Math.atan2(e.y-f.y,e.x-f.x),tx=e.x,ty=e.y;jump(f,tx-Math.cos(a)*95,ty-Math.sin(a)*95,'#bbb',16);
 schedF(f,.1,()=>slamAt(f,tx,ty,ST.mah.rsR,0,ST.mah.rsDmg,a));});}
/* Energy-Transmuted Slash: a shockwave cone that expands outward and cuts every enemy it passes through */
function mEslash(f){const M=ST.mah,half=M.esAng*Math.PI/360,SPD=2200;for(let i=0;i<M.esN;i++)schedF(f,i*.5,()=>{const e=eN(f);if(!e)return;const a=Math.atan2(e.y-f.y,e.x-f.x);f.sw={t0:T(),dir:i%2?1:-1};cres(f,a);burst(f.x,f.y,14,['#bfe9ff','#fff'],450,4,0,.6,a);(E.so='mah',thud());(E.so='mah',zap());
 addH({k:'econe',src:f,x:f.x,y:f.y,vx:0,vy:0,r:0,dmg:M.esDmg,a,half,rad:0,life:M.esLen/SPD+.3,
  upd:(h,dt)=>{h.rad=Math.min(M.esLen,h.rad+SPD*dt);const K=h.bk||1;for(const o of foes(h.src)){if(h.grp.has(o))continue;const dx=o.x-h.x,dy=o.y-h.y,d=Math.hypot(dx,dy);if(d>h.rad*K+o.r)continue;let da=Math.atan2(dy,dx)-h.a;da=Math.atan2(Math.sin(da),Math.cos(da));
   if(Math.abs(da)<=h.half+Math.asin(Math.min(1,o.r/Math.max(d,1)))){h.grp.add(o);dmg(h.src,o,h.dmg);spr('spark',o.x,o.y,1.8);spr('ring',o.x,o.y,1.2,h.a);burst(o.x,o.y,12,['#bfe9ff','#fff'],300,4,0,.5,h.a);sh(3);}}},
  draw:(g,h)=>{const al=Math.min(1,h.life/.25);g.save();g.translate(h.x,h.y);g.rotate(h.a);g.globalAlpha=al*.22;g.fillStyle='#bfe9ff';g.beginPath();g.moveTo(0,0);g.arc(0,0,h.rad,-h.half,h.half);g.closePath();g.fill();
   g.lineCap='round';for(let w=0;w<3;w++){const rr=h.rad-w*30;if(rr<=0)continue;g.globalAlpha=al*(1-w*.28);g.strokeStyle=w%2?'#fff':'#bfe9ff';g.lineWidth=11-w*3;g.beginPath();g.arc(0,0,rr,-h.half,h.half);g.stroke();}g.restore();}});});}
function adSword(f){const e=eN(f);if(!e)return;mReach(f,e);const a=Math.atan2(e.y-f.y,e.x-f.x),tx=e.x,ty=e.y;f.sw={t0:T(),dir:1};cres(f,a);schedF(f,.08,()=>slamAt(f,tx,ty,ST.mah.adSwR,1,ST.mah.adSw,a));}
function adRush(f){const e=eN(f);if(!e)return;const a=Math.atan2(e.y-f.y,e.x-f.x),tx=e.x,ty=e.y;jump(f,tx-Math.cos(a)*95,ty-Math.sin(a)*95,GOLD,16);schedF(f,.1,()=>slamAt(f,tx,ty,ST.mah.adRsR,1,ST.mah.adRs,a));}
function adapt(f){f.adDone=1;f.hid=0;f.ad=T();f.frz=T()+1;f.qi=0;f.next=T()+1.2;f.gen++;
 spr('ring',f.x,f.y,2.2);ring(f.x,f.y,170,GOLD,.5);ring(f.x,f.y,100,'#fff',.35);burst(f.x,f.y,26,[GOLD,'#fff'],330,5,0,.8);sh(8);(E.so='mah',thud(1));
 for(const o of foes(f)){const a=Math.atan2(o.y-f.y,o.x-f.x);o.vx+=Math.cos(a)*300;o.vy+=Math.sin(a)*300;}}
/* ===================== WITHER ===================== */
E.expl=(f,x,y,r,dm,blue)=>expl(f,x,y,r,dm,blue);
function expl(f,x,y,r,dm,blue){(E.so='wither',E.sfx('wExpl',blue?1:.8,jit(1,.1),'we'));spr('slam',x,y,blue?4.5:2.4);ring(x,y,r*1.1,blue?'#4ac8ff':'#9a9cab',.4);if(blue)ring(x,y,r*.7,'#fff',.3);
 burst(x,y,blue?26:12,blue?['#4ac8ff','#fff','#555']:['#555','#2a2b30','#9a9cab'],blue?520:360,6,500,.9);sh(blue?14:7);(E.so='wither',thud(blue));blast(f,x,y,r,dm,{wither:1});}
function wBirth(f){f.chg=T();f.invT=T()+3.1;   /* invulnerable during the Birth Detonation */
 for(let i=0;i<20;i++)schedF(f,i*.15,()=>{const an=Math.random()*6.28;E.PT.push({x:f.x+Math.cos(an)*150,y:f.y+Math.sin(an)*150,vx:-Math.cos(an)*320,vy:-Math.sin(an)*320,c:'#cfe6ff',s:4,g:0,l:.45,t:T(),r:0});});
 schedF(f,3,()=>{f.chg=0;expl(f,f.x,f.y,ST.wither.bdR,ST.wither.bdDmg,1);(E.so='wither',E.sfx('wSpawn',1,1,'wsp'));sh(22);ring(f.x,f.y,520,'#fff',.7);for(const o of foes(f)){const a=Math.atan2(o.y-f.y,o.x-f.x);o.vx+=Math.cos(a)*450;o.vy+=Math.sin(a)*450;}});}
function skDraw(g,s){g.save();g.translate(s.x,s.y);g.rotate(s.a);const z=s.blue?24:19;if(s.blue){g.shadowColor='#4ac8ff';g.shadowBlur=18;}g.fillStyle=s.blue?'#7fd8ff':'#0a0a0d';g.strokeStyle=s.blue?'#fff':'#8a8d9a';g.lineWidth=2;g.fillRect(-z,-z,z*2,z*2);g.strokeRect(-z,-z,z*2,z*2);g.shadowBlur=0;
 g.fillStyle=s.blue?'#0a2a44':'#cfd2e0';g.fillRect(-z*.6,-z*.4,z*.4,z*.4);g.fillRect(z*.2,-z*.4,z*.4,z*.4);g.fillRect(-z*.4,z*.3,z*.8,z*.25);g.restore();}
function skUpd(s,dt){let tg=s.tg;if(!tg||tg.dead){tg=s.tg=eN(s.src)||null;if(!tg){s.life=0;return;}}
 let d=Math.atan2(tg.y-s.y,tg.x-s.x)-s.a;d=Math.atan2(Math.sin(d),Math.cos(d));const m=s.turn*dt;s.a+=Math.max(-m,Math.min(m,d));
 const px=s.x,py=s.y; s.x+=Math.cos(s.a)*s.sp*dt;s.y+=Math.sin(s.a)*s.sp*dt;if(Math.random()<.5)E.PT.push({x:s.x,y:s.y,vx:0,vy:0,c:s.blue?'#4ac8ff':'#555',s:4,g:0,l:.3,t:T(),r:0});
 let hit=s.life<=dt;if(!hit)for(const o of F)if(!o.dead&&o.tm!==s.src.tm&&segd(o.x,o.y,px,py,s.x,s.y)<o.r+s.rr*.6){hit=true;break;}
 if(hit){const w=ST.wither;expl(s.src,s.x,s.y,s.blue?w.chR:w.skR,s.dm!==undefined?s.dm:(s.blue?w.chDmg:w.skDmg),s.blue);s.life=0;}}
function launch(f,tg,blue,a0,turn,dm){if(!tg)return;(E.so='wither',E.sfx('wShoot',.8,jit(1,.1),'wsh'));addH({k:'sk',src:f,tg,blue,sp:blue?240:420,turn:turn||(blue?ST.wither.chTurn:ST.wither.skTurn),dm,x:f.x,y:f.y,a:a0!==undefined?a0:Math.atan2(tg.y-f.y,tg.x-f.x),r:0,rr:(blue?24:19)*E.bk,life:5,upd:skUpd,draw:skDraw});}
/* Skull Barrage (after armor): volleys of skulls that leave at a wide angle, then curve onto the same or different enemies */
function wVolley(f){const w=ST.wither,n=Math.max(1,w.sbN),spread=w.sbAng*Math.PI/180;for(let v=0;v<w.sbV;v++)schedF(f,v*.55,()=>{const l=tgts(f);if(!l.length)return;const e0=l[(rnd()*l.length)|0],base=Math.atan2(e0.y-f.y,e0.x-f.x);
 for(let i=0;i<n;i++)schedF(f,i*.14,()=>{const l2=tgts(f);if(!l2.length)return;const tg=rnd()<.5?e0:l2[(rnd()*l2.length)|0];launch(f,tg,0,base+(n>1?(i/(n-1)-.5)*spread:0),w.sbTurn,w.sbDmg);});});}
function wBarrage(f){const w=ST.wither,n=w.skN;for(let i=0;i<n;i++)schedF(f,n>1?i*w.skWin/(n-1):0,()=>{const l=tgts(f);if(!l.length)return;launch(f,i?l[(rnd()*l.length)|0]:nearest(f,l),0);});}
function wCharged(f){for(let i=0;i<ST.wither.chN;i++)schedF(f,i*.3,()=>launch(f,eN(f),1));}
/* shortest distance s along a ray (unit dx,dy) before a ball of radius r would run into a corner notch of the plus arena */
const rayVoid=(x0,y0,dx,dy,r,s)=>{for(const v of E.VOIDS){let a=-1e9,b=1e9;for(const [p,d,lo,hi] of [[x0,dx,v[0]-r,v[2]+r],[y0,dy,v[1]-r,v[3]+r]]){if(Math.abs(d)<1e-9){if(p<=lo||p>=hi){a=1e9;b=-1e9;}continue;}let u=(lo-p)/d,w=(hi-p)/d;if(u>w){const q=u;u=w;w=q;}a=Math.max(a,u);b=Math.min(b,w);}if(a<b&&a>1e-6&&a<s)s=a;}return s;};
function wDash(f){for(let i=0;i<ST.wither.dsN;i++)schedF(f,i*.55,()=>{const m=eN(f),x0=f.x,y0=f.y;let dx,dy;if(m&&Math.hypot(m.x-x0,m.y-y0)>200){dx=m.x-x0;dy=m.y-y0;}else{dx=AR.x+AR.w/2-x0;dy=AR.y+AR.h/2-y0;if(Math.hypot(dx,dy)<40){dx=1;dy=.3;}}
 const l=Math.hypot(dx,dy);dx/=l;dy/=l;let s=1e9;if(dx>0)s=Math.min(s,(AR.x+AR.w-f.r-x0)/dx);if(dx<0)s=Math.min(s,(AR.x+f.r-x0)/dx);if(dy>0)s=Math.min(s,(AR.y+AR.h-f.r-y0)/dy);if(dy<0)s=Math.min(s,(AR.y+f.r-y0)/dy);
 if(E.PLUS)s=rayVoid(x0,y0,dx,dy,f.r,s);   /* plus arena: the dash stops at a corner notch instead of cutting through it */
 jump(f,x0+dx*s,y0+dy*s,'#9a9cab',20);(E.so='wither',E.sfx('wDoor',.9,1,'wdr'));line(x0,y0,f.x,f.y,60,'#6a6c78',.3);
 for(const o of foes(f))if(segd(o.x,o.y,x0,y0,f.x,f.y)<f.r+o.r)dmg(f,o,ST.wither.dsDmg,{wither:1});
 for(let k=0;k<=8;k++)burst(x0+(f.x-x0)*k/8,y0+(f.y-y0)*k/8,4,['#555','#9a9cab','#2a2b30'],420,6,500,.8);spr('slam',f.x,f.y,3);sh(14);(E.so='wither',thud(1));});}
function armor(f){const w=ST.wither;f.arm=1;f.frz=T()+.8;f.qi=0;f.next=T()+2.5;f.gen++;expl(f,f.x,f.y,w.smR,w.smDmg,0);
 for(let i=0;i<w.smN;i++){const a=i*6.2832/w.smN+.8,k=mkF('skel',f.tm,f.ring,f.x+Math.cos(a)*110,f.y+Math.sin(a)*110,0);k.minion=1;k.owner=f;k.vx=k.vy=0;k.at=T()+1;F.push(k);spr('poof',k.x,k.y,1.6);}}
/* ===================== ONE PUNCH MAN ===================== */
function fistShape(sl){g.fillStyle='#d42a2a';g.beginPath();for(let i=0;i<6;i++){const a=i*1.047;g.lineTo(Math.cos(a)*34,Math.sin(a)*30);}g.fill();g.fillStyle=sl||YEL;g.fillRect(-36,-7,18,14);g.strokeStyle='#7a0d0d';g.lineWidth=5;for(let i=-1;i<2;i++){g.beginPath();g.arc(30,i*20,13,-1.4,1.4);g.stroke();}}
const flyFist=(x1,y1,x2,y2,a,s,dur,sl)=>{const K=E.bk;return fx({k:'pf',dur,draw:(g,k,al)=>{const e=Math.min(1,k*1.4);for(let i=2;i>=0;i--){const kk=Math.max(0,e-i*.18);g.save();g.globalAlpha=(k<.7?1:(1-k)/.3)*(1-i*.3);g.translate(x1+(x2-x1)*kk,y1+(y2-y1)*kk);g.rotate(a);g.scale(s*K,s*K);fistShape(sl);g.restore();}}});};
function oPunch(f,ox,oy,e,dm){if(!e||e.dead)return;const tx=e.x,ty=e.y,a=Math.atan2(ty-oy,tx-ox),ca=Math.cos(a),sa=Math.sin(a);
 flyFist(ox+ca*f.r*.6,oy+sa*f.r*.6,tx-ca*(e.r+16),ty-sa*(e.r+16),a,1.1,.08);
 schedF(f,.07,()=>{spr('punch',tx-ca*(e.r-4),ty-sa*(e.r-4),3.4,a);spr('spark',tx,ty,1.8);burst(tx,ty,18,[YEL,'#fff','#ff5a2a'],380,5,300,.5,a);ring(tx,ty,75,YEL,.18);sh(5);(E.so='opm',play('opmPunch',1,.94+Math.random()*.12));if(!e.dead)dmg(f,e,dm);});}
function oReach(f,e){if(Math.hypot(e.x-f.x,e.y-f.y)>190){const a=Math.atan2(f.y-e.y,f.x-e.x);jump(f,e.x+Math.cos(a)*150,e.y+Math.sin(a)*150,YEL);}}
function oNormal(f){for(let i=0;i<ST.opm.npN;i++)schedF(f,i*.2,()=>{const e=eN(f);if(!e)return;oReach(f,e);oPunch(f,f.x,f.y,e,ST.opm.npDmg);});}
let hs=1;function oHops(f){for(let i=0;i<ST.opm.hpN;i++)schedF(f,i*.25,()=>{const e=eN(f);if(!e)return;fx({k:'ghost',x:f.x,y:f.y,r:f.r,c:YEL,dur:.4});spr('dust',f.x,f.y+f.r*.6,1.3);
 const a=Math.atan2(f.y-e.y,f.x-e.x)+(hs=-hs)*1.2,p=wallPos({x:e.x+Math.cos(a)*110,y:e.y+Math.sin(a)*110},f.r);const pq=domPt(f,p.x,p.y);f.x=pq[0];f.y=pq[1];oPunch(f,f.x,f.y,e,ST.opm.hpDmg);});}
/* Serious Table Flip: each volley erupts across one random half of the arena; debris flies as high as the arena is tall */
function oFlip(f){const o=ST.opm,FL=AR.y+AR.h-6,HH=AR.h,hw=AR.w/2;for(let i=0;i<o.tfN;i++)schedF(f,i*.45,()=>{const left=rnd()<.5,x0=left?AR.x:AR.x+hw;
 fx({k:'half',dur:.3,draw:(g,k,a)=>{g.globalAlpha=a*.2;g.fillStyle=YEL;g.fillRect(x0,AR.y,hw,AR.h);}});
 schedF(f,.25,()=>{(E.so='opm',thud(1));sh(9);[.15,.5,.85].forEach(p=>spr('rock',x0+hw*p,FL-10,2.8));
  for(let j=0;j<24;j++)E.PT.push({x:x0+rnd()*hw,y:FL,vx:(Math.random()-.5)*300,vy:-Math.sqrt(2*900*HH*(.2+Math.random()*.6)),c:['#c9a227','#999','#fff','#6b4a1d'][j%4],s:4+Math.random()*5,g:900,l:1.4,t:T(),r:Math.random()*6});
  const n=Math.max(1,Math.round(o.tfD*hw/240));for(let k=0;k<n;k++){const vy=-Math.sqrt(2*900*HH*(.35+rnd()*.65));
   addH({k:'deb',src:f,x:x0+(k+.5+(rnd()-.5)*.7)/n*hw,y:FL-6,vx:(rnd()-.5)*160,vy,r:10,dmg:o.tfDmg,life:6,
    upd:(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;h.vy+=900*dt;if(h.vy>0&&h.y>FL+30)h.life=0;},draw:(g,h)=>{g.fillStyle=['#c9a227','#999','#fff','#6b4a1d'][k%4];g.fillRect(h.x-5,h.y-5,10,10);}});}});});}
function vanish(f,d,e0){f.hid=1;schedF(f,d,()=>{f.hid=0;const e=e0.dead?eN(f):e0;if(e){const a=rnd()*6.283,q=domPt(f,e.x+Math.cos(a)*150,e.y+Math.sin(a)*150);jump(f,q[0],q[1],YEL,10);}});}   /* body invisible and invincible while the afterimages exist, then dodges back in */
function oOmni(f){const e0=eN(f);if(!e0)return;oReach(f,e0);vanish(f,.4+ST.opm.omN*.12+.1,e0);
 fx({k:'omni',dur:.4+ST.opm.omN*.12+.3,draw:g=>{const e=e0.dead?null:e0;if(!e)return;g.globalAlpha=.4;g.fillStyle=YEL;for(let j=0;j<5;j++){const a=j*1.2566;g.beginPath();g.arc(e.x+Math.cos(a)*140,e.y+Math.sin(a)*140,f.r,0,7);g.fill();}g.globalAlpha=1;}});
 for(let s=0;s<ST.opm.omN;s++)schedF(f,.4+s*.12,()=>{const e=eN(f)||e0,a=(s%5)*1.2566;if(e&&!e.dead)oPunch(f,e.x+Math.cos(a)*140,e.y+Math.sin(a)*140,e,ST.opm.omDmg);});}
function oSerious(f){const o=ST.opm;f.pulse=T()+o.spCh;schedF(f,o.spCh,()=>{f.pulse=0;const e=eN(f);if(!e)return;const a=Math.atan2(e.y-f.y,e.x-f.x),ca=Math.cos(a),sa=Math.sin(a);
 flyFist(f.x,f.y,e.x-ca*55,e.y-sa*55,a,2.8,.1,'#2a4fd0');
 schedF(f,.09,()=>{line(f.x,f.y,f.x+ca*1500,f.y+sa*1500,130,YEL,.5);fx({k:'fist',dur:.6,draw:(g,k,al)=>{g.save();g.translate(e.x,e.y);g.rotate(a);g.scale(1+k*.5,1+k*.5);fistShape('#2a4fd0');g.restore();}});
  ring(e.x,e.y,300,YEL,.55);ring(e.x,e.y,180,'#fff',.4);spr('slam',e.x,e.y+25,5);spr('ring',e.x,e.y,5);spr('spark',e.x,e.y,4);burst(e.x,e.y,130,[YEL,'#fff','#999','#c9a227'],800,7,500,1.5,a);sh(34);(E.so='opm',play('opmSerious'));
  for(const t2 of foes(f))if(segd(t2.x,t2.y,f.x,f.y,f.x+ca*1500,f.y+sa*1500)<65+t2.r*.5)dmg(f,t2,o.spDmg);});});}
/* Normal Punch: a one-off, weaker Serious Punch */
function oNPunch(f){const o=ST.opm;f.pulse=T()+o.npuCh;schedF(f,o.npuCh,()=>{f.pulse=0;const e=eN(f);if(!e)return;const a=Math.atan2(e.y-f.y,e.x-f.x),ca=Math.cos(a),sa=Math.sin(a);
 flyFist(f.x,f.y,e.x-ca*(e.r+20),e.y-sa*(e.r+20),a,1.6,.09);
 schedF(f,.08,()=>{line(f.x,f.y,f.x+ca*1500,f.y+sa*1500,60,YEL,.35);ring(e.x,e.y,150,YEL,.4);spr('slam',e.x,e.y+20,3);spr('spark',e.x,e.y,2.6);burst(e.x,e.y,50,[YEL,'#fff','#999'],600,6,400,1,a);sh(18);(E.so='opm',play('opmNormal'));(E.so='opm',play('opmNormalExp'));
  for(const t2 of foes(f))if(segd(t2.x,t2.y,f.x,f.y,f.x+ca*1500,f.y+sa*1500)<30+t2.r*.5)dmg(f,t2,o.npuDmg);});});}
/* Serious Side Hops: dozens of afterimages race around the arena while normal punches land from random ones */
function oShops(f){const o=ST.opm,N=o.shN,cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,RR=Math.min(AR.w,AR.h)*.42,D=o.shDur,t0=T(),pos=i=>{const an=i*6.2832/N+(T()-t0)*o.shRot;return[cx+Math.cos(an)*RR,cy+Math.sin(an)*RR];};
 vanish(f,D+.35,eN(f)||{dead:1});fx({k:'afterimgs',dur:D+.3,draw:(g,k,a)=>{g.globalAlpha=.35*Math.min(1,k*8)*Math.min(1,a*6);g.fillStyle=YEL;for(let i=0;i<N;i++){const q=pos(i);g.beginPath();g.arc(q[0],q[1],f.r*.8,0,7);g.fill();}}});
 const n=Math.max(1,Math.round(D*o.shRate));for(let i=0;i<n;i++)schedF(f,.3+i/o.shRate,()=>{const l=tgts(f);if(!l.length)return;const e=l[(rnd()*l.length)|0],q=pos((rnd()*N)|0);oPunch(f,q[0],q[1],e,o.shDmg);});}
/* Omni Serious Punch: time slows, 8 afterimages close in, then all throw a Serious Punch at once for flat damage */
function oOmniX(f){const o=ST.opm,e0=eN(f);if(!e0)return;const N=o.omxN,T0=.5,R1=520,R2=140,t0=T();E.ts=o.omxSlow;sched(T0,()=>{E.ts=1;});vanish(f,T0+.65,e0);   /* body vanishes while the afterimages punch, then dodges back in */
 const rad=()=>{const u=Math.min(1,(T()-t0)/T0),e=1-Math.pow(1-u,3);return R1+(R2-R1)*e;};
 fx({k:'omx',dur:T0+.9,draw:(g,k)=>{const e=e0.dead?null:e0;if(!e)return;if(T()-t0<T0){g.globalAlpha=.14;g.fillStyle='#6a8cff';g.fillRect(AR.x,AR.y,AR.w,AR.h);}g.globalAlpha=.5;g.fillStyle=YEL;const rr=rad();for(let i=0;i<N;i++){const an=i*6.2832/N;g.beginPath();g.arc(e.x+Math.cos(an)*rr,e.y+Math.sin(an)*rr,f.r*.85,0,7);g.fill();}}});
 sched(T0+.2,()=>{const e=e0.dead?eN(f):e0;if(!e)return;for(let i=0;i<N;i++){const an=i*6.2832/N,ox=e.x+Math.cos(an)*R2,oy=e.y+Math.sin(an)*R2,a=Math.atan2(e.y-oy,e.x-ox);flyFist(ox,oy,e.x-Math.cos(a)*e.r,e.y-Math.sin(a)*e.r,a,2.8,.1,'#2a4fd0');line(ox,oy,e.x,e.y,130,YEL,.3);}
  schedF(f,.1,()=>{ring(e.x,e.y,300,YEL,.55);ring(e.x,e.y,180,'#fff',.4);spr('slam',e.x,e.y+25,5);spr('ring',e.x,e.y,5);spr('spark',e.x,e.y,4);burst(e.x,e.y,120,[YEL,'#fff','#999'],800,7,500,1.4);sh(34);(E.so='opm',play('opmOmni'));blast(f,e.x,e.y,90,o.omxDmg,{noifr:1});});});}
/* ===================== ROARING KNIGHT ===================== */
const LK=LONG?1.6:1,RAY=2600;
const kSlash=(f,tx,ty,mute)=>{const a=Math.atan2(ty-f.y,tx-f.x);f.sw={t0:T(),dir:rnd()<.5?1:-1,a};cres(f,a,KP(f).ln);if(!mute)(E.so=OW(typeof f!=='undefined'?f:0,'knight'),E.slash(.5));};   /* the Knight physically swings his sword */
const toothDraw=(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(h.ang);g.scale(h.s||1,h.s||1);const p=KP(h.src);g.fillStyle=p.z?p.fl:'#fff';g.strokeStyle=p.z?p.ln:'#fff';g.lineWidth=p.z?2.5:2;g.beginPath();g.moveTo(12,0);g.lineTo(-8,-7);g.lineTo(-8,7);g.closePath();g.fill();g.stroke();g.restore();};
const tooth=(f,x,y,a,v,dm,life,s)=>addH({k:'tooth',src:f,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,ang:a,s:s||1.1,r:10*(s||1.1)/1.1,dmg:dm,life,die:1,draw:toothDraw});
function swordStrike(f,h,dm,o,snd){const ex=Math.cos(h.ta),ey=Math.sin(h.ta);line(h.x,h.y,h.x+ex*RAY,h.y+ey*RAY,18,'#fff',.15);if(snd)(E.so=OW(typeof f!=='undefined'?f:0,'knight'),play(snd));else{(E.so=OW(typeof f!=='undefined'?f:0,'knight'),E.slash(1.5));(E.so=OW(typeof f!=='undefined'?f:0,'knight'),E.thud());}sh(4);
 for(const q of foes(f))if(segd(q.x,q.y,h.x,h.y,h.x+ex*RAY,h.y+ey*RAY)<18+q.r*.6)dmg(f,q,dm,o);}
const swDraw=(g,h)=>{g.save();g.globalAlpha=Math.min(1,(T()-h.t0)*8);{const p=KP(h.src);spSword(h.x,h.y,h.ta,T()>=h.lk&&Math.floor(T()*24)%2==0?p.hot:p.ln,60,0,p.z?p.fl:0);}g.restore();};
function kStar(f,e0){const K=KS(f),N=LONG?K.starNL:K.starN,VM=LONG?K.starVL:1,DM=LONG?2.2:1,a0=Math.atan2(e0.y-f.y,e0.x-f.x),kx=f.x,ky=f.y,CL=LONG?1700:1100;
 (E.so=OW(typeof f!=='undefined'?f:0,'knight'),play('knBeam'));   /* purple beam sound as the star storm opens */
 fx({k:'cone',dur:1.9,draw:(g,k)=>{const L2=CL*Math.min(1,k*2.5),al=k<.7?.28:.28*(1-(k-.7)/.3);g.globalAlpha=al;g.fillStyle='#8a3ad8';g.beginPath();g.moveTo(kx,ky);g.lineTo(kx+Math.cos(a0-.6)*L2,ky+Math.sin(a0-.6)*L2);g.lineTo(kx+Math.cos(a0+.6)*L2,ky+Math.sin(a0+.6)*L2);g.closePath();g.fill();g.globalAlpha=Math.min(1,al*2.2);g.strokeStyle='#c07af0';g.lineWidth=2;g.stroke();}});
 let tEnd=0;
 for(let i=0;i<N;i++){const a=a0+(rnd()-.5)*1.15,v=(580+rnd()*200)*VM,d=(240+rnd()*260)*DM,dl=.12+rnd()*(LONG?1.3:.9),pop=.25+rnd()*.2,ca=Math.cos(a),sa=Math.sin(a);
  tEnd=Math.max(tEnd,dl+d/v+.2+pop);
  schedF(f,dl,()=>{const s=addH({k:'star',src:f,x:kx,y:ky,vx:ca*v,vy:sa*v,r:34,dmg:K.starDmg,life:8,rot:i,red:0,draw:(g,h)=>{g.fillStyle=KP(f).z?'#fff':'#0b0714';g.strokeStyle=h.red&&Math.floor(T()*18)%2==0?KP(f).hot:KP(f).ln;g.lineWidth=3.5;star6(h.x,h.y,h.r,h.rot+T()*1.2);g.fill();g.stroke();g.fillStyle=g.strokeStyle;g.beginPath();g.arc(h.x,h.y,5,0,7);g.fill();}});
   (E.so=OW(typeof f!=='undefined'?f:0,'knight'),E.slash(.3));sched(d/v,()=>{s.vx=s.vy=0;});sched(d/v+.2,()=>{s.vx=-ca*300;s.vy=-sa*300;s.red=1;});
   sched(d/v+.2+pop,()=>{s.life=0;(E.so=OW(typeof f!=='undefined'?f:0,'knight'),play('knStarExp',1,.94+rnd()*.12));for(let j=0;j<K.fragN;j++){const b=j*6.2832/K.fragN+i;tooth(f,s.x,s.y,b,380*VM,K.fragDmg,.6*(LONG?1.4:1),1.3);}burst(s.x,s.y,10,'#fff',300,4,0,.5);ring(s.x,s.y,50,'#fff',.2);
    if(i<K.starSwN){const e=eN(f);if(e)tooth(f,s.x,s.y,Math.atan2(e.y-s.y,e.x-s.x),Math.hypot(e.x-s.x,e.y-s.y)/.22+300,K.starSwDmg,.5,1.8);}});});} sched(tEnd+.12,()=>{if(window.Sfx&&Sfx.stop)Sfx.stop('knBeam',.3);});}
/* Orbiting Swords: a huge stationary ring of swords that all lock onto one target */
function kOrbit(f,e0){const K=KS(f),N=K.swN,RR=LONG?420:220,cx=e0.x,cy=e0.y;kSlash(f,cx,cy);
 fx({k:'orbring',dur:1.1+(N-1)*.22+.15,draw:(g,k,a)=>{g.globalAlpha=Math.min(1,k*8,a*6);for(let i=0;i<14;i++){const an=i*.4488+T()*1.6;spSword(cx+Math.cos(an)*RR,cy+Math.sin(an)*RR,an+1.57,KP(f).ln,45,0,KP(f).z?'#fff':0);}}});
 for(let i=0;i<N;i++){const fa=i*6.2832/N+.4,fire=1.1+i*.22,px=cl(cx+Math.cos(fa)*RR,AR.x+10,AR.x+AR.w-10),py=cl(cy+Math.sin(fa)*RR,AR.y+10,AR.y+AR.h-10);
  addH({k:'osw',src:f,tg:e0,x:px,y:py,ta:Math.atan2(cy-py,cx-px),r:0,lk:T()+fire-.3,fire:T()+fire,life:fire+.05,fired:0,
   upd:h=>{if(h.tg.dead){const n=eN(f);if(n)h.tg=n;}const e=h.tg;if(T()<h.lk){const L=h.fire-T();h.ta=Math.atan2(e.y+e.vy*L-h.y,e.x+e.vx*L-h.x);}if(!h.fired&&T()>=h.fire){h.fired=1;kSlash(f,h.x,h.y,true);swordStrike(f,h,K.swDmg,undefined,'knTrack');}},draw:swDraw});}
 /* the orbiting ring swords themselves cut anything they touch */
 const ringDur=1.1+(N-1)*.22+.15;addH({k:'ringdmg',src:f,x:cx,y:cy,r:0,life:ringDur,cd:new Map(),upd:h=>{const nowt=T();for(let i=0;i<14;i++){const an=i*.4488+nowt*1.6,px=cx+Math.cos(an)*RR,py=cy+Math.sin(an)*RR,da=an+1.57,dx=Math.cos(da)*24,dy=Math.sin(da)*24;
   for(const e of foes(f)){if(e.hid||nowt<(h.cd.get(e)||0))continue;if(segd(e.x,e.y,px-dx,py-dy,px+dx,py+dy)<e.r+8){h.cd.set(e,nowt+.4);if(dmg(f,e,K.swDmg,{noifr:1}))spr('spark',e.x,e.y,1.2);}}}}});}
/* Tracking Swords: no ring, many swords over a long stretch, each following its own target */
function kTrack(f,e0){const K=KS(f),RAD=LONG?320:240;kSlash(f,e0.x,e0.y);
 for(let i=0;i<K.trN;i++)schedF(f,i*K.trInt,()=>{const l=tgts(f);if(!l.length)return;const tg=l[(rnd()*l.length)|0],fa=rnd()*6.283,fire=T()+1;
  addH({k:'tsw',src:f,tg,fa,x:tg.x,y:tg.y,ta:0,r:0,lk:fire-.3,fire,life:1.05,fired:0,
   upd:h=>{if(h.tg.dead){const n=eN(f);if(n)h.tg=n;}const e=h.tg;if(T()<h.lk){h.x=cl(e.x+Math.cos(h.fa)*RAD,AR.x+10,AR.x+AR.w-10);h.y=cl(e.y+Math.sin(h.fa)*RAD,AR.y+10,AR.y+AR.h-10);{const L=h.fire-T();h.ta=Math.atan2(e.y+e.vy*L-h.y,e.x+e.vx*L-h.x);}}
    if(!h.fired&&T()>=h.fire){h.fired=1;kSlash(f,h.x,h.y,true);swordStrike(f,h,K.trDmg,undefined,'knTrack');}},draw:swDraw});});}
/* Rotating Slash: red tapering blades with pink bands, like the Deltarune slash */
function lens(cx,cy,an,L,w){g.save();g.translate(cx,cy);g.rotate(an);g.beginPath();g.moveTo(-L,0);g.quadraticCurveTo(0,-w,L,0);g.quadraticCurveTo(0,w,-L,0);g.fill();g.restore();}
function kRot(f){const K=KS(f),DUR=1.25,DET=.95;for(let r=0;r<K.rsN;r++)schedF(f,r*1.05,()=>{const e=eN(f);if(!e)return;kSlash(f,e.x,e.y,true);(E.so=OW(typeof f!=='undefined'?f:0,'knight'),play('knRot'));const cx=e.x,cy=e.y,n=K.rsBl+2*r,a0=r*.7,spin=4+3*r,ang=tt=>{const u=Math.min(1,tt/.85);return a0+spin*(1-Math.pow(1-u,3));};
 fx({k:'rs',dur:DUR,draw:(g,k)=>{const tt=k*DUR,an0=ang(tt),det=tt>=DET,rk=det?Math.min(1,(tt-DET)/(DUR-DET)):0;
  for(let i=0;i<n;i++){const an=an0+i*Math.PI/n,c=Math.cos(an)*1800,s2=Math.sin(an)*1800;
   if(!det){g.globalAlpha=Math.min(1,tt*3)*.8;g.lineCap='butt';g.strokeStyle=KP(f).tel;g.lineWidth=56;g.beginPath();g.moveTo(cx-c,cy-s2);g.lineTo(cx+c,cy+s2);g.stroke();
    g.globalAlpha=Math.min(1,tt*3);g.fillStyle=KP(f).d1;lens(cx,cy,an,1800,9);}
   else{g.globalAlpha=1-rk*.8;g.fillStyle=KP(f).d1;lens(cx,cy,an,1800,44*(1-rk*.5));g.fillStyle=KP(f).d2;lens(cx,cy,an,1800,20*(1-rk*.5));g.fillStyle=KP(f).d3;lens(cx,cy,an,1800,6);}}
  g.globalAlpha=1;}});
 schedF(f,DET,()=>{const a1=ang(DET);for(let i=0;i<n;i++){const an=a1+i*Math.PI/n,c=Math.cos(an)*1800,s2=Math.sin(an)*1800;for(let j=-6;j<=6;j++)burst(cx+Math.cos(an)*j*110,cy+Math.sin(an)*j*110,2,[KP(f).hot,KP(f).ln],360,5,0,.5);
   for(const o of foes(f))if(segd(o.x,o.y,cx-c,cy-s2,cx+c,cy+s2)<34+o.r*.5)dmg(f,o,K.rsDmg);}ring(cx,cy,90,'#fff',.2);sh(6);(E.so=OW(typeof f!=='undefined'?f:0,'knight'),play('knCut'));(E.so=OW(typeof f!=='undefined'?f:0,'knight'),thud(1));});});}
/* Sword Tunnel: swords span the whole arena width, then form a circle and each hits the enemy nearest to it */
function kTunnel(f,e0){const K=KS(f),N=K.tnN,v=LONG?K.tnVL:K.tnV,GP=AR.w/(N*v),all=[],cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,RC=LONG?Math.min(310,AR.h*.4):226,ph=rnd()*6,X0=AR.x+AR.w+40,LM=LONG?1.4:1;kSlash(f,e0.x,e0.y);(E.so=OW(typeof f!=='undefined'?f:0,'knight'),whoosh());
 for(let i=0;i<N;i++)schedF(f,.3+i*GP,()=>{(E.so=OW(typeof f!=='undefined'?f:0,'knight'),play('knFall',1,.94+rnd()*.12));if(i%2===0)(E.so=OW(typeof f!=='undefined'?f:0,'knight'),play(i%4===0?'knCut':'knTrack',.55,.95+rnd()*.1));if(i%4===0)(E.so=OW(typeof f!=='undefined'?f:0,'knight'),E.slash(.4));for(let row=0;row<2;row++)sched(row?GP/2:0,()=>{const len=(165+38*Math.sin(i*.55+ph+(row?1.4:0))+(rnd()-.5)*14)*LM;
  const sw=addH({k:'tsw2',src:f,x:X0,y:row?AR.y+AR.h:AR.y,vx:-v,vy:0,a:row?-1.5708:1.5708,len,row,r:0,dmg:K.tnDmg,life:9,mode:0,
   upd:(h,dt)=>{if(h.mode===0){h.x+=h.vx*dt;if(h.x<AR.x-70)h.life=0;if(h.x>AR.x&&h.x<AR.x+AR.w+12){const y0=h.row===0?AR.y:AR.y+AR.h-7-h.len,y1=h.row===0?AR.y+7+h.len:AR.y+AR.h;
     for(const o of F)if(!o.dead&&o.tm!==f.tm&&!h.grp.has(o)&&Math.abs(o.x-h.x)<o.r+12&&Math.hypot(o.x-cl(o.x,h.x-12,h.x+12),o.y-cl(o.y,y0,y1))<o.r-4){h.grp.add(o);dmg(f,o,K.tnDmg);sh(3);(E.so=OW(typeof f!=='undefined'?f:0,'knight'),E.thud());}}}
    else if(h.mode===1){const u=Math.min(1,(T()-h.sp)/.5),e=1-Math.pow(1-u,3);h.x=h.sx+(h.tx-h.sx)*e;h.y=h.sy+(h.ty-h.sy)*e;const tg=nearest(h,tgts(f));if(tg){const am=Math.atan2(tg.y-h.y,tg.x-h.x),d=((am-h.sa0+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;h.a=h.sa0+d*e;}}
    else{h.x+=h.vx*dt;h.y+=h.vy*dt;}},
   draw:(g,h)=>{const red=h.mode===1&&T()-h.sp>.55&&Math.floor(T()*22)%2==0?KP(f).hot:KP(f).ln;g.save();g.globalAlpha=Math.min(1,(T()-h.t0)*8,h.life/.3);if(h.mode===0)for(let j=3;j>=1;j--){g.globalAlpha=.48/j;spSword(h.x-h.vx*.011*j,h.y,h.a,red,h.len,0,KP(f).z?'#fff':0);}g.globalAlpha=Math.min(1,(T()-h.t0)*8,h.life/.3);spSword(h.x,h.y,h.a,red,h.len,0,KP(f).z?'#fff':0);g.restore();}});all.push(sw);});});
 schedF(f,.3+N*GP+.02,()=>{const keep=all.filter(h=>h.life>0&&h.x>AR.x+10&&h.x<AR.x+AR.w);all.forEach(h=>{if(!keep.includes(h))h.life=Math.min(h.life,.25);});(E.so=OW(typeof f!=='undefined'?f:0,'knight'),E.slash(1));(E.so=OW(typeof f!=='undefined'?f:0,'knight'),whoosh());
  keep.forEach(h=>{const u=cl((h.x-AR.x)/AR.w,0,1),th=h.row?Math.PI-u*Math.PI:Math.PI+u*Math.PI;h.mode=1;h.vx=0;h.sp=T();h.sx=h.x;h.sy=h.y;h.sa0=h.a;h.tx=cx+Math.cos(th)*RC;h.ty=cy+Math.sin(th)*RC;h.life=5;});
  sched(.85,()=>{kSlash(f,cx,cy);(E.so=OW(typeof f!=='undefined'?f:0,'knight'),play('knCut',1,.8));(E.so=OW(typeof f!=='undefined'?f:0,'knight'),E.slash(1.7));(E.so=OW(typeof f!=='undefined'?f:0,'knight'),thud(1));sh(5);keep.forEach(h=>{const tg=nearest(h,tgts(f)),a=tg?Math.atan2(tg.y-h.y,tg.x-h.x):0,sp=LONG?K.tnVSL:K.tnVS;h.mode=2;h.a=a;h.vx=Math.cos(a)*sp;h.vy=Math.sin(a)*sp;h.life=(Math.hypot(AR.w,AR.h)+260)/sp;h.r=14;h.dmg=K.tnVol;h.grp=new Set();h.die=0;   /* volley pierces everything across the arena */});});});}
const arClip=fn=>(g,k,a)=>{g.save();E.arPath(g);g.clip();fn(g,k,a);g.restore();};   /* cuts run past the arena edge but are only drawn inside it, so no end of the cut is visible */
function clipRange(px,py,dx,dy){let t0=-1e9,t1=1e9;for(const [p,d,lo,hi] of [[px,dx,AR.x,AR.x+AR.w],[py,dy,AR.y,AR.y+AR.h]]){if(Math.abs(d)<1e-6)continue;let a=(lo-p)/d,b=(hi-p)/d;if(a>b){const q=a;a=b;b=q;}t0=Math.max(t0,a);t1=Math.min(t1,b);}return[t0,t1];}
/* a cut through (px,py) at any angle: seam, damage along the line and (optionally) projectiles off both sides */
function cutLine(f,ang,px,py,dm,pn,pdm,slice,box){const dx=Math.cos(ang),dy=Math.sin(ang),nx=-dy,ny=dx,[t0,t1]=clipRange(px,py,dx,dy),e0=t0-400,e1=t1+400;kSlash(f,px,py,box);
 fx({k:'gap',dur:1,draw:arClip((g,k)=>{const mw=70*Math.pow(Math.sin(Math.PI*k),.7);g.save();g.translate(px,py);g.rotate(ang);g.fillStyle='#05050a';g.strokeStyle=KP(f).z?'#85a2fd':RED;g.lineWidth=3;g.shadowColor=KP(f).z?'#85a2fd':'#f22';g.shadowBlur=8;g.fillRect(e0,-mw/2,e1-e0,mw);g.strokeRect(e0,-mw/2,e1-e0,mw);g.restore();})});
 if(slice)fx({k:'slice',dur:.8,draw:arClip((g,k,a)=>{g.save();g.translate(px,py);g.rotate(ang);g.lineCap='round';const w=Math.max(0,(1-k*1.6))*26;g.strokeStyle='#fff';g.lineWidth=w+2;g.shadowColor='#fff';g.shadowBlur=18;g.beginPath();g.moveTo(e0,0);g.lineTo(e0+(e1-e0)*Math.min(1,k*5),0);g.stroke();g.strokeStyle=KP(f).z?'#85a2fd':RED;g.lineWidth=w*.4;g.stroke();g.restore();})});
 if(pn>0)[[700,0,0],[220,.3,1]].forEach(([v,dl,par])=>sched(dl,()=>{for(let i=par;i<pn;i+=2){const u=t0+(t1-t0)*(i+.5)/pn,qx=px+dx*u,qy=py+dy*u;[-1,1].forEach(d=>tooth(f,qx,qy,Math.atan2(ny*d,nx*d),v*(LONG?1.6:1),pdm,LK));}}));
 (E.so=OW(typeof f!=='undefined'?f:0,'knight'),thud());if(box){(E.so=OW(typeof f!=='undefined'?f:0,'knight'),play('knCut'));(E.so=OW(typeof f!=='undefined'?f:0,'knight'),play('knBox'));}else (E.so=OW(typeof f!=='undefined'?f:0,'knight'),E.slash(.9,.22));   /* Box Splitter: both sounds at once */
 const hitCut=()=>{for(const o of foes(f))if(Math.abs((o.x-px)*nx+(o.y-py)*ny)<40+o.r*.5)dmg(f,o,dm);sh(6);};if(box)hitCut();else sched(.5,hitCut);}   /* V34.11: Box Splitter cuts hurt at once */
function kBox(f){const K=KS(f),set=[1.5708,0,.7854,2.3562],off=(rnd()*4)|0;for(let i=0;i<K.bxN;i++)schedF(f,i*.8,()=>{if(!tgts(f).length)return;cutLine(f,set[(off+i)%4],AR.x+AR.w/2,AR.y+AR.h/2,K.bxDmg,LONG?K.bxPNL:K.bxPN,K.bxPDmg,false,true);});}
/* ---------- Kaizo Knight: STARFALL, a domain that opens when he is killed ---------- */
E.kdTotal=()=>{const K=ST.kaizo;return .45+K.dsAbs+K.dsPause+Math.max(.2,K.dsRel)+.6+K.dsGrav+.5+K.dsMark+K.dsEnd;};
E.kDomain=f=>{const cx=AR.x+AR.w/2,cy=AR.y+AR.h/2;ring(f.x,f.y,90,'#fff',.4);burst(f.x,f.y,20,['#fff','#85a2fd'],340,4,0,.6);f.hp=0;f.x=cx;f.y=cy;f.vx=f.vy=0;f.kfix=[cx,cy];ring(cx,cy,120,'#85a2fd',.5);burst(cx,cy,24,['#fff','#85a2fd'],380,5,0,.7);sh(8);(E.so=OW(typeof f!=='undefined'?f:0,'knight'),play('knBox'));startDomain(f);f.lab='STARFALL';};
E.kDesp=(f,D)=>{const K=ST.kaizo,cx=D.cx,cy=D.cy,Rm=D.Rmax,AB=K.dsAbs,Ta=.45+AB,Tr=Ta+K.dsPause,RL=Math.max(.2,K.dsRel),Te=Tr+RL,Tg=Te+.6,Tx=Tg+K.dsGrav,Tm=Tx+.5,Ts=Tm+K.dsMark,t0=T();
 const NA=Math.max(1,Math.round(K.dsAbsR*AB)),NR=Math.max(1,Math.round(K.dsRelR*RL)),Dm=LONG?Rm*.85:Math.min(AR.w,AR.h)*.5;
 D.end=t0+Ts+K.dsEnd;D.kz={t0,Ta,Tr};
 f.dying=1;f.hp=0;f.gen++;f.vx=f.vy=0;f.frz=t0+1e6;f.chg=0;
 const S=(d,fn)=>sched(d,()=>{if(D.ph==='done'||f.dead)return;fn();});
 const old=H.filter(h=>h.k==='star'&&h.src===f).map(h=>({x:h.x,y:h.y}));for(const h of H)if(h.src===f)h.life=0;
 const srcs=[];for(let i=0;i<NA;i++){if(old[i]){srcs.push(old[i]);continue;}const th=rnd()*6.283,rr=Dm*(.35+.65*rnd());srcs.push({x:cl(cx+Math.cos(th)*rr,AR.x+30,AR.x+AR.w-30),y:cl(cy+Math.sin(th)*rr,AR.y+30,AR.y+AR.h-30)});}
 const SD=(x,y,rot)=>{g.fillStyle='#fff';g.strokeStyle=Math.floor(T()*18)%2==0?'#85a2fd':'#b8c9ff';g.lineWidth=4;star6(x,y,30,rot);g.fill();g.stroke();g.fillStyle=g.strokeStyle;g.beginPath();g.arc(x,y,5,0,7);g.fill();};
 let eaten=0;
 /* 1. absorption: every star spirals into his body (and hurts anything it touches on the way) */
 srcs.forEach((p,i)=>{const dx=p.x-cx,dy=p.y-cy,r0=Math.hypot(dx,dy)||1,th0=Math.atan2(dy,dx),st=t0+.45+(i/NA)*AB*.55,du=Math.max(.5,AB*.45),sp=3.2+rnd()*1.2;   /* every star spirals the same way */
  const pos=u=>{const r=r0*Math.pow(1-u,1.6),th=th0+sp*u*u*3+sp*u;return[cx+Math.cos(th)*r,cy+Math.sin(th)*r];};
  addH({k:'dstar',src:f,x:p.x,y:p.y,vx:0,vy:0,r:28,dmg:K.dsStarDmg,life:AB+4,rot:i,off:1,
   upd:h=>{h.off=T()<st;if(h.off)return;const u=cl((T()-st)/du,0,1),[x,y]=pos(u);h.x=x;h.y=y;if(u>=1){h.life=0;eaten++;ring(cx,cy,60+Math.min(eaten,40)*3,'#fff',.25);burst(cx,cy,6,['#fff','#85a2fd'],200,3,0,.4);sh(3);}},
   draw:(g,h)=>{if(T()<st)return;const u=cl((T()-st)/du,0,1);g.save();g.lineCap='round';for(let j=6;j>=1;j--){const[x,y]=pos(Math.max(0,u-j*.025));g.globalAlpha=.5/j;g.strokeStyle='#b8c9ff';g.lineWidth=10-j;g.beginPath();g.arc(x,y,24*(1-u*.7),0,7);g.stroke();}g.globalAlpha=1;g.translate(h.x,h.y);g.scale(1-u*.4,1-u*.4);SD(0,0,h.rot+T()*2);g.restore();}});});
 /* 2. roar: the stars burst out one by one and slow down gradually */
 const rel=[];
 S(Tr,()=>{D.kz.roar=T();(E.so=OW(typeof f!=='undefined'?f:0,'knight'),play('knRot'));(E.so=OW(typeof f!=='undefined'?f:0,'knight'),thud(1));(E.so=OW(typeof f!=='undefined'?f:0,'knight'),E.slash(1.7));sh(16);for(let q=0;q<3;q++)S(q*.18,()=>ring(cx,cy,260+q*110,q?'#85a2fd':'#fff',.7));burst(cx,cy,40,['#fff','#85a2fd'],520,5,0,.9);
  for(let i=0;i<NR;i++)S(i*RL/NR,()=>{const a=i*2.399+rnd()*.5,d=Dm*(.25+.7*rnd()),kk=3,v=d*kk,ca=Math.cos(a),sa=Math.sin(a);
   const s=addH({k:'star',src:f,x:cx,y:cy,vx:ca*v,vy:sa*v,r:30,dmg:K.dsStarDmg,life:60,rot:i,
    upd:(h,dt)=>{const m=Math.exp(-kk*dt);h.vx*=m;h.vy*=m;if(Math.hypot(h.vx,h.vy)<6)h.vx=h.vy=0;h.x+=h.vx*dt;h.y+=h.vy*dt;},   /* gradual slowdown instead of an abrupt stop */
    draw:(g,h)=>SD(h.x,h.y,h.rot+T()*1.4)});rel.push(s);burst(cx,cy,8,['#fff','#85a2fd'],300,3,0,.4);sh(4);(E.so=OW(typeof f!=='undefined'?f:0,'knight'),E.slash(.35));});});
 /* 3. the stars drift back towards him slightly, then explode into lasting fragments */
 S(Tg,()=>{for(const s of rel){s.gx=s.x;s.gy=s.y;s.gt=T();s.upd=(h,dt)=>{const u=cl((T()-h.gt)/K.dsGrav,0,1),e=u*u*.28;h.x=h.gx+(cx-h.gx)*e;h.y=h.gy+(cy-h.gy)*e;};}});
 const bnc=h=>{if(LONG){const dx=h.x-cx,dy=h.y-cy,d=Math.hypot(dx,dy);if(d>Rm-8){const nx=dx/d,ny=dy/d,vn=h.vx*nx+h.vy*ny;if(vn>0){h.vx-=2*vn*nx;h.vy-=2*vn*ny;}h.x=cx+nx*(Rm-8);h.y=cy+ny*(Rm-8);}}
  else{if((h.x<AR.x+6&&h.vx<0)||(h.x>AR.x+AR.w-6&&h.vx>0))h.vx*=-1;if((h.y<AR.y+6&&h.vy<0)||(h.y>AR.y+AR.h-6&&h.vy>0))h.vy*=-1;}};
 S(Tx,()=>{for(const s of rel){if(s.life<=0)continue;s.life=0;const n=Math.max(1,Math.round(K.dsFragN));for(let j=0;j<n;j++){const b=j*6.2832/n+rnd();
   const fr=tooth(f,s.x,s.y,b,K.dsFragV*(.8+rnd()*.4),K.dsFragDmg,1e5,1.3);
   fr.upd=(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;bnc(h);h.ang=Math.atan2(h.vy,h.vx);};}   /* fragments bounce around until they hit an enemy */
   burst(s.x,s.y,12,['#fff','#85a2fd'],320,4,0,.5);ring(s.x,s.y,60,'#fff',.25);}sh(10);(E.so=OW(typeof f!=='undefined'?f:0,'knight'),E.slash(1));(E.so=OW(typeof f!=='undefined'?f:0,'knight'),thud(1));});
 /* 4. one thin slash marked across the whole arena, then it lands */
 const sets=[0,1.5708,.7854,2.3562],ang=sets[(rnd()*4)|0],dx=Math.cos(ang),dy=Math.sin(ang),nx=-dy,ny=dx,L2=Math.hypot(AR.w,AR.h)+200,W=K.dsW;
 S(Tm,()=>{fx({k:'dsMark',dur:K.dsMark+.15,draw:arClip((g,k)=>{const el=k*(K.dsMark+.15),u=Math.min(1,el/(K.dsMark*.35)),fl=Math.floor(el*14)%2==0;g.save();g.translate(cx,cy);g.rotate(ang);g.globalAlpha=.2+(fl?.14:0);g.fillStyle='#85a2fd';g.fillRect(-L2*u,-W/2,2*L2*u,W);g.globalAlpha=.9;g.strokeStyle='#85a2fd';g.lineWidth=3;g.shadowColor='#85a2fd';g.shadowBlur=14;g.beginPath();g.moveTo(-L2*u,0);g.lineTo(L2*u,0);g.stroke();g.lineWidth=2;g.strokeRect(-L2*u,-W/2,2*L2*u,W);g.restore();})});(E.so=OW(typeof f!=='undefined'?f:0,'knight'),play('knCut'));});
 S(Ts,()=>{kSlash(f,cx+dx*200,cy+dy*200,true);(E.so=OW(typeof f!=='undefined'?f:0,'knight'),play('knCut'));(E.so=OW(typeof f!=='undefined'?f:0,'knight'),play('knBox'));(E.so=OW(typeof f!=='undefined'?f:0,'knight'),E.slash(2.2));(E.so=OW(typeof f!=='undefined'?f:0,'knight'),thud(1));sh(22);
  fx({k:'dsSlash',dur:.9,draw:arClip((g,k)=>{g.save();g.translate(cx,cy);g.rotate(ang);g.lineCap='round';const w=Math.max(0,1-k*1.3)*W;g.fillStyle='rgba(255,255,255,'+Math.max(0,.6-k*.6)+')';g.fillRect(-L2,-w/2,2*L2,w);g.shadowColor='#fff';g.shadowBlur=30;g.strokeStyle='#fff';g.lineWidth=w*.5+3;g.beginPath();g.moveTo(-L2,0);g.lineTo(L2,0);g.stroke();g.strokeStyle='#85a2fd';g.lineWidth=w*.2+1;g.stroke();g.restore();})});
  for(const o of foes(f))if(Math.abs((o.x-cx)*nx+(o.y-cy)*ny)<W/2+o.r*.5)dmg(f,o,K.dsDmg);burst(cx,cy,50,['#fff','#85a2fd'],700,5,0,.8);});
 /* the domain itself ends dsEnd seconds after the slash (see endDomain): he dies if anyone is left inside, otherwise he lives */
};
/* ---------- move table: id -> [function, duration(stats)] ---------- */
/* ===================== GRIMM (Hollow Knight) ===================== */
const gB=(x,y,n,c,sp,sz,g2,l)=>burst(x,y,Math.round(n*(F.length>50?.8:1.9)),c,sp*1.2,sz+1,g2,l),gSh=n=>sh(n*1.6),gR=(x,y,r,c,d)=>{ring(x,y,r,c,d);if(F.length<=50)ring(x,y,r*1.55,c,d*1.35);};   /* V14.5: both Grimm forms have more intense effects */
const adf=(a,b)=>Math.abs(((a-b)%6.2832+9.4248)%6.2832-3.1416);
const gsm=(x,y,n)=>{gB(x,y,n||22,['#e85a5c','#7a1226','#2a2d33'],260,6,0,.7);gR(x,y,70,'#e85a5c',.3);};   /* crimson smoke */
const gFire=(f,x,y,a,v,dm,life,r,w)=>addH({k:'gfire',src:f,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:r||14,dmg:dm,life,die:1,ang:a,...(w?{upd:(h,dt)=>{h.ang+=w*dt*Math.max(0,1-(T()-h.t0)/1.1);h.vx=Math.cos(h.ang)*v;h.vy=Math.sin(h.ang)*v;h.x+=h.vx*dt;h.y+=h.vy*dt;}}:{}),
 draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(h.ang);if(Math.random()<.3)burst(h.x,h.y,1,['#e0303c','#ff8a80'],80,4,0,.45);g.fillStyle='rgba(232,90,92,.45)';g.beginPath();g.moveTo(-h.r*3,0);g.lineTo(0,-h.r*.9);g.lineTo(0,h.r*.9);g.closePath();g.fill();g.fillStyle='#e0303c';g.beginPath();g.arc(0,0,h.r,0,7);g.fill();g.fillStyle='#ff8a80';g.beginPath();g.arc(h.r*.15,0,h.r*.5,0,7);g.fill();g.restore();}});
const gZone=(f,x,y,r,life,dm,tick)=>addH({k:'gzone',src:f,x,y,r:0,life,cd:new Map(),upd:h=>{const n=T();if(Math.random()<.4)burst(x+(rnd()-.5)*r*1.4,y+(rnd()-.5)*r*1.4,1,['#e0303c','#ff8a80','#e85a5c'],110,4,0,.7);for(const e of foes(f))if(Math.hypot(e.x-x,e.y-y)<r+e.r*.5&&n>=(h.cd.get(e)||0)){h.cd.set(e,n+tick);dmg(f,e,dm,{noifr:1});}},
 draw:(g,h)=>{const k=1-(h.t0+h.life-T())/h.life,al=Math.min(1,(1-k)*2.2);g.save();g.globalAlpha=al*.55;g.fillStyle='#e85a5c';g.beginPath();g.arc(x,y,r*(.85+.1*Math.sin(T()*18+x)),0,7);g.fill();g.globalAlpha=al*.8;g.fillStyle='#ff6b6b';g.beginPath();g.arc(x,y,r*.55,0,7);g.fill();g.restore();}});   /* lingering scarlet fire */
function gMove(f,tx,ty,dur,done){const x0=f.x,y0=f.y;[tx,ty]=E.fit(tx,ty,f.r);return addH({k:'gmv',src:f,x:x0,y:y0,r:0,life:dur+.2,upd:h=>{const k=cl((T()-h.t0)/dur,0,1),e=k*k*(3-2*k);f.x=x0+(tx-x0)*e;f.y=y0+(ty-y0)*e;f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+.1);if(k>=1&&!h.dn){h.dn=1;if(done)done();h.life=0;}}});}
const batDraw=(g,h)=>{const fl=Math.sin(T()*26+h.y)*.5+.5;g.save();g.translate(h.x,h.y);g.rotate(h.ang);if(Math.random()<.5)burst(h.x,h.y,1,['#e85a5c','#7a1226'],120,5,0,.5);if(Math.cos(h.ang)<0)g.scale(1,-1);g.fillStyle='rgba(224,48,60,.35)';g.beginPath();g.moveTo(-18,0);g.lineTo(-100,-12);g.lineTo(-100,12);g.closePath();g.fill();g.fillStyle='#e85a5c';g.beginPath();g.ellipse(0,0,24,13,0,0,7);g.fill();g.fillStyle='#7a1226';for(const q of[-1,1]){g.beginPath();g.moveTo(-4,0);g.lineTo(-18,q*(30+22*fl));g.lineTo(10,q*(14+8*fl));g.closePath();g.fill();}g.fillStyle='#ff8a80';g.beginPath();g.arc(12,-3,3,0,7);g.arc(12,3,3,0,7);g.fill();g.restore();};
function gBats(f,e0){const S=ST[f.id],sp=S.batSp*(LONG?1.5:1),L2=Math.hypot(AR.w,AR.h)+60;   /* bats are launched from Grimm himself towards each marked row */
 gR(f.x,f.y,70,'#7a1226',.35);gB(f.x,f.y,14,['#e85a5c','#2a2d33'],240,5,0,.5);
 for(let i=0;i<S.batN;i++){let tx=0,ty=0;
  schedF(f,.2+i*S.batInt,()=>{const t=eN(f)||e0;tx=t.x;ty=cl(t.y+(i%2?1:-1)*S.batGap/2,AR.y+34,AR.y+AR.h-34);const a=Math.atan2(ty-f.y,tx-f.x);E.line(f.x,f.y,f.x+Math.cos(a)*L2,f.y+Math.sin(a)*L2,12,'rgba(232,90,92,.35)',.35);});
  schedF(f,.55+i*S.batInt,()=>{(E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.whoosh());gB(f.x,f.y,8,'#e85a5c',300,4,0,.4);const a=Math.atan2(ty-f.y,tx-f.x);addH({k:'gbat',src:f,x:f.x,y:f.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:26,dmg:S.batDmg,life:L2/sp+.2,ang:a,draw:batDraw});});}}
function gDive(f,e0){const S=ST[f.id],side=rnd()<.5?-1:1,m=36,SD=S.dvSp;   /* two dashes that form an acute angle, both leaving flame trails */
 const ray=(x,y,a,len)=>{let t=len;const c=Math.cos(a),s2=Math.sin(a);if(c>1e-3)t=Math.min(t,(AR.x+AR.w-m-x)/c);if(c<-1e-3)t=Math.min(t,(AR.x+m-x)/c);if(s2>1e-3)t=Math.min(t,(AR.y+AR.h-m-y)/s2);if(s2<-1e-3)t=Math.min(t,(AR.y+m-y)/s2);return Math.max(60,t);};
 const tg0=eN(f)||e0,[sx,sy]=E.fit(tg0.x+side*260,tg0.y-200+rnd()*400,m);
 gsm(f.x,f.y);f.gh=T()+.3;
 schedF(f,.3,()=>{f.x=sx;f.y=sy;f.vx=f.vy=0;gsm(sx,sy);f.gh=0;const tg=eN(f)||e0,a1o=Math.atan2(tg.y-sy,tg.x-sx),l1o=ray(sx,sy,a1o,Math.min(S.dvLen,Math.hypot(tg.x-sx,tg.y-sy)+240)),[px,py]=E.fit(sx+Math.cos(a1o)*l1o,sy+Math.sin(a1o)*l1o,m),a1=Math.atan2(py-sy,px-sx),l1=Math.max(1,Math.hypot(px-sx,py-sy));
  const ang=S.dvAng*Math.PI/180,a2o=a1+Math.PI+(rnd()<.5?-1:1)*ang,l2o=ray(px,py,a2o,S.dvLen),[qx,qy]=E.fit(px+Math.cos(a2o)*l2o,py+Math.sin(a2o)*l2o,m),a2=Math.atan2(qy-py,qx-px),l2=Math.max(1,Math.hypot(qx-px,qy-py));
  E.line(sx,sy,px,py,16,'rgba(232,90,92,.4)',S.dvTel);E.ring(px,py,50,'#e85a5c',S.dvTel);E.line(px,py,qx,qy,16,'rgba(232,90,92,.3)',S.dvTel);E.ring(qx,qy,40,'#e85a5c',S.dvTel);
  schedF(f,S.dvTel,()=>{(E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.whoosh());let leg=0,s3=0,acc=0,pause=0,last=0;const hit=new Set();
   addH({k:'gdash',src:f,x:sx,y:sy,r:0,life:(l1+l2)/SD+1.2,upd:(h,dt)=>{f.frz=Math.max(f.frz,T()+.15);f.vx=f.vy=0;
    if(pause>0){pause-=dt;if(pause<=0){leg=1;s3=0;hit.clear();(E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.whoosh());}}
    else{const L=leg?l2:l1,ox=leg?px:sx,oy=leg?py:sy,a=leg?a2:a1;s3+=SD*dt;const q=Math.min(s3,L);f.x=ox+Math.cos(a)*q;f.y=oy+Math.sin(a)*q;
     acc+=SD*dt;while(acc>=34){acc-=34;if(f.id!=='grimm')gZone(f,f.x,f.y,24,S.dvTrLife,S.dvTrDmg,.3);}   /* V45.10: base Grimm's dive dash leaves no fire trail */
     for(const o of foes(f))if(!hit.has(o)&&Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.r*.8){hit.add(o);dmg(f,o,S.dvDmg);}
     if(s3>=L){if(!leg){pause=.12;gSh(8);(E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.thud(1));gB(px,py,20,['#e0303c','#ff8a80'],340,5,0,.5);gR(px,py,90,'#e85a5c',.3);}else{h.life=0;const b=rnd()*6.283;f.vx=Math.cos(b)*f.sp;f.vy=Math.sin(b)*f.sp;gsm(f.x,f.y,12);}}}}});});});}
function gSpikes(f,e0){const S=ST[f.id],per=S.spW+S.spGap,x0=AR.x+rnd()*per;gR(f.x,f.y,90,'#7a1226',.4);gB(f.x,f.y,16,['#e85a5c','#2a2d33'],260,5,0,.5);gSh(4);
 for(let w=0;w<S.spWaves;w++){const t0=.5+w*(S.spTel+.9),xs=[];for(let x=x0+(w%2)*per/2;x<AR.x+AR.w+per;x+=per)xs.push(x);
  schedF(f,t0,()=>{fx({k:'gspt',dur:S.spTel,draw:arClip((g,k)=>{g.save();g.globalAlpha=.16+.12*Math.sin(k*40);g.fillStyle='#e85a5c';for(const x of xs)g.fillRect(x-S.spW/2,AR.y,S.spW,AR.h);g.restore();})});});
  schedF(f,t0+S.spTel,()=>{(E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.thud(1));gSh(10);addH({k:'gspc',src:f,x:0,y:0,r:0,life:.52,cd:new Map(),upd:h=>{const n=T();for(const o of foes(f))if(n>=(h.cd.get(o)||0))for(const x of xs)if(Math.abs(o.x-x)<S.spW/2+o.r*.55){h.cd.set(o,n+.35);dmg(f,o,S.spContact,{noifr:1});break;}}});fx({k:'gsp',dur:.8,draw:arClip((g,k)=>{const hh=Math.min(1,k*7),al=k>.65?1-(k-.65)/.35:1;g.save();g.globalAlpha=al;g.fillStyle=f.id==='ngrimm'?'#7b1231':'#2a2d33';g.strokeStyle='#e85a5c';g.lineWidth=2;const st=AR.h>1000?78:46;g.beginPath();for(const x of xs)for(let y=AR.y;y<AR.y+AR.h;y+=st){g.moveTo(x-S.spW/2,y+st);g.lineTo(x,y+st-st*1.26*hh);g.lineTo(x+S.spW/2,y+st);g.closePath();}g.fill();g.stroke();g.restore();   /* one batched path instead of hundreds */})});
   for(const o of foes(f))for(const x of xs)if(Math.abs(o.x-x)<S.spW/2+o.r*.55){dmg(f,o,S.spDmg);break;}});}}
function gUpper(f,e0){const S=ST[f.id],dx=e0.x-f.x,dy=e0.y-f.y,d=Math.hypot(dx,dy)||1,st=Math.max(0,d-80),tx=f.x+dx/d*st,ty=f.y+dy/d*st;   /* V45.10: a huge claw slash, then he dashes back and fires five large trailing fireballs like a menorah */
 E.line(f.x,f.y,tx,ty,20,'rgba(232,90,92,.4)',.5);
 schedF(f,.5,()=>{(E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.whoosh());gMove(f,tx,ty,.25,()=>{const t1=eN(f)||e0,a=Math.atan2(t1.y-f.y,t1.x-f.x),x=f.x,y=f.y,BR=300;
  (E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.slash(.5));gSh(8);
  fx({k:'gbig',dur:.35,draw:(g,k,al)=>{g.save();g.translate(x,y);g.rotate(a);g.lineCap='round';g.strokeStyle='#e85a5c';g.lineWidth=46*al;g.beginPath();g.arc(-50+k*150,0,BR*.8,-1.15+k*.35,1.15-k*.35);g.stroke();g.strokeStyle='#ff8a80';g.lineWidth=22*al;g.stroke();g.strokeStyle='#fff';g.lineWidth=7*al;g.stroke();g.restore();}});
  gB(x+Math.cos(a)*BR*.6,y+Math.sin(a)*BR*.6,18,['#e0303c','#ff8a80'],420,5,0,.5);
  for(const o of foes(f))if(Math.hypot(o.x-x,o.y-y)<BR+o.r*.4&&adf(Math.atan2(o.y-y,o.x-x),a)<1.25)dmg(f,o,S.upDmg);});});
 schedF(f,1.1,()=>{const t2=eN(f)||e0,a=Math.atan2(t2.y-f.y,t2.x-f.x),bx=f.x-Math.cos(a)*260,by=f.y-Math.sin(a)*260;gsm(f.x,f.y,12);
  gMove(f,bx,by,.22,()=>{const t3=eN(f)||t2,a3=Math.atan2(t3.y-f.y,t3.x-f.x),n=S.upRain||5;gSh(8);(E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.thud(1));gR(f.x,f.y,110,'#e85a5c',.35);
   for(let i=0;i<n;i++){const aa=a3+(i-(n-1)/2)*.3;gFire(f,f.x+Math.cos(aa)*f.r,f.y+Math.sin(aa)*f.r,aa,620,S.upRainDmg,3.2,30,0);}   /* five prongs, fanned like a menorah */
   (E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.whoosh());});});}
function gPillars(f,e0){const S=ST[f.id],N=S.flN,tot=.5+N*S.flInt+.9,fl=f.x>AR.x+AR.w/2,x1=fl?AR.x+60:AR.x+AR.w-60,x2=fl?AR.x+AR.w-60:AR.x+60;
 gsm(f.x,f.y);f.gh=T()+.25;schedF(f,.25,()=>{f.x=x1;f.y=AR.y+44;f.gh=0;gsm(f.x,f.y);gMove(f,x2,AR.y+44,tot-.3);});
 for(let i=0;i<N;i++)schedF(f,.5+i*S.flInt,()=>{const t=eN(f)||e0,px=t.x,py=t.y;
  fx({k:'gpt',dur:.7,draw:(g,k)=>{g.save();g.globalAlpha=.3+.3*k;g.strokeStyle='#e85a5c';g.lineWidth=3;g.fillStyle='#e85a5c';g.beginPath();g.arc(px,py,S.flR*(1-.2*k),0,7);g.stroke();g.globalAlpha=.1+.15*k;g.fill();g.restore();}});
  schedF(f,.7,()=>{(E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.thud(1));gSh(6);blast(f,px,py,S.flR,S.flDmg);gZone(f,px,py,S.flR,S.flLinger,S.flTick,.25);gB(px,py,18,['#e0303c','#ff8a80','#e85a5c'],320,5,0,.6);
   fx({k:'gpil',dur:.6,draw:(g,k)=>{const hh=Math.min(1,k*5)*(AR.h*.8),al=1-k*k;g.save();g.globalAlpha=al*.75;const gr=g.createLinearGradient(0,py-hh,0,py);gr.addColorStop(0,'rgba(255,210,122,0)');gr.addColorStop(.5,'#e0303c');gr.addColorStop(1,'#e85a5c');g.fillStyle=gr;g.fillRect(px-S.flR*.8,py-hh,S.flR*1.6,hh);g.restore();}});});});}
function gPuffer(f,e0){const S=ST[f.id],cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,sp=S.pfSp*(LONG?1.4:1),L2=Math.hypot(AR.w,AR.h);
 gsm(f.x,f.y);f.gh=T()+.3;
 schedF(f,.3,()=>{f.x=cx;f.y=cy;f.vx=f.vy=0;f.gh=0;gsm(cx,cy);f.scA=1;f.scB=2.3;f.scT=T();f.scD=.6;f.spk=1;f.pdr=T()+.95+S.pfRings*S.pfInt+.7;});
 for(let k=0;k<S.pfRings;k++)schedF(f,.95+k*S.pfInt,()=>{const off=(k%2)*3.1416/S.pfN+k*.15;for(let j=0;j<S.pfN;j++){const a=off+j*6.2832/S.pfN;gFire(f,cx+Math.cos(a)*f.r*1.8,cy+Math.sin(a)*f.r*1.8,a,sp,S.pfDmg,L2/sp,14,S.pfCurve?(k%2?-1:1)*S.pfCurve:0);}(E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.whoosh());gR(cx,cy,f.r*2.4,'#e85a5c',.25);});
 schedF(f,.95+S.pfRings*S.pfInt+.3,()=>{f.scA=2.3;f.scB=1;f.scT=T();f.scD=.4;schedF(f,.4,()=>{f.spk=0;});});}
function gTele(f,e0){const S=ST[f.id];
 for(let i=0;i<S.tpN;i++)schedF(f,i*S.tpInt,()=>{const tg=eN(f)||e0,melee=i%2===0,dd=melee?110:300+rnd()*100,an=rnd()*6.283;gsm(f.x,f.y);f.gh=T()+.22;
  schedF(f,.22,()=>{const t2=eN(f)||tg;f.x=cl(t2.x+Math.cos(an)*dd,AR.x+40,AR.x+AR.w-40);f.y=cl(t2.y+Math.sin(an)*dd,AR.y+40,AR.y+AR.h-40);f.vx=f.vy=0;f.gh=0;gsm(f.x,f.y);
   const a=Math.atan2(t2.y-f.y,t2.x-f.x);E.line(f.x,f.y,f.x+Math.cos(a)*(melee?150:500),f.y+Math.sin(a)*(melee?150:500),melee?30:10,'rgba(232,90,92,.35)',.3);
   schedF(f,.3,()=>{const t3=eN(f)||t2,a3=Math.atan2(t3.y-f.y,t3.x-f.x);if(melee){cres(f,a3,'#e85a5c');(E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.slash(.6));for(const o of foes(f))if(Math.hypot(o.x-f.x,o.y-f.y)<150+o.r*.4&&adf(Math.atan2(o.y-f.y,o.x-f.x),a3)<1.1)dmg(f,o,S.tpMelee);}
    else{for(let j=-1;j<=1;j++)gFire(f,f.x,f.y,a3+j*.22,650,S.tpFire,1.8,13);(E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.whoosh());}});});});}
function gRaze(f,e0){const S=ST[f.id],R=S.rzR,sp=4*R,cols=Math.floor(AR.w/sp)+1,fl=rnd()<.5,x0=AR.x+(AR.w-(cols-1)*sp)/2,tot=.5+cols*S.rzInt+S.rzTel+.6;   /* untargeted pillars over the whole arena, gaps as wide as the pillars */
 gsm(f.x,f.y);f.gh=T()+.25;schedF(f,.25,()=>{[f.x,f.y]=E.fit(fl?AR.x+60:AR.x+AR.w-60,AR.y+44,f.r);f.gh=0;gsm(f.x,f.y);gMove(f,fl?AR.x+AR.w-60:AR.x+60,AR.y+44,tot-.3);});
 for(let c=0;c<cols;c++){const xc=x0+(fl?c:cols-1-c)*sp,ys=[];for(let y=AR.y+R+(c%2)*2*R;y<AR.y+AR.h-R*.4;y+=sp)ys.push(y);const t0=.5+c*S.rzInt;
  schedF(f,t0,()=>{fx({k:'grzt',dur:S.rzTel,draw:(g,k)=>{g.save();g.strokeStyle='#e85a5c';g.fillStyle='#e85a5c';g.lineWidth=3;for(const y of ys){g.globalAlpha=.3+.3*k;g.beginPath();g.arc(xc,y,R*(1-.2*k),0,7);g.stroke();g.globalAlpha=.1+.15*k;g.fill();}g.restore();}});});
  schedF(f,t0+S.rzTel,()=>{(E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.thud(1));gSh(5);for(const y of ys){blast(f,xc,y,R,S.rzDmg);gZone(f,xc,y,R,S.rzLinger,S.rzTick,.25);gB(xc,y,10,['#e0303c','#ff8a80','#e85a5c'],300,5,0,.5);}
   fx({k:'grzp',dur:.6,draw:(g,k)=>{const hh=Math.min(1,k*5)*(AR.h*.6),al=1-k*k;g.save();g.globalAlpha=al*.75;for(const y of ys){const gr=g.createLinearGradient(0,y-hh,0,y);gr.addColorStop(0,'rgba(255,210,122,0)');gr.addColorStop(.5,'#e0303c');gr.addColorStop(1,'#e85a5c');g.fillStyle=gr;g.fillRect(xc-R*.8,y-hh,R*1.6,hh);}g.restore();}});});}}
const kinDraw=(g,h)=>{const fl=Math.sin(T()*14+h.x)*.5+.5,by=Math.sin(T()*3+h.x)*5;g.save();g.translate(h.x,h.y+by);g.fillStyle='#7a1226';for(const q of[-1,1]){g.beginPath();g.moveTo(q*6,-2);g.lineTo(q*(26+8*fl),-14-8*fl);g.lineTo(q*14,8);g.closePath();g.fill();}g.fillStyle='#e85a5c';g.beginPath();g.arc(0,0,12,0,7);g.fill();g.fillStyle='#2a2d33';g.beginPath();g.arc(0,2,8,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-3,1,1.8,0,7);g.arc(3,1,1.8,0,7);g.fill();g.fillStyle='#e0303c';g.beginPath();g.moveTo(-5,-10);g.lineTo(0,-20-4*fl);g.lineTo(5,-10);g.closePath();g.fill();g.restore();};
function gSwarm(f,e0){const S=ST[f.id],cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,rx=AR.w*.44,ry=AR.h*.44,off=rnd()*6.283;(E.so=OW(typeof f!=='undefined'?f:0,'grimm'),E.whoosh());gR(f.x,f.y,80,'#7a1226',.4);
 for(let i=0;i<S.gcN;i++){const an=off+i*6.2832/S.gcN,kx=cx+Math.cos(an)*rx,ky=cy+Math.sin(an)*ry;gsm(kx,ky,10);
  addH({k:'gkin',src:f,x:kx,y:ky,r:0,life:S.gcDur+.9,nx:T()+.9+i*S.gcInt/S.gcN,upd:h=>{if(f.dead){h.life=0;return;}if(T()>=h.nx&&T()<h.t0+S.gcDur+.9){h.nx+=S.gcInt;const b=Math.atan2(cy-h.y,cx-h.x)+(rnd()-.5)*.5;for(let j=0;j<S.gcBurst;j++)gFire(f,h.x,h.y,b+(j-(S.gcBurst-1)/2)*.28,420,S.gcDmg,2.6,12);}},draw:kinDraw});}}
function gVanish(f){if(f.dead||f.dying)return;const a=f.gh;gsm(f.x,f.y,34);gR(f.x,f.y,110,'#7a1226',.4);f.gh=T()+.5;f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+.5);
 schedF(f,.5,()=>{const q=E.fit(AR.x+AR.w*(.15+rnd()*.7),AR.y+AR.h*(.15+rnd()*.7),f.r);f.x=q[0];f.y=q[1];f.gh=0;gsm(f.x,f.y,34);gR(f.x,f.y,110,'#e85a5c',.4);gSh(3);const b=rnd()*6.283;f.vx=Math.cos(b)*f.sp;f.vy=Math.sin(b)*f.sp;});}
/* ===== Hollow Knight (orange Infection) and Pure Vessel (white soul) ===== */
const hkp=f=>f.id==='lostlace'?{a:'#4a3d8f',b:'#cfc8ff',c:'#050508',d:'#9a8cff'}:f.id==='lace'?{a:'#f4efe6',b:'#ffffff',c:'#17151d',d:'#ffe9e9'}:f.id==='pv'?{a:'#f8f9fa',b:'#ffffff',c:'#8d929a',d:'#cfe4ff'}:{a:'#e37d40',b:'#ffb070',c:'#2b332e',d:'#ff9a50'};
const hkIn=(x,y,m)=>E.fit(x,y,m);
const hkFlash=(x,y,f)=>{const P=hkp(f);burst(x,y,30,[P.a,P.b,P.d],380,6,0,.6);ring(x,y,90,P.b,.3);ring(x,y,140,P.a,.45);};
const hkRune=(g,x,y,R,q,col,rot)=>{g.save();g.translate(x,y);g.rotate(rot);g.strokeStyle=col;g.lineCap='round';
 for(let j=0;j<4;j++){g.lineWidth=2.4-j*.3;g.setLineDash(j%2?[22,10]:[]);g.beginPath();g.arc(0,0,R*(.32+.19*j)*q,0,7);g.stroke();}g.setLineDash([]);
 for(let i=0;i<8;i++){g.save();g.rotate(i*Math.PI/4);g.lineWidth=2.4;for(const m of[-1,1]){g.beginPath();g.moveTo(R*.12*q,0);g.bezierCurveTo(R*.35*q,m*R*.34*q,R*.7*q,m*R*.3*q,R*.96*q,m*R*.02*q);g.stroke();g.beginPath();g.moveTo(R*.3*q,0);g.quadraticCurveTo(R*.5*q,m*R*.14*q,R*.74*q,m*R*.11*q);g.stroke();}
  g.globalAlpha*=.55;g.beginPath();g.moveTo(R*.12*q,0);g.lineTo(R*.98*q,0);g.stroke();g.restore();}
 for(let i=0;i<6;i++){const a=i*1.1+.4,d=R*(.45+.45*((i*37)%10)/10)*q;g.beginPath();g.arc(Math.cos(a)*d,Math.sin(a)*d,8,0,7);g.stroke();g.beginPath();g.arc(Math.cos(a)*d,Math.sin(a)*d,3,0,7);g.stroke();}
 g.restore();};
const hkShield=(g,x,y,R,col,t)=>{g.save();g.translate(x,y);g.strokeStyle=col;g.fillStyle=col;g.lineWidth=2;g.globalAlpha=.1;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.globalAlpha=.6;g.stroke();g.rotate(t*.8);g.globalAlpha=.7;g.setLineDash([14,9]);g.beginPath();g.arc(0,0,R*.82,0,7);g.stroke();g.setLineDash([]);
 for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.beginPath();g.moveTo(R*.9,-6);g.lineTo(R,0);g.lineTo(R*.9,6);g.stroke();g.beginPath();g.arc(R*.62,0,3,0,7);g.stroke();}g.restore();};
function hkArc(f,a,R,half,dm,push,tel,sw){const P=hkp(f),x=f.x,y=f.y;f.fa=a;
 fx({k:'hka',dur:tel+.22,draw:(g,k)=>{const tt=tel/(tel+.22);g.save();g.translate(x,y);
  if(k<tt){g.globalAlpha=.12+.25*(k/tt);g.fillStyle=P.a;g.beginPath();g.moveTo(0,0);g.arc(0,0,R,a-half,a+half);g.closePath();g.fill();}
  else{const q=(k-tt)/(1-tt),s0=sw?a-half:a+half,cur=s0+(sw?1:-1)*2*half*Math.min(1,q*2.5);g.globalAlpha=1-q;g.lineCap='round';const a0=Math.min(s0,cur),a1=Math.max(s0,cur);g.strokeStyle=P.a;g.globalAlpha=.4*(1-q);g.lineWidth=70*(1-q*.5);g.beginPath();g.arc(0,0,R*.82,a0,a1);g.stroke();g.globalAlpha=1-q;g.strokeStyle=P.b;g.lineWidth=40*(1-q*.6);g.beginPath();g.arc(0,0,R*.82,a0,a1);g.stroke();g.strokeStyle='#fff';g.lineWidth=10*(1-q);g.beginPath();g.arc(0,0,R*.82,a0,a1);g.stroke();}
  g.restore();}});
 schedF(f,tel,()=>{(E.so=OW(typeof f!=='undefined'?f:0,'hk'),whoosh());sh(9);for(let q=0;q<14;q++){const u=a+(q/13-.5)*2*half;burst(f.x+Math.cos(u)*R*.82,f.y+Math.sin(u)*R*.82,2,[P.a,P.b],360,5,0,.5);}for(const o of foes(f)){const d=Math.hypot(o.x-f.x,o.y-f.y);if(d<R+o.r*.5&&adf(Math.atan2(o.y-f.y,o.x-f.x),a)<half+.1){if(dmg(f,o,dm,{noifr:1})!==false){const u=Math.atan2(o.y-f.y,o.x-f.x);o.vx=Math.cos(u)*push;o.vy=Math.sin(u)*push;}}}});}
function hkTriple(f,e0){const S=ST[f.id];
 for(let i=0;i<S.tsN;i++)schedF(f,i*(S.tsTel+S.tsGap),()=>{const t=eN(f)||e0,a=Math.atan2(t.y-f.y,t.x-f.x),d=Math.hypot(t.x-f.x,t.y-f.y),st=Math.min(S.tsStep,Math.max(0,d-f.r*2));
  const [px,py]=hkIn(f.x+Math.cos(a)*st,f.y+Math.sin(a)*st,f.r);if(f.id==='pv'){hkFlash(f.x,f.y,f);f.x=px;f.y=py;hkFlash(px,py,f);}else gMove(f,px,py,S.tsTel*.9);
  hkArc(f,a,S.tsR,S.tsAng*Math.PI/360,S.tsDmg,S.tsPush,S.tsTel,i%2);});}
function hkRun(f,x0,y0,x1,y1,sp,w,dm,done){const L2=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0),hit=new Set();let s3=0,gt=0;f.fa=a;
 addH({k:'hkrun',src:f,x:x0,y:y0,r:0,life:L2/sp+1,upd:(h,dt)=>{f.frz=Math.max(f.frz,T()+.15);s3=Math.min(L2,s3+sp*dt);f.x=x0+Math.cos(a)*s3;f.y=y0+Math.sin(a)*s3;f.vx=f.vy=0;
  for(const o of foes(f))if(!hit.has(o)&&Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.r*.6+w/2-f.r*.2){hit.add(o);dmg(f,o,dm);}
  {const P=hkp(f);burst(f.x,f.y,3,[P.a,P.b],160,5,0,.45);gt+=dt;if(gt>.022){gt=0;const gx=f.x,gy=f.y;fx({k:'hkg',dur:.32,draw:(g,k)=>{g.save();g.globalAlpha=.5*(1-k);g.fillStyle=P.a;g.beginPath();g.arc(gx,gy,f.r*(1-k*.3),0,7);g.fill();g.restore();}});}}
  if(s3>=L2){h.life=0;const b=rnd()*6.283;f.vx=Math.cos(b)*f.sp;f.vy=Math.sin(b)*f.sp;if(done)done();}}});}
function hkLunge(f,e0){const S=ST[f.id],pv=f.id==='pv',P=hkp(f),t0=eN(f)||e0,y=cl(t0.y,AR.y+f.r+8,AR.y+AR.h-f.r-8),left=f.x<AR.x+AR.w/2,xs=left?AR.x+f.r+4:AR.x+AR.w-f.r-4,xe=left?AR.x+AR.w-f.r-4:AR.x+f.r+4,L2=Math.abs(xe-xs),mv=pv?.12:.4;f.nailBig=T()+mv+S.ldTel+L2/S.ldSp+.6;
 f.fa=left?0:Math.PI;
 if(pv){hkFlash(f.x,f.y,f);f.gh=T()+mv;}else gMove(f,xs,y,mv);
 schedF(f,mv,()=>{if(pv){f.x=xs;f.y=y;f.gh=0;hkFlash(xs,y,f);}f.vx=f.vy=0;f.fa=left?0:Math.PI;
  fx({k:'hkl',dur:S.ldTel+.25,draw:(g,k)=>{const tt=S.ldTel/(S.ldTel+.25);g.save();g.globalAlpha=k<tt?.1+.22*(k/tt):.6*(1-(k-tt)/(1-tt));g.fillStyle=P.a;g.fillRect(Math.min(xs,xe),y-S.ldW/2,L2,S.ldW);g.restore();}});
  schedF(f,S.ldTel,()=>{(E.so=OW(typeof f!=='undefined'?f:0,'hk'),whoosh());sh(6);hkRun(f,xs,y,xe,y,S.ldSp,S.ldW,S.ldDmg);});});}
/* V34.8: every parry plays the hero parry sound (50% volume) and pulses a big curved four-pointed star behind the parrier */
E.parryFx=f=>{(E.so=OW(typeof f!=='undefined'?f:0,'hk'),E.sfx('heroParry',.5));};   /* an attack was parried: sound only */
E.parryStar=(f,col,mute)=>{if(!mute)(E.so=OW(typeof f!=='undefined'?f:0,'hk'),E.sfx('heroParry',.5));const x=f.x,y=f.y,R=f.r*5.5,rot0=rnd()*6.283,dir=rnd()<.5?-1:1;
 E.fx({k:'parstar',low:1,dur:.55,draw:(g,k)=>{const sc=.35+.95*(1-Math.pow(1-k,3)),al=Math.min(1,(1-k)*1.1)*.7,r=R*sc,rot=rot0+dir*k*.7,q=r*.16;g.save();g.translate(f.dead?x:f.x,f.dead?y:f.y);g.rotate(rot);g.globalAlpha=al;g.beginPath();for(let i=0;i<4;i++){const a=i*1.5708,b=a+1.5708;g.lineTo(Math.cos(a)*r,Math.sin(a)*r);g.quadraticCurveTo(Math.cos((a+b)/2)*q*1.4,Math.sin((a+b)/2)*q*1.4,Math.cos(b)*r,Math.sin(b)*r);}g.closePath();g.fillStyle=col||'#e8f4ff';g.shadowColor=col||'#bfe0ff';g.shadowBlur=24;g.fill();g.globalAlpha=al*1.4;g.lineWidth=2;g.strokeStyle=col?'#fff2a8':'#fff';g.stroke();g.restore();}});};
function hkParry(f){const S=ST[f.id],P=hkp(f);E.parryStar(f);f.pry=T()+S.pyDur;f.nailUp=T()+S.pyDur;f.fa=-1.5708;
 fx({k:'hkp',dur:S.pyDur,draw:(g,k)=>{g.save();g.globalAlpha=.25+.2*Math.sin(k*40);g.strokeStyle=P.b;g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,f.r+10+Math.sin(k*30)*3,0,7);g.stroke();g.restore();}});
 schedF(f,S.pyDur,()=>{f.pry=0;f.nailUp=0;});
 if(/[?&]preview=/.test(location.search))schedF(f,S.pyDur*.45,()=>{const d=foes(f)[0];if(d&&f.pry)E.dmg(d,f,1);});}   /* Moves preview: the dummy pokes the raised nail so the parry (and its star) can be seen */
E.hkRiposte=(f,src)=>{E.parryFx(f);const S=ST[f.id],P=hkp(f),sy=src.y!==undefined?src.y:f.y,a=Math.atan2(sy-f.y,src.x-f.x),c=Math.cos(a),s2=Math.sin(a);f.pry=0;f.nailUp=0;f.fa=a;f.frz=Math.max(f.frz,T()+.35);
 E.sfx&&(E.so=OW(typeof f!=='undefined'?f:0,'hk'),E.sfx('kzBlock',1,1.2));ring(f.x,f.y,f.r+40,P.b,.25);ring(f.x,f.y,f.r+110,P.a,.4);burst(f.x,f.y,34,[P.a,P.b,'#fff'],560,6,0,.6);sh(12);
 /* V52.6: the counter is now a forward dash (like the first part of Grimm's dash), in the triple cut colours */
 const x0=f.x,y0=f.y,m=f.r+4;let L2=S.pyL;if(c>1e-3)L2=Math.min(L2,(AR.x+AR.w-m-x0)/c);if(c<-1e-3)L2=Math.min(L2,(AR.x+m-x0)/c);if(s2>1e-3)L2=Math.min(L2,(AR.y+AR.h-m-y0)/s2);if(s2<-1e-3)L2=Math.min(L2,(AR.y+m-y0)/s2);L2=Math.max(60,L2);const x1=x0+c*L2,y1=y0+s2*L2;
 fx({k:'hkr',low:1,dur:.4,draw:(g,k)=>{const q=Math.min(1,k*3);g.save();g.lineCap='round';g.globalAlpha=(1-k)*.4;g.strokeStyle=P.a;g.lineWidth=f.r*1.9*(1-k*.5);g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+(x1-x0)*q,y0+(y1-y0)*q);g.stroke();g.globalAlpha=1-k;g.strokeStyle=P.b;g.lineWidth=f.r*1.1*(1-k*.6);g.stroke();g.strokeStyle='#fff';g.lineWidth=8*(1-k);g.stroke();g.restore();}});
 schedF(f,.06,()=>{sh(8);(E.so=OW(typeof f!=='undefined'?f:0,'hk'),whoosh());hkRun(f,x0,y0,x1,y1,Math.max(S.ldSp,L2/.28),S.pyW,S.pyDmg);});};
const hkCol=(f,x,w,dm,life)=>{const P=hkp(f),pv=f.id==='pv';for(const o of foes(f))if(Math.abs(o.x-x)<w/2+o.r*.6)dmg(f,o,dm,{noifr:1});burst(x,AR.y+AR.h-10,16,[P.a,P.b,P.d],440,6,0,.75);ring(x,AR.y+AR.h-6,w*1.3,P.b,.35);
 fx({k:'hkc',dur:life,draw:(g,k)=>{const hh=Math.min(1,k*6)*AR.h,al=1-k*k;g.save();g.globalAlpha=al*.85;const y0=AR.y+AR.h,gr=g.createLinearGradient(0,y0-hh,0,y0);gr.addColorStop(0,pv?'rgba(255,255,255,0)':'rgba(255,154,80,0)');gr.addColorStop(.5,P.a);gr.addColorStop(1,P.d);g.fillStyle=gr;
  if(pv){g.beginPath();g.moveTo(x-w/2,y0);g.lineTo(x-w/2,y0-hh+w);g.lineTo(x,y0-hh);g.lineTo(x+w/2,y0-hh+w);g.lineTo(x+w/2,y0);g.closePath();g.fill();g.strokeStyle=P.c;g.lineWidth=2;g.stroke();}else g.fillRect(x-w/2,y0-hh,w,hh);g.restore();}});};
function hkPillars(f,e0){const S=ST[f.id],P=hkp(f),t0=eN(f)||e0,[tx,ty]=hkIn(t0.x,t0.y,f.r),gapE=S.plGap*(LONG?2.6:1),pitch=S.plW+gapE;   /* longforms: wider gaps. Every pillar of a wave appears at once */
 f.gh=T()+.5;f.frz=Math.max(f.frz,T()+.5);hkFlash(f.x,f.y,f);
 fx({k:'hksh',dur:.5,draw:(g,k)=>{g.save();g.globalAlpha=.2+.3*k;g.strokeStyle=P.a;g.lineWidth=3;g.beginPath();g.arc(tx,ty,S.plSR*(1-.3*k),0,7);g.stroke();g.restore();const yy=ty-300*(1-k*k);g.fillStyle=P.c;g.strokeStyle=P.a;g.lineWidth=3;g.beginPath();g.arc(tx,yy,f.r,0,7);g.fill();g.stroke();}});
 schedF(f,.5,()=>{f.x=tx;f.y=ty;f.gh=0;f.fa=1.5708;(E.so=OW(typeof f!=='undefined'?f:0,'hk'),thud(1));sh(16);blast(f,tx,ty,S.plSR,S.plSDmg);burst(tx,ty,44,[P.a,P.b,P.d],480,6,0,.8);ring(tx,ty,S.plSR,P.b,.4);ring(tx,ty,S.plSR*1.7,P.a,.55);ring(tx,ty,S.plSR*2.4,P.d,.7);
  for(let w=0;w<S.plWaves;w++){const cols=[];for(let k=0;k<80;k++){let any=0;for(const sg of(k?[-1,1]:[0])){const x=tx+sg*(pitch/2+k*pitch)+(w%2?pitch/2*(sg||1):0);if(x>AR.x+10&&x<AR.x+AR.w-10){cols.push({x,k});any=1;}}if(!any)break;}
   const t1=w*(S.plTel+.8);
   schedF(f,t1,()=>{for(const c of cols)fx({k:'hkpt',dur:S.plTel,draw:(g,k)=>{g.save();g.globalAlpha=.14+.3*k;g.fillStyle=P.a;g.fillRect(c.x-S.plW/2,AR.y,S.plW,AR.h);g.globalAlpha=.5*k;g.strokeStyle=P.b;g.lineWidth=2;g.strokeRect(c.x-S.plW/2,AR.y,S.plW,AR.h);g.restore();}});});
   schedF(f,t1+S.plTel,()=>{(E.so=OW(typeof f!=='undefined'?f:0,'hk'),thud(1));sh(12);for(const c of cols)hkCol(f,c.x,S.plW,S.plDmg,.6);});}});}
function hkSpit(f,e0){const S=ST[f.id],P=hkp(f),cx=AR.x+AR.w/2,cy=AR.y+AR.h/2;f.fa=-1.5708;
 for(let i=0;i<S.spN;i++)schedF(f,.4+i*S.spInt,()=>{const tx=cx+(rnd()-.5)*AR.w*S.spW,ty=cy+(rnd()-.5)*AR.h*S.spW,TT=S.spFlight*(.75+rnd()*.5),x0=f.x,y0=f.y-f.r*.5;burst(x0,y0,2,[P.a,P.b],200,4,0,.3);
  addH({k:'hkspit',src:f,x:x0,y:y0,r:0,life:TT+.05,upd:h=>{const k=cl((T()-h.t0)/TT,0,1);h.x=x0+(tx-x0)*k;h.y=y0+(ty-y0)*k;h.z=Math.sin(Math.PI*k)*170;if(Math.random()<.7)burst(h.x,h.y-h.z,1,[P.a,P.d],70,4,0,.4);if(k>=1&&!h.dn){h.dn=1;h.life=0;blast(f,tx,ty,S.spR,S.spDmg);burst(tx,ty,24,[P.a,P.b,P.d],380,5,0,.6);ring(tx,ty,S.spR,P.a,.3);ring(tx,ty,S.spR*1.8,P.b,.45);sh(3);(E.so=OW(typeof f!=='undefined'?f:0,'hk'),thud(0));}},
   draw:(g,h)=>{g.save();g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.arc(h.x,h.y,10,0,7);g.fill();g.fillStyle=P.a;g.beginPath();g.arc(h.x,h.y-h.z,13,0,7);g.fill();g.fillStyle=P.b;g.beginPath();g.arc(h.x-3,h.y-h.z-3,5,0,7);g.fill();g.restore();}});
  fx({k:'hkspm',dur:S.spFlight*1.25,draw:(g,k)=>{g.save();g.globalAlpha=.25*(1-k);g.strokeStyle=P.a;g.lineWidth=2;g.beginPath();g.arc(tx,ty,S.spR,0,7);g.stroke();g.restore();}});});}
const hkOrb=(f,x,y,a,v,dm,r)=>{const P=hkp(f);addH({k:'hkorb',src:f,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:r||13,dmg:dm,life:Math.hypot(AR.w,AR.h)/v+.2,die:1,draw:(g,h)=>{g.save();g.strokeStyle=P.a;g.globalAlpha=.45;g.lineWidth=(r||13)*1.5;g.lineCap='round';g.beginPath();g.moveTo(h.x,h.y);g.lineTo(h.x-h.vx*.07,h.y-h.vy*.07);g.stroke();g.globalAlpha=1;g.fillStyle=P.a;g.beginPath();g.arc(h.x,h.y,r||13,0,7);g.fill();g.fillStyle=P.b;g.beginPath();g.arc(h.x-2,h.y-2,(r||13)*.4,0,7);g.fill();g.restore();}});};
function hkVolley(f,e0){const S=ST[f.id],P=hkp(f),tel=.3,per=S.vlPer*S.vlInt+S.vlGapT+tel,sp=S.vlAng*Math.PI/180,L2=Math.hypot(AR.w,AR.h);gMove(f,AR.x+AR.w/2,AR.y+70,.45);
 /* V34.8: waves of infection shots in a fan, like the soul daggers; every wave sweeps the opposite way to the last */
 for(let s=0;s<S.vlN;s++)schedF(f,.55+s*per,()=>{const t=eN(f)||e0,a0=Math.atan2(t.y-f.y,t.x-f.x),ox=f.x,oy=f.y,dir=s%2?-1:1;f.fa=a0;
  fx({k:'hkvl',dur:tel,draw:(g,q)=>{g.save();g.strokeStyle=P.b;g.globalAlpha=.1+.22*q;g.lineWidth=1.5;g.setLineDash([10,8]);for(const a of [a0-sp/2,a0,a0+sp/2]){g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+Math.cos(a)*L2,oy+Math.sin(a)*L2);g.stroke();}g.restore();}});
  for(let j=0;j<S.vlPer;j++)schedF(f,tel+j*S.vlInt,()=>{const a=a0+dir*(-sp/2+sp*j/Math.max(1,S.vlPer-1));f.fa=a;hkOrb(f,f.x+Math.cos(a)*f.r,f.y+Math.sin(a)*f.r,a,S.vlSp,S.vlDmg);if(E.whoosh&&j%3==0)(E.so=OW(typeof f!=='undefined'?f:0,'hk'),whoosh());});});}
function hkSlam(f,e0){const S=ST[f.id],P=hkp(f);
 for(let i=0;i<S.bsN;i++)schedF(f,i*S.bsInt,()=>{const t=eN(f)||e0,[tx,ty]=hkIn(t.x+(rnd()-.5)*90,t.y+(rnd()-.5)*90,f.r);f.gh=T()+.32;f.frz=Math.max(f.frz,T()+.32);
  fx({k:'hkdr',dur:.32,draw:(g,k)=>{g.save();g.globalAlpha=.2+.3*k;g.strokeStyle=P.a;g.lineWidth=3;g.beginPath();g.arc(tx,ty,S.bsR*(1-.3*k),0,7);g.stroke();g.globalAlpha=1;const yy=ty-260*(1-k*k);g.fillStyle=P.c;g.strokeStyle=P.a;g.lineWidth=3;g.beginPath();g.arc(tx,yy,f.r,0,7);g.fill();g.stroke();g.restore();}});
  schedF(f,.32,()=>{f.x=tx;f.y=ty;f.gh=0;(E.so=OW(typeof f!=='undefined'?f:0,'hk'),thud(1));sh(15);blast(f,tx,ty,S.bsR,S.bsDmg);burst(tx,ty,38,[P.a,P.b,P.d],480,6,0,.7);ring(tx,ty,S.bsR,P.a,.35);ring(tx,ty,S.bsR*1.7,P.b,.5);ring(tx,ty,S.bsR*2.5,P.d,.65);
   for(let k=0;k<S.bsGlobs;k++){const a=rnd()*6.283;let vx=Math.cos(a)*S.bsGSp,vy=Math.sin(a)*S.bsGSp;
    addH({k:'hkglob',src:f,x:tx,y:ty,r:15,dmg:S.bsGDmg,life:S.bsLife,upd:(h,dt)=>{h.x+=vx*dt;h.y+=vy*dt;if(h.x<AR.x+12){h.x=AR.x+12;vx=Math.abs(vx);}if(h.x>AR.x+AR.w-12){h.x=AR.x+AR.w-12;vx=-Math.abs(vx);}if(h.y<AR.y+12){h.y=AR.y+12;vy=Math.abs(vy);}if(h.y>AR.y+AR.h-12){h.y=AR.y+AR.h-12;vy=-Math.abs(vy);}if(h.grp&&Math.random()<.02)h.grp.clear();},
     draw:(g,h)=>{g.save();g.globalAlpha=Math.min(1,h.life*2);g.fillStyle=P.a;g.beginPath();g.arc(h.x,h.y,15,0,7);g.fill();g.fillStyle=P.b;g.beginPath();g.arc(h.x-4,h.y-4,5,0,7);g.fill();g.restore();}});}});});}
/* ---- Pure Vessel ---- */
function pvDaggers(f,e0,fans,notp){const S=ST[f.id],P=hkp(f),n=fans||S.sdFans,tel=.3,per=S.sdN*S.sdInt+S.sdPause+tel+.1,sp=S.sdAng*Math.PI/180,L2=Math.hypot(AR.w,AR.h);
 for(let k=0;k<n;k++)schedF(f,.2+k*per,()=>{if(!notp){const u=rnd()*6.283,d=170+rnd()*170,[nx,ny]=hkIn(f.x+Math.cos(u)*d,f.y+Math.sin(u)*d,f.r);hkFlash(f.x,f.y,f);f.x=nx;f.y=ny;f.vx=f.vy=0;hkFlash(nx,ny,f);}   /* a short teleport nearby before every wave */
  const t=eN(f)||e0,a0=Math.atan2(t.y-f.y,t.x-f.x),ox=f.x,oy=f.y;f.fa=a0;ring(ox,oy,f.r+30,P.b,.2);
  fx({k:'pvdl',dur:tel,draw:(g,q)=>{g.save();g.strokeStyle=P.b;g.globalAlpha=.1+.22*q;g.lineWidth=1.5;g.setLineDash([10,8]);for(let j=0;j<S.sdN;j++){const a=a0-sp/2+sp*j/Math.max(1,S.sdN-1);g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+Math.cos(a)*L2,oy+Math.sin(a)*L2);g.stroke();}g.restore();}});
  for(let j=0;j<S.sdN;j++)schedF(f,tel+j*S.sdInt,()=>{const a=a0-sp/2+sp*j/Math.max(1,S.sdN-1);(E.so=OW(typeof f!=='undefined'?f:0,'hk'),whoosh());burst(f.x,f.y,2,[P.b,P.d],260,4,0,.3);addH({k:'pvdg',src:f,x:f.x,y:f.y,vx:Math.cos(a)*S.sdSp,vy:Math.sin(a)*S.sdSp,r:11,dmg:S.sdDmg,life:L2/S.sdSp+.2,die:1,ang:a,draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(h.ang);g.strokeStyle=P.d;g.globalAlpha=.4;g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(-10,0);g.lineTo(-70,0);g.stroke();g.globalAlpha=1;g.fillStyle=P.b;g.strokeStyle=P.c;g.lineWidth=1.5;g.beginPath();g.moveTo(26,0);g.lineTo(-10,-7);g.lineTo(-4,0);g.lineTo(-10,7);g.closePath();g.fill();g.stroke();g.restore();}});});});}
function pvFocus(f){const S=ST[f.id],P=hkp(f);f.frz=Math.max(f.frz,T()+S.feCh+.2);f.vx=f.vy=0;const x=f.x,y=f.y;
 fx({k:'pvfc',dur:S.feCh+.45,draw:(g,k)=>{const tot=S.feCh+.45,q=Math.min(1,k*tot/S.feCh);g.save();
  if(q<1){g.globalAlpha=.22+.25*q;g.fillStyle=P.b;g.beginPath();g.arc(x,y,S.feR*q*q,0,7);g.fill();g.globalAlpha=.55+.3*q;hkRune(g,x,y,S.feR,.35+.65*q,P.b,k*3);g.globalAlpha=.75;g.strokeStyle=P.d;g.lineWidth=2.5;g.beginPath();g.arc(x,y,S.feR,0,7);g.stroke();}
  else{const w=(k*tot-S.feCh)/.45;g.globalAlpha=1-w;g.fillStyle=P.b;g.beginPath();g.arc(x,y,S.feR*(1+.25*w),0,7);g.fill();g.globalAlpha=(1-w)*.8;hkRune(g,x,y,S.feR*(1+.25*w),1,P.c,3+w);}g.restore();}});
 schedF(f,S.feCh,()=>{sh(20);(E.so=OW(typeof f!=='undefined'?f:0,'hk'),thud(1));blast(f,x,y,S.feR,S.feDmg);burst(x,y,60,[P.b,P.d],620,7,0,.9);ring(x,y,S.feR,P.d,.5);ring(x,y,S.feR*1.4,P.b,.7);
  for(let i=0;i<S.feN;i++)schedF(f,.2+i*S.feDel,()=>{const [sx,sy]=hkIn(AR.x+rnd()*AR.w,AR.y+rnd()*AR.h,S.feSR*.6);fx({k:'pvfs',dur:.5,draw:(g,k)=>{g.save();g.globalAlpha=.15+.3*k;g.fillStyle=P.b;g.beginPath();g.arc(sx,sy,S.feSR*(.4+.6*k),0,7);g.fill();if(F.length<=50){g.globalAlpha=.4+.4*k;hkRune(g,sx,sy,S.feSR,.4+.6*k,P.d,k*4);}g.restore();}});
   schedF(f,.5,()=>{(E.so=OW(typeof f!=='undefined'?f:0,'hk'),thud(0));sh(8);blast(f,sx,sy,S.feSR,S.feSDmg);burst(sx,sy,26,[P.b,P.d],480,6,0,.6);ring(sx,sy,S.feSR,P.d,.3);ring(sx,sy,S.feSR*1.6,P.b,.45);});});});}
function pvTendrils(f,e0){const S=ST[f.id],N=S.vtN,Lr=S.vtRange,ext=.14,hold=.08,back=.18;   /* the shell opens and Void whips lash out from the vessel at mid-range enemies for about a second */
 const tot=S.vtTel+S.vtSweep+ext+hold+back;f.void=T()+tot+.4;f.frz=Math.max(f.frz,T()+tot);f.vx=f.vy=0;ring(f.x,f.y,100,'#000',.4);ring(f.x,f.y,170,'#6b7280',.6);burst(f.x,f.y,34,['#050508','#6b7280','#fff'],380,6,0,.7);sh(8);
 fx({k:'pvvo',dur:S.vtTel,draw:(g,k)=>{g.save();g.globalAlpha=.1+.2*k;g.fillStyle='#000';g.beginPath();g.arc(f.x,f.y,Lr*(.3+.7*k),0,7);g.fill();g.globalAlpha=.25+.25*k;g.strokeStyle='#6b7280';g.lineWidth=2;g.setLineDash([12,10]);g.beginPath();g.arc(f.x,f.y,Lr,0,7);g.stroke();g.beginPath();g.arc(f.x,f.y,S.vtMin,0,7);g.stroke();g.restore();}});
 for(let i=0;i<N;i++)schedF(f,S.vtTel+i*S.vtSweep/N,()=>{let tg=null,best=1e9;for(const o of foes(f)){const d=Math.hypot(o.x-f.x,o.y-f.y),sc=d<S.vtMin?d+600:Math.abs(d-(S.vtMin+Lr)/2);if(sc<best){best=sc;tg=o;}}
  const a=(tg?Math.atan2(tg.y-f.y,tg.x-f.x):rnd()*6.283)+(rnd()-.5)*.5,ph=rnd()*6.28,dur=ext+hold+back;
  const len=k=>{const t=k*dur;return t<ext?Lr*(1-(1-t/ext)*(1-t/ext)):t<ext+hold?Lr:Lr*Math.max(0,1-(t-ext-hold)/back);};
  (E.so=OW(typeof f!=='undefined'?f:0,'hk'),whoosh());fx({k:'pvwh',dur,draw:(g,k)=>{const L2=len(k),ox=f.x,oy=f.y,ca=Math.cos(a),sa=Math.sin(a),nx=-sa,ny=ca;g.save();g.lineCap='round';g.lineJoin='round';
   for(const [lw,col,al] of [[S.vtW*.5,'#6b7280',.5],[S.vtW*.34,'#050508',1]]){g.globalAlpha=al*(1-k*.3);g.strokeStyle=col;g.lineWidth=lw;g.beginPath();for(let q=0;q<=18;q++){const u=q/18,w=Math.sin(u*7+ph-T()*26)*26*u*(1-u*.2),px=ox+ca*L2*u+nx*w,py=oy+sa*L2*u+ny*w;q?g.lineTo(px,py):g.moveTo(px,py);}g.stroke();}
   g.restore();}});
  schedF(f,ext*.85,()=>{const ex=f.x+Math.cos(a)*Lr,ey=f.y+Math.sin(a)*Lr;for(const o of foes(f)){const vx=ex-f.x,vy=ey-f.y,u=cl(((o.x-f.x)*vx+(o.y-f.y)*vy)/(vx*vx+vy*vy),0,1),d=Math.hypot(o.x-(f.x+vx*u),o.y-(f.y+vy*u));if(d<S.vtW*.5+o.r*.7)dmg(f,o,S.vtDmg);}burst(ex,ey,10,['#050508','#6b7280'],300,5,0,.4);});});}
function pvBlitz(f,e0){const S=ST[f.id],P=hkp(f);let off=0;const kinds=['dive','lunge','dag','dive','lunge','dag','dive'].slice(0,S.blN);
 for(const kd of kinds){const o0=off;
  if(kd==='dive'){schedF(f,o0,()=>{const t=eN(f)||e0,[tx,ty]=hkIn(t.x,t.y,f.r);hkFlash(f.x,f.y,f);f.gh=T()+.3;f.frz=Math.max(f.frz,T()+.3);
    fx({k:'pvdv',dur:.3,draw:(g,k)=>{g.save();g.globalAlpha=.2+.3*k;g.strokeStyle=P.d;g.lineWidth=3;g.beginPath();g.arc(tx,ty,S.blR*(1-.3*k),0,7);g.stroke();g.globalAlpha=1;g.fillStyle=P.a;g.strokeStyle=P.c;g.lineWidth=3;g.beginPath();g.arc(tx,ty-300*(1-k*k),f.r,0,7);g.fill();g.stroke();g.restore();}});
    schedF(f,.3,()=>{f.x=tx;f.y=ty;f.gh=0;(E.so=OW(typeof f!=='undefined'?f:0,'hk'),thud(1));sh(8);blast(f,tx,ty,S.blR,S.blDmg);hkFlash(tx,ty,f);});});off+=.5+S.blGap;}
  else if(kd==='lunge'){schedF(f,o0,()=>hkLunge(f,e0));off+=.12+S.ldTel+AR.w/S.ldSp+.2+S.blGap;}
  else{schedF(f,o0,()=>{const [px,py]=hkIn(AR.x+rnd()*AR.w,AR.y+rnd()*AR.h,f.r);hkFlash(f.x,f.y,f);f.x=px;f.y=py;hkFlash(px,py,f);pvDaggers(f,e0,1);});off+=.25+S.sdN*S.sdInt+.15+S.blGap;}}}
const hkAnchors=f=>{const hs=F.filter(o=>o.id==='hk'&&!o.dead),n=Math.max(1,hs.length),i=Math.max(0,hs.indexOf(f)),[cx,cy]=E.fit(AR.x+AR.w/2,AR.y+AR.h*(i+1)/(n+1),f.r);   /* several Hollow Knights: each gets its own row, so their anchors are kept apart */
 f.hcx=cx;f.hcy=cy;f.x=cx;f.y=cy;f.vx=f.vy=0;f.untg=1;f.anc=[];for(const sx of[AR.x+46,AR.x+AR.w-46]){const [ax,ay]=E.fit(sx,cy,24),k=mkF('anchor',f.tm,f.ring,ax,ay,0,.6);k.minion=1;k.owner=f;k.vx=k.vy=0;k.hx=ax;k.hy2=ay;F.push(k);f.anc.push(k);}};
const hkNail=(f,a,big)=>{const pv=f.id==='pv',r=f.r,sc=big?1.35:1,NL=(110-r*.95)*sc,x0=r*.95;g.save();g.translate(f.x,f.y);g.rotate(a);
 g.fillStyle='#14161a';g.fillRect(r*.45,-3*sc,r*.5,6*sc);
 g.fillStyle=pv?'#dfe3e8':'#cdd1d4';g.strokeStyle='#14161a';g.lineWidth=1.5;g.beginPath();g.moveTo(x0-3,-11*sc);g.lineTo(x0+4*sc,-8*sc);g.lineTo(x0+4*sc,8*sc);g.lineTo(x0-3,11*sc);g.closePath();g.fill();g.stroke();
 const w0=5.5*sc;g.fillStyle=pv?'#ffffff':'#eceae4';g.strokeStyle=pv?'#8d929a':'#14161a';g.lineWidth=1.8;if(big){}g.beginPath();g.moveTo(x0+4*sc,-w0);g.lineTo(x0+NL*.8,-w0*.75);g.lineTo(x0+NL,0);g.lineTo(x0+NL*.8,w0*.75);g.lineTo(x0+4*sc,w0);g.closePath();g.fill();g.stroke();
 g.strokeStyle=pv?'#c3c8d0':'#a8a59c';g.lineWidth=1;g.beginPath();g.moveTo(x0+6,0);g.lineTo(x0+NL*.9,0);g.stroke();
 if(!pv){g.strokeStyle='#14161a';g.lineWidth=1.6;g.beginPath();g.moveTo(x0+NL*.36,-w0);g.lineTo(x0+NL*.43,-w0*.2);g.lineTo(x0+NL*.39,w0*.35);g.lineTo(x0+NL*.47,w0);g.stroke();g.beginPath();g.moveTo(x0+NL*.68,w0*.72);g.lineTo(x0+NL*.63,w0*.1);g.lineTo(x0+NL*.71,-w0*.45);g.stroke();}   /* the base Hollow Knight's nail is cracked */
 g.restore();};
const hkBody=f=>{const P=hkp(f),pv=f.id==='pv',vd=pv&&T()<f.void;body(f,T()<f.flash?'#fff':(vd?'#050508':(pv?'#8d929a':'#2b332e')),vd?'#6b7280':P.a,3);hkNail(f,f.nailUp>T()?-1.5708:(f.fa||0),f.nailBig>T());};
L.hk=f=>{if(T()<f.gh)return;if(f.anc){for(const a of f.anc){if(a.dead||a.dying)continue;const dx=a.x-f.x,dy=a.y-f.y,len=Math.hypot(dx,dy)||1;g.save();g.lineCap='round';g.globalAlpha=.07;g.strokeStyle='#ff9a50';g.lineWidth=30;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(a.x,a.y);g.stroke();g.globalAlpha=.38;g.strokeStyle='#cfd3d6';g.lineWidth=5;g.setLineDash([12,6]);g.beginPath();g.moveTo(f.x,f.y);g.lineTo(a.x,a.y);g.stroke();g.setLineDash([]);
   g.strokeStyle='#ff9a50';g.lineWidth=1.6;g.globalAlpha=.55;for(let d=60;d<len-40;d+=70){const px=f.x+dx*d/len,py=f.y+dy*d/len;g.save();g.translate(px,py);g.rotate(Math.atan2(dy,dx)+Math.sin(T()*2+d)*.15);g.beginPath();g.moveTo(-10,0);g.lineTo(0,-8);g.lineTo(10,0);g.lineTo(0,8);g.closePath();g.stroke();g.beginPath();g.arc(0,0,2.5,0,7);g.stroke();g.restore();}g.restore();}}
 if(f.untg){g.save();g.globalAlpha=.55;hkBody(f);g.restore();hpt(f,'#fff','#000');return;}hkBody(f);if(f.pry>T()){g.save();g.globalAlpha=.6;g.strokeStyle='#ffe0b0';g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,f.r+7,0,7);g.stroke();g.restore();}hpt(f,'#fff','#000');};
L.pv=f=>{if(T()<f.gh)return;hkBody(f);if(f.pry>T()){g.save();g.globalAlpha=.6;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,f.r+7,0,7);g.stroke();g.restore();}hpt(f,'#fff','#000');};
L.anchor=f=>{hkShield(g,f.x,f.y,f.r*2.3,'#ff9a50',T());body(f,T()<f.flash?'#fff':'#3a3f45','#e37d40',3);g.save();g.strokeStyle='#cfd3d6';g.lineWidth=2;g.beginPath();g.arc(f.x,f.y-f.r*.45,f.r*.18,0,7);g.moveTo(f.x,f.y-f.r*.27);g.lineTo(f.x,f.y+f.r*.45);g.moveTo(f.x-f.r*.4,f.y);g.lineTo(f.x+f.r*.4,f.y);g.stroke();g.restore();hpt(f,'#fff','#000');};
const IMPL={
 sans:{barrage:[sBarrage,s=>s.bbN*.35+.8],blaster:[sBlast,s=>s.gbN*.3+1.2],slam:[sSlam,s=>s.gsN*.9+.8],wall:[sWall,s=>s.bwN*.45+1],circle:[sCircle,s=>s.bcCh+s.bcN*.03+.9],pierce:[sPierce,s=>s.gpN*(s.gpTrap+1.1)+.6]},
 mah:{sword:[mSword,s=>s.swN*.45+.5],rush:[mRush,s=>s.rsN*.6+.4],shadow:[mShadow,s=>s.shN*.6+.6],eslash:[mEslash,s=>s.esN*.5+.5],adSword:[adSword,()=>.6],adRush:[adRush,()=>.6]},
 wither:{birth:[wBirth,()=>3.2],barrage:[wBarrage,s=>s.skWin+.6],charged:[wCharged,()=>1.2],dash:[wDash,s=>s.dsN*.55+.6],volley:[wVolley,s=>s.sbV*.55+.9]},
 opm:{punches:[oNormal,s=>s.npN*.2+.8],nPunch:[oNPunch,s=>s.npuCh+.7],hops:[oHops,s=>s.hpN*.25+.8],jumps:[oOmni,s=>.4+s.omN*.12+.6],flip:[oFlip,s=>s.tfN*.45+.6],shops:[oShops,s=>s.shDur+.8],omni:[oOmniX,s=>1.4+.9],serious:[oSerious,s=>s.spCh+.8]},
 knight:{star:[kStar,()=>LONG?3.6:2.8],orbit:[kOrbit,s=>1.1+s.swN*.22+.6],track:[kTrack,s=>s.trN*s.trInt+1.6],rot:[kRot,s=>s.rsN*1.05+.5],
  tunnel:[kTunnel,s=>.3+AR.w/(LONG?s.tnVL:s.tnV)+1.9],box:[kBox,s=>s.bxN*.8+1.3]}};
IMPL.kaizo=IMPL.knight;
IMPL.grimm={bats:[gBats,s=>.55+s.batN*s.batInt+.5],dive:[gDive,s=>.3+s.dvTel+2*s.dvLen/s.dvSp+.7],spikes:[gSpikes,s=>.5+s.spWaves*(s.spTel+.9)+.2],upper:[gUpper,s=>1.2+.6+(s.upRain>0?1.4:0)],pillars:[gPillars,s=>.5+s.flN*s.flInt+1],puffer:[gPuffer,s=>.95+s.pfRings*s.pfInt+.8],swarm:[gSwarm,()=>1]};
for(const k of Object.keys(IMPL.grimm)){const [fn,du]=IMPL.grimm[k];IMPL.grimm[k]=[(f,e0)=>{fn(f,e0);schedF(f,du(ST[f.id])+.05,()=>gVanish(f));},s=>du(s)+.75];}   /* V45.10: after every attack both Grimms vanish in red smoke and reappear in red smoke elsewhere */
IMPL.ngrimm={...IMPL.grimm,raze:[(f,e0)=>{gRaze(f,e0);const s=ST[f.id];schedF(f,.5+(Math.floor(AR.w/(4*s.rzR))+1)*s.rzInt+s.rzTel+.85,()=>gVanish(f));},s=>.5+(Math.floor(AR.w/(4*s.rzR))+1)*s.rzInt+s.rzTel+1.55]};
const faceTick=dt=>{const t=T();for(const f of F){if(!(f.id==='hk'||f.id==='pv'||f.id==='lace'||f.id==='lostlace')||f.dead||f.dying||f.minion||f.clone)continue;if(f.pry>t||f.nailUp>t||f.gh>t||f.hid)continue;const e=nearest(f,tgts(f));if(!e)continue;f.fa=(f.fa||0)+rotD(f.fa||0,Math.atan2(e.y-f.y,e.x-f.x))*Math.min(1,dt*10);}};   /* V34.8: when not attacking, the nail points at the nearest enemy */
IMPL.hk={triple:[hkTriple,s=>s.tsN*(s.tsTel+s.tsGap)+.5],lunge:[hkLunge,s=>.4+s.ldTel+AR.w/s.ldSp+.5],parry:[hkParry,s=>s.pyDur+.5],pillars:[hkPillars,s=>.5+s.plTel+(s.plWaves-1)*1.5+1.8],spit:[hkSpit,s=>.4+s.spN*s.spInt+s.spFlight*1.25+.3],volley:[hkVolley,s=>.6+s.vlN*(s.vlPer*s.vlInt+s.vlGapT+.3)+.3],slam:[hkSlam,s=>s.bsN*s.bsInt+.5+s.bsLife*.4]};
IMPL.pv={triple:[hkTriple,s=>s.tsN*(s.tsTel+s.tsGap)+.4],lunge:[hkLunge,s=>.12+s.ldTel+AR.w/s.ldSp+.3],parry:[hkParry,s=>s.pyDur+.4],daggers:[pvDaggers,s=>.25+s.sdFans*(s.sdN*s.sdInt+s.sdPause)+.3],pillars:[hkPillars,s=>.5+s.plTel+(s.plWaves-1)*1.5+1.6],focus:[pvFocus,s=>s.feCh+.3+s.feN*s.feDel+.8],tendril:[pvTendrils,s=>s.vtTel+s.vtSweep+.8],blitz:[pvBlitz,s=>s.blN*(.5+s.blGap)+.8]};
IMPL.warden={boom:[wBoom,s=>s.bmN*(s.bmCh+.4)+.6],slam:[wSlam,s=>.35+s.slTel+.5],pulse:[wPulse,s=>s.dpWaves*s.dpInt+.9]};
IMPL.edragon={fireball:[eFire,s=>s.efN*s.efInt+.9],breath:[eBreath,s=>.8+s.bpDur+.7],buffet:[eBuffet,s=>s.bfTel+.8],dive:[eDive,s=>s.dvTel+.5+AR.w/s.dvSp+.5]};
E.IMPL=IMPL;
/* ===================== SWORD / SUPER SWORD ===================== */
/* pixel-art sword (20x20 grid, built in code): black outline, white blade with a light-blue edge, yellow guard, brown handle */
const TC={};
const SWSPR=document.createElement('canvas');SWSPR.width=SWSPR.height=16;{const im=new Image();im.onload=()=>{SWSPR.getContext('2d').drawImage(im,0,0);for(const k in TC)delete TC[k];};im.src='assets/sword_fancy1.png';}   /* sword_fancy1.png (16x16) */
const tinted=l=>{if(!TC[l]){const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');x.drawImage(SWSPR,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(255,0,0,'+(l/20*.78)+')';x.fillRect(0,0,16,16);TC[l]=c;}return TC[l];};
function swordLook(f,sup){const s=ST[f.id],sc=(s.len*f.r/38)/18.4,tl=Math.min(1,Math.max(sup?.2:0,(f.shits||0)/Math.max(1,s.tint||20)));   /* V45.10.10: both swords redden with every hit; Super Sword starts slightly tinted */
 g.save();g.translate(f.x,f.y);g.rotate(f.sa||0);g.translate(f.r*.55,0);g.rotate(Math.PI/4);g.scale(sc,sc);g.imageSmoothingEnabled=false;g.drawImage(tl>0?tinted(Math.max(1,Math.round(tl*20))):SWSPR,-1.5,-14.5);g.restore();
 body(f,sup?'#ffffff':'#ff6666',sup?'#e0202a':'#000',Math.max(4,f.r*.13));hpt(f,'#000');}
L.sword=f=>swordLook(f,0);L.ssword=f=>swordLook(f,1);
/* V49 Scepter: a pixel scepter (assets/scepter.png, 16x16) spun like the Sword. Lifesteal: every point of damage dealt heals her; hitting a teammate heals them instead */
const SCSPR=document.createElement('canvas');SCSPR.width=SCSPR.height=16;{const im=new Image();im.onload=()=>{SCSPR.getContext('2d').drawImage(im,0,0);};im.src='assets/scepter.png';}
L.scepter=f=>{const s=ST.scepter,sc=(s.len*f.r/38)/17;
 g.save();g.translate(f.x,f.y);g.rotate(f.sa||0);g.translate(f.r*.55,0);g.rotate(Math.PI/4);g.scale(sc,sc);g.imageSmoothingEnabled=false;g.drawImage(SCSPR,-1.5,-14.5);g.restore();
 body(f,'#FDA7EB','#000000',Math.max(4,f.r*.13));hpt(f,'#000');};
/* V46 Dagger: a short pixel dagger (assets/dagger.png, 16x16) held further out from the ball than the swords */
const DGSPR=document.createElement('canvas');DGSPR.width=DGSPR.height=16;{const im=new Image();im.onload=()=>{DGSPR.getContext('2d').drawImage(im,0,0);};im.src='assets/dagger.png';}
L.dagger=L.sdagger=f=>{const s=ST[f.id],sc=(s.len*f.r/38)/19.1;
 g.save();g.translate(f.x,f.y);g.rotate(f.sa||0);g.translate(f.r*.9,0);g.rotate(Math.PI/4);g.scale(sc,sc);g.imageSmoothingEnabled=false;g.drawImage(DGSPR,-1.5,-14.5);g.restore();
 body(f,f.id==='sdagger'?'#ffffff':'#00ff00',f.id==='sdagger'?'#00ff00':'#000000',Math.max(4,f.r*.13));hpt(f,'#000');};
const AXI=new Image();AXI.src='assets/axe.png';
L.axe=f=>{const s=ST.axe,sc=(s.len*f.r/38)/15,hs=f.hs&&T()<f.hs,sh2=hs?(rnd()-.5)*5:0;
 g.save();g.translate(f.x+sh2,f.y);g.rotate(f.sa||0);g.translate(f.r*.55,0);g.rotate(Math.PI/4);g.scale(sc,sc);if((f.sdir||1)>0)g.transform(0,-1,-1,0,0,0);g.imageSmoothingEnabled=false;if(AXI.complete&&AXI.naturalWidth)g.drawImage(AXI,-2.5,-14);   /* mirrored while spinning clockwise so the head leads; flips with every parry */g.restore();
 g.save();g.translate(sh2,0);body(f,'#BE0101','#000',Math.max(4,f.r*.13));hpt(f,'#fff','#000');g.restore();};
/* ===================== CROSSBOW ===================== */
const XBI=new Image();XBI.src='assets/crossbow.png';
L.xbow=f=>{const s=ST.xbow,sc=(s.len*f.r/38)/18.4,k=Math.max(0,1-(T()-(f.xrk||-9))/.18),kick=k*k*12*f.r/38;
 g.save();g.translate(f.x,f.y);g.rotate(f.sa||0);g.translate(f.r*.7-kick+s.len*f.r/38*.4,0);g.rotate(Math.PI/4);g.scale(sc,sc);g.imageSmoothingEnabled=false;if(XBI.complete&&XBI.naturalWidth)g.drawImage(XBI,-6.5,-6.5);g.restore();
 body(f,'#74a02c','#000',Math.max(4,f.r*.13));hpt(f,'#000');};
const boltDraw=(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(h.ang);const L=h.bl;g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-L*1.6,-2,L*1.6,4);g.fillStyle='#5a3a2a';g.strokeStyle='#000';g.lineWidth=2;g.fillRect(-L,-3,L,6);g.strokeRect(-L,-3,L,6);
 g.fillStyle='#cfd6df';g.beginPath();g.moveTo(L*.55,0);g.lineTo(0,-8);g.lineTo(0,8);g.closePath();g.fill();g.stroke();g.fillStyle='#e8eef5';g.fillRect(-L,-7,6,3);g.fillRect(-L,4,6,3);g.restore();};
/* every frame: aim at the nearest enemy, fire a piercing bolt on the timer, get knocked back */
function xbowTick(dt){for(const f of F){if(f.id!=='xbow'||f.dead||f.dying||f.domHold)continue;const s=ST.xbow;
 if(f.xdmg===undefined){f.xdmg=s.dmg0;f.xnext=T()+s.rate;f.n0=T();f.sa=rnd()*6.283;}
 const e=f.tgt&&!f.tgt.dead?f.tgt:null;f.sa+=s.aimTurn*dt;   /* V45.10.7: cannot aim, it just keeps rotating and fires wherever it points */
 f.next=f.xnext;   /* the cooldown bar shows the reload */
 if(!E.mv('xbow','shoot')||!e||T()<f.xnext)continue;
 f.xnext=T()+s.rate;f.n0=T();const a=f.sa,ca=Math.cos(a),sa=Math.sin(a),dm=f.xdmg,bl=34*f.r/38;
 f.vx-=ca*s.recoil;f.vy-=sa*s.recoil;f.xrk=T();   /* recoil */
 const ox=f.x+ca*(f.r*.7+s.len*f.r/38*.8),oy=f.y+sa*(f.r*.7+s.len*f.r/38*.8);spr('spark',ox,oy,1.1);burst(ox,oy,8,['#fff','#cfd6df','#ffd84a'],260,3,0,.35,a);sh(3);(E.so=OW(typeof f!=='undefined'?f:0,'xbow'),E.sfx('xbowShoot',1,jit(1,.04)));   /* main28 */
 const prev=new Set();
 addH({k:'bolt',src:f,x:ox,y:oy,vx:ca*s.boltV,vy:sa*s.boltV,r:0,ang:a,bl,life:(Math.hypot(AR.w,AR.h)+200)/s.boltV,
  upd:(h,dt2)=>{const px=h.x,py=h.y;h.x+=h.vx*dt2;h.y+=h.vy*dt2;
   for(const q of foes(f)){if(prev.has(q))continue;if(segd(q.x,q.y,px,py,h.x+ca*bl*.5,h.y+sa*bl*.5)<q.r+5){prev.add(q);   /* pierces: every enemy once */
    if(dmg(f,q,dm,{noifr:1,snd:1})){f.xdmg+=s.dmgInc;spr('spark',q.x,q.y,1.3);burst(q.x,q.y,10,['#fff','#cfd6df','#ffd84a'],320,4,0,.4,a);sh(4);(E.so=OW(typeof f!=='undefined'?f:0,'xbow'),E.sfx('xbowHit',1,jit(1,.06)));}}}},   /* main91 */
  draw:boltDraw});}}

function wseg(o){if(o.dead||o.hid||o.dying)return null;
 if(o.id==='stick')return stSeg(o);
 if(o.id==='sword'||o.id==='ssword'||o.id==='scepter'||o.id==='axe'||o.id==='lance'||(o.id==='dagger'||o.id==='sdagger')){if(o.jst)return null;const L2=ST[o.id].len*o.r/38,a=o.sa||0,c=Math.cos(a),sn=Math.sin(a),dg=(o.id==='dagger'||o.id==='sdagger'),r0=o.r*(dg?.9:.55);return[o.x+c*r0,o.y+sn*r0,o.x+c*(r0+L2),o.y+sn*(r0+L2),(dg?8*ST[o.id].len/67:11)*o.r/38];}
 if(o.id==='flail'){const h=o.fh;if(!h)return null;return[h.x,h.y,h.x,h.y,flR(o)];}   /* the flailhead can be parried too */
 if(o.id==='xbow'){const L2=ST.xbow.len*o.r/38,a=o.sa||0,c=Math.cos(a),sn=Math.sin(a),r0=o.r*.7;return[o.x+c*r0,o.y+sn*r0,o.x+c*(r0+L2*.8),o.y+sn*(r0+L2*.8),9*o.r/38];}   /* swords parry off the crossbow; it does no damage itself */
 if(o.id==='mah'){const a=aim(o)+swingOff(o),s2=o.r/38,c=Math.cos(a),sn=Math.sin(a);return[o.x+c*24*s2,o.y+sn*24*s2,o.x+c*126*s2,o.y+sn*126*s2,8*s2];}
 if(o.id==='knight'||o.id==='kaizo'){const a=aim(o)+swingOff(o,.22)*1.35,s2=o.r/38,c=Math.cos(a),sn=Math.sin(a),r0=o.r*.7;return[o.x+c*r0,o.y+sn*r0,o.x+c*(r0+7+85*s2),o.y+sn*(r0+7+85*s2),7];}
 if(o.id==='skel'){const a=o.sa+((T()-(o.sw?o.sw.t0:-9))<.2?(1-(T()-o.sw.t0)/.1)*.9:0),c=Math.cos(a),sn=Math.sin(a),r0=o.r*.7+10;return[o.x+c*r0,o.y+sn*r0,o.x+c*(r0+36),o.y+sn*(r0+36),6];}
 /* V45.13: held weapons can be parried too (poses mirror the draw code) */
 if(o.id==='undyne'){const a=aim(o),sd=a+1.5708,kk=o.sw&&T()-o.sw.t0<.25?1-(T()-o.sw.t0)/.25:0,fw=o.r*.55-kk*14,ln=76*o.r/38,x=o.x+Math.cos(sd)*o.r*.98+Math.cos(a)*fw,y=o.y+Math.sin(sd)*o.r*.98+Math.sin(a)*fw,c=Math.cos(a),sn=Math.sin(a);return[x-c*ln,y-sn*ln,x+c*ln*.1,y+sn*ln*.1,5];}
 if(o.id==='lace'||o.id==='lostlace'){const t=T();if(o.id==='lostlace'&&o.vt0!==undefined&&t>=o.vt0+ST.lostlace.vaT&&t<o.vt1)return null;const a=o.pry>t?-1.5708:(o.fa||0),r=o.r,x=o.x+Math.cos(a+.9)*r*.92,y=o.y+Math.sin(a+.9)*r*.92,c=Math.cos(a),sn=Math.sin(a),L2=r*2.7;return[x-c*r*.25,y-sn*r*.25,x+c*L2,y+sn*L2,4];}
 if(o.id==='frieren'){const r=o.r,fa=o.fa||0,hx=o.x+Math.cos(fa+1.5708)*r*.98+Math.cos(fa)*r*.1,hy=o.y+Math.sin(fa+1.5708)*r*.98+Math.sin(fa)*r*.1,ua=fa+.5,L2=r*3.2,c=Math.cos(ua),sn=Math.sin(ua);return[hx-c*L2*.4,hy-sn*L2*.4,hx+c*L2*.6,hy+sn*L2*.6,Math.max(3,r*.12)];}
 if(o.id==='hk'||o.id==='pv'){const a=o.nailUp>T()?-1.5708:(o.fa||0),sc=o.nailBig>T()?1.35:1,r=o.r,NL=(110-r*.95)*sc,x0=r*.95,c=Math.cos(a),sn=Math.sin(a);return[o.x+c*r*.45,o.y+sn*r*.45,o.x+c*(x0+NL),o.y+sn*(x0+NL),6*sc];}
 if(o.id==='hornet'){if(o.nd)return null;const S=ST.hornet,t=T(),r=o.r,fa=o.fa||0,L2=S.nlen*r/38,sw=t-(o.swT||-9);let a=fa,len=L2,hx=o.x+Math.cos(fa+1.5708)*r*.85,hy=o.y+Math.sin(fa+1.5708)*r*.85;
  if(o.po==='spin'){a=t*22;hx=o.x;hy=o.y;len=L2*1.15;}else if(o.po==='guard'){hx=o.x+Math.cos(fa)*r*.2;hy=o.y+Math.sin(fa)*r*.2;}else if(o.po==='dart'){len=L2*1.3;}else if(sw<.16){a=fa+(o.swD||1)*(1.35-2.7*(sw/.16));}
  return[hx,hy,hx+Math.cos(a)*len,hy+Math.sin(a)*len,5];}
 return null;}
const ccw=(ax,ay,bx,by,cx,cy)=>(cy-ay)*(bx-ax)>(by-ay)*(cx-ax);
const segHit=(a,b)=>{if(ccw(a[0],a[1],b[0],b[1],b[2],b[3])!==ccw(a[2],a[3],b[0],b[1],b[2],b[3])&&ccw(a[0],a[1],a[2],a[3],b[0],b[1])!==ccw(a[0],a[1],a[2],a[3],b[2],b[3]))return 0;
 return Math.min(segd(a[0],a[1],b[0],b[1],b[2],b[3]),segd(a[2],a[3],b[0],b[1],b[2],b[3]),segd(b[0],b[1],a[0],a[1],a[2],a[3]),segd(b[2],b[3],a[0],a[1],a[2],a[3]));};
/* V46 Dagger: normal immunity frames, except a hit that lands a full revolution after the last one on the same enemy ignores them */
const dgRev=(f,e,w)=>{if(!f.dgLast)f.dgLast=new Map();const p=6.283/Math.max(1,Math.abs(w)),l=f.dgLast.get(e),r=l!==undefined&&T()-l>=p*.85&&T()-l<p*3;f.dgLast.set(e,T());return r?1:0;};
/* every frame: spin the blade, parry on weapon contact, otherwise hit enemies for n+1 damage */
E.tick=dt=>{for(const f of F){if((f.id!=='sword'&&f.id!=='ssword'&&f.id!=='scepter'&&f.id!=='axe'&&f.id!=='dagger'&&f.id!=='sdagger')||f.dead||f.dying||f.domHold)continue;const s=ST[f.id];
 if(f.sdmg===undefined){f.sdmg=s.dmg0;f.sdir=1;f.shits=0;f.pcd=0;f.swHit=new Map();f.sa=rnd()*6.283;if(f.id==='axe')f.crit=s.crit0;}
 if(f.hs&&T()<f.hs)continue;   /* crit hitstop: the axe stops spinning */
 let w=s.spin;if(f.id==='ssword')w=Math.min(s.maxSpin,s.spin+s.spinGain*f.shits);if((f.id==='dagger'||f.id==='sdagger'))w=s.spin+s.spinGain*f.shits;   /* Dagger: no spin limit */   /* Super Sword: every hit adds a fixed amount of spin speed */
 const dth=w*f.sdir*dt,reach=f.r*((f.id==='dagger'||f.id==='sdagger')?.9:.55)+s.len*f.r/38,n=Math.max(1,Math.min(16,Math.ceil(Math.abs(dth)*reach/14))),en=f.id==='scepter'?foes(f).concat(F.filter(o=>o!==f&&o.tm===f.tm&&!o.dead&&!o.hid&&!o.domOut&&!o.minion&&!o.clone)):foes(f);
 for(let i=0;i<n;i++){f.sa+=dth/n;const me=wseg(f);if(!me)break;let parried=false;
  if(T()>=f.pcd&&E.mv(f.id,'parry'))for(const o of F){if(o===f||o.tm===f.tm)continue;const ws=wseg(o);if(!ws)continue;if(segHit(me,ws)<me[4]+ws[4]){f.sdir*=-1;f.pcd=T()+s.pcd;f.sa+=dth/n*-2;(E.so=OW(typeof f!=='undefined'?f:0,'xbow'),E.sfx('parry',1));spr('spark',(me[2]+ws[2])/2,(me[3]+ws[3])/2,1.6);burst((me[2]+ws[2])/2,(me[3]+ws[3])/2,10,['#fff','#ffd84a'],300,4,0,.4);sh(3);parried=true;break;}}
  if(parried)break;
  for(const e of en){if(e.dead||e.hid||T()<(f.swHit.get(e)||0))continue;if(segd(e.x,e.y,me[0],me[1],me[2],me[3])<e.r+me[4]*.6){f.swHit.set(e,T()+((f.id==='dagger'||f.id==='sdagger')?Math.max(.04,6.283/Math.max(1,Math.abs(w))*s.rehit):.3));   /* Dagger: it can hit the same enemy once per revolution, ignoring immunity frames, so spin speed is damage per second */
   if(f.id==='axe'&&E.mv('axe','spin')){const cr=E.mv('axe','crit')&&rnd()*100<f.crit;
    if(cr){const cc=f.crit,tg=e,dm=s.critBase+s.critMul*cc;f.hs=T()+s.stop;f.frz=Math.max(f.frz||0,T()+s.stop);tg.frz=Math.max(tg.frz||0,T()+s.stop);f.crit+=s.critInc;f.shits++;f.swHit.set(tg,T()+s.stop+.3);
     (E.so=OW(typeof f!=='undefined'?f:0,'xbow'),E.sfx('axeCrit',1,1));ring(tg.x,tg.y,40,'#fff',s.stop);ring(tg.x,tg.y,90,'#BE0101',s.stop);sh(2);
     schedF(f,s.stop,()=>{if(tg.dead)return;if(dmg(f,tg,dm,{kb:260,snd:1,noifr:1})){spr('spark',tg.x,tg.y,2.2);burst(tg.x,tg.y,22,['#fff','#BE0101','#ffd84a'],460,5,0,.55);ring(tg.x,tg.y,150,'#BE0101',.4);sh(12);}});}
    else if(dmg(f,e,f.sdmg,{kb:120,snd:1})){f.shits++;f.crit+=s.critInc;spr('spark',e.x,e.y,1.2);(E.so=OW(typeof f!=='undefined'?f:0,'xbow'),E.sfx('xbowHit',1,jit(1,.06)));}continue;}
   if(f.id==='scepter'&&E.mv('scepter','spin')){const ally=e.tm===f.tm,h0=e.hp;
    if(ally){if(e.hp<e.mx&&!e.dying){const n2=Math.min(e.mx-e.hp,Math.round(f.sdmg));e.hp+=n2;f.shits++;f.sdmg+=s.dmgInc;if(n2>0)flt('+'+n2,'#fff',e);ring(e.x,e.y,e.r+10,'#FDA7EB',.25);burst(e.x,e.y,8,['#FDA7EB','#fff'],200,3,0,.4);(E.so=OW(typeof f!=='undefined'?f:0,'xbow'),E.sfx('scHit',1,jit(1,.06)));}continue;}
    if(dmg(f,e,f.sdmg,{kb:120,snd:1})){const got=Math.max(0,Math.min(h0,h0-Math.max(0,e.hp)));f.shits++;f.sdmg+=s.dmgInc;if(got>0&&f.hp<f.mx&&!f.dead){const n2=Math.min(f.mx-f.hp,Math.round(got*(s.ls===undefined?1:s.ls)));if(n2>0){f.hp+=n2;flt('+'+n2,'#fff',f);}}spr('spark',e.x,e.y,1.2);burst(e.x,e.y,6,['#FDA7EB','#fff'],240,3,0,.4);(E.so=OW(typeof f!=='undefined'?f:0,'xbow'),E.sfx('scHit',1,jit(1,.06)));}continue;}
   if(E.mv(f.id,'spin')&&dmg(f,e,f.sdmg,(f.id==='dagger'||f.id==='sdagger')?{kb:60,snd:1,noifr:dgRev(f,e,w)}:{kb:120,snd:1})){f.shits++;f.sdmg+=s.dmgInc||0;spr('spark',e.x,e.y,1.2);(E.so=OW(typeof f!=='undefined'?f:0,'xbow'),E.sfx((f.id==='dagger'||f.id==='sdagger')?'dgHit':'swordHit',1,jit(1,.06)));}   /* main44 = successful Sword hit; Dagger plays main43 */}}}}};
/* ===================== FLAIL (V48) ===================== */
/* a handle spins around the ball; a stretchy chain and a heavy flailhead trail from its tip with their own gravity and momentum. Only the head hurts. Every hit: +5 damage and a bigger head. */
const flR=f=>(ST.flail.hr0*38+ST.flail.grow*(LONG?.66:1)*(f.fhits||0))*f.r/38;   /* medium and large arenas: the head grows at 0.66x the rate */   /* flailhead radius */
const flTip=f=>{const s=ST.flail,a=f.sa||0,d=f.r*.8+s.hlen*f.r/38;return[f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,f.x+Math.cos(a)*f.r*.8,f.y+Math.sin(a)*f.r*.8];};
function flChain(g2,x0,y0,x1,y1,L,sc){const d=Math.hypot(x1-x0,y1-y0),sag=d<L?Math.sqrt(L*L-d*d)*.55:0,cx=(x0+x1)/2,cy=(y0+y1)/2+sag;   /* slack chain hangs in a curve */
 const n=Math.max(4,Math.round(d/(9*sc)));g2.save();const u=Math.max(2.5,3*sc);
 for(let i=1;i<n;i++){const q=i/n,px=(1-q)*(1-q)*x0+2*q*(1-q)*cx+q*q*x1,py=(1-q)*(1-q)*y0+2*q*(1-q)*cy+q*q*y1;g2.fillStyle='#000';g2.fillRect(Math.round(px-u*2),Math.round(py-u*1),u*4,u*2);g2.fillRect(Math.round(px-u*1),Math.round(py-u*2),u*2,u*4);g2.fillStyle=i%2?'#e4e8ee':'#9aa3b2';g2.fillRect(Math.round(px-u*1.5),Math.round(py-u*.5),u*3,u);g2.fillRect(Math.round(px-u*.5),Math.round(py-u*1.5),u,u*3);}
 g2.restore();}
function flHead(g2,x,y,R,k){g2.save();g2.translate(x,y);const sp=Math.max(8,Math.round(R*.5));   /* a pale spiked ball with a light blue glint */
 g2.fillStyle='#aab3c4';const u=Math.max(2,R*.16);for(let i=0;i<14;i++){const an=i*6.2832/14+(k||0);g2.fillRect(Math.round(Math.cos(an)*(R+u*.6)-u*.8),Math.round(Math.sin(an)*(R+u*.6)-u*.8),u*1.6,u*1.6);}
 g2.beginPath();g2.arc(0,0,R,0,7);g2.fillStyle='#e9eef8';g2.fill();g2.lineWidth=Math.max(2.5,R*.14);g2.strokeStyle='#000';g2.stroke();
 g2.save();g2.rotate(-.7);g2.fillStyle='#bcd0f4';g2.fillRect(-R*.5,-R*.2,R,R*.4);g2.fillStyle='#fff';g2.fillRect(-R*.5,-R*.2,R,R*.14);g2.restore();g2.restore();}
L.flail=f=>{const s=ST.flail,r=f.r,sc=r/38,[tx,ty,bx,by]=flTip(f),h=f.fh;
 g.save();g.lineCap='round';g.strokeStyle='#000';g.lineWidth=8*sc+3;g.beginPath();g.moveTo(bx,by);g.lineTo(tx,ty);g.stroke();g.strokeStyle='#7a4a2c';g.lineWidth=8*sc;g.beginPath();g.moveTo(bx,by);g.lineTo(tx,ty);g.stroke();g.restore();
 body(f,'#FFAB86','#000000',Math.max(4,r*.13));hpt(f,'#000');
};   /* the chain and flailhead are drawn by a low fx (below every fighter, the Flail included): see the tick */
const flAlive=e=>e&&!e.dead&&!e.dying&&!e.hid;
const _tkFl=E.tick;E.tick=dt=>{_tkFl(dt);const s=ST.flail;for(const f of F){if(f.id!=='flail'||f.dead||f.dying||f.domHold)continue;
 if(f.fh===undefined){f.sa=rnd()*6.283;f.sdir=1;f.pcd=0;f.sdmg=s.dmg0;f.fhits=0;f.fin=new Map();const q=flTip(f);f.fh={x:q[0],y:q[1]+s.chain,vx:0,vy:0};
  fx({k:'flhead',low:1,dur:1e7,draw:g2=>{if(f.dead||!f.fh)return;const sc2=f.r/38,[tx,ty]=flTip(f);g2.save();E.arPath(g2);g2.clip();flChain(g2,tx,ty,f.fh.x,f.fh.y,ST.flail.chain*sc2,sc2);flHead(g2,f.fh.x,f.fh.y,flR(f),(f.sa||0)*.3);g2.restore();}});}
 if(f.hs&&T()<f.hs)continue;   /* parry hitstop */
 const sc=f.r/38,Lc=s.chain*sc,n=3,h=f.fh,sub=dt/n,en=foes(f);
 for(let i=0;i<n;i++){f.sa+=s.spin*f.sdir*sub;const q=flTip(f);
  let dx=q[0]-h.x,dy=q[1]-h.y,d=Math.hypot(dx,dy)||1;if(d>Lc*6){h.x=q[0];h.y=q[1]+Lc;h.vx=h.vy=0;dx=q[0]-h.x;dy=q[1]-h.y;d=Math.hypot(dx,dy)||1;}   /* the host jumped away: snap the head back */
  const ux=dx/d,uy=dy/d;h.vy+=s.grav*sub;
  if(d>Lc){const ext=d-Lc,rv=h.vx*ux+h.vy*uy,acc=s.stiff*ext-2*Math.sqrt(s.stiff)*.45*rv;h.vx+=ux*acc*sub;h.vy+=uy*acc*sub;}   /* elastic: only pulls the head, never the host */
  h.vx*=1-.35*sub;h.vy*=1-.35*sub;h.x+=h.vx*sub;h.y+=h.vy*sub;
  const hr=flR(f);   /* V48.1: the flailhead is not stopped by walls; it can swing out past the arena edge (hidden under the border) */
  /* parry: the head touches a held weapon */
  if(T()>=f.pcd&&E.mv('flail','parry'))for(const o of F){if(o===f||o.tm===f.tm)continue;const ws=wseg(o);if(!ws)continue;if(segd(h.x,h.y,ws[0],ws[1],ws[2],ws[3])<hr+ws[4]){f.sdir*=-1;f.pcd=T()+s.pcd;f.hs=T()+.1;(E.so='flail',E.sfx('parry',1));spr('spark',(h.x+ws[2])/2,(h.y+ws[3])/2,1.6);burst(h.x,h.y,10,['#fff','#ffd84a'],300,4,0,.4);sh(3);break;}}
  /* hits */
  if(E.mv('flail','spin'))for(const e of en){if(!flAlive(e))continue;const inside=Math.hypot(e.x-h.x,e.y-h.y)<hr+e.r*.9,st=f.fin.get(e);
   if(inside){if(!st||!st.in){const re=!!st;f.fin.set(e,{in:1,nx:T()+s.tick});if(dmg(f,e,f.sdmg,{kb:40,snd:1,noifr:re?1:0})){f.sdmg+=s.dmgInc;f.fhits++;(E.so='flail',E.sfx('flHit',1,jit(1,.06)));spr('spark',e.x,e.y,1.3);burst(h.x,h.y,10,['#fff','#cfd6df','#FFAB86'],300,4,0,.4);sh(3);}}
    else if(T()>=st.nx){st.nx=T()+s.tick;if(dmg(f,e,f.sdmg,{kb:0,snd:1,noifr:1})){(E.so='flail',E.sfx('flHit',1,jit(1,.06)));spr('spark',e.x,e.y,1);}}}
   else if(st&&st.in)st.in=0;}}}};
/* ===================== LANCE (V40) ===================== */
const LNI=new Image();LNI.src='assets/lance.png';
const lnSeg=f=>{const s=ST.lance,a=f.sa||0,c=Math.cos(a),sn=Math.sin(a),r0=f.r*.55,L2=s.len*f.r/38;return[f.x+c*r0,f.y+sn*r0,f.x+c*(r0+L2),f.y+sn*(r0+L2),11*f.r/38];};
const LN_SH=['1111111','1222221','1222221','1222221','1222221','.12221.','..121..','...1...'];
L.lance=f=>{const s=ST.lance,sc=(s.len*f.r/38)/22.6;
 g.save();g.translate(f.x,f.y);g.rotate(f.sa||0);g.translate(f.r*.55,0);g.rotate(Math.PI*.75);g.scale(sc,sc);g.imageSmoothingEnabled=false;if(LNI.complete&&LNI.naturalWidth)g.drawImage(LNI,-16,-16);g.restore();
 body(f,'#FEE896','#000',Math.max(4,f.r*.13));
 if(f.jst){const p=Math.max(2,Math.round(f.r*.13)),x0=f.x-3.5*p,y0=f.y-4*p;for(let j=0;j<LN_SH.length;j++)for(let i=0;i<7;i++){const c=LN_SH[j][i];if(c==='.')continue;g.fillStyle=c==='1'?'#000':'#4aa8ff';g.fillRect(Math.round(x0+i*p),Math.round(y0+j*p),p+.5,p+.5);}}
 else hpt(f,'#000');};
const lnAlive=e=>e&&!e.dead&&!e.dying&&!e.hid;
function lnHit(f,e,jo){const s=ST.lance;if(dmg(f,e,jo?s.dmg0+s.dmgInc*f.lh:s.dmg0,{snd:1,noifr:jo?1:0,kb:jo?0:120})){f.lh++;spr('spark',e.x,e.y,jo?1.8:1.2);if(jo){burst(e.x,e.y,14,['#fff','#FEE896','#ffd84a'],380,4,0,.45);sh(4);}else (E.so='lance',E.sfx('xbowHit',1,jit(1,.06)));return true;}return false;}
function lnEnd(f){const s=ST.lance;f.jst=0;f.jn=f.jt0+s.jint+s.jextra*Math.max(0,(f.jg?f.jg.size:0)-1);f.n0=f.jt0;if(f.jn<T()+.3)f.jn=T()+.3;const sp=f.sp||240,a=rnd()*6.283;f.vx=Math.cos(a)*sp;f.vy=Math.sin(a)*sp;f.invT=T();ring(f.x,f.y,f.r*1.5,'#FEE896',.25);}
const _tkLn=E.tick;E.tick=dt=>{_tkLn(dt);const s=ST.lance;for(const f of F){if(f.id!=='lance'||f.dead||f.dying||f.domHold)continue;
 if(f.lh===undefined){f.lh=0;f.sdir=1;f.pcd=0;f.swHit=new Map();f.sa=rnd()*6.283;f.jn=T()+s.jint;f.n0=T();f.jst=0;}
 f.next=f.jn;const en=foes(f);
 if(f.jst){if(s.jdr>=100)f.invT=Math.max(f.invT||0,T()+.12);
  if(T()<f.jhold){f.vx=f.vy=0;f.jt0+=dt;f.frz=Math.max(f.frz||0,T()+.02);continue;}
  const el=T()-f.jt0,u=Math.max(0,Math.min(1,(el-s.jwind)/s.jacc)),v=s.jsp*(Math.exp(5*u)-1)/(Math.exp(5)-1);f.vx=f.jdx*v;f.vy=f.jdy*v;   /* stands still, then exponential ease-in */
  if(v>20&&(f.gh=(f.gh||0)-dt)<=0){f.gh=.022;fx({k:'ghost',x:f.x,y:f.y,r:f.r,c:f.fill,dur:.32});}
  const me=lnSeg(f);for(const e of en){if(!lnAlive(e)||f.jg.has(e))continue;if(segd(e.x,e.y,me[0],me[1],me[2],me[3])<e.r+me[4]*.6){f.jg.add(e);const hs=s.jstop||0;f.jhold=T()+hs;e.frz=Math.max(e.frz||0,T()+hs);(E.so='lance',E.sfx('axeCrit',1,1));ring(e.x,e.y,40,'#fff',hs||.2);ring(e.x,e.y,90,'#FEE896',hs||.2);sh(2);schedF(f,hs,()=>{if(!e.dead)lnHit(f,e,1);});}}
  if(f.jwall||T()-f.jt0>s.jwind+s.jmax)lnEnd(f);continue;}
 if(f.hs&&T()<f.hs)continue;
 if(s.aim){let b=null,bd=1e9;for(const e of en){if(!lnAlive(e))continue;const d=Math.hypot(e.x-f.x,e.y-f.y);if(d<bd){bd=d;b=e;}}
  if(b){const want=Math.atan2(b.y-f.y,b.x-f.x),df=Math.atan2(Math.sin(want-f.sa),Math.cos(want-f.sa));f.sa+=cl(df,-s.aimTurn*dt,s.aimTurn*dt);}}
 else{const dth=s.spin*f.sdir*dt,reach=f.r*.55+s.len*f.r/38,n=Math.max(1,Math.min(16,Math.ceil(Math.abs(dth)*reach/14)));
  for(let i=0;i<n;i++){f.sa+=dth/n;const me=lnSeg(f);let parried=false;
   if(T()>=f.pcd&&E.mv('lance','parry'))for(const o of F){if(o===f||o.tm===f.tm)continue;const ws=wseg(o);if(!ws)continue;if(segHit(me,ws)<me[4]+ws[4]){f.sdir*=-1;f.pcd=T()+s.pcd;f.sa+=dth/n*-2;(E.so='lance',E.sfx('parry',1));spr('spark',(me[2]+ws[2])/2,(me[3]+ws[3])/2,1.6);burst((me[2]+ws[2])/2,(me[3]+ws[3])/2,10,['#fff','#ffd84a'],300,4,0,.4);sh(3);parried=true;break;}}
   if(parried)break;}}
 if(E.mv('lance','jab')){const me=lnSeg(f);for(const e of en){if(!lnAlive(e)||T()<(f.swHit.get(e)||0))continue;if(segd(e.x,e.y,me[0],me[1],me[2],me[3])<e.r+me[4]*.6){f.swHit.set(e,T()+.3);lnHit(f,e,0);}}}
 if(T()>=f.jn&&f.frz<=T()&&!f.tw&&!f.kb&&E.mv('lance','joust')&&en.some(lnAlive)){f.jst=1;f.jt0=T();f.jg=new Set();f.jwall=0;f.jhold=0;f.jdx=Math.cos(f.sa);f.jdy=Math.sin(f.sa);f.vx=f.vy=0;if(s.jdr>=100)f.invT=T()+.2;(E.so='lance',E.sfx('lanceJoust',1,1));ring(f.x,f.y,f.r*1.7,'#FEE896',.3);burst(f.x,f.y,10,['#fff','#FEE896'],240,3,0,.3);}}};
/* ===================== HORNET (V41) ===================== */
const HC='#79404B',HW='#f1e6ea';
function hoNeedle(x,y,a,L,al){g.save();g.globalAlpha=al===undefined?1:al;g.translate(x,y);g.rotate(a);g.lineJoin='round';g.lineWidth=2.5;g.strokeStyle='#000';
 g.beginPath();g.arc(L*.05,0,L*.05,0,7);g.fillStyle='#444a55';g.fill();g.stroke();g.fillStyle='#d7dbe2';
 const sw=Math.max(1.6,L*.018);g.fillRect(L*.1,-sw,L*.34,sw*2);g.strokeRect(L*.1,-sw,L*.34,sw*2);
 g.beginPath();g.moveTo(L*.44,-sw);g.lineTo(L*.52,-L*.055);g.lineTo(L,0);g.lineTo(L*.52,L*.055);g.lineTo(L*.44,sw);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(L*.5,0);g.lineTo(L*.97,0);g.strokeStyle='#8c93a1';g.lineWidth=1.4;g.stroke();g.restore();}
const hoS=(f,d,fn)=>schedF(f,d,()=>{if(f.dead||f.dying)return;fn();});
const hoBindOK=f=>{const S=ST.hornet;return(f.skN||0)>=S.bindEvery&&(f.silk||0)>=S.bindCost&&f.hp<f.mx*.92;};
const hoEnd=f=>{f.skAct=0;f.po=null;f.pb=0;f.hab=0;f.nd=0;f.stfAng=0;f.csOn=0;f.skEnd=T()+ST.hornet.gap;f.frz=Math.min(f.frz||0,T());f.next=T()+ST.hornet.gap;};
L.hornet=f=>{const S=ST.hornet,r=f.r,t=T();if(f.silk===undefined)f.silk=0;
 const e=nearest(f,tgts(f));let fa=f.fa===undefined?0:f.fa;if(e&&!f.dying&&!f.stfAng)fa+=rotD(fa,Math.atan2(e.y-f.y,e.x-f.x))*.25;f.fa=fa;
 const L2=S.nlen*r/38;
 if(!f.nd){let a=fa,len=L2,hx=f.x+Math.cos(fa+1.5708)*r*.85,hy=f.y+Math.sin(fa+1.5708)*r*.85;const sw=t-(f.swT||-9);
  if(f.po==='spin'){a=t*22;hx=f.x;hy=f.y;len=L2*1.15;}
  else if(f.po==='guard'){a=fa;hx=f.x+Math.cos(fa)*r*.2;hy=f.y+Math.sin(fa)*r*.2;g.save();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=3;g.shadowColor='#fff';g.shadowBlur=10;g.beginPath();g.arc(f.x,f.y,r+10,fa-1.0,fa+1.0);g.stroke();g.restore();}
  else if(f.po==='dart'){a=fa;len=L2*1.3;}
  else if(sw<.16){const k=sw/.16;a=fa+(f.swD||1)*(1.35-2.7*k);}
  hoNeedle(hx,hy,a,len);}
 if(f.hab){g.save();g.translate(f.x,f.y);g.rotate(f.hba||0);const gt=g.createLinearGradient(-r*7,0,0,0);gt.addColorStop(0,'rgba(255,255,255,0)');gt.addColorStop(.6,'rgba(235,225,235,.45)');gt.addColorStop(1,'rgba(255,255,255,.85)');g.fillStyle=gt;g.beginPath();g.moveTo(0,-r*1.25);g.lineTo(-r*7,-r*.5);g.lineTo(-r*7,r*.5);g.lineTo(0,r*1.25);g.closePath();g.fill();g.globalAlpha=.9;g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(0,0,r*1.45,-.35*Math.PI,.35*Math.PI);g.stroke();g.strokeStyle='#e9d7de';g.lineWidth=3;g.beginPath();g.arc(0,0,r*1.9,-.3*Math.PI,.3*Math.PI);g.stroke();g.restore();}
 body(f,T()<f.flash?'#fff':'#ffffff',HC,Math.max(4,r*.13));
 if(f.po==='bind'&&f.pb){g.save();g.strokeStyle='rgba(255,255,255,.9)';g.shadowColor='#fff';g.shadowBlur=8;g.lineWidth=2.5;g.lineCap='round';for(let i=0;i<4;i++){g.beginPath();g.ellipse(f.x,f.y,r*(1.5+.15*i),r*(.35+.1*i),t*5+i*1.6,0,4.2);g.stroke();}g.restore();}
 hpt(f,'#3a1f27');
 {const n=S.silkMax,pw=Math.max(5,r*.17),gp=2,w=n*pw+(n-1)*gp,x=f.x-w/2,y=f.y+r+24;g.save();g.fillStyle='#000';g.fillRect(x-2,y-2,w+4,9);for(let i=0;i<n;i++){g.fillStyle=i<(f.silk||0)?'#f3f6ff':'#2b1a20';g.fillRect(x+i*(pw+gp),y,pw,5);}g.restore();}};
function hoGain(f){const S=ST.hornet;f.silk=Math.min(S.silkMax,(f.silk||0)+1);}
function hoSlashFx(f,a,R,d){const x=f.x,y=f.y;fx({k:'hsl',dur:.2,draw:(g2,k)=>{g2.save();g2.globalAlpha=(1-k)*.9;g2.strokeStyle='#fff';g2.shadowColor='#e9d7de';g2.shadowBlur=10;g2.lineWidth=5*(1-k)+1;g2.lineCap='round';g2.beginPath();g2.arc(x,y,R,a+d*(1.3-2.6*Math.min(1,k*1.6))-.5,a+d*(1.3-2.6*Math.min(1,k*1.6))+.5);g2.stroke();g2.restore();}});}
const _tkHo=E.tick;E.tick=dt=>{_tkHo(dt);const S=ST.hornet,t=T();for(const f of F){if(f.id!=='hornet'||f.dead||f.dying||f.domHold)continue;
 if(f.silk===undefined){f.silk=0;f.skN=0;f.slN=t+.3;f.skEnd=0;}
 if(f.skAct&&t>f.skMax){f.jst=0;hoEnd(f);}
 if(!f.skAct&&t>=f.skEnd&&f.next>t+.1&&((f.silk>=S.cost)||hoBindOK(f)))f.next=t+.05;   /* use a skill as soon as the silk is there */
 if(t<f.slN||f.nd||f.skAct||f.frz>t||f.tw||f.kb||f.hid||f.jst||!E.mv('hornet','needle'))continue;
 const reach=S.nlen*f.r/38+f.r;let b=null,bd=1e9;for(const o of foes(f)){if(o.dead||o.dying||o.hid)continue;const d=Math.hypot(o.x-f.x,o.y-f.y);if(d<reach+o.r*.8&&d<bd){bd=d;b=o;}}
 if(!b)continue;
 const a=Math.atan2(b.y-f.y,b.x-f.x);f.slN=t+S.slCd;f.swT=t;f.swD=-(f.swD||1);f.fa=a;f.lab='NEEDLE';hoSlashFx(f,a,reach,f.swD);(E.so='hornet',E.sfx('hoSwing',1,jit(1,.04)));let n=0;
 for(const o of foes(f)){if(o.dead||o.dying||o.hid)continue;const d=Math.hypot(o.x-f.x,o.y-f.y);if(d>reach+o.r)continue;const ad=Math.abs(rotD(a,Math.atan2(o.y-f.y,o.x-f.x)));if(ad>S.slArc+Math.asin(Math.min(1,o.r/Math.max(d,1))))continue;
  if(dmg(f,o,S.nd,{snd:1,kb:70})){n++;spr('spark',o.x,o.y,.9);}}
 if(n)hoGain(f);   /* one silk per swing, however many enemies it hits */
 if(n)burst(f.x+Math.cos(a)*reach*.8,f.y+Math.sin(a)*reach*.8,6,['#fff','#e9d7de'],220,3,0,.3);}};
/* ---- skills ---- */
const hoSk=(fn,dur,cost,bind)=>[(f,tg)=>{const S=ST.hornet;f.silk=Math.max(0,(f.silk||0)-cost(S));if(bind)f.skN=0;else f.skN=(f.skN||0)+1;f.skAct=1;f.skMax=T()+dur(S)+2.5;f.qi=(rnd()*97)|0;f.vx=f.vy=0;fn(f,tg||eN(f));},dur];
const hoDmg=(f,o,n)=>dmg(f,o,n,{noifr:1,snd:1});
/* Silkspear: a piercing throw; retracts much faster after hitting a wall */
function hSpear(f,e){const S=ST.hornet,a=e?Math.atan2(e.y-f.y,e.x-f.x):(f.fa||0);f.fa=a;f.nd=1;f.stfAng=1;f.frz=T()+4;let ph=0,dist=0,wall=0,tr=0;const L2=S.nlen*f.r/38*1.15;
 (E.so='hornet',whoosh());sh(3);ring(f.x,f.y,f.r*2,'#fff',.25);burst(f.x,f.y,12,['#fff','#e9d7de'],320,4,0,.35,a);
 addH({k:'hspear',src:f,x:f.x,y:f.y,r:S.spR,dmg:S.nd*S.spMul,life:8,o:{snd:1,noifr:1},
  hit:(h,e2)=>{sh(6);(E.so='hornet',thud());spr('spark',e2.x,e2.y,1.8);ring(e2.x,e2.y,e2.r+30,'#fff',.3);ring(e2.x,e2.y,e2.r+70,HC,.4);burst(e2.x,e2.y,22,['#fff','#e9d7de',HC],480,5,0,.5,a);},
  upd:(h,dt)=>{if(f.dead||f.dying){h.life=0;f.nd=0;return;}if((tr-=dt)<=0){tr=.025;burst(h.x,h.y,2,['#fff','#e9d7de'],140,3,0,.35);}
   if(ph===0){const st=S.spSp*dt;h.x+=Math.cos(a)*st;h.y+=Math.sin(a)*st;dist+=st;
    if(h.x<AR.x+4||h.x>AR.x+AR.w-4||h.y<AR.y+4||h.y>AR.y+AR.h-4||dist>=S.spRange){wall=dist<S.spRange?1:0;h.x=cl(h.x,AR.x+4,AR.x+AR.w-4);h.y=cl(h.y,AR.y+4,AR.y+AR.h-4);ph=1;h.off=1;if(wall){sh(8);(E.so='hornet',thud());ring(h.x,h.y,60,'#fff',.3);ring(h.x,h.y,120,HC,.4);burst(h.x,h.y,26,['#fff','#e9d7de',HC],460,5,0,.5);}}}
   else{const dx=f.x-h.x,dy=f.y-h.y,d=Math.hypot(dx,dy),v=(wall?S.spWall:S.spBack)*dt;if(d<=v+f.r){h.life=0;f.nd=0;hoEnd(f);return;}h.x+=dx/d*v;h.y+=dy/d*v;}},
  draw:(g2,h)=>{const ang=ph===0?a:Math.atan2(f.y-h.y,f.x-h.x),bk=ang+Math.PI;g2.save();g2.strokeStyle='rgba(255,255,255,.85)';g2.shadowColor='#fff';g2.shadowBlur=10;g2.lineWidth=3;g2.beginPath();g2.moveTo(f.x,f.y);g2.lineTo(h.x,h.y);g2.stroke();
   const gt=g2.createLinearGradient(h.x,h.y,h.x+Math.cos(bk)*170,h.y+Math.sin(bk)*170);gt.addColorStop(0,'rgba(255,255,255,.65)');gt.addColorStop(1,'rgba(255,255,255,0)');g2.strokeStyle=gt;g2.lineWidth=14;g2.lineCap='round';g2.beginPath();g2.moveTo(h.x,h.y);g2.lineTo(h.x+Math.cos(bk)*170,h.y+Math.sin(bk)*170);g2.stroke();g2.restore();
   g2.save();g2.shadowColor='#fff';g2.shadowBlur=16;hoNeedle(h.x-Math.cos(ang)*L2*.5,h.y-Math.sin(ang)*L2*.5,ang,L2,1);g2.restore();}});}
/* Thread Storm: a huge whirl of silk around her */
function hStorm(f){const S=ST.hornet;f.po='spin';f.frz=T()+S.tsN*S.tsInt+.3;const R=S.tsR*f.r/38;
 for(let i=0;i<S.tsN;i++)hoS(f,.05+i*S.tsInt,()=>{const m=i<4?S.tsMul:i===4?S.tsLast:S.tsExt;
  for(const o of foes(f)){if(o.dead||o.dying||o.hid)continue;if(Math.hypot(o.x-f.x,o.y-f.y)<R+o.r)hoDmg(f,o,S.nd*m);}
  for(const h of H)if(h.tm!==f.tm&&h.r>0&&h.r<=10&&h.life>0&&Math.hypot(h.x-f.x,h.y-f.y)<R)h.life=0;   /* weak projectiles are destroyed */
  const x=f.x,y=f.y,arcs=[];for(let q=0;q<4;q++)arcs.push({a:rnd()*6.283,l:1.7+rnd()*1.9,rr:R*(.6+rnd()*.4),ox:(rnd()-.5)*R*.3,oy:(rnd()-.5)*R*.3,s:(rnd()<.5?-1:1)*(1.2+rnd()*1.6),w:2+rnd()*2.5});
  fx({k:'hst',low:1,dur:.4,draw:(g2,k)=>{g2.save();g2.lineCap='round';g2.shadowColor='#fff';g2.shadowBlur=16;for(const q of arcs){g2.globalAlpha=(1-k)*(1-k*.3);g2.strokeStyle='#fff6ee';g2.lineWidth=q.w*(1-k*.5)+1;g2.beginPath();g2.ellipse(x+q.ox,y+q.oy,q.rr*(.85+.15*k),q.rr*(.8+.2*k),q.a+q.s*k,0,q.l);g2.stroke();}g2.restore();}});
  burst(x,y,6,['#fff','#e9d7de'],420,3,0,.35);if(i%2===0)(E.so='hornet',whoosh());});
 hoS(f,S.tsN*S.tsInt+.2,()=>hoEnd(f));}
/* Cross Stitch: works like Pure Vessel's parry: a star on guard, then a counter flurry when something hits her */
function hStitch(f){const S=ST.hornet;f.po='guard';f.csOn=1;f.csT=T()+S.csT;f.frz=T()+S.csT+.1;f.stfAng=0;E.parryStar(f);
 hoS(f,S.csT,()=>{if(f.csOn){f.csOn=0;hoEnd(f);}});
 if(/[?&]preview=/.test(location.search))hoS(f,S.csT*.45,()=>{const d=foes(f)[0];if(d&&f.csOn)E.dmg(d,f,1);});}   /* Moves preview: the dummy pokes her so the parry can be seen */
E.hoDef=(f,src,n,o)=>{const S=ST.hornet;if(!f.csOn||T()>=f.csT||o.sure||o.tru)return false;f.csOn=0;f.csT=0;E.parryFx(f);
 let e=src&&(src.own||src.root||src.owner)||src;if(!e||e.hp===undefined||e===f||e.tm===f.tm||e.dead)e=nearest(f,tgts(f))||foes(f)[0];
 sh(10);ring(f.x,f.y,f.r+40,'#fff',.25);ring(f.x,f.y,f.r+110,HC,.4);burst(f.x,f.y,30,['#fff','#e9d7de',HC],540,6,0,.6);
 if(!e){f.invT=T()+S.csInv;hoEnd(f);return true;}
 /* V47.1: she vanishes, flurries the attacker with the same cross-stitch slashes as the Pure Soul, then reappears on the far side of it */
 const N=S.csN,gp=(ST.psoul&&ST.psoul.csGap)||.07,L=(ST.psoul&&ST.psoul.csLen)||420,tot=.1+N*gp+.1,x0=f.x,y0=f.y;
 f.invT=T()+tot+S.csInv+.2;f.hid=1;f.po=null;f.frz=T()+tot+.5;f.skMax=T()+tot+3;f.vx=f.vy=0;
 for(let i=0;i<N;i++)hoS(f,.1+i*gp,()=>{const tg=!e.dead&&!e.dying?e:(nearest(f,tgts(f))||null),ox=tg?tg.x:e.x,oy=tg?tg.y:e.y,sg=i%2?-1:1,an=sg*(rnd()-.5)*.9+(i%2?Math.PI:0)+(rnd()-.5)*.25;
  if(tg&&tg.hp!==undefined&&!tg.dead)hoDmg(f,tg,S.nd*S.csMul);(E.so='hornet',E.sfx('hoSwing',1,jit(1,.06)));sh(4);burst(ox,oy,8,['#fff','#e8e8f4'],360,3,0,.35);
  fx({k:'hcs',dur:.28,draw:(g2,k)=>{const c=Math.cos(an),s=Math.sin(an),w=18*(1-k),al=1-k;g2.save();g2.globalAlpha=al;g2.shadowColor='#fff';g2.shadowBlur=24;g2.fillStyle='#fff';g2.beginPath();g2.moveTo(ox-c*L,oy-s*L);g2.lineTo(ox-s*w,oy+c*w);g2.lineTo(ox+c*L,oy+s*L);g2.lineTo(ox+s*w,oy-c*w);g2.closePath();g2.fill();g2.restore();}});});
 hoS(f,tot,()=>{const tg=!e.dead&&!e.dying?e:(nearest(f,tgts(f))||null);if(tg){let dx=tg.x-x0,dy=tg.y-y0;const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;const dist=tg.r+f.r+34,q=E.fit(tg.x+dx*dist,tg.y+dy*dist,f.r);f.x=q[0];f.y=q[1];}
  f.hid=0;f.vx=f.vy=0;ring(f.x,f.y,f.r+50,'#fff',.25);burst(f.x,f.y,18,['#fff','#e9d7de',HC],420,5,0,.5);(E.so='hornet',whoosh());hoEnd(f);});
 return true;};
/* Sharpdart: a dash through enemies, then small slashes on each */
function hDart(f,e){const S=ST.hornet,a0=e?Math.atan2(e.y-f.y,e.x-f.x):(f.fa||0);f.fa=a0;f.po='dart';f.frz=T()+S.sdWind+.2;f.stfAng=1;ring(f.x,f.y,f.r*1.6,'#fff',S.sdWind);
 hoS(f,S.sdWind,()=>{const e2=eN(f),a=e2?Math.atan2(e2.y-f.y,e2.x-f.x):a0;f.fa=a;f.hab=1;f.hba=a;f.jst=1;f.jwall=0;f.vx=Math.cos(a)*S.sdSp;f.vy=Math.sin(a)*S.sdSp;f.invT=T()+S.sdD/S.sdSp+S.sdInv+.2;(E.so='hornet',whoosh());
  let dist=0,gh=0;const hit=new Set(),sx=f.x,sy=f.y;
  addH({k:'hdart',src:f,x:f.x,y:f.y,r:0,life:3,upd:(h,dt)=>{if(f.dead||f.dying){f.jst=0;f.hab=0;h.life=0;return;}dist=Math.hypot(f.x-sx,f.y-sy);f.invT=Math.max(f.invT,T()+.1);
    if((gh-=dt)<=0){gh=.02;fx({k:'ghost',x:f.x,y:f.y,r:f.r,c:'#ffffff',dur:.3});}
    for(const o of foes(f)){if(o.dead||o.dying||o.hid||hit.has(o))continue;if(Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.r){hit.add(o);if(hoDmg(f,o,S.nd*S.sdMul)){sh(4);spr('spark',o.x,o.y,1.3);(E.so='hornet',E.sfx('swordHit',1,jit(1,.06)));
      for(let k=0;k<S.sdN;k++)hoS(f,.08+k*.07,()=>{if(o.dead||o.dying)return;hoDmg(f,o,S.nd*S.sdSmall);spr('spark',o.x+(rnd()-.5)*20,o.y+(rnd()-.5)*20,.7);burst(o.x,o.y,4,['#fff'],200,3,0,.25);});}}}
    if(dist>=S.sdD||f.jwall){f.jst=0;f.hab=0;h.life=0;const sp=f.sp||240,aa=rnd()*6.283;f.vx=Math.cos(aa)*sp;f.vy=Math.sin(aa)*sp;f.invT=Math.max(f.invT,T()+S.sdInv);hoS(f,.3,()=>hoEnd(f));}}});});}
/* Rune Rage: like Pure Vessel's focus (charge circle + runes, no central blast, runes do not spin); cannot be interrupted */
function hRage(f){const S=ST.hornet;f.po='bind';f.frz=T()+S.rrCharge+S.rrDelay+.5;f.vx=f.vy=0;const t0=T(),hits=new Map(),x0=f.x,y0=f.y,RR=S.rrChR*f.r/38;
 fx({k:'hrc',low:1,dur:S.rrCharge,draw:(g2,k)=>{g2.save();g2.globalAlpha=.22+.25*k;g2.fillStyle=HC;g2.beginPath();g2.arc(f.x,f.y,RR*k*k,0,7);g2.fill();g2.globalAlpha=.55+.3*k;hkRune(g2,f.x,f.y,RR,.35+.65*k,HC,k*3);g2.globalAlpha=.75;g2.strokeStyle='#fff';g2.lineWidth=2.5;g2.beginPath();g2.arc(f.x,f.y,RR,0,7);g2.stroke();g2.restore();}});
 hoS(f,S.rrCharge,()=>{f.po=null;(E.so='hornet',whoosh());
  const nT=1+(rnd()<.5?1:0);   /* only 1-2 runes land on an enemy, the rest are scattered around the arena */
  for(let i=0;i<S.rrN;i++)hoS(f,.2+i*.05,()=>{const en=foes(f).filter(o=>!o.dead&&!o.dying&&!o.hid);let x,y;
   if(i<nT&&en.length){const o=en[(rnd()*en.length)|0];x=o.x+(rnd()-.5)*40;y=o.y+(rnd()-.5)*40;}else{x=AR.x+20+rnd()*(AR.w-40);y=AR.y+20+rnd()*(AR.h-40);}
   x=cl(x,AR.x+20,AR.x+AR.w-20);y=cl(y,AR.y+20,AR.y+AR.h-20);const R=S.rrR;
   fx({k:'hrune',low:1,dur:S.rrDelay,draw:(g2,k)=>{g2.save();g2.globalAlpha=.15+.3*k;g2.fillStyle=HC;g2.beginPath();g2.arc(x,y,R*(.4+.6*k),0,7);g2.fill();if(F.length<=50){g2.globalAlpha=.4+.4*k;hkRune(g2,x,y,R,.4+.6*k,'#fff',0);}g2.restore();}});
   hoS(f,S.rrDelay,()=>{(E.so='hornet',thud(0));sh(8);ring(x,y,R,'#fff',.3);ring(x,y,R*1.6,HC,.45);burst(x,y,26,[HC,'#fff','#e9d7de'],480,6,0,.6);
    for(const o of foes(f)){if(o.dead||o.dying||o.hid)continue;if(Math.hypot(o.x-x,o.y-y)<R+o.r*.6){const k=(hits.get(o)||0)+1;hits.set(o,k);hoDmg(f,o,S.rrBase/k);}}});});
  hoS(f,.2+S.rrN*.05+S.rrDelay+.3,()=>hoEnd(f));});}
/* Pale Nails: three spectral nails hang well back from her, then fire (curving) */
function hNails(f,e){const S=ST.hornet;f.po=null;f.frz=T()+.5;const t0=T(),NL=S.nlen*f.r/38*.55*1.5;
 for(let i=0;i<S.pnN;i++){const off=(i-(S.pnN-1)/2)*.55;let fired=0,ang=0,tg=null;const tf=t0+S.pnWait+i*.12;
  addH({k:'hnail',src:f,x:f.x,y:f.y,r:0,dmg:S.nd*S.pnMul,life:S.pnWait+5,die:1,o:{snd:1,noifr:1},
   upd:(h,dt)=>{if(!fired&&(f.dead||f.dying)){h.life=0;return;}
    if(!fired){const a=(f.fa||0)+Math.PI+off,d=f.r+S.pnDist*f.r/38+i*6+Math.sin(T()*6+i)*4;h.x=f.x+Math.cos(a)*d;h.y=f.y+Math.sin(a)*d;tg=tg&&!tg.dead?tg:eN(f);ang=tg?Math.atan2(tg.y-h.y,tg.x-h.x)+(i-1)*.2:a+Math.PI;
     if(T()>=tf){fired=1;h.r=8;h.v=S.pnSp;h.ang=ang;(E.so='hornet',E.sfx('swordHit',1,jit(1,.05)));}return;}
    if(tg&&!tg.dead){const want=Math.atan2(tg.y-h.y,tg.x-h.x);h.ang+=cl(rotD(h.ang,want),-S.pnTurn*dt,S.pnTurn*dt);}
    h.x+=Math.cos(h.ang)*h.v*dt;h.y+=Math.sin(h.ang)*h.v*dt;if(outAR(h,30))h.life=0;},
   hit:h=>{burst(h.x,h.y,6,['#fff','#e9d7de'],240,3,0,.3);},
   draw:(g2,h)=>{const a=fired?h.ang:ang;g2.save();g2.shadowColor='#bfe3ff';g2.shadowBlur=12;hoNeedle(h.x-Math.cos(a)*NL*.5,h.y-Math.sin(a)*NL*.5,a,NL,fired?.95:.6);g2.restore();}});}
 hoS(f,.5,()=>hoEnd(f));}
/* Bind: weave silk to heal (only after every 2 silk skills); a smaller, flatter thread whirl */
function hoShock(f){const S=ST.hornet,d=S.bindStun===undefined?1.5:S.bindStun;f.gen++;f.vx=f.vy=0;f.frz=T()+d;f.noAtk=T()+d;f.next=Math.max(f.next||0,T()+d+.4);flt('STUNNED','#fff',f);sh(5);burst(f.x,f.y,22,['#fff','#e9d7de'],460,4,0,.5);bigBoom(f.x,f.y,f.r,'explosions/small-explosion',['#ff4a5e','#fff','#e9d7de'],1.7);for(let i=0;i<3;i++)schedF(f,i*.09,()=>{ring(f.x,f.y,f.r*(2.6+i*1.4),i?'#e9d7de':'#fff',.4);});}
function hBind(f){const S=ST.hornet;f.po='bind';f.pb=1;f.frz=T()+S.bindT+.15;const hp0=f.hp,t0=T();
 addH({k:'hbind',src:f,x:f.x,y:f.y,r:0,life:S.bindT+.4,upd:(h,dt)=>{h.x=f.x;h.y=f.y;if(f.dead||f.dying){f.pb=0;h.life=0;return;}
  if(f.hp<hp0-.1){f.pb=0;h.life=0;flt('INTERRUPTED','#fff',f);hoEnd(f);hoShock(f);return;}
  if(T()-t0>=S.bindT){f.pb=0;h.life=0;const n=Math.min(f.mx-f.hp,S.bindHeal);f.hp+=n;if(n>0)flt('+'+Math.round(n),'#fff',f);ring(f.x,f.y,f.r*2.2,'#fff',.35);burst(f.x,f.y,14,['#fff','#e9d7de'],260,4,0,.5);hoEnd(f);}}});}
IMPL.hornet={spear:hoSk(hSpear,s=>1.6,s=>s.cost),storm:hoSk(hStorm,s=>s.tsN*s.tsInt+.5,s=>s.cost),stitch:hoSk(hStitch,s=>s.csT+.9,s=>s.cost),dart:hoSk(hDart,s=>s.sdWind+s.sdD/s.sdSp+.8,s=>s.cost),rage:hoSk(hRage,s=>s.rrCharge+s.rrDelay+.9,s=>s.cost),nails:hoSk(hNails,s=>s.pnWait+.9,s=>s.cost),bind:hoSk(hBind,s=>s.bindT+.3,s=>s.bindCost,1)};
/* ===================== RADIANCE / ABSOLUTE RADIANCE (V42) ===================== */
const RC1='#B3ACAD',RC1L='#7D7779',RC2='#FFFFFF',RC2L='#DEDDC6';
const rdQ=f=>f.ph2?ST.radiance.p2Q:(f.sub===2?ST.radiance.p1Q:1);
const rdS=(f,d,fn)=>schedF(f,d,()=>{if(f.dead||f.dying||f.tfing)return;fn();});
const rdDmg=(f,o,n)=>dmg(f,o,n,{noifr:1,snd:1});
function rdBlink(f,x,y){const q=E.fit(x,y,f.r);burst(f.x,f.y,12,['#fff','#ffe9a8'],280,4,0,.4);ring(f.x,f.y,f.r+16,'#fff',.25);f.x=q[0];f.y=q[1];f.vx=f.vy=0;rdSun(f.x,f.y,f.r);}
function rdSun(x,y,r){const sd=rnd()*6;burst(x,y,22,['#fff','#ffe9a8','#ffd166'],520,4,0,.5);ring(x,y,r+26,'#fff6d8',.3);ring(x,y,r+90,'#ffe9a8',.45);sh(3);   /* Radiance: a burst of golden light rays */
 fx({k:'rdsun',dur:.5,draw:(g,k)=>{g.save();g.lineCap='round';g.globalAlpha=(1-k)*.9;g.strokeStyle='#fff3c4';for(let i=0;i<16;i++){const a=sd+i*Math.PI/8,r0=r*(1.1+k*1.2),r1=r*(1.6+k*5+(i%2?1.6:0));g.lineWidth=(i%2?3:6)*(1-k);g.beginPath();g.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);g.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);g.stroke();}g.restore();}});}
const rdRnd=()=>[AR.x+AR.w*(.2+rnd()*.6),AR.y+AR.h*(.2+rnd()*.6)];
function rdShock(x,y,j){const t0=T();fx({k:'rdsh',low:1,dur:.9,draw:(g2,k)=>{g2.save();g2.beginPath();g2.rect(AR.x,AR.y,AR.w,AR.h);g2.clip();for(let c=0;c<3;c++){const kk=k-c*.07;if(kk<=0)continue;const rx=30+kk*AR.w*.55,ry=rx*.16;g2.globalAlpha=(1-kk)*(c?.35/c:.9);g2.strokeStyle=c?'#b3acad':'#fff6d8';g2.lineWidth=(c?3:5)*(1-kk*.6);g2.beginPath();g2.ellipse(x,y,rx,ry,0,Math.PI,2*Math.PI);g2.stroke();}g2.restore();}});}
L.radiance=f=>{const S=ST.radiance,r=f.r,t=T(),a=f.ph2?1:(f.tfing?(f.cf||0):0),k=f.cf||0,ax=f.ph2?1:0;
 g.save();const R=r*(2.4+.9*a+.12*Math.sin(t*2)),gr=g.createRadialGradient(f.x,f.y,r*.6,f.x,f.y,R);gr.addColorStop(0,'rgba(255,248,215,'+(.35+.3*a)+')');gr.addColorStop(.55,'rgba(255,240,190,'+(.1+.14*a)+')');gr.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=gr;g.beginPath();g.arc(f.x,f.y,R,0,7);g.fill();
 const N=28,al=(.1+.2*a);g.lineCap='round';for(let i=0;i<N;i++){const ang=i*6.2832/N+t*.12*(1+a),l1=r*1.25,l2=r*(1.9+.35*Math.sin(t*1.7+i*1.3)+.5*a);const lg=g.createLinearGradient(f.x+Math.cos(ang)*l1,f.y+Math.sin(ang)*l1,f.x+Math.cos(ang)*l2,f.y+Math.sin(ang)*l2);lg.addColorStop(0,'rgba(255,248,215,'+al+')');lg.addColorStop(1,'rgba(255,248,215,0)');g.strokeStyle=lg;g.lineWidth=2.5+1.5*a;g.beginPath();g.moveTo(f.x+Math.cos(ang)*l1,f.y+Math.sin(ang)*l1);g.lineTo(f.x+Math.cos(ang)*l2,f.y+Math.sin(ang)*l2);g.stroke();}
 g.strokeStyle='rgba(255,248,215,'+(.35+.3*a)+')';g.lineWidth=2;g.beginPath();g.arc(f.x,f.y,r*(1.45+.04*Math.sin(t*3)),0,7);g.stroke();g.restore();
 const c1=lerpC(RC1,RC2,k),c2=lerpC(RC1L,RC2L,k);body(f,T()<f.flash?'#fff':c1,c2,Math.max(4,r*.14));
 if(f.tfing===2){const u=f.tu||0,tt=T();g.save();g.lineCap='round';const fl=AR.y+AR.h;for(let i=0;i<9;i++){const side=(i%2?1:-1),bx=f.x+(i-4)*r*.32;g.beginPath();g.moveTo(bx,fl);const ty=f.y+Math.sin(i*1.9)*r*.5;g.bezierCurveTo(bx+side*r*.8,fl-(fl-ty)*.4,f.x+side*r*(1.1-.1*i%3),f.y+r*.7*(1-u*.2),f.x+Math.cos(i*2.4+tt*2)*r*.95*u,f.y+Math.sin(i*2.4+tt*2)*r*.95*u);g.strokeStyle='#050508';g.lineWidth=(9-(i%3)*2)*(.4+.6*u);g.stroke();g.strokeStyle='rgba(120,90,190,.55)';g.lineWidth=2;g.stroke();}
  for(let i=0;i<5;i++){g.beginPath();g.ellipse(f.x,f.y,r*(1.08+.05*i%3),r*(.45+.13*i),i*1.2+tt*1.6,0,Math.PI*2*u);g.strokeStyle='#050508';g.lineWidth=7;g.stroke();g.strokeStyle='rgba(120,90,190,.5)';g.lineWidth=1.8;g.stroke();}g.restore();}
 hpt(f,'#2a2628');};
/* Beam Burst */
function rdBeam(f,x,y,a,w,tel,dm,len){len=len||Math.hypot(AR.w,AR.h);const t0=T(),ca=Math.cos(a),sa=Math.sin(a);
 fx({k:'rbm',low:1,dur:tel+.34,draw:(g2,k)=>{const el=T()-t0;g2.save();g2.lineCap='butt';if(el<tel){g2.globalAlpha=.25+.45*(el/tel);g2.strokeStyle='#fff3c4';g2.lineWidth=2+el/tel*3;g2.beginPath();g2.moveTo(x,y);g2.lineTo(x+ca*len,y+sa*len);g2.stroke();}
  else{const u=Math.min(1,(el-tel)/.3),ww=w*Math.sin(u*Math.PI);g2.shadowColor='#fff3c4';g2.shadowBlur=24;g2.strokeStyle='rgba(255,243,196,.55)';g2.lineWidth=ww*1.8;g2.beginPath();g2.moveTo(x,y);g2.lineTo(x+ca*len,y+sa*len);g2.stroke();g2.strokeStyle='#fff';g2.lineWidth=ww;g2.beginPath();g2.moveTo(x,y);g2.lineTo(x+ca*len,y+sa*len);g2.stroke();}g2.restore();}});
 rdS(f,tel+.1,()=>{for(const o of foes(f)){if(o.dead||o.dying||o.hid)continue;if(segd(o.x,o.y,x,y,x+ca*len,y+sa*len)<w/2+o.r*.5)rdDmg(f,o,dm);}});}
function rBeams(f){const S=ST.radiance,q=rdQ(f);rdBlink(f,...rdRnd());sh(3);
 for(let b=0;b<S.bbN;b++)rdS(f,.1+b*S.bbGap/q,()=>{const x=f.x,y=f.y,a0=rnd()*6.283;for(let i=0;i<8;i++)rdBeam(f,x,y,a0+i*.7854,S.bbW,S.bbTel/q,S.bbDmg);(E.so='radiance',whoosh());});}
/* swords: long pale blades with a pointed guard */
function rdBlade(x,y,a,len,al){g.save();g.translate(x,y);g.rotate(a);if(al!==undefined)g.globalAlpha=al;const h=len/2,w=Math.max(4,len*.055);g.shadowColor='#fff3c4';g.shadowBlur=10;
 g.beginPath();g.moveTo(-h,0);g.lineTo(-h*.72,-w*.9);g.lineTo(-h*.52,-w*1.9);g.lineTo(-h*.44,-w*.8);g.lineTo(h,0);g.lineTo(-h*.44,w*.8);g.lineTo(-h*.52,w*1.9);g.lineTo(-h*.72,w*.9);g.closePath();
 const gd=g.createLinearGradient(-h,0,h,0);gd.addColorStop(0,'#d9d3c0');gd.addColorStop(.4,'#fffdf2');gd.addColorStop(1,'#ffffff');g.fillStyle=gd;g.fill();g.shadowBlur=0;g.lineWidth=2.2;g.strokeStyle='#2a2628';g.stroke();
 g.strokeStyle='rgba(125,119,121,.7)';g.lineWidth=1.4;g.beginPath();g.moveTo(-h*.4,0);g.lineTo(h*.85,0);g.stroke();g.beginPath();g.moveTo(-h*.72,0);g.lineTo(-h*.5,-w*.9);g.moveTo(-h*.72,0);g.lineTo(-h*.5,w*.9);g.stroke();g.restore();}
const RSL=100,GAP=22;
function rdSword(f,x,y,a,sp,curve,dm,life){let hit=0;const mid=(h)=>[h.x,h.y];addH({k:'rsw',src:f,x,y,r:0,dmg:0,life,upd:(h,dt)=>{a+=curve*dt;h.x+=Math.cos(a)*sp*dt;h.y+=Math.sin(a)*sp*dt;h.a=a;
  const ca=Math.cos(a),sa=Math.sin(a),x0=h.x-ca*RSL/2,y0=h.y-sa*RSL/2,x1=h.x+ca*RSL/2,y1=h.y+sa*RSL/2;
  for(const o of foes(f)){if(o.dead||o.dying||o.hid)continue;if(segd(o.x,o.y,x0,y0,x1,y1)<9+o.r*.55){rdDmg(f,o,dm);burst(o.x,o.y,6,['#fff','#ffe9a8'],240,3,0,.3);h.life=0;return;}}
  if(Math.hypot(h.x-(AR.x+AR.w/2),h.y-(AR.y+AR.h/2))>Math.hypot(AR.w,AR.h)/2+RSL+60)h.life=0;},
 draw:(g2,h)=>{rdBlade(h.x,h.y,h.a===undefined?a:h.a,RSL);}});}
function rSwordBurst(f){const S=ST.radiance,q=rdQ(f);rdBlink(f,...rdRnd());sh(3);
 for(let s=0;s<(f.ph2?2:1);s++)rdS(f,.1+s*1.1/q,()=>{const e=eN(f),da=e?Math.atan2(e.y-f.y,e.x-f.x):rnd()*6.283,cx=f.x,cy=f.y,n=S.sbN,off=rnd()*6.283,dir=rnd()<.5?-1:1,t0=T(),ang=[];
  for(let i=0;i<n;i++)ang.push(off+dir*i*6.2832/n+(rnd()-.5)*.2);
  fx({k:'rsbf',top:1,dur:n*S.sbForm+S.sbHold+.1,draw:(g2,k)=>{const el=T()-t0;const gl=g2.createRadialGradient(cx,cy,1,cx,cy,40);gl.addColorStop(0,'rgba(255,255,255,.55)');gl.addColorStop(1,'rgba(255,243,196,0)');g2.fillStyle=gl;g2.beginPath();g2.arc(cx,cy,40,0,7);g2.fill();for(let i=0;i<n;i++){const al=Math.min(1,Math.max(0,(el-i*S.sbForm)/.12));if(al<=0)continue;rdBlade(cx+Math.cos(ang[i])*(RSL*.5+GAP),cy+Math.sin(ang[i])*(RSL*.5+GAP),ang[i],RSL,al);}}});
  rdS(f,n*S.sbForm+S.sbHold,()=>{(E.so='radiance',whoosh());sh(4);for(let i=0;i<n;i++)rdSword(f,cx+Math.cos(ang[i])*(RSL*.5+GAP),cy+Math.sin(ang[i])*(RSL*.5+GAP),ang[i],S.sbSp*q,S.sbCurve,S.sbDmg,3.5);});});}
function rRain(f){const S=ST.radiance,q=rdQ(f),G=f.ph2?S.srG2:S.srG;rdBlink(f,AR.x+AR.w*(.3+rnd()*.4),AR.y+AR.h*.3);
 for(let gi=0;gi<G;gi++)rdS(f,.1+gi*S.srGap/q,()=>{const cols=[...Array(S.srCols).keys()].sort(()=>rnd()-.5).slice(0,S.srN),sf=(rnd()-.5)*AR.w/S.srCols;
  for(const c of cols){const x=cl(AR.x+AR.w*(c+.5)/S.srCols+sf,AR.x+14,AR.x+AR.w-14),t0=T();fx({k:'rsg',low:1,dur:.4,draw:(g2,k)=>{g2.save();g2.globalAlpha=.6*(1-k);g2.strokeStyle='#fff3c4';g2.lineWidth=3;g2.beginPath();g2.moveTo(x,AR.y);g2.lineTo(x,AR.y+60+80*k);g2.stroke();g2.restore();}});
   rdS(f,.35,()=>rdSword(f,x,AR.y-50,1.5708,S.srSp*q,0,S.srDmg,(AR.h+120)/(S.srSp*q)+.3));}});}
function rWall(f){const S=ST.radiance,q=rdQ(f),dir=rnd()<.5?1:-1;rdBlink(f,...rdRnd());
 for(let w=0;w<S.swWalls;w++)rdS(f,.1+w*S.swGap/q,()=>{const rows=[...Array(9).keys()].sort(()=>rnd()-.5).slice(0,S.swN);for(const r of rows){const y=AR.y+AR.h*(r+.5)/9;rdSword(f,dir>0?AR.x-60:AR.x+AR.w+60,y,dir>0?0:Math.PI,S.swSp*q,0,S.swDmg,AR.w/(S.swSp*q)+1.8);}(E.so='radiance',whoosh());});}
/* Wall of Light: thick white lasers strike down one after another across the arena */
function rLight(f){const S=ST.radiance,q=rdQ(f),dir=rnd()<.5?1:-1,W=S.wlW,sp=W/2,n=Math.ceil(AR.w/sp)+2,iv=sp/(S.wlSp*q),tel=S.wlTel/q;rdBlink(f,...rdRnd());sh(3);
 for(let i=0;i<n;i++){const x=dir>0?AR.x-W/2+i*sp:AR.x+AR.w+W/2-i*sp,d0=.15+i*iv,t0=T()+d0;
  fx({k:'rwl',low:1,dur:d0+tel+.4,draw:(g2,k)=>{const el=T()-t0;g2.save();g2.beginPath();g2.rect(AR.x,AR.y,AR.w,AR.h);g2.clip();if(el<-tel||el<0&&el>=-tel){const u=(el+tel)/tel;if(u>=0){g2.globalAlpha=.3+.5*u;g2.strokeStyle='#fff3c4';g2.lineWidth=2+4*u;g2.beginPath();g2.moveTo(x,AR.y);g2.lineTo(x,AR.y+AR.h);g2.stroke();}}
   else if(el>=0&&el<.3){const u=el/.3,ww=W*(1-u*u)*(u<.15?u/.15:1);g2.shadowColor='#fff3c4';g2.shadowBlur=26;const gd=g2.createLinearGradient(x-ww/2,0,x+ww/2,0);gd.addColorStop(0,'rgba(255,243,196,0)');gd.addColorStop(.3,'rgba(255,243,196,.8)');gd.addColorStop(.5,'#fff');gd.addColorStop(.7,'rgba(255,243,196,.8)');gd.addColorStop(1,'rgba(255,243,196,0)');g2.fillStyle=gd;g2.fillRect(x-ww/2,AR.y,ww,AR.h);}g2.restore();}});
  rdS(f,d0+tel,()=>{if(i%3===0){sh(3);}for(const o of foes(f)){if(o.dead||o.dying||o.hid)continue;if(Math.abs(o.x-x)<W/2+o.r*.5)rdDmg(f,o,S.wlDmg);}});}}
/* orbs: golden suns that home hard but not perfectly, and explode on contact */
function rdOrb(f,x,y,sp,turn,life,dm,grow,R,ex){const e0=eN(f),t0=T();let a=e0?Math.atan2(e0.y-y,e0.x-x)+(rnd()-.5)*1.2:rnd()*6.283;const ER=ex||R*2.6;
 const boom=h=>{if(h.life<=0)return;h.life=0;burst(h.x,h.y,24,['#fff','#ffe9a8','#ffd24a'],420,5,0,.5);ring(h.x,h.y,ER,'#fff3c4',.35);ring(h.x,h.y,ER*.6,'#fff',.25);sh(5);for(const o of foes(f)){if(o.dead||o.dying||o.hid)continue;if(Math.hypot(o.x-h.x,o.y-h.y)<ER+o.r*.5)rdDmg(f,o,dm);}};
 addH({k:'rorb',src:f,x,y,r:0,dmg:0,life,upd:(h,dt)=>{const el=T()-t0,k=Math.min(1,el/grow);h.rr=R*(.4+.6*k);const tg=eN(f);if(tg&&el>.15)a+=cl(rotD(a,Math.atan2(tg.y-h.y,tg.x-h.x)),-turn*dt,turn*dt);const v=sp*(k<1?.4:1);h.x+=Math.cos(a)*v*dt;h.y+=Math.sin(a)*v*dt;h.a=a;
   if(el>grow){for(const o of foes(f)){if(o.dead||o.dying||o.hid)continue;if(Math.hypot(o.x-h.x,o.y-h.y)<h.rr+o.r*.7){boom(h);return;}}if(h.x<AR.x+h.rr*.5||h.x>AR.x+AR.w-h.rr*.5||h.y<AR.y+h.rr*.5||h.y>AR.y+AR.h-h.rr*.5)boom(h);}},
  die:h=>{},draw:(g2,h)=>{const rr=h.rr||R*.4,tt=T()*2.5,sp2=12;g2.save();g2.translate(h.x,h.y);g2.shadowColor='#ffcf3a';g2.shadowBlur=22;g2.rotate(tt);g2.beginPath();for(let i=0;i<sp2*2;i++){const an=i*Math.PI/sp2,r2=i%2?rr*1.05:rr*1.5;g2.lineTo(Math.cos(an)*r2,Math.sin(an)*r2);}g2.closePath();g2.fillStyle='rgba(255,196,60,.35)';g2.fill();g2.strokeStyle='#ffe08a';g2.lineWidth=2;g2.stroke();g2.rotate(-tt);
   const gd=g2.createRadialGradient(0,0,1,0,0,rr);gd.addColorStop(0,'#fff');gd.addColorStop(.45,'#ffe9a0');gd.addColorStop(1,'#ffb921');g2.fillStyle=gd;g2.beginPath();g2.arc(0,0,rr,0,7);g2.fill();g2.shadowBlur=0;g2.strokeStyle='#fff6d0';g2.lineWidth=2;for(const m of [.82,.58]){g2.beginPath();g2.arc(0,0,rr*m,0,7);g2.stroke();}g2.fillStyle='#fff';g2.beginPath();g2.arc(0,0,rr*.22,0,7);g2.fill();g2.restore();}});}
function rOrbs(f){const S=ST.radiance,q=rdQ(f);rdBlink(f,...rdRnd());
 for(let i=0;i<S.orN;i++)rdS(f,.2+i*S.orInt/q,()=>{const a=rnd()*6.283,d=f.r+60+rnd()*90;rdOrb(f,cl(f.x+Math.cos(a)*d,AR.x+30,AR.x+AR.w-30),cl(f.y+Math.sin(a)*d,AR.y+30,AR.y+AR.h-30),S.orSp*q,S.orTurn*q,S.orLife,S.orDmg,.4,S.orR);});}
function rBarrage(f){const S=ST.radiance;rdBlink(f,...rdRnd());
 for(let i=0;i<S.obN;i++)rdS(f,.3+i*S.obInt,()=>{const a=rnd()*6.283;rdOrb(f,f.x+Math.cos(a)*(f.r+16),f.y+Math.sin(a)*(f.r+16),S.obSp,S.obTurn,S.obLife,S.obDmg,.15,S.obR);});}
/* Big Beam: aimed at the nearest enemy */
function rBig(f){const S=ST.radiance,q=rdQ(f);rdBlink(f,...rdRnd());
 for(let i=0;i<S.bgN;i++)rdS(f,.2+i*S.bgGap/q,()=>{const tel=S.bgTel/q,t0=T();let a=0;const e0=eN(f);a=e0?Math.atan2(e0.y-f.y,e0.x-f.x):0;const x=f.x,y=f.y,len=Math.hypot(AR.w,AR.h);
  addH({k:'rbg',src:f,x,y,r:0,life:tel+.5,upd:(h,dt)=>{const el=T()-t0;if(el<tel*.75){const e=eN(f);if(e)a+=cl(rotD(a,Math.atan2(e.y-y,e.x-x)),-3*dt,3*dt);}},
   draw:(g2,h)=>{const el=T()-t0,ca=Math.cos(a),sa=Math.sin(a);g2.save();if(el<tel){g2.globalAlpha=.25+.5*(el/tel);g2.strokeStyle='#fff3c4';g2.lineWidth=3+el/tel*8;g2.beginPath();g2.moveTo(x,y);g2.lineTo(x+ca*len,y+sa*len);g2.stroke();}
    else{const u=Math.min(1,(el-tel)/.3),ww=S.bgW*Math.sin(u*Math.PI);g2.shadowColor='#fff3c4';g2.shadowBlur=30;g2.strokeStyle='rgba(255,243,196,.6)';g2.lineWidth=ww*1.7;g2.beginPath();g2.moveTo(x,y);g2.lineTo(x+ca*len,y+sa*len);g2.stroke();g2.strokeStyle='#fff';g2.lineWidth=ww;g2.beginPath();g2.moveTo(x,y);g2.lineTo(x+ca*len,y+sa*len);g2.stroke();}g2.restore();}});
  rdS(f,tel+.1,()=>{sh(6);for(const o of foes(f)){if(o.dead||o.dying||o.hid)continue;if(segd(o.x,o.y,x,y,x+Math.cos(a)*len,y+Math.sin(a)*len)<S.bgW/2+o.r*.4)rdDmg(f,o,S.bgDmg);}});});}
IMPL.radiance={beams:[rBeams,s=>.3+s.bbN*s.bbGap+s.bbTel+.6],sburst:[rSwordBurst,s=>.3+s.sbN*s.sbForm+.35+1.2],rain:[rRain,s=>.4+s.srG2*s.srGap+1.6],wall:[rWall,s=>.3+s.swWalls*s.swGap+AR.w/s.swSp],light:[rLight,s=>.3+s.wlTel+(Math.ceil(AR.w/(s.wlW/2))+2)*(s.wlW/2)/s.wlSp+.6],orbs:[rOrbs,s=>.3+s.orN*s.orInt+1.2],big:[rBig,s=>.3+s.bgN*s.bgGap+s.bgTel+.5],barrage:[rBarrage,s=>.4+s.obN*s.obInt+.8]};
const RDALLOW={1:['beams','orbs','sburst','rain','wall','light'],2:['beams','orbs','sburst','rain','wall','light'],3:['beams','orbs','sburst','rain','wall','light'],4:['beams','orbs','sburst','wall','light','big','barrage']};
const _tkRd=E.tick;E.tick=dt=>{_tkRd(dt);const S=ST.radiance,t=T();for(const f of F){if(f.id!=='radiance'||f.dead||f.dying)continue;
 if(f.cf===undefined)f.cf=0;
 if(!f.ph2&&!f.tfing&&f.hp<=f.mx*S.tfAt){f.tfing=1;f.gen++;f.tf0=t;f.hp0=Math.max(1,f.hp);f.ty0=f.y;f.invT=t+S.tfFall+S.tfVoid+.5;f.frz=t+S.tfFall+S.tfVoid+.3;f.vx=f.vy=0;f.gh=0;for(const h of H)if(h.src===f)h.life=0;sh(8);(E.so='radiance',whoosh());ring(f.x,f.y,f.r*3,'#fff6d8',.5);flt('SUBPHASE ABSOLUTE RADIANCE','#fff6d8',f);}
 if(f.tfing){f.frz=Math.max(f.frz,t+.1);f.vx=f.vy=0;f.invT=Math.max(f.invT,t+.1);
  if(f.tfing===1){const u=cl((t-f.tf0)/S.tfFall,0,1),fy=AR.y+AR.h-f.r-4;f.y=f.ty0+(fy-f.ty0)*u*u;if((f.gh-=dt)<=0){f.gh=.03;fx({k:'ghost',x:f.x,y:f.y,r:f.r,c:f.fill,dur:.3,low:1});}
   if(u>=1){f.tfing=2;f.ts=t;f.untg=1;f.y=fy;sh(16);(E.so='radiance',thud(1));(E.so='radiance',whoosh());const fl=AR.y+AR.h;for(let j=0;j<4;j++)schedF(f,j*.13,()=>rdShock(f.x,fl,j));burst(f.x,fl,40,['#fff','#fff6d8','#b3acad'],520,5,.6,.8);ring(f.x,fl,f.r*3,'#fff6d8',.5);}}
  else{const u=cl((t-f.ts)/S.tfVoid,0,1);f.hp=f.hp0+(f.mx-f.hp0)*u;f.untg=1;f.tu=Math.min(1,(t-f.ts)/.3);
   if(u>=1){f.tfing=0;f.untg=0;f.ph2=1;f.hp=f.mx;f.next=t+.9;f.invT=t+.4;f.cf=0;f.cfT=t;sFlash('#fff6d8',.5);sh(18);(E.so='radiance',thud(1));ring(f.x,f.y,f.r*4,'#fff',.5);ring(f.x,f.y,f.r*9,RC2L,.8);burst(f.x,f.y,60,['#050508','#2a2040','#fff','#fff6d8',RC2L],760,6,0,.9);}}continue;}
 if(f.ph2&&f.cf<1)f.cf=Math.min(1,(t-f.cfT)/S.tfFree);
 const ns=f.ph2?(f.hp<=f.mx*S.p4At?4:3):(f.hp<=f.mx*S.p2At?2:1);if(f.sub!==ns){const old=f.sub||0;f.sub=ns;f.qi=0;if(old&&ns!==3){f.flash=t+.25;ring(f.x,f.y,f.r*4,'#fff6d8',.5);sh(6);flt('SUBPHASE','#fff6d8',f);}}}};
/* ===================== MINOS PRIME (Ultrakill) ===================== */
const MNB='#8fc4ff',MNO='#ff9a2e';
const mnTp=(f,x,y)=>jump(f,x,y,MNB,7);
const mnD=(f,o,n,kb)=>dmg(f,o,n,{noifr:1,snd:1,kb:kb||0});
const mnAt=(e,a,d)=>[e.x+Math.cos(a)*d,e.y+Math.sin(a)*d];
function mnLimb(f,tx,ty,w,c){c=c||MNB;const x0=f.x,y0=f.y;fx({k:'mnl',low:1,dur:.2,draw:(g2,k)=>{const u=Math.min(1,k*3+.3);g2.save();g2.globalAlpha=.85*(1-k);g2.strokeStyle=c;g2.lineWidth=w*(1-k*.6);g2.lineCap='round';g2.beginPath();g2.moveTo(x0,y0);g2.lineTo(x0+(tx-x0)*u,y0+(ty-y0)*u);g2.stroke();g2.globalAlpha=1-k;g2.fillStyle='#fff';g2.beginPath();g2.arc(x0+(tx-x0)*u,y0+(ty-y0)*u,w*.55*(1-k*.5),0,7);g2.fill();g2.restore();}});burst(tx,ty,8,['#fff',c],260,3,0,.3);}
function mnBoom(f,x,y,R,dm,c,c2){c=c||MNB;c2=c2||'#5d86ff';ring(x,y,R,c,.35);ring(x,y,R*.6,'#fff',.25);burst(x,y,26,['#fff',c,c2],460,5,0,.5);sh(7);(E.so='minos',thud(1));blast(f,x,y,R,dm,{noifr:1,snd:1});}
function mnWave(f,x,y,R,dm,dur,c){c=c||MNB;const hit=new Set();fx({k:'mnw',low:1,dur,draw:(g2,k)=>{g2.save();g2.globalAlpha=(1-k)*.9;g2.strokeStyle=c;g2.lineWidth=6*(1-k)+2;g2.beginPath();g2.arc(x,y,Math.max(1,R*k),0,7);g2.stroke();g2.globalAlpha=(1-k)*.4;g2.strokeStyle='#fff';g2.lineWidth=2;g2.beginPath();g2.arc(x,y,Math.max(1,R*k*.92),0,7);g2.stroke();g2.restore();}});
 const n=Math.round(dur/.02);for(let i=1;i<=n;i++)schedF(f,i*.02,()=>{const rr=R*i/n;for(const o of foes(f)){if(hit.has(o)||o.dead||o.dying||o.hid)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<rr+o.r*.5&&d>rr-34-o.r){hit.add(o);mnD(f,o,dm);}}});}
const mnFar=(x,y)=>Math.max(Math.hypot(x-AR.x,y-AR.y),Math.hypot(x-AR.x-AR.w,y-AR.y),Math.hypot(x-AR.x,y-AR.y-AR.h),Math.hypot(x-AR.x-AR.w,y-AR.y-AR.h));
function mnRing(f,x,y,R,dm,dur,kb,bw){const hit=new Set();bw=bw||110;R=R+bw/2;fx({k:'mnrg',low:1,dur,draw:(g2,k)=>{g2.save();g2.beginPath();g2.rect(AR.x,AR.y,AR.w,AR.h);g2.clip();g2.globalAlpha=.6*(1-k);g2.strokeStyle='#fff';g2.lineWidth=bw*(1-k*.2);g2.beginPath();g2.arc(x,y,Math.max(1,R*k),0,7);g2.stroke();g2.restore();}});
 const n=Math.round(dur/.02);for(let i=1;i<=n;i++)schedF(f,i*.02,()=>{const rr=R*i/n;for(const o of foes(f)){if(hit.has(o)||o.dead||o.dying||o.hid)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<rr+bw*.4+o.r*.5&&d>rr-bw*.6-o.r){hit.add(o);mnD(f,o,dm,kb);}}});}
/* curved thick shockwave that travels forward in a direction (the Clap) */
function syArc(f,x,y,a0,half,W,spd,dm,kb){const R=mnFar(x,y)+W,dur=R/spd,hit=new Set();
 fx({k:'syarc',low:1,dur,draw:(g2,k)=>{const r=R*k;if(r<2)return;g2.save();g2.beginPath();g2.rect(AR.x,AR.y,AR.w,AR.h);g2.clip();const al=.85*(1-k);g2.lineCap='round';
  const s=half/Math.PI,gc=(rgb,a)=>{if(!g2.createConicGradient)return 'rgba('+rgb+','+a+')';const gr=g2.createConicGradient(a0-half,x,y);gr.addColorStop(0,'rgba('+rgb+',0)');gr.addColorStop(s*.22,'rgba('+rgb+','+a*.5+')');gr.addColorStop(s*.5,'rgba('+rgb+','+a+')');gr.addColorStop(s*.78,'rgba('+rgb+','+a*.5+')');gr.addColorStop(s,'rgba('+rgb+',0)');gr.addColorStop(Math.min(1,s+.0001),'rgba('+rgb+',0)');gr.addColorStop(1,'rgba('+rgb+',0)');return gr;};
  g2.strokeStyle=gc('255,178,31',al);g2.lineWidth=W;g2.shadowColor='rgba(255,138,31,'+al+')';g2.shadowBlur=30;g2.beginPath();g2.arc(x,y,r,a0-half,a0+half);g2.stroke();
  g2.shadowBlur=0;g2.strokeStyle=gc('255,228,138',al*1.2);g2.lineWidth=W*.45;g2.beginPath();g2.arc(x,y,r,a0-half,a0+half);g2.stroke();
  g2.strokeStyle=gc('255,90,42',al*1.3);g2.lineWidth=5;for(const sd of [-1,1]){g2.beginPath();g2.arc(x,y,Math.max(0,r+sd*W/2),a0-half,a0+half);g2.stroke();}g2.restore();}});
 const n=Math.round(dur/.02);for(let i=1;i<=n;i++)schedF(f,i*.02,()=>{const rr=R*i/n;for(const o of foes(f)){if(hit.has(o)||o.dead||o.dying||o.hid)continue;const d=Math.hypot(o.x-x,o.y-y);if(d>rr+W/2+o.r*.5||d<rr-W/2-o.r)continue;let da=Math.atan2(o.y-y,o.x-x)-a0;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)<half+Math.atan2(o.r,Math.max(d,1))){hit.add(o);mnD(f,o,dm,kb);}}});}
/* huge intense yellow explosion */
function syMega(f,x,y,R,dm,kb,fl){fx({k:'symega',low:1,dur:.6,draw:(g2,k)=>{const rr=R*Math.min(1,k*3.2),a=Math.pow(1-k,.8);g2.save();g2.beginPath();g2.rect(AR.x,AR.y,AR.w,AR.h);g2.clip();const gd=g2.createRadialGradient(x,y,0,x,y,Math.max(2,rr));gd.addColorStop(0,'rgba(255,255,235,'+a+')');gd.addColorStop(.35,'rgba(255,232,110,'+a*.95+')');gd.addColorStop(.75,'rgba(255,190,40,'+a*.7+')');gd.addColorStop(1,'rgba(255,140,20,0)');g2.fillStyle=gd;g2.beginPath();g2.arc(x,y,Math.max(2,rr),0,7);g2.fill();
  g2.globalAlpha=a;g2.strokeStyle='#fff6c0';g2.lineWidth=14*(1-k);g2.beginPath();g2.arc(x,y,Math.max(2,rr),0,7);g2.stroke();g2.strokeStyle='#ffb21f';g2.lineWidth=6;g2.beginPath();g2.arc(x,y,Math.max(2,rr*.7),0,7);g2.stroke();g2.restore();}});
 sFlash('#ffe45a',fl||.5);ring(x,y,R,SYG,.4);ring(x,y,R*.6,'#fff',.3);burst(x,y,70,['#fff',SYG,SYR,'#ffb21f'],R*2.4,6,0,.7);sh(14);(E.so='minos',thud(1));(E.so='minos',zap());
 for(const o of foes(f)){if(o.dead||o.dying||o.hid)continue;if(Math.hypot(o.x-x,o.y-y)<R+o.r*.5)mnD(f,o,dm,kb||0);}}
function syWall(f,x0,dir,W,spd,dm){const sp=W/2,room=dir>0?AR.x+AR.w-x0:x0-AR.x,n=Math.ceil(room/sp)+2,hit=new Set();
 for(let i=0;i<n;i++){const x=x0+dir*i*sp,d0=i*sp/spd,t0=T()+d0;
  fx({k:'sywl',low:1,dur:d0+.4,draw:(g2,k)=>{const el=T()-t0;if(el<0||el>.3)return;const u=el/.3,ww=W*(1-u*u)*(u<.15?u/.15:1);g2.save();g2.beginPath();g2.rect(AR.x,AR.y,AR.w,AR.h);g2.clip();g2.shadowColor=SYG;g2.shadowBlur=26;const gd=g2.createLinearGradient(x-ww/2,0,x+ww/2,0);gd.addColorStop(0,'rgba(255,214,74,0)');gd.addColorStop(.3,'rgba(255,230,140,.8)');gd.addColorStop(.5,'#fff');gd.addColorStop(.7,'rgba(255,230,140,.8)');gd.addColorStop(1,'rgba(255,214,74,0)');g2.fillStyle=gd;g2.fillRect(x-ww/2,AR.y,ww,AR.h);g2.restore();}});
  schedF(f,d0,()=>{for(const o of foes(f)){if(hit.has(o)||o.dead||o.dying||o.hid)continue;if(Math.abs(o.x-x)<W/2+o.r*.5){hit.add(o);mnD(f,o,dm);}}});}}
function mnSnake(f,a0){const S=ST.minos;let a=a0;const tr=[];addH({k:'mnsn',src:f,x:f.x,y:f.y,r:0,dmg:0,life:S.snLife,upd:(h,dt)=>{const e=eN(f);if(e)a+=cl(rotD(a,Math.atan2(e.y-h.y,e.x-h.x)),-S.snTurn*dt,S.snTurn*dt);h.x+=Math.cos(a)*S.snSp*dt;h.y+=Math.sin(a)*S.snSp*dt;tr.unshift([h.x,h.y]);if(tr.length>18)tr.pop();
  for(const o of foes(f)){if(o.dead||o.dying||o.hid)continue;if(Math.hypot(o.x-h.x,o.y-h.y)<S.snR+o.r*.6){mnD(f,o,S.snDmg,60);burst(h.x,h.y,12,['#fff',MNO,'#ffd24a'],300,4,0,.35);(E.so='minos',zap());h.life=0;return;}}
  if(h.x<AR.x-20||h.x>AR.x+AR.w+20||h.y<AR.y-20||h.y>AR.y+AR.h+20)h.life=0;},
 draw:(g2,h)=>{if(tr.length<2)return;g2.save();g2.lineCap='round';g2.lineJoin='round';for(let i=tr.length-1;i>0;i--){const k=1-i/tr.length;g2.strokeStyle=i%4<2?'#ff9a2e':'#ffd24a';g2.globalAlpha=.25+.75*k;g2.lineWidth=(3+8*k)*2.5;g2.beginPath();g2.moveTo(tr[i][0],tr[i][1]);g2.lineTo(tr[i-1][0],tr[i-1][1]);g2.stroke();}g2.globalAlpha=1;g2.fillStyle='#ffd24a';g2.strokeStyle='#8a3d00';g2.lineWidth=2;g2.beginPath();g2.arc(h.x,h.y,S.snR*.8,0,7);g2.fill();g2.stroke();g2.restore();}});}
const mnSn=(f)=>{const e=eN(f);mnSnake(f,e?Math.atan2(e.y-f.y,e.x-f.x):rnd()*6.283);(E.so='minos',whoosh());};
function mnDrop(f,q){const S=ST.minos;flt('JUDGEMENT!',MNB,f);f.flash=T()+S.dkWind/q*.6;
 schedF(f,S.dkWind/q,()=>{const e=eN(f);if(!e)return;const a=rnd()*6.283,[px,py]=mnAt(e,a,S.dkFrom);mnTp(f,px,py);
  schedF(f,.1/q,()=>{const e2=eN(f);if(!e2)return;const ang=Math.atan2(e2.y-f.y,e2.x-f.x),d=e2.r+f.r*.7;mnTp(f,e2.x-Math.cos(ang)*d,e2.y-Math.sin(ang)*d);mnLimb(f,e2.x,e2.y,f.r*.9);mnBoom(f,f.x+Math.cos(ang)*f.r,f.y+Math.sin(ang)*f.r,S.dkR,S.dkDmg);});});}
function mnBox(f,q){const S=ST.minos,e=eN(f);if(!e)return;flt('THY END IS NOW!',MNB,f);const[px,py]=mnAt(e,rnd()*6.283,e.r+f.r+30);mnTp(f,px,py);
 for(let i=0;i<S.bxN;i++)schedF(f,.15/q+i*S.bxInt/q,()=>{const t=eN(f);if(!t)return;const a=Math.atan2(t.y-f.y,t.x-f.x),d=Math.hypot(t.x-f.x,t.y-f.y);if(d>f.r+t.r+10){const st=Math.min(60,d-f.r-t.r);mnTp(f,f.x+Math.cos(a)*st,f.y+Math.sin(a)*st);}
  mnLimb(f,t.x,t.y,f.r*.7);if(Math.hypot(t.x-f.x,t.y-f.y)<f.r+t.r+S.bxReach)mnD(f,t,S.bxDmg,i===S.bxN-1?S.bxKb*2:S.bxKb);
  if(i===S.bxN-1){ring(t.x,t.y,60,MNB,.3);sh(5);(E.so='minos',thud());}});}
function mnKicks(f,q){const S=ST.minos,e=eN(f);if(!e)return;flt('PREPARE THYSELF!',MNB,f);
 for(let i=0;i<2;i++)schedF(f,i*S.kcInt/q,()=>{const t=eN(f);if(!t)return;const[px,py]=mnAt(t,rnd()*6.283,t.r+f.r+24);mnTp(f,px,py);schedF(f,.1/q,()=>{const t2=eN(f);if(!t2)return;mnLimb(f,t2.x,t2.y,f.r*.8);if(Math.hypot(t2.x-f.x,t2.y-f.y)<f.r+t2.r+S.bxReach)mnD(f,t2,S.kcDmg,S.bxKb);(E.so='minos',slash(1));});});
 schedF(f,2*S.kcInt/q,()=>mnSn(f));}
function mnRider(f,q){const S=ST.minos,e=eN(f);if(!e)return;flt('DIE!',MNB,f);const[px,py]=mnAt(e,rnd()*6.283,S.rkDist);mnTp(f,px,py);
 let ang=Math.atan2(e.y-f.y,e.x-f.x);const aim=S.rkAim/q;
 for(let i=0;i<8;i++)schedF(f,i*aim/10,()=>{const t=eN(f);if(t)ang=Math.atan2(t.y-f.y,t.x-f.x);});
 fx({k:'mnaim',low:1,dur:aim,draw:(g2,k)=>{g2.save();g2.strokeStyle='rgba(143,196,255,'+(.25+.55*k)+')';g2.lineWidth=2+5*k;g2.beginPath();g2.moveTo(f.x,f.y);g2.lineTo(f.x+Math.cos(ang)*1800,f.y+Math.sin(ang)*1800);g2.stroke();g2.restore();}});
 schedF(f,aim,()=>{const ca=Math.cos(ang),sa=Math.sin(ang);let d=1e4;if(ca>.001)d=Math.min(d,(AR.x+AR.w-f.r-f.x)/ca);if(ca<-.001)d=Math.min(d,(AR.x+f.r-f.x)/ca);if(sa>.001)d=Math.min(d,(AR.y+AR.h-f.r-f.y)/sa);if(sa<-.001)d=Math.min(d,(AR.y+f.r-f.y)/sa);d=Math.max(0,d);
  const x0=f.x,y0=f.y,x1=x0+ca*d,y1=y0+sa*d;for(const o of foes(f)){if(o.dead||o.dying||o.hid)continue;if(segd(o.x,o.y,x0,y0,x1,y1)<S.rkW+f.r*.5+o.r*.5)mnD(f,o,S.rkDmg,S.bxKb);}
  mnTp(f,x1,y1);(E.so='minos',whoosh());mnWave(f,x1,y1,S.rkR,S.rkWDmg,.35);sh(7);(E.so='minos',thud(1));burst(x1,y1,22,['#fff',MNB],420,4,0,.4);});}
function mnSlam(f,q){const S=ST.minos,e=eN(f);if(!e)return;flt('CRUSH!',MNB,f);mnTp(f,e.x,Math.max(AR.y+f.r,e.y-S.slH));const wind=S.slWind/q,t0=T();
 fx({k:'mnsl',low:1,dur:wind,draw:(g2,k)=>{const t=eN(f)||e;g2.save();g2.globalAlpha=.25+.5*k;g2.strokeStyle=MNB;g2.lineWidth=2+3*k;g2.beginPath();g2.moveTo(f.x,f.y);g2.lineTo(t.x,t.y);g2.stroke();g2.beginPath();g2.arc(t.x,t.y,S.slR*(1-.4*k),0,7);g2.stroke();g2.restore();}});
 schedF(f,wind,()=>{const t=eN(f)||e,y=Math.min(AR.y+AR.h-f.r,t.y-t.r*.4);mnTp(f,t.x,y);mnBoom(f,f.x,f.y,S.slR,S.slDmg);mnRing(f,f.x,f.y,mnFar(f.x,f.y),S.slWDmg,.75,S.slKb,S.slBW);});}
function mnUpper(f,q){const S=ST.minos,e=eN(f);if(!e)return;const[px,py]=[e.x,e.y+e.r+f.r+6];mnTp(f,px,py);
 schedF(f,.12/q,()=>{const t=eN(f);if(!t)return;mnLimb(f,t.x,t.y-t.r,f.r*.9);if(Math.hypot(t.x-f.x,t.y-f.y)<f.r+t.r+S.bxReach)mnD(f,t,S.ucDmg,S.ucKb);ring(t.x,t.y,50,MNB,.3);sh(5);});
 if(f.p2)schedF(f,.2/q,()=>mnSn(f));
 schedF(f,S.ucFollow/q,()=>{const t=eN(f);if(!t)return;flt('OVERHEAD',MNB,f);const[x,y]=[t.x+(rnd()<.5?-1:1)*20,t.y-t.r-f.r-14];mnTp(f,x,y);schedF(f,.1/q,()=>{const t2=eN(f);if(!t2)return;mnLimb(f,t2.x,t2.y,f.r*.9);if(Math.hypot(t2.x-f.x,t2.y-f.y)<f.r+t2.r+S.bxReach+20)mnD(f,t2,S.ohDmg,S.ohKb);ring(t2.x,t2.y,60,MNB,.3);sh(6);(E.so='minos',thud());});});}
const mnW=(fn,dur,id)=>[(f,e)=>{const S=ST[id||'minos'],q=f.p2?S.p2Q:1,n=T(),d=dur(S)/q;f.frz=n+d;f.next=n+d+S.gap/q;fn(f,q);},s=>dur(s)];
IMPL.minos={dropkick:mnW(mnDrop,s=>s.dkWind+.5),boxing:mnW(mnBox,s=>.15+s.bxN*s.bxInt+.6),snake:mnW((f,q)=>mnSn(f),s=>.5),kicks:mnW(mnKicks,s=>2*s.kcInt+.5),rider:mnW(mnRider,s=>s.rkAim+.6),slam:mnW(mnSlam,s=>s.slWind+.6),uppercut:mnW(mnUpper,s=>s.ucFollow+.55)};
L.minos=f=>{const r=f.r,t=T(),p2=f.p2?1:0,pu=.5+.5*Math.sin(t*(p2?7:2.5));
 g.save();const R=r*(1.9+.3*pu*(p2?1.5:.5)),gr=g.createRadialGradient(f.x,f.y,r*.5,f.x,f.y,R);gr.addColorStop(0,'rgba(143,196,255,'+(.4+.2*p2)+')');gr.addColorStop(1,'rgba(143,196,255,0)');g.fillStyle=gr;g.beginPath();g.arc(f.x,f.y,R,0,7);g.fill();
 if(p2){for(let i=0;i<16;i++){const an=i*.3927+Math.sin(t*1.3+i)*.1,bx=f.x+Math.cos(an)*r*.95,by=f.y+Math.sin(an)*r*.95,h=r*(.55+.4*Math.sin(t*10+i*2.1)),nx=Math.cos(an),ny=Math.sin(an),tx=-ny*r*.2,ty=nx*r*.2+0;g.beginPath();g.moveTo(bx-tx,by-ty);g.quadraticCurveTo(bx+nx*h*.5+tx*.6,by+ny*h*.5+ty*.6-h*.25,bx+nx*h*.3,by+ny*h-h*.45);g.quadraticCurveTo(bx+nx*h*.5-tx*.6,by+ny*h*.5-ty*.6-h*.25,bx+tx,by+ty);g.closePath();g.fillStyle='rgba(90,150,255,.6)';g.fill();g.fillStyle='rgba(200,230,255,.5)';g.save();g.translate(bx,by);g.scale(.5,.5);g.translate(-bx,-by);g.fill();g.restore();}
  g.strokeStyle='rgba(143,196,255,'+(.35+.4*pu)+')';g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,r*(1.25+.25*pu),0,7);g.stroke();}
 g.globalAlpha=.75;body(f,'#D3DDDE','#8896D0',Math.max(3,r*.12));
 g.fillStyle='#8896D0';const cw=r*.2;for(let i=0;i<3;i++){const hh=r*(.22+.12*((i*2)%3));g.fillRect(f.x+(i-1)*cw*1.1-cw/2,f.y-r-hh+2,cw,hh);}
 g.restore();hpt(f,'#1d2540');};
const _tkMn=E.tick;E.tick=dt=>{_tkMn(dt);const S=ST.minos,t=T();for(const f of F){if(f.id!=='minos'||f.dead||f.dying)continue;if(!f.p2&&f.hp<=f.mx*S.p2At){f.p2=1;f.flash=t+.3;flt('WEAK.',MNB,f);ring(f.x,f.y,f.r*4,MNB,.5);ring(f.x,f.y,f.r*2,'#fff',.3);burst(f.x,f.y,30,['#fff',MNB,'#5d86ff'],520,5,0,.6);sh(8);}}};
/* ===================== SISYPHUS PRIME (Ultrakill) ===================== */
const SYG='#ffd24a',SYR='#ff3b2a';
const syLimb=(f,x,y,w)=>mnLimb(f,x,y,w,SYG),syBoom=(f,x,y,R,dm)=>mnBoom(f,x,y,R,dm,SYG,SYR),syWave=(f,x,y,R,dm,d)=>mnWave(f,x,y,R,dm,d,SYG),syTp=(f,x,y)=>jump(f,x,y,SYG,7);
const syIn=(f,e,x)=>Math.hypot(e.x-f.x,e.y-f.y)<f.r+e.r+ST.sisyphus.reach+(x||0);
function syUpper(f,q){const S=ST.sisyphus,e=eN(f);if(!e)return;flt('DESTROY!',SYG,f);syTp(f,e.x,e.y+e.r+f.r+6);
 schedF(f,.12/q,()=>{const t=eN(f);if(!t)return;syLimb(f,t.x,t.y-t.r,f.r*.9);if(syIn(f,t))mnD(f,t,S.ucDmg,S.ucKb);ring(t.x,t.y,60,SYG,.3);sh(5);});
 schedF(f,.4/q,()=>{const t=eN(f);if(!t)return;const px=cl(t.x+(t.vx||0)*S.glT,AR.x+30,AR.x+AR.w-30),py=cl(t.y+(t.vy||0)*S.glT,AR.y+30,AR.y+AR.h-30),t0=T();(E.so='sisyphus',zap());
  fx({k:'syg',low:1,dur:S.glT/q,draw:(g2,k)=>{g2.save();g2.globalAlpha=.4+.6*Math.abs(Math.sin(k*24));g2.translate(px,py);g2.rotate(k*6);g2.fillStyle=SYG;g2.shadowColor=SYG;g2.shadowBlur=14;g2.beginPath();for(let i=0;i<8;i++){const r=i%2?7:22*(1-k*.3);g2.lineTo(Math.cos(i*.7854)*r,Math.sin(i*.7854)*r);}g2.closePath();g2.fill();g2.strokeStyle=SYR;g2.lineWidth=1.5;g2.beginPath();g2.arc(0,0,S.glR*(1-k*.7),0,7);g2.stroke();g2.restore();}});
  schedF(f,S.glT/q,()=>syMega(f,px,py,S.glR,S.glDmg,S.glKb,.4));});}
function sySumo(f,q){const S=ST.sisyphus,e=eN(f);if(!e)return;flt("YOU CAN'T ESCAPE!",SYG,f);const[px,py]=mnAt(e,rnd()*6.283,e.r+f.r+24);syTp(f,px,py);
 const hit=(i)=>{const t=eN(f);if(!t)return;syLimb(f,t.x,t.y,f.r*.8);if(syIn(f,t))mnD(f,t,S.smDmg,S.bxKb);};
 schedF(f,.2/q,()=>hit(0));schedF(f,.4/q,()=>hit(1));
 schedF(f,.62/q,()=>{const t=eN(f);if(!t)return;const a=Math.atan2(t.y-f.y,t.x-f.x),x0=f.x,y0=f.y,x1=t.x+Math.cos(a)*(t.r+f.r+14),y1=t.y+Math.sin(a)*(t.r+f.r+14);if(segd(t.x,t.y,x0,y0,x1,y1)<f.r+t.r)mnD(f,t,S.smDmg,S.bxKb*1.5);syTp(f,x1,y1);(E.so='sisyphus',whoosh());});
 schedF(f,.9/q,()=>{const t=eN(f);if(!t)return;ring(f.x,f.y+f.r,70,SYG,.3);if(syIn(f,t))mnD(f,t,S.smDmg,S.bxKb*2);syWave(f,f.x,f.y,S.smWR,S.smWDmg,.35);sh(8);(E.so='sisyphus',thud(1));});}
function syClap(f,q){const S=ST.sisyphus,e=eN(f);if(!e)return;flt('BE GONE!',SYG,f);const[px,py]=mnAt(e,rnd()*6.283,e.r+f.r+16);syTp(f,px,py);
 schedF(f,S.clWind/q,()=>{const t=eN(f);if(!t)return;ring(f.x,f.y,f.r*2.2,'#fff',.2);if(syIn(f,t,10))mnD(f,t,S.clDmg,S.bxKb*2);syArc(f,f.x,f.y,Math.atan2(t.y-f.y,t.x-f.x),S.clA,S.clW,S.clSp,S.clWDmg,S.clKb);sh(9);(E.so='sisyphus',thud(1));});}
function syExplode(f,q){const S=ST.sisyphus,e=eN(f);if(!e)return;flt('THIS WILL HURT.',SYG,f);const[px,py]=mnAt(e,rnd()*6.283,S.exDist);syTp(f,px,py);const w=S.exWind/q;f.flash=T()+w*.7;
 fx({k:'syc',low:1,dur:w,draw:(g2,k)=>{g2.save();g2.globalAlpha=.3+.4*k;g2.strokeStyle=SYG;g2.lineWidth=3;g2.beginPath();g2.arc(f.x,f.y,S.exR2*(1-k*.9),0,7);g2.stroke();g2.fillStyle='rgba(255,210,74,.25)';g2.fill();g2.restore();}});
 schedF(f,w,()=>{syMega(f,f.x,f.y,S.exR1,S.exDmg1,0,.4);schedF(f,.18/q,()=>syMega(f,f.x,f.y,S.exR2,S.exDmg2,0,.7));});}
function syOver(f,q){const S=ST.sisyphus,e=eN(f);if(!e)return;const[px,py]=[e.x+(rnd()<.5?-1:1)*e.r,e.y-e.r-f.r-10];syTp(f,px,py);
 schedF(f,.14/q,()=>{const t=eN(f);if(!t)return;syLimb(f,t.x,t.y,f.r*.9);if(syIn(f,t,12))mnD(f,t,S.ohDmg,S.ohKb);ring(t.x,t.y,60,SYG,.3);sh(6);(E.so='sisyphus',thud());});}
function sySlam(f,q){const S=ST.sisyphus,e=eN(f);if(!e)return;syTp(f,e.x,Math.max(AR.y+f.r,e.y-S.slH));const wind=S.slWind/q;
 fx({k:'sysl',low:1,dur:wind,draw:(g2,k)=>{const t=eN(f)||e;g2.save();g2.globalAlpha=.25+.5*k;g2.strokeStyle=SYG;g2.lineWidth=2+3*k;g2.beginPath();g2.moveTo(f.x,f.y);g2.lineTo(t.x,t.y);g2.stroke();g2.restore();}});
 schedF(f,wind,()=>{const t=eN(f)||e;syTp(f,t.x,Math.min(AR.y+AR.h-f.r,t.y-t.r*.4));syLimb(f,t.x,t.y,f.r);if(syIn(f,t,8))mnD(f,t,S.slDmg,S.bxKb*2);mnRing(f,f.x,f.y,mnFar(f.x,f.y),S.slWDmg,.75,S.slKb,S.slBW);sh(8);(E.so='sisyphus',thud(1));});}
function syRound(f,q){const S=ST.sisyphus,e=eN(f);if(!e)return;const[px,py]=mnAt(e,rnd()*6.283,e.r+f.r+34);syTp(f,px,py);
 schedF(f,.18/q,()=>{const a0=rnd()*6.283;fx({k:'syrk',low:1,dur:.25,draw:(g2,k)=>{g2.save();g2.globalAlpha=(1-k)*.9;g2.strokeStyle=SYG;g2.lineWidth=(10*(1-k)+2)*(S.rhM/1.7);g2.lineCap='round';g2.beginPath();g2.arc(f.x,f.y,f.r*S.rhM,a0+k*5,a0+k*5+2.6);g2.stroke();g2.restore();}});(E.so='sisyphus',whoosh());
  for(const o of foes(f)){if(o.dead||o.dying||o.hid)continue;if(Math.hypot(o.x-f.x,o.y-f.y)<f.r*S.rhM+o.r+14)mnD(f,o,S.rhDmg,S.bxKb*2);}sh(4);});}
IMPL.sisyphus={upper:mnW(syUpper,s=>.4+s.glT+.4,'sisyphus'),sumo:mnW(sySumo,s=>1.3,'sisyphus'),clap:mnW(syClap,s=>s.clWind+.5,'sisyphus'),explode:mnW(syExplode,s=>s.exWind+.6,'sisyphus'),over:mnW(syOver,s=>.6,'sisyphus'),slam:mnW(sySlam,s=>s.slWind+.6,'sisyphus'),round:mnW(syRound,s=>.6,'sisyphus')};
L.sisyphus=f=>{const r=f.r,t=T(),p2=f.p2?1:0,pu=.5+.5*Math.sin(t*(p2?7:2.5));
 g.save();const R=r*(2+.35*pu*(p2?1.5:.5)),gr=g.createRadialGradient(f.x,f.y,r*.5,f.x,f.y,R);gr.addColorStop(0,p2?'rgba(255,80,40,.5)':'rgba(255,214,70,.45)');gr.addColorStop(1,'rgba(255,214,70,0)');g.fillStyle=gr;g.beginPath();g.arc(f.x,f.y,R,0,7);g.fill();
 g.strokeStyle='rgba(255,236,150,.55)';g.lineWidth=2.5;g.lineCap='round';for(let i=0;i<16;i++){const an=i*.3927+t*.25,l1=r*1.12,l2=r*(1.35+.2*Math.sin(t*3+i));g.beginPath();g.moveTo(f.x+Math.cos(an)*l1,f.y+Math.sin(an)*l1);g.lineTo(f.x+Math.cos(an)*l2,f.y+Math.sin(an)*l2);g.stroke();}
 if(p2){for(let i=0;i<18;i++){const an=i*.349+Math.sin(t*1.1+i)*.1,bx=f.x+Math.cos(an)*r*.95,by=f.y+Math.sin(an)*r*.95,h=r*(.6+.45*Math.sin(t*10+i*2.1)),nx=Math.cos(an),ny=Math.sin(an),tx=-ny*r*.2,ty=nx*r*.2;g.beginPath();g.moveTo(bx-tx,by-ty);g.quadraticCurveTo(bx+nx*h*.5+tx*.6,by+ny*h*.5+ty*.6-h*.25,bx+nx*h*.3,by+ny*h-h*.45);g.quadraticCurveTo(bx+nx*h*.5-tx*.6,by+ny*h*.5-ty*.6-h*.25,bx+tx,by+ty);g.closePath();g.fillStyle='rgba(255,120,30,.6)';g.fill();}
  g.strokeStyle='rgba(255,60,40,'+(.35+.4*pu)+')';g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,r*(1.25+.25*pu),0,7);g.stroke();}
 g.globalAlpha=.75;body(f,'#D9B613','#B61B14',Math.max(3,r*.12));
 const sg=g.createRadialGradient(f.x,f.y-r*.25,1,f.x,f.y-r*.25,r*.6);sg.addColorStop(0,'rgba(255,255,230,.8)');sg.addColorStop(1,'rgba(255,255,230,0)');g.fillStyle=sg;g.beginPath();g.arc(f.x,f.y-r*.25,r*.6,0,7);g.fill();
 g.restore();hpt(f,'#4a0a06');};
const _tkSy=E.tick;E.tick=dt=>{_tkSy(dt);const S=ST.sisyphus,t=T();for(const f of F){if(f.id!=='sisyphus'||f.dead||f.dying)continue;if(!f.p2&&f.hp<=f.mx*S.p2At){f.p2=1;f.flash=t+.3;flt("YES! THAT'S IT!",SYG,f);ring(f.x,f.y,f.r*4,SYR,.5);ring(f.x,f.y,f.r*2,'#fff',.3);burst(f.x,f.y,34,['#fff',SYG,SYR],560,5,0,.6);sh(9);}}};
/* ===================== STICK ===================== */
/* Modelled on the reference video: the stick hangs down, glows and vibrates while charging (spark lines at the tip), then sweeps in a wide arc
   leaving an afterimage fan. The hit itself does a little damage; the launched target then takes damage on every wall it hits.
   Hit number N = N walls before it stops. */
const STKI=new Image();STKI.src='assets/stick.png';
const ease2=u=>1-(1-u)*(1-u);
function stWk(f,k){const s=f.stk,b=f.sa||0;if(!s)return b+1.0;
 if(k<s.ch){const u=Math.min(1,k/s.ch);return b+1.0+1.0*u+Math.sin(T()*60)*.05*u;}
 if(k<s.ch+s.sw)return s.a0+2.0-3.4*ease2((k-s.ch)/s.sw);
 return s.a0-1.4;}
function stW(f){return stWk(f,f.stk?T()-f.stk.t0:0);}
function stHand(f){const w=stW(f),b=f.sa||0,ha=b+(w-b)*.5;return[f.x+Math.cos(ha)*f.r*1.02,f.y+Math.sin(ha)*f.r*1.02,ha];}
function stSeg(f){const w=stW(f),h=stHand(f),L2=ST.stick.len*f.r/38;return[h[0],h[1],h[0]+Math.cos(w)*L2,h[1]+Math.sin(w)*L2,9*f.r/38];}
L.stick=f=>{const r=f.r,L2=ST.stick.len*r/38,sw=f.stk,k=sw?T()-sw.t0:0,chg=sw&&k<sw.ch?Math.min(1,k/sw.ch):0,swing=sw&&k>=sw.ch&&k<sw.ch+sw.sw+.3;
 const hand=(x,y)=>{g.beginPath();g.arc(x,y,r*.27,0,7);g.fillStyle='#b48be8';g.fill();g.lineWidth=3;g.strokeStyle='#2a1545';g.stroke();};
 body(f,T()<f.flash?'#fff':f.fill,f.line,3);
 const h=stHand(f),sc=L2/(130*1.4142),w0=stW(f);
 hand(f.x+Math.cos(h[2]-.75)*r*1.02,f.y+Math.sin(h[2]-.75)*r*1.02);   /* off hand */
 const stick=(kk,al,glow)=>{g.save();g.globalAlpha=al;g.translate(h[0],h[1]);g.rotate(stWk(f,kk)+.7854);g.imageSmoothingEnabled=false;if(glow){g.shadowColor='#c27bff';g.shadowBlur=8+24*glow;}
  if(STKI.complete&&STKI.naturalWidth)g.drawImage(STKI,0,-130*sc,130*sc,130*sc);g.restore();};
 if(swing)for(let i=6;i>=1;i--)stick(Math.min(k,sw.ch+sw.sw)-i*.02,.55*(1-i/7));   /* afterimage fan */
 stick(k,1,chg);
 if(chg>0){const tx=h[0]+Math.cos(w0)*L2,ty=h[1]+Math.sin(w0)*L2;g.save();g.strokeStyle='#e2c0ff';g.lineWidth=2;g.lineCap='round';g.globalAlpha=.4+.6*chg;
  for(let i=0;i<8;i++){const a=T()*9+i*.785,l1=(5+8*Math.random())*(r/38),l2=l1+(6+14*Math.random())*chg*(r/38);g.beginPath();g.moveTo(tx+Math.cos(a)*l1,ty+Math.sin(a)*l1);g.lineTo(tx+Math.cos(a)*l2,ty+Math.sin(a)*l2);g.stroke();}g.restore();}
 hand(h[0],h[1]);hpt(f,'#fff','#000');};
let humN=0;
function stSwing(f){f.stk={t0:T(),ch:ST.stick.chg,sw:ST.stick.sw,grp:new Set(),a0:f.sa||0};
 f.hk=++humN;if(window.Sfx&&Sfx.hum)Sfx.hum('stHum'+f.hk,ST.stick.chg,1,'stick');   /* low hum, pitch rising linearly over the charge */
 fx({k:'stglow',low:1,dur:ST.stick.chg+.02,draw:g=>{const st=f.stk;if(!st||f.dead||f.dying)return;const k=T()-st.t0;if(k<0||k>=st.ch)return;const u=Math.min(1,k/st.ch),q=stSeg(f),sc=f.r/38,pul=.8+.2*Math.sin(T()*16);   /* purple glow around the stick that builds as he charges */
  g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.shadowColor='#b04dff';g.shadowBlur=8+30*u;
  for(const [wd,al] of [[64,.16],[42,.26],[22,.42]]){g.strokeStyle='rgba(176,77,255,'+(al*u*pul)+')';g.lineWidth=wd*sc*(.5+.5*u);g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.stroke();}
  g.fillStyle='rgba(200,130,255,'+(.35*u*pul)+')';g.beginPath();g.arc(q[2],q[3],(12+30*u)*sc,0,7);g.fill();g.restore();}});}
IMPL.stick={swing:[stSwing,s=>s.chg+s.sw+.5]};
function stickTick(dt){for(const f of F){if(f.dead||f.dying)continue;
 if(f.kb){f.next+=dt;f.kg=(f.kg||0)-dt;if(f.kg<=0){f.kg=.03;fx({k:'ghost',x:f.x,y:f.y,r:f.r,c:f.fill,dur:.28});}}   /* launched: attack cooldown paused, afterimages trail */
 if(f.id==='stick'&&f.hk&&(!f.stk||f.dead||f.dying||T()-f.stk.t0>=f.stk.ch)){Sfx.stop&&Sfx.stop('stHum'+f.hk,.06);f.hk=0;}   /* the hum ends when the charge does, or is cut off */
 if(f.id!=='stick')continue;const s=ST.stick,st=f.stk;
 if(!(st&&T()-st.t0>=st.ch)&&f.tgt&&!f.tgt.dead)f.sa=Math.atan2(f.tgt.y-f.y,f.tgt.x-f.x);
 if(!st)continue;const k=T()-st.t0;
 if(k<st.ch){if(Math.random()<dt*30){const q=stSeg(f);burst(q[2],q[3],1,['#c27bff','#fff'],90,3,0,.4);}
  const e=f.tgt;if(e&&!e.dead){const reach=(s.len*f.r/38+f.r*1.4+e.r)*.85,dx=e.x-f.x,dy=e.y-f.y,d=Math.hypot(dx,dy);   /* creeps toward its target while charging */
   if(d>reach){const m=Math.min(d-reach,s.crawl*dt);f.x=cl(f.x+dx/d*m,AR.x+f.r,AR.x+AR.w-f.r);f.y=cl(f.y+dy/d*m,AR.y+f.r,AR.y+AR.h-f.r);{const q=E.fit(f.x,f.y,f.r);f.x=q[0];f.y=q[1];}}}continue;}
 if(k<st.ch+st.sw){if(!st.go){st.go=1;const e0=f.tgt;if(e0&&!e0.dead){const reach=s.len*f.r/38+f.r*1.4+e0.r,d0=Math.hypot(e0.x-f.x,e0.y-f.y);if(d0>reach*1.1){const a1=Math.atan2(f.y-e0.y,f.x-e0.x);jump(f,e0.x+Math.cos(a1)*reach*.8,e0.y+Math.sin(a1)*reach*.8,f.fill,8);}}   /* lunges into range if still too far */
   f.sa=e0&&!e0.dead?Math.atan2(e0.y-f.y,e0.x-f.x):f.sa;st.a0=f.sa||0;(E.so='stick',play('stSwing'));sh(4);}
  const q=stSeg(f);
  for(const e of foes(f)){if(st.grp.has(e)||e.hid)continue;if(segd(e.x,e.y,q[0],q[1],q[2],q[3])<e.r+q[4]){st.grp.add(e);
   if(dmg(f,e,s.dmg,{snd:1})){f.sN=(f.sN||0)+1;const a=Math.atan2(e.y-f.y,e.x-f.x);(E.so='stick',play('stBat'));spr('punch',e.x,e.y,2.4,a);spr('spark',e.x,e.y,1.6);
    burst(e.x,e.y,22,['#a533ff','#c27bff','#e2c0ff'],460,11,0,.7,a);sh(10);   /* purple burst */
    if((!e.minion||e.zom||e.id==='tball')&&!e.dead){const hs=s.hstop||0,kn=s.bnc0+s.bncInc*(f.sN-1);e.tw=null;e.vx=e.vy=0;
     if(hs>0){f.frz=Math.max(f.frz||0,T()+hs);e.frz=Math.max(e.frz||0,T()+hs);st.t0+=hs;e.kbW=1;}   /* hitstop: both freeze, then the launch */
     schedF(f,hs,()=>{e.kbW=0;if(e.dead)return;if(e.zom)e.in=1;e.kb={n:kn,v:s.kbV,src:f,wd:s.wallDmg};e.tw=null;e.vx=Math.cos(a)*s.kbV;e.vy=Math.sin(a)*s.kbV;});}}}}   /* the stick's own hit count carries over between enemies; no bounce cap */
 }else if(k>st.ch+st.sw+.05)f.stk=null;}}
const _tk=E.tick;E.tick=dt=>{_tk(dt);faceTick(dt);stickTick(dt);xbowTick(dt);for(const f of F)if(f.kfix){f.x=f.kfix[0];f.y=f.kfix[1];f.vx=f.vy=0;f.kb=null;}};   /* Kaizo cannot be moved during his desperation */
const _tk2=E.tick;E.tick=dt=>{_tk2(dt);const pv=!!(new URLSearchParams(location.search).get('preview'));
 for(const f of F){if(f.id==='hk'&&!f.dead){if(!f.hkI){f.hkI=1;if(!pv&&E.mv('hk','chains'))hkAnchors(f);}
   if(f.anc&&f.untg){for(const a of f.anc)if(!a.dead&&!a.dying){a.hp-=(ST.anchor.decay||0)*dt;if(a.hp<=0){a.hp=0;E.die(a);}}   /* anchors slowly decay */
   f.x=f.hcx;f.y=f.hcy;f.vx=f.vy=0;f.frz=T()+.3;f.next=T()+1;for(const a of f.anc)if(!a.dead&&!a.dying){a.x=a.hx;a.y=a.hy2;a.vx=a.vy=0;}else if(!a.brk){a.brk=1;for(let i=0;i<12;i++)burst(f.x+(a.hx-f.x)*i/11,f.y+(a.hy2-f.y)*i/11,3,['#9aa0a6','#e37d40'],160,3,0,.5);E.sfx&&(E.so='hk',E.sfx('kzBlock',1,.7));sh(6);}
    if(f.anc.every(a=>a.dead||a.dying)){f.untg=0;f.roarT=T();f.frz=T()+ST.hk.roar;f.next=T()+ST.hk.roar+.4;sh(18);(E.so='hk',thud(1));for(let i=0;i<4;i++)ring(f.x,f.y,160+i*90,'#e37d40',.8+i*.1);burst(f.x,f.y,40,['#e37d40','#ffb070','#2b332e'],520,6,0,.9);}}}
  if(f.id==='pv'||f.id==='hk'){if(f.pry&&T()>f.pry)f.pry=0;}}};
/* ===================== WARDEN ===================== */
const WD={a:'#089e92',b:'#2de3d1',c:'#0c4151',d:'#9ff7ee'};
const wdOn=f=>E.mv('warden','sniff');
const wdAll=f=>F.filter(o=>!o.dead&&!o.dying&&o.tm!==f.tm&&!o.domOut&&!o.untg&&(!o.hid||wdOn(f)));
E.wdEn=f=>{const l=E.tgts(f);return wdOn(f)?l.concat(F.filter(o=>!o.dead&&!o.dying&&o.tm!==f.tm&&o.hid&&!o.untg&&!o.domOut)):l;};
const wdD=(f,o,n,x)=>dmg(f,o,n,Object.assign({sure:o.hid?1:0},x||{}));
const wdTg=(f,e0)=>{const l=E.wdEn(f);return(f.lock&&!f.lock.dead&&!f.lock.dying&&l.includes(f.lock))?f.lock:(nearest(f,l)||e0);};
const wdAng=(f,t0)=>Math.atan2(t0.y-f.y,t0.x-f.x);
function wdPush(f,o,a,v){o.vx=Math.cos(a)*v;o.vy=Math.sin(a)*v;}
function wdMound(x,y,dur,R){fx({k:'wdm',dur,draw:(g,k)=>{g.save();g.globalAlpha=.5*(1-k*.4);g.fillStyle='#031e26';g.beginPath();g.arc(x,y,R*(.5+.5*Math.min(1,k*3)),0,7);g.fill();g.strokeStyle=WD.b;g.lineWidth=2;g.globalAlpha=.6;for(let i=0;i<8;i++){const a=i*.785+k*2,l=R*(.4+.5*((i*.37+k*2)%1));g.beginPath();g.moveTo(x+Math.cos(a)*R*.3,y+Math.sin(a)*R*.3);g.lineTo(x+Math.cos(a+.2)*l,y+Math.sin(a+.2)*l);g.stroke();}g.restore();}});}
function wdErupt(f,R,dm,pv){sh(22);for(let i=0;i<4;i++)ring(f.x,f.y,R*(.3+i*.25),i%2?WD.b:WD.a,.5+i*.1);burst(f.x,f.y,50,[WD.a,WD.b,'#031e26',WD.d],560,6,300,.9);
 for(const o of wdAll(f)){const d=Math.hypot(o.x-f.x,o.y-f.y);if(d<R+o.r){const a=d<1?rnd()*6.28:Math.atan2(o.y-f.y,o.x-f.x);if(dm>0)wdD(f,o,dm,{noifr:1});wdPush(f,o,a,pv*(1-Math.min(.6,d/R*.6)));}}}
function wdRage(f,e){const S=ST.warden;f.rage=1;f.lock=e;f.hc.clear();f.gen++;f.qi=0;f.lab='ENRAGED';f.n0=T();f.vx=f.vy=0;f.silT=0;
 const em=E.mv('warden','emerge'),ro=E.mv('warden','roar'),d0=em?S.emT:0;
 f.frz=T()+d0+(ro?S.rrDur:0)+.3;
 if(em){f.hid=1;(E.so='warden',play('wdEmerge'));wdMound(f.x,f.y,d0,f.r*2.2);}
 schedF(f,d0,()=>{f.hid=0;if(em)wdErupt(f,S.emR,S.emDmg,S.emPush);
  if(ro){f.roarT=T();(E.so='warden',play('wdRoar'));for(let i=0;i<5;i++)schedF(f,i*.18,()=>{ring(f.x,f.y,80+i*70,WD.d,.6);sh(10);});}
  schedF(f,ro?S.rrDur:0,()=>{f.sp=f.sp0*S.rgMv;f.home=7;f.frz=0;f.next=T()+S.rgGap*.5;});});}
function wdBurrow(f){const S=ST.warden;f.silT=0;f.gen++;f.rage=0;f.lock=null;f.hc.clear();f.sp=f.sp0;f.home=0;f.lab='';f.vx=f.vy=0;
 if(!E.mv('warden','emerge')){f.next=T()+S.gap;return;}
 f.hid=1;f.frz=T()+S.bwDur+.4;(E.so='warden',play('wdEmerge'));wdMound(f.x,f.y,S.bwDur,f.r*2);
 schedF(f,S.bwDur,()=>{const q=E.fit(AR.x+AR.w*(.2+rnd()*.6),AR.y+AR.h*(.2+rnd()*.6),f.r);f.x=q[0];f.y=q[1];f.hid=0;wdErupt(f,S.emR*.6,0,S.emPush*.6);const a=rnd()*6.28;f.vx=Math.cos(a)*f.sp;f.vy=Math.sin(a)*f.sp;f.frz=0;f.next=T()+S.gap;});}
E.wdHit=(tg,src)=>{if(tg.rage||tg.hid||!E.mv('warden','rage'))return;const sf=src&&(src.own||src.root||src.owner||src);if(!sf||sf.tm===undefined||sf.tm===tg.tm||sf.dead||!F.includes(sf))return;
 if(!tg.hc)tg.hc=new Map();const n=(tg.hc.get(sf)||0)+1;tg.hc.set(sf,n);if(n>=ST.warden.rgHits)wdRage(tg,sf);};
function wdBlind(o,dur){const had=o.blind>T();o.blind=T()+dur;if(had)return;fx({k:'wbl',dur:dur+2,draw:(g,k)=>{const bl=o.blind-T();if(bl<=0||o.dead||o.hid)return;const R=o.r*5,a=Math.min(1,bl/.4)*(.88+.08*Math.sin(T()*9)),gr=g.createRadialGradient(o.x,o.y,0,o.x,o.y,R);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(o.r*1.15/R,'rgba(0,0,0,0)');gr.addColorStop(o.r*1.8/R,'rgba(0,0,0,'+a+')');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(o.x-R,o.y-R,R*2,R*2);}});}
function wBoom(f,e0){const S=ST.warden;
 for(let n=0;n<S.bmN;n++)schedF(f,n*(S.bmCh+.4),()=>{const t0=wdTg(f,e0);if(!t0)return;const st={a:wdAng(f,t0)};f.fa=st.a;f.glow0=T();f.glowD=S.bmCh;(E.so='warden',play('wdCharge'));f.frz=Math.max(f.frz,T()+S.bmCh+.1);f.vx=f.vy=0;
  fx({k:'wbt',dur:S.bmCh,draw:(g,k)=>{if(f.dead)return;if(k<.8&&!t0.dead)st.a=wdAng(f,t0);f.fa=st.a;g.save();g.globalAlpha=.1+.35*k;g.strokeStyle=WD.b;g.lineWidth=2+k*6;g.setLineDash([14,10]);g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x+Math.cos(st.a)*2400,f.y+Math.sin(st.a)*2400);g.stroke();g.setLineDash([]);g.globalAlpha=.5*k;g.beginPath();g.arc(f.x,f.y,f.r*(1.1+(1-k)*.9),0,7);g.stroke();g.restore();}});
  schedF(f,S.bmCh,()=>{const a=st.a,dx=Math.cos(a),dy=Math.sin(a),x0=f.x,y0=f.y;let s=1e9;if(dx>1e-6)s=Math.min(s,(AR.x+AR.w-x0)/dx);if(dx<-1e-6)s=Math.min(s,(AR.x-x0)/dx);if(dy>1e-6)s=Math.min(s,(AR.y+AR.h-y0)/dy);if(dy<-1e-6)s=Math.min(s,(AR.y-y0)/dy);const x1=x0+dx*s,y1=y0+dy*s;
   sh(16);(E.so='warden',play('wdBoom'));f.glow0=T()-S.bmCh;f.glowD=S.bmCh;f.vx-=dx*500;f.vy-=dy*500;
   for(const o of wdAll(f))if(segd(o.x,o.y,x0,y0,x1,y1)<S.bmW/2+o.r){if(wdD(f,o,S.bmDmg,{noifr:1})!==false){wdPush(f,o,a,900);burst(o.x,o.y,14,[WD.b,'#fff'],320,4,0,.5);}}
   fx({k:'wbm',dur:.55,draw:(g,k)=>{const q=k,w=S.bmW*(1-q*.7);g.save();g.lineCap='round';g.globalAlpha=.35*(1-q);g.strokeStyle=WD.a;g.lineWidth=w*1.8;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.globalAlpha=.9*(1-q);g.strokeStyle=WD.b;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle='#fff';g.lineWidth=w*.3;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();
    g.strokeStyle=WD.d;g.lineWidth=3;g.globalAlpha=.8*(1-q);for(let i=0;i<14;i++){const d=((i*.07+q*1.4)%1)*s,cx=x0+dx*d,cy=y0+dy*d,hw=S.bmW*(.7+d/s*.5);g.beginPath();g.arc(cx,cy,hw,a-1.1,a+1.1);g.stroke();}g.restore();}});
   for(let i=0;i<=10;i++)burst(x0+(x1-x0)*i/10,y0+(y1-y0)*i/10,3,[WD.b,WD.d,'#fff'],260,4,0,.5);});});}
function wSlam(f,e0){const S=ST.warden;const t0=wdTg(f,e0);if(!t0)return;
 const d=Math.hypot(t0.x-f.x,t0.y-f.y),a0=wdAng(f,t0),step=Math.min(S.slLunge,Math.max(0,d-f.r-t0.r-S.slR*.35));
 f.fa=a0;if(step>8)gMove(f,f.x+Math.cos(a0)*step,f.y+Math.sin(a0)*step,.3);
 schedF(f,.32,()=>{const t1=wdTg(f,t0),a=t1?wdAng(f,t1):a0,x=f.x,y=f.y,half=S.slAng*Math.PI/360;f.fa=a;f.slA=T();f.slD=T()+S.slTel;f.frz=Math.max(f.frz,T()+S.slTel+.2);f.vx=f.vy=0;
  fx({k:'wst',dur:S.slTel+.3,draw:(g,k)=>{const tt=S.slTel/(S.slTel+.3);g.save();g.translate(x,y);if(k<tt){g.globalAlpha=.1+.28*(k/tt);g.fillStyle=WD.a;g.beginPath();g.moveTo(0,0);g.arc(0,0,S.slR,a-half,a+half);g.closePath();g.fill();g.globalAlpha=.5*(k/tt);g.strokeStyle=WD.b;g.lineWidth=2;g.stroke();}else{const q=(k-tt)/(1-tt);g.globalAlpha=.8*(1-q);g.strokeStyle='#fff';g.lineWidth=14*(1-q);g.beginPath();g.arc(0,0,S.slR*(.6+.4*q),a-half,a+half);g.stroke();g.strokeStyle=WD.b;g.lineWidth=5;g.globalAlpha=1-q;for(let i=0;i<7;i++){const u=a+(i/6-.5)*2*half;g.beginPath();g.moveTo(Math.cos(u)*f.r,Math.sin(u)*f.r);g.lineTo(Math.cos(u)*S.slR*(.8+.25*q),Math.sin(u)*S.slR*(.8+.25*q));g.stroke();}}g.restore();}});
  schedF(f,S.slTel,()=>{sh(20);(E.so='warden',play('wdSlam'));f.slD=T();ring(x+Math.cos(a)*S.slR*.6,y+Math.sin(a)*S.slR*.6,S.slR*.7,WD.d,.4);burst(x+Math.cos(a)*S.slR*.7,y+Math.sin(a)*S.slR*.7,34,[WD.a,WD.b,'#031e26'],520,6,300,.8);
   for(const o of wdAll(f)){const dd=Math.hypot(o.x-x,o.y-y),ao=Math.atan2(o.y-y,o.x-x);let da=Math.abs(ao-a);da=Math.min(da,6.2832-da);if(dd<S.slR+o.r*.5&&da<half+.12){if(wdD(f,o,S.slDmg,{noifr:1})!==false){wdPush(f,o,ao,S.slPush);burst(o.x,o.y,16,['#fff',WD.b],360,4,0,.5);}}}});});}
function wPulse(f){const S=ST.warden;
 for(let i=0;i<S.dpWaves;i++)schedF(f,i*S.dpInt,()=>{sh(8);(E.so='warden',play('wdBeat'));const x=f.x,y=f.y,R=S.dpR,sp=R/.6;
  fx({k:'wdp',dur:.7,draw:(g,k)=>{const rr=R*Math.min(1,k/.86);g.save();g.globalAlpha=.55*(1-k);g.strokeStyle='#010a0d';g.lineWidth=46*(1-k*.6);g.beginPath();g.arc(x,y,rr,0,7);g.stroke();g.globalAlpha=.8*(1-k);g.strokeStyle=WD.b;g.lineWidth=3;g.beginPath();g.arc(x,y,rr,0,7);g.stroke();g.globalAlpha=.3*(1-k);g.strokeStyle=WD.a;g.lineWidth=2;g.beginPath();g.arc(x,y,rr*.8,0,7);g.stroke();g.restore();}});
  for(const o of wdAll(f)){const d=Math.hypot(o.x-x,o.y-y);if(d<R+o.r)schedF(f,d/sp,()=>{if(o.dead)return;wdD(f,o,S.dpDmg,{noifr:1});wdBlind(o,S.dpBlind);});}});}
function wdTick(dt){for(const f of F){if(f.id!=='warden'||f.dead)continue;const S=ST.warden;
 if(!f.wdI){f.wdI=1;f.hc=new Map();f.sp0=f.sp;f.snT=T()+1;}
 if(f.rage&&!f.hid){const L=f.lock;if(!L||L.dead||L.dying||L.domOut){if(!f.silT)f.silT=T();else if(T()-f.silT>=S.bwDelay)wdBurrow(f);}else f.silT=0;}
 if(f.frz<=T()&&!f.hid&&!f.kb&&Math.hypot(f.vx,f.vy)>20){const ta=Math.atan2(f.vy,f.vx);let d=ta-(f.fa||0);d=Math.atan2(Math.sin(d),Math.cos(d));f.fa=(f.fa||0)+d*Math.min(1,dt*10);}   /* arms point the way he is going (while attacking they aim at the target) */
 if(!f.hid&&!f.dying&&T()>=f.snT&&wdOn(f)){f.snT=T()+S.snInt;const tg=f.rage?f.lock:null,r=f.r;fx({k:'wsn',dur:.7,draw:(g,k)=>{if(f.dead)return;g.save();g.globalAlpha=.4*(1-k);g.strokeStyle=WD.b;g.lineWidth=2;g.beginPath();g.arc(f.x,f.y,r*(1.1+k*2.2),0,7);g.stroke();if(tg&&!tg.dead){g.globalAlpha=.35*(1-k);g.setLineDash([6,8]);g.beginPath();g.moveTo(f.x,f.y);g.lineTo(tg.x,tg.y);g.stroke();g.setLineDash([]);}g.restore();}});}}}
const _tkW=E.tick;E.tick=dt=>{_tkW(dt);wdTick(dt);};
L.warden=f=>{if(T()<f.gh)return;const r=f.r,fa=f.fa!==undefined?f.fa:Math.atan2(f.vy,f.vx),rg=f.rage?1:0,pul=.5+.5*Math.sin(T()*(rg?14:3.2)),S=ST.warden;
  g.save();if(rg){g.globalAlpha=.25+.25*pul;g.strokeStyle=WD.b;g.lineWidth=4;g.beginPath();g.arc(f.x,f.y,r+8+pul*5,0,7);g.stroke();g.globalAlpha=1;}
 body(f,WD.c,WD.a,3.5);g.translate(f.x,f.y);g.rotate(fa);g.lineCap='round';
 const sl=T()<f.slD?1:(T()<f.slD+.3?2:0),ex=sl===1?1.35:1;g.fillStyle=WD.c;g.strokeStyle=WD.a;g.lineWidth=3;
 for(const m of[-1,1]){g.beginPath();g.ellipse(sl===2?r*1.15:r*.15,m*r*(sl===2?.55:.95*ex),r*(sl===2?.55:.4),r*.26,0,0,7);g.fill();g.stroke();}
 g.restore();
 if(!rg&&f.hc&&f.hc.size){let m=0;for(const v of f.hc.values())m=Math.max(m,v);const w=r*1.4,q=Math.min(1,m/S.rgHits);g.save();g.fillStyle='#000';g.fillRect(f.x-w/2-1,f.y+r+6,w+2,6);g.fillStyle=q>.7?'#ff4a3a':WD.b;g.fillRect(f.x-w/2,f.y+r+7,w*q,4);g.restore();}
 hpt(f,'#fff','#000');};
/* ===================== ENDER DRAGON ===================== */
const ED={a:'#a64dff',b:'#d9a3ff',c:'#17121f',d:'#ff4dd2'},edOn=id=>E.mv('edragon',id),edPrev=!!new URLSearchParams(location.search).get('preview');
function edCloud(f,x,y,r,life,dm,tick){return addH({k:'edz',src:f,x,y,r:0,life,cd:new Map(),upd:h=>{const n=T();if(Math.random()<.2)burst(x+(rnd()-.5)*r*1.4,y+(rnd()-.5)*r*1.4,1,[ED.a,ED.b,ED.d],70,4,-60,.8);for(const e of foes(f))if(Math.hypot(e.x-x,e.y-y)<r+e.r*.5&&n>=(h.cd.get(e)||0)){h.cd.set(e,n+tick);dmg(f,e,dm,{noifr:1});}},
 draw:(g,h)=>{const k=1-(h.t0+h.life-T())/h.life,al=Math.min(1,(1-k)*2.2);g.save();g.globalAlpha=al*.45;g.fillStyle='#8a2be2';g.beginPath();g.arc(x,y,r*(.85+.1*Math.sin(T()*6+x)),0,7);g.fill();g.globalAlpha=al*.55;g.fillStyle=ED.b;g.beginPath();g.arc(x+Math.sin(T()*2+y)*r*.15,y,r*.5,0,7);g.fill();g.restore();}});}
function edBoom(f,x,y){const S=ST.edragon;sh(10);(E.so='edragon',play('wExpl'));ring(x,y,S.efR,ED.b,.4);ring(x,y,S.efR*.6,ED.d,.3);burst(x,y,26,[ED.a,ED.b,ED.d,'#fff'],380,5,0,.7);
 for(const e of foes(f))if(Math.hypot(e.x-x,e.y-y)<S.efR+e.r*.5)dmg(f,e,S.efDmg,{noifr:1});edCloud(f,x,y,S.efCR,S.efLife,S.efTick,S.efTI);}
function eFire(f,e0){const S=ST.edragon;for(let i=0;i<S.efN;i++)schedF(f,i*S.efInt,()=>{const t0=eN(f)||e0;if(!t0)return;const a=Math.atan2(t0.y-f.y,t0.x-f.x)+(i?(rnd()-.5)*.5:0),D=Math.min(Math.hypot(t0.x-f.x,t0.y-f.y)+(i?rnd()*140-70:0),2400),x0=f.x+Math.cos(a)*f.r,y0=f.y+Math.sin(a)*f.r;f.fa=a;(E.so='edragon',play('edFire'));
  addH({k:'efb',src:f,x:x0,y:y0,vx:Math.cos(a)*S.efSp,vy:Math.sin(a)*S.efSp,r:20,dmg:1,life:4,die:1,ang:a,hit:(h)=>{if(!h.dn){h.dn=1;edBoom(f,h.x,h.y);}},
   upd:(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;if(Math.random()<.5)burst(h.x,h.y,1,[ED.a,ED.d],90,5,0,.5);if(!h.dn&&(h.x-x0)**2+(h.y-y0)**2>=D*D){h.dn=1;h.life=0;edBoom(f,h.x,h.y);}},
   draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(h.ang);g.fillStyle='rgba(166,77,255,.4)';g.beginPath();g.moveTo(-h.r*3.2,0);g.lineTo(0,-h.r);g.lineTo(0,h.r);g.closePath();g.fill();g.fillStyle='#8a2be2';g.beginPath();g.arc(0,0,h.r,0,7);g.fill();g.fillStyle=ED.b;g.beginPath();g.arc(h.r*.15,0,h.r*.55,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(h.r*.25,0,h.r*.22,0,7);g.fill();g.restore();}});});}
function eBreath(f,e0){const S=ST.edragon,t0=eN(f)||e0;if(!t0)return;const [cx,cy]=E.fit(AR.x+AR.w/2,AR.y+AR.h/2,f.r);
 gMove(f,cx,cy,.6,()=>{const t1=eN(f)||t0,base=Math.atan2(t1.y-f.y,t1.x-f.x),half=S.bpAng*Math.PI/180,n=Math.max(1,Math.round(S.bpDur*S.bpRate));f.perch=T()+S.bpDur+.5;f.frz=Math.max(f.frz,T()+S.bpDur+.5);sh(10);(E.so='edragon',play('edBreath'));ring(f.x,f.y,f.r*3,ED.b,.5);
  for(let i=0;i<n;i++)schedF(f,i/S.bpRate,()=>{const k=i/n,a=base+Math.sin(k*Math.PI*3)*half;f.fa=a;f.vx=f.vy=0;const d=f.r*1.3+(S.bpRange-f.r*1.3)*rnd();
   for(let q=0;q<5;q++)burst(f.x+Math.cos(a)*(f.r+q*d/5),f.y+Math.sin(a)*(f.r+q*d/5),2,[ED.a,ED.b,ED.d],140,5,0,.5);
   edCloud(f,f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,S.bpCR,S.bpLife,S.bpDmg,S.bpTick);});});}
function edAir(f,o,dur,fall){o.air=T()+dur;const t0=T();fx({k:'edair',dur:dur,draw:(g,k)=>{if(o.dead)return;const h=Math.sin(k*Math.PI);g.save();g.globalAlpha=.35;g.fillStyle='#000';g.beginPath();g.ellipse(o.x,o.y+o.r*.9,o.r*(1-h*.3),o.r*.3,0,0,7);g.fill();g.globalAlpha=.7;g.strokeStyle=ED.b;g.lineWidth=3;g.beginPath();g.arc(o.x,o.y-h*o.r*.8,o.r*(1.15+h*.35),0,7);g.stroke();g.restore();}});
 sched(dur,()=>{o.air=0;if(o.dead)return;ring(o.x,o.y,o.r*2.4,ED.b,.35);sh(8);burst(o.x,o.y,14,[ED.a,'#fff'],300,4,0,.5);dmg(f,o,fall,{noifr:1});});}
function eBuffet(f){const S=ST.edragon;f.wing=T();f.wingD=S.bfTel;f.frz=Math.max(f.frz,T()+S.bfTel+.4);f.vx=f.vy=0;const x=f.x,y=f.y;
 fx({k:'edbt',dur:S.bfTel,draw:(g,k)=>{g.save();g.globalAlpha=.15+.3*k;g.strokeStyle=ED.b;g.lineWidth=3;g.setLineDash([12,10]);g.beginPath();g.arc(f.x,f.y,S.bfR*k,0,7);g.stroke();g.setLineDash([]);g.globalAlpha=.08*k;g.fillStyle=ED.a;g.beginPath();g.arc(f.x,f.y,S.bfR,0,7);g.fill();g.restore();}});
 schedF(f,S.bfTel,()=>{f.wingHit=T();sh(20);(E.so='edragon',play('edFlap'));for(let i=0;i<4;i++)ring(f.x,f.y,S.bfR*(.4+i*.2),i%2?ED.b:ED.a,.45+i*.08);burst(f.x,f.y,40,[ED.a,ED.b,'#fff'],600,5,0,.7);
  for(const o of foes(f)){const d=Math.hypot(o.x-f.x,o.y-f.y);if(d<S.bfR+o.r){const a=d<1?rnd()*6.28:Math.atan2(o.y-f.y,o.x-f.x);if(dmg(f,o,S.bfDmg,{noifr:1})!==false){o.vx=Math.cos(a)*S.bfPush;o.vy=Math.sin(a)*S.bfPush;edAir(f,o,S.bfAir,S.bfFall);}}}});}
function eDive(f,e0){const S=ST.edragon,t0=eN(f)||e0;if(!t0)return;const a=Math.atan2(t0.y-f.y,t0.x-f.x),dx=Math.cos(a),dy=Math.sin(a);
 const ext=(x,y,sx,sy)=>{let s=1e9;if(sx>1e-6)s=Math.min(s,(AR.x+AR.w-x)/sx);if(sx<-1e-6)s=Math.min(s,(AR.x-x)/sx);if(sy>1e-6)s=Math.min(s,(AR.y+AR.h-y)/sy);if(sy<-1e-6)s=Math.min(s,(AR.y-y)/sy);return s;};
 const sb=ext(t0.x,t0.y,-dx,-dy),sf=ext(t0.x,t0.y,dx,dy),[x0,y0]=E.fit(t0.x-dx*sb,t0.y-dy*sb,f.r),[x1,y1]=E.fit(t0.x+dx*sf,t0.y+dy*sf,f.r),A=Math.atan2(y1-y0,x1-x0),L2=Math.hypot(x1-x0,y1-y0);
 f.fa=a;f.gh=T()+S.dvTel;f.frz=Math.max(f.frz,T()+S.dvTel+L2/S.dvSp+.4);f.vx=f.vy=0;
 fx({k:'edlane',dur:S.dvTel+.25,draw:(g,k)=>{const tt=S.dvTel/(S.dvTel+.25);g.save();g.translate(x0,y0);g.rotate(A);g.globalAlpha=k<tt?.08+.22*(k/tt):.5*(1-(k-tt)/(1-tt));g.fillStyle=ED.a;g.fillRect(0,-S.dvW/2,L2,S.dvW);g.globalAlpha*=1.5;g.strokeStyle=ED.b;g.lineWidth=2;g.strokeRect(0,-S.dvW/2,L2,S.dvW);g.restore();}});
 schedF(f,S.dvTel,()=>{f.gh=0;f.x=x0;f.y=y0;f.vx=f.vy=0;f.fa=A;sh(10);(E.so='edragon',play('edFlap'));ring(x0,y0,f.r*2.5,ED.b,.4);const hit=new Set();let s3=0,gt=0;
  addH({k:'edrun',src:f,x:x0,y:y0,r:0,life:L2/S.dvSp+1,upd:(h,dt)=>{f.frz=Math.max(f.frz,T()+.15);s3=Math.min(L2,s3+S.dvSp*dt);f.x=x0+Math.cos(A)*s3;f.y=y0+Math.sin(A)*s3;f.vx=f.vy=0;
   for(const o of foes(f))if(!hit.has(o)&&Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.r*.6+S.dvW/2-f.r*.2){hit.add(o);if(dmg(f,o,S.dvDmg)!==false){const side=((o.x-f.x)*-Math.sin(A)+(o.y-f.y)*Math.cos(A))>=0?1:-1;o.vx=-Math.sin(A)*side*S.dvPush;o.vy=Math.cos(A)*side*S.dvPush;sh(12);burst(o.x,o.y,12,[ED.a,'#fff'],320,4,0,.5);}}
   if(edOn('terrain'))for(const q of H)if(q.life>0&&q.r>0&&q.tm!==f.tm&&q.k!=='edrun'&&Math.hypot(q.x-f.x,q.y-f.y)<f.r+S.dvW/2+q.r){q.life=0;burst(q.x,q.y,8,[ED.a,ED.b],260,4,0,.5);}   /* terrain destruction: enemy projectiles and cover in the way are obliterated */
   burst(f.x,f.y,3,[ED.a,ED.d],160,5,0,.45);gt+=dt;if(gt>.022){gt=0;const gx=f.x,gy=f.y;fx({k:'edg',dur:.3,draw:(g,k)=>{g.save();g.globalAlpha=.5*(1-k);g.fillStyle=ED.a;g.beginPath();g.arc(gx,gy,f.r*(1-k*.3),0,7);g.fill();g.restore();}});}}});});}
E.dShield=(tg,h)=>{if(!edOn('shield')||h.tm===tg.tm)return false;if(!h.upd){h.vx=-h.vx;h.vy=-h.vy;if(h.ang!==undefined)h.ang+=Math.PI;}else h.life=0;h.tm=tg.tm;h.src=tg;h.grp=new Set([tg]);h.die=0;h.life=Math.max(h.life,1.5);burst(tg.x+(h.x-tg.x)*.9,tg.y+(h.y-tg.y)*.9,10,['#ff7a30','#ffd84a',ED.d],240,4,0,.5);ring(h.x,h.y,34,'#ff7a30',.25);return true;};
function edCrystals(f,n,half){if(n<=0)return;(E.so='edragon',play('edCrystal'));const cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,off=rnd()*6.28;for(let i=0;i<n;i++){const a=off+i*6.2832/n,[x,y]=E.fit(cx+Math.cos(a)*AR.w*.34,cy+Math.sin(a)*AR.h*.34,22),k=mkF('crystal',f.tm,f.ring,x,y,0,.7);k.minion=1;k.owner=f;k.vx=k.vy=0;k.hx=x;k.hy2=y;k.half=half;k.born=T();F.push(k);spr('poof',x,y,1.4);ring(x,y,60,ED.d,.4);}
 sh(8);}
E.cxDie=c=>{const o=c.owner,S=ST.edragon;if(!o)return;sh(14);(E.so='edragon',thud(1));for(let i=0;i<3;i++)ring(c.x,c.y,S.cExpR*(.4+i*.3),i%2?ED.b:ED.d,.4+i*.1);burst(c.x,c.y,40,[ED.a,ED.b,ED.d,'#fff'],520,6,0,.8);
 for(const e of F)if(!e.dead&&!e.dying&&e.tm!==o.tm&&!e.hid&&!e.domOut&&Math.hypot(e.x-c.x,e.y-c.y)<S.cExpR+e.r*.5)dmg(o,e,S.cExpDmg,{noifr:1});};
function edTick(dt){const S=ST.edragon;for(const f of F){if(f.id!=='edragon'||f.dead)continue;
  if(!f.edI){f.edI=1;{const D0=1.8;f.frz=Math.max(f.frz,T()+D0);f.vx=f.vy=0;f.next=Math.max(f.next||0,T()+D0+.3);f.edRoar=T();for(let i=0;i<5;i++)schedF(f,i*.32,()=>{const R=f.r*(5+i*1.6);ring(f.x,f.y,R,i%2?ED.b:ED.d,.7);ring(f.x,f.y,R*.55,ED.a,.55);sh(8);});}   /* spawn roar: stands still while cosmetic shockwaves roll out */
   if(!edPrev&&edOn('crystals'))edCrystals(f,S.cN,0);}
  const cs=F.filter(c=>c.id==='crystal'&&c.owner===f&&!c.dead&&!c.dying);f.untg=cs.length&&edOn('crystals')?1:0;
  if(!f.halfDone&&!f.untg&&!edPrev&&f.hp>0&&f.hp<=f.mx*S.cFrac&&edOn('crystals')){f.halfDone=1;edCrystals(f,S.cNh,1);}
  if(f.untg&&cs.some(c=>c.half)&&edOn('regen')&&f.hp<f.mx)f.hp=Math.min(f.mx,f.hp+S.cRegen*dt);
  if(f.frz<=T()&&!f.hid&&!f.kb&&Math.hypot(f.vx,f.vy)>20){const ta=Math.atan2(f.vy,f.vx);let d=ta-(f.fa||0);d=Math.atan2(Math.sin(d),Math.cos(d));f.fa=(f.fa||0)+d*Math.min(1,dt*8);}
  if(f.perch&&T()>f.perch)f.perch=0;}
 for(const c of F)if(c.id==='crystal'&&!c.dead){c.x=c.hx;c.y=c.hy2;c.vx=c.vy=0;if(!c.owner||c.owner.dead||T()-c.born>=S.cTime)E.die(c);}}
const _tkE=E.tick;E.tick=dt=>{_tkE(dt);edTick(dt);};
L.crystal=f=>{const r=f.r,tt=T(),S=ST.edragon,rem=Math.max(0,1-(tt-f.born)/S.cTime);
 if(f.half&&f.owner&&!f.owner.dead&&edOn('regen')){g.save();g.lineCap='round';g.globalAlpha=.25;g.strokeStyle=ED.d;g.lineWidth=12;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.owner.x,f.owner.y);g.stroke();g.globalAlpha=.8;g.lineWidth=3;g.setLineDash([14,10]);g.lineDashOffset=-tt*60;g.stroke();g.restore();}
 g.save();g.translate(f.x,f.y);g.globalAlpha=.25+.1*Math.sin(tt*5);g.fillStyle=ED.d;g.beginPath();g.arc(0,0,r*2.1,0,7);g.fill();g.globalAlpha=1;
 const hex=(R,rot,fill,ln)=>{g.save();g.rotate(rot);g.beginPath();for(let i=0;i<6;i++)g.lineTo(Math.cos(i*1.0472)*R,Math.sin(i*1.0472)*R);g.closePath();g.fillStyle=T()<f.flash?'#fff':fill;g.fill();g.lineWidth=2.5;g.strokeStyle=ln;g.stroke();g.restore();};
 hex(r*1.05,tt*.9,'#8a2be2','#fff');hex(r*.62,-tt*1.4,ED.d,ED.b);g.restore();
 g.save();g.strokeStyle='#fff';g.lineWidth=3;g.globalAlpha=.8;g.beginPath();g.arc(f.x,f.y,r*1.55,-1.5708,-1.5708+6.2832*rem);g.stroke();g.restore();};
L.edragon=f=>{if(T()<f.gh)return;const r=f.r,fa=f.fa||0,per=f.perch>T(),tt=T();
 g.save();if(f.untg)g.globalAlpha=.6;body(f,ED.c,ED.a,3.5);
 g.translate(f.x,f.y);g.rotate(fa);g.fillStyle=ED.a;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-r*.1-i*r*.25,-r*.12);g.lineTo(-r*.25-i*r*.25,0);g.lineTo(-r*.1-i*r*.25,r*.12);g.closePath();g.fill();}g.restore();
 if(per&&edOn('shield')){g.save();g.globalAlpha=.45+.2*Math.sin(tt*9);g.strokeStyle=ED.b;g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,r*1.35,0,7);g.stroke();g.globalAlpha=.12;g.fillStyle=ED.a;g.fill();g.restore();}
 if(f.untg){g.save();g.globalAlpha=.35+.25*Math.sin(tt*6);g.strokeStyle=ED.d;g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,r+9,0,7);g.stroke();g.restore();}
 hpt(f,'#fff','#000');};
/* ===================== SOUL (player controlled) ===================== */
const SO={up:0,dn:0,lf:0,rt:0,px:0,py:0,aimOn:0,aimA:0,msA:null,mA:null,ui:null,act:false};
const SOROWS=[[[2,3],[12,13]],[[1,5],[10,14]],[[0,6],[9,15]],[[0,6],[9,15]],[[0,15]],[[0,15]],[[0,15]],[[0,15]],[[0,15]],[[0,15]],[[2,13]],[[2,13]],[[4,11]],[[4,11]],[[6,9]],[[6,9]]];   /* the heart, cell for cell (16 x 16) */
E.soulTint=(f,c,d)=>{if(f.pl){f.tcol=c;f.tT=T()+(d||.22);}};
E.soulHurt=f=>{(E.so=OW(typeof f!=='undefined'?f:0,'soul'),E.sfx('soulHurt',1));};
E.soulHeal=f=>{E.soulTint(f,'#00e000',.5);(E.so=OW(typeof f!=='undefined'?f:0,'soul'),E.sfx('soulHeal',1));ring(f.x,f.y,f.r*3,'#00e000',.4);burst(f.x,f.y,14,['#00e000','#b8ffb8'],240,3,0,.5);};   /* green for half a second when healed by a pickup */   /* status effect ticks flash the Soul their colour */
const PK_=()=>{try{return JSON.parse(localStorage.getItem('ballfights.keys')||'{}')||{};}catch(e){return{};}};
const parryOn=()=>!!PK_().parryOn,canParry=p=>!!p&&(p.id==='psoul'||parryOn()),parryKey=p=>p&&p.id==='psoul'?(PK_().pparry||'KeyQ'):(PK_().parry||'KeyQ');
function soParry(p){const S=ST[p?p.id:'soul'],n=T();if(!canParry(p)||n<(p.pN||0)||p.dead||p.dying)return;p.pN=n+S.pCd;p.pL=S.pCd;p.pT=n+S.pWin;p.pOk=0;E.parryStar(p);soPulse(p,'#ffffff');}
E.soulParry=(f,src,n,o)=>{const t=T();if(t<(f.pOk||0))return true;   /* negates everything for a moment after a parry */
 if(!(t<(f.pT||0)))return false;
 if(f.id==='psoul')return pureParry(f,src,n,o);
 E.parryFx(f);f.pT=0;f.pOk=t+ST.soul.pNeg;f.pN=Math.min(f.pN,t+ST.soul.pCdOk);f.pL=ST.soul.pCdOk;(E.so=OW(typeof f!=='undefined'?f:0,'soul'),E.sfx('soulSlash',.9));E.hsT=performance.now()+110;E.sh=Math.max(E.sh,9);f.flash=t+.18;
 ring(f.x,f.y,f.r*4,'#fff',.3);ring(f.x,f.y,f.r*9,'#fff',.5);burst(f.x,f.y,34,['#fff','#cfe8ff'],520,4,0,.6);
 let e=src&&(src.own||src.root||src.owner)||src;if(!e||e.hp===undefined||e===f)e=nearest(f)||e;const ex=e&&e.x!==undefined?e.x:f.x+Math.cos(f.fa||0)*80,ey=e&&e.y!==undefined?e.y:f.y+Math.sin(f.fa||0)*80;
 burst(ex,ey,18,['#fff','#ff4a4a'],420,4,0,.5);ring(ex,ey,60,'#fff',.3);soSlash(f,Math.atan2(ey-f.y,ex-f.x),ex,ey,1);return true;};
let WC=null;
/* draws the attacker's own projectile art (its draw function) onto a scratch canvas, turns every pixel white, and stamps it back at the reflected position */
function whiteCopy(g,hh,h0,od,a){try{const B=cl((h0.r||h0.rr||20)*5,90,320),W=B*2;if(!WC)WC=document.createElement('canvas');if(WC.width!==W){WC.width=W;WC.height=W;}const c=WC.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,W);c.save();c.translate(B-hh.x,B-hh.y);
 const px=Object.create(h0);px.x=hh.x;px.y=hh.y;px.vx=hh.vx;px.vy=hh.vy;px.ang=a;px.a=a;px.life=hh.life;px.t0=h0.t0;od(c,px);c.restore();c.globalCompositeOperation='source-in';c.fillStyle='#fff';c.fillRect(0,0,W,W);c.globalCompositeOperation='source-over';
 g.save();g.shadowColor='#fff';g.shadowBlur=16;g.drawImage(WC,hh.x-B,hh.y-B);g.restore();return true;}catch(e){return false;}}
function pureParry(f,src,n,o){const S=ST.psoul,t=T(),h=E.hh||E.hu;E.parryFx(f);f.pT=0;f.pOk=t+S.pIfr;f.pN=Math.min(f.pN,t+S.pCdOk);f.pL=S.pCdOk;f.flash=t+.25;(E.so=OW(typeof f!=='undefined'?f:0,'soul'),E.sfx('soulSlash',1));E.hsT=performance.now()+S.pHs*1000;sh(10);
 ring(f.x,f.y,f.r*4,'#fff',.3);ring(f.x,f.y,f.r*9,'#fff',.5);burst(f.x,f.y,40,['#fff','#d8d8e8'],560,4,0,.7);
 let e=src&&(src.own||src.root||src.owner)||src;if(!e||e.hp===undefined||e===f)e=nearest(f)||e;const ex=e&&e.x!==undefined?e.x:f.x+80,ey=e&&e.y!==undefined?e.y:f.y;
 const spd=h?(Math.hypot(h.vx||0,h.vy||0)||h.sp||0):0;let kind;
 if(h&&spd>60&&!h.refl)kind='proj';
 else if(!src||src.hp===undefined)kind='haz';   /* explosions and other plain-source hazards */
 else kind=Math.hypot(ex-f.x,ey-f.y)<(e.r||0)+f.r+140?'melee':'haz';   /* far away and not a projectile: a beam or hazard */
 if(kind==='proj'){const a=Math.atan2(ey-f.y,ex-f.x),sp=Math.max(520,spd*S.pRSp),R=cl(h.r||h.rr||18,10,60),dm=n*S.pRDmg,od=h.draw,h0=h;
  if(!h.refl)h.life=0;ring(f.x,f.y,f.r*6,'#fff',.4);
  sched(.03,()=>addH({k:'reflect',src:f,x:f.x+Math.cos(a)*(f.r+R),y:f.y+Math.sin(a)*(f.r+R),vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:R,dmg:dm,o:{noifr:1,snd:1},life:3,die:1,refl:1,
   upd:(hh,d)=>{hh.x+=hh.vx*d;hh.y+=hh.vy*d;if(rnd()<d*70)burst(hh.x,hh.y,1,['#fff','#cfcfe0'],120,4,0,.4);if(hh.x<AR.x-200||hh.x>AR.x+AR.w+200||hh.y<AR.y-200||hh.y>AR.y+AR.h+200)hh.life=0;},
   hit:hh=>{burst(hh.x,hh.y,12,['#fff','#e8e8f4'],360,4,0,.45);ring(hh.x,hh.y,hh.r*2.4,'#fff',.3);sh(5);},
   draw:(g,hh)=>{if(od&&whiteCopy(g,hh,h0,od,a))return;const m=Math.hypot(hh.vx,hh.vy)||1;g.save();g.lineCap='round';g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=hh.r*1.5;g.beginPath();g.moveTo(hh.x,hh.y);g.lineTo(hh.x-hh.vx/m*hh.r*3,hh.y-hh.vy/m*hh.r*3);g.stroke();g.shadowColor='#fff';g.shadowBlur=22;g.fillStyle='#fff';g.beginPath();g.arc(hh.x,hh.y,hh.r,0,7);g.fill();g.restore();}}));
  return true;}
 if(kind==='haz'){f.hp=Math.min(f.mx,f.hp+S.pHeal);E.soulHeal(f);return true;}
 const N=S.csN;for(let i=0;i<N;i++)sched(i*S.csGap+.02,()=>{if(f.dead||f.dying)return;const ox=e&&e.x!==undefined&&!e.dead?e.x:ex,oy=e&&e.y!==undefined&&!e.dead?e.y:ey,sg=i%2?-1:1,an=sg*(rnd()-.5)*.9+(i%2?Math.PI:0)+(rnd()-.5)*.25,L=S.csLen;
  if(e&&e.hp!==undefined&&!e.dead)dmg(f,e,S.csDmg,{noifr:1,snd:1,noinf:1});(E.so=OW(typeof f!=='undefined'?f:0,'soul'),E.sfx('soulSlash',.6));sh(4);burst(ox,oy,8,['#fff','#e8e8f4'],360,3,0,.35);
  fx({k:'cs',dur:.28,draw:(g,k)=>{const c=Math.cos(an),s=Math.sin(an),w=18*(1-k),al=1-k;g.save();g.globalAlpha=al;g.shadowColor='#fff';g.shadowBlur=24;g.fillStyle='#fff';g.beginPath();g.moveTo(ox-c*L,oy-s*L);g.lineTo(ox-s*w,oy+c*w);g.lineTo(ox+c*L,oy+s*L);g.lineTo(ox+s*w,oy-c*w);g.closePath();g.fill();g.restore();}});});
 return true;}
const soSel=f=>f&&(f.id==='soul'||f.id==='psoul');
function soulP(){return F.find(f=>soSel(f)&&f.pl&&!f.dead&&!f.dying);}
E.soulIn=f=>{let ix=SO.rt-SO.lf+SO.px,iy=SO.dn-SO.up+SO.py;const m=Math.hypot(ix,iy);if(m>1){ix/=m;iy/=m;}if(m>.01)f.fa=Math.atan2(iy,ix);return[ix,iy,ST[f.id].mv];};
function soSlash(f,a,ox,oy,free){const S=ST.soul,n=T();if(!free){if(n<(f.slN||0)||f.dead||f.dying)return;f.slN=n+S.slCd;f.n0=n;f.next=n+S.slCd;f.fa=a;}(E.so=OW(typeof f!=='undefined'?f:0,'soul'),E.sfx('soulSlash',.5));
 const half=S.slAng*Math.PI/360,R=S.slReach,hit=new Set(),X=ox===undefined?f.x:ox,Y=oy===undefined?f.y:oy;
 addH({k:'soslash',src:f,x:X,y:Y,r:0,life:S.slTime+.18,upd:h=>{const k=Math.min(1,(T()-h.t0)/Math.max(.02,S.slTime)),cur=a-half+2*half*k;
   for(const o of foes(f)){if(hit.has(o))continue;const dx=o.x-X,dy=o.y-Y,d=Math.hypot(dx,dy);if(d>R+o.r*.6)continue;let da=Math.atan2(dy,dx)-a;da=Math.atan2(Math.sin(da),Math.cos(da));if(da>=-half-.1&&da<=cur-a+.1){hit.add(o);if(dmg(f,o,S.slDmg)!==false){burst(o.x,o.y,8,['#fff','#ff4a4a'],260,3,0,.4);sh(4);}}}},
  draw:(g,h)=>{const k=Math.min(1,(T()-h.t0)/Math.max(.02,S.slTime)),fd=T()-h.t0>S.slTime?Math.max(0,1-(T()-h.t0-S.slTime)/.18):1,s0=a-half,s1=s0+2*half*k;g.save();g.lineCap='round';g.globalAlpha=.9*fd;g.strokeStyle='#fff';g.lineWidth=9;g.beginPath();g.arc(X,Y,R*.92,Math.max(s0,s1-1.4),s1);g.stroke();g.globalAlpha=.7*fd;g.strokeStyle='#ff4a4a';g.lineWidth=4;g.beginPath();g.arc(X,Y,R*.78,Math.max(s0,s1-1.1),s1);g.stroke();g.restore();}});}
function soUI(on){let u=SO.ui;if(!u&&on){u=SO.ui=document.createElement('div');u.id='soului';u.innerHTML='<div id="sdp" class="sdisc"><i class="sa u">▲</i><i class="sa d">▼</i><i class="sa l">◀</i><i class="sa r">▶</i><b class="knob"></b></div><div id="sright"><button id="spar" type="button">PARRY</button><button id="sym" type="button" title="Switch Soul mode: Yellow Soul auto-aims and shoots rapid fire"><i></i><span>YELLOW</span></button><div id="saim" class="sdisc"><span class="lab">AIM</span><b class="knob"></b></div></div>';document.body.append(u);
  const pad=u.querySelector('#sdp'),aim=u.querySelector('#saim'),pk=pad.querySelector('.knob'),ak=aim.querySelector('.knob');
  const vec=(el,e)=>{const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,R=r.width/2;let dx=(e.clientX-cx)/R,dy=(e.clientY-cy)/R;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m;}return[dx,dy,m];};
  const bind=(el,fn,end)=>{el.addEventListener('pointerdown',e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId);}catch(_){}el._on=1;fn(e);});el.addEventListener('pointermove',e=>{if(el._on)fn(e);});for(const ev of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,()=>{el._on=0;end();});};
  bind(pad,e=>{const [dx,dy,m]=vec(pad,e);if(m<.2){SO.px=SO.py=0;pk.style.transform='translate(-50%,-50%)';return;}const q=Math.round(Math.atan2(dy,dx)/.7854)*.7854;SO.px=Math.cos(q);SO.py=Math.sin(q);if(Math.abs(SO.px)<.01)SO.px=0;if(Math.abs(SO.py)<.01)SO.py=0;pk.style.transform='translate(calc(-50% + '+SO.px*38+'%),calc(-50% + '+SO.py*38+'%))';},()=>{SO.px=SO.py=0;pk.style.transform='translate(-50%,-50%)';});
  bind(aim,e=>{const [dx,dy,m]=vec(aim,e);ak.style.transform='translate(calc(-50% + '+dx*38+'%),calc(-50% + '+dy*38+'%))';if(m>.25){SO.aimA=Math.atan2(dy,dx);SO.aimOn=1;}else SO.aimOn=0;},()=>{if(SO.aimOn){const p=soulP();if(p&&!p.ym)soSlash(p,SO.aimA);}SO.aimOn=0;ak.style.transform='translate(-50%,-50%)';});
  const KM={w:'up',a:'lf',s:'dn',d:'rt',arrowup:'up',arrowleft:'lf',arrowdown:'dn',arrowright:'rt'};
  addEventListener('keydown',e=>{if(!SO.act)return;if(e.code===soKey()){e.preventDefault();if(!e.repeat)soMode(soulP());return;}if(e.code===parryKey(soulP())&&canParry(soulP())){e.preventDefault();if(!e.repeat)soParry(soulP());return;}if(e.code==='Space'){SO.kfire=1;e.preventDefault();return;}const k=KM[e.key.toLowerCase()];if(k){SO[k]=1;e.preventDefault();}});addEventListener('keyup',e=>{if(e.code==='Space')SO.kfire=0;const k=KM[e.key.toLowerCase()];if(k)SO[k]=0;});addEventListener('blur',()=>{SO.up=SO.dn=SO.lf=SO.rt=0;});
  u.querySelector('#sym').onclick=()=>soMode(soulP());u.querySelector('#spar').onclick=()=>soParry(soulP());
  const cv=document.getElementById('c'),ang=e=>{const r=cv.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2));};   /* in Focus Mode the Soul is always the centre of the screen */
  addEventListener('pointermove',e=>{if(SO.act){const r=cv.getBoundingClientRect();SO.mA=Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2));}});cv.addEventListener('pointerdown',e=>{if(!SO.act)return;SO.msA=ang(e);const p=soulP();if(p&&!p.ym&&p.id!=='psoul')soSlash(p,SO.msA);});cv.addEventListener('pointermove',e=>{if(SO.msA!==null)SO.msA=ang(e);});for(const ev of['pointerup','pointercancel','pointerleave'])cv.addEventListener(ev,()=>{SO.msA=null;});}
 if(u)u.style.display=on?'flex':'none';SO.act=!!on;if(!on){SO.up=SO.dn=SO.lf=SO.rt=SO.px=SO.py=0;SO.aimOn=0;SO.msA=null;}}
E.soulInit=OR=>{const s=OR.find(f=>soSel(f));if(!s){soUI(false);document.body.classList.remove('soulmode');return;}s.pl=1;s.pN=0;s.pL=1;s.slN=0;s.n0=0;s.next=0;s.fa=-1.5708;SO.up=SO.dn=SO.lf=SO.rt=SO.px=SO.py=0;soUI(true);document.body.classList.add('soulmode');E.enterFocus(s);};
const _tkS=E.tick;E.tick=dt=>{_tkS(dt);const p=soulP(),ov=E.state().over;if(!p||ov){if(SO.act)soUI(false);if(!p)document.body.classList.remove('soulmode');return;}if(!SO.act)soUI(true);
 if(E.focus()!==p)E.enterFocus(p);   /* the camera stays on the Soul */
 p.pOn=canParry(p);if(SO.ui){SO.ui.classList.toggle('pure',p.id==='psoul');SO.ui.classList.toggle('par',p.pOn);}if(p.id==='psoul'){if(SO.mA!==null)p.fa=SO.mA;}else if(p.ym){const a=SO.msA!==null?SO.msA:SO.aimOn?SO.aimA:null;if(SO.aimOn)p.ya=SO.aimA;else if(SO.mA!==null)p.ya=SO.mA;soYellow(p,a!==null||SO.kfire);}else if(SO.msA!==null)soSlash(p,SO.msA);};
L.soul=f=>{const r=f.r,c=r*2/16,n=T();let col=n<f.tT?f.tcol:(n<f.soul?BLU:(f.ym?'#ffee00':(f.id==='psoul'?'#9a9aa6':'#ff0000')));if(n<f.flash||n<(f.pT||0))col='#fff';
 if(f.pl&&SO.aimOn){const S=ST.soul,R=f.ym?240:S.slReach*.92,a=SO.aimA,half=S.slAng*Math.PI/360;g.save();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();g.moveTo(f.x+Math.cos(a)*(r+4),f.y+Math.sin(a)*(r+4));g.lineTo(f.x+Math.cos(a)*R,f.y+Math.sin(a)*R);g.stroke();g.setLineDash([]);if(!f.ym){g.globalAlpha=.3;g.beginPath();g.arc(f.x,f.y,R,a-half,a+half);g.stroke();}
  const rx=f.x+Math.cos(a)*R,ry=f.y+Math.sin(a)*R;g.globalAlpha=.95;g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(rx,ry,9,0,7);g.moveTo(rx-15,ry);g.lineTo(rx-5,ry);g.moveTo(rx+5,ry);g.lineTo(rx+15,ry);g.moveTo(rx,ry-15);g.lineTo(rx,ry-5);g.moveTo(rx,ry+5);g.lineTo(rx,ry+15);g.stroke();g.restore();}
 if(n<(f.pT||0)){const k=1-(f.pT-n)/ST[f.id].pWin;g.save();g.strokeStyle='#fff';g.lineWidth=3;g.globalAlpha=.9-.5*k;g.beginPath();g.arc(f.x,f.y,f.r*(1.6+.6*Math.sin(n*40)+k),0,7);g.stroke();g.globalAlpha=.35;g.beginPath();g.arc(f.x,f.y,f.r*(3.2-2*k),0,7);g.stroke();g.restore();}
 g.save();g.fillStyle=col;
 if(f.ym){const ta=f.ya===undefined?-1.5708:f.ya;if(f.yr===undefined)f.yr=ta;let d=ta-f.yr;d=Math.atan2(Math.sin(d),Math.cos(d));f.yr+=d*.25;g.translate(f.x,f.y);g.rotate(f.yr-1.5708);   /* the Yellow Soul points its tip at its target */
  for(let i=0;i<16;i++)for(const [a,b] of SOROWS[i])g.fillRect(-r+a*c,-r+i*c,(b-a+1)*c+.4,c+.4);}
 else{const x0=f.x-r,y0=f.y-r;for(let i=0;i<16;i++)for(const [a,b] of SOROWS[i])g.fillRect(Math.round((x0+a*c)*2)/2,Math.round((y0+i*c)*2)/2,(b-a+1)*c+.5,c+.5);}
 g.restore();};
function ybDraw(g,h){g.save();g.translate(h.x,h.y);g.rotate(h.ang+Math.PI);const L=15,W=7,gr=g.createRadialGradient(0,0,0,0,0,L*1.5);gr.addColorStop(0,'rgba(255,240,0,.5)');gr.addColorStop(1,'rgba(255,240,0,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,L*1.5,0,7);g.fill();
 g.fillStyle='#ffee00';g.beginPath();g.moveTo(L,0);g.bezierCurveTo(L*.35,-W*1.05,-L*.75,-W*1.15,-L*.75,0);g.bezierCurveTo(-L*.75,W*1.15,L*.35,W*1.05,L,0);g.fill();g.fillStyle='#fffbb0';g.beginPath();g.ellipse(-L*.1,0,L*.45,W*.4,0,0,7);g.fill();g.restore();}
L.psoul=L.soul;
function soYellow(p,fire){const S=ST.soul,n=T();let a=p.ya;if(a===undefined)a=p.fa||0;   /* manually aimed with the mouse or the aim stick; the heart points the way it last aimed */
 if(!fire||n<(p.yN||0))return;
 p.yN=n+S.yRate;p.n0=n;(E.so=OW(typeof f!=='undefined'?f:0,'soul'),E.sfx('soulShot',.5));
 addH({k:'ybul',src:p,x:p.x+Math.cos(a)*p.r,y:p.y+Math.sin(a)*p.r,vx:Math.cos(a)*S.ySp,vy:Math.sin(a)*S.ySp,r:7,dmg:S.yDmg,o:{noifr:1},life:S.yLife,die:1,ang:a,hit:h=>{burst(h.x,h.y,4,['#ffee00','#fff'],200,3,0,.3);},upd:(h,d)=>{h.x+=h.vx*d;h.y+=h.vy*d;},draw:ybDraw});}
function soPulse(p,col){ring(p.x,p.y,p.r*3,col,.35);ring(p.x,p.y,p.r*6,col,.5);ring(p.x,p.y,p.r*10,col,.7);burst(p.x,p.y,30,[col,'#fff'],420,4,0,.6);sh(5);}
function soMode(p){if(!p||p.id==='psoul')return;p.ym=!p.ym;p.yr=undefined;soPulse(p,p.ym?'#ffee00':'#ff0000');const u=SO.ui;if(u){u.classList.toggle('ymode',!!p.ym);const l=u.querySelector('#saim .lab');if(l)l.textContent='AIM';}}
const soKey=()=>{try{return JSON.parse(localStorage.getItem('ballfights.keys')||'{}').yellow||'Tab';}catch(e){return'Tab';}};
/* ===================== GOJO & SUKUNA (Jujutsu Kaisen) ===================== */
/* Domain Expansion (E.dom): below 1% health the caster cannot die. A black circle expands while time slows and everything outside fades to black and stops;
   the inside becomes the domain. It ends after 20 s or when every trapped enemy is dead (empty domain: it shatters and the caster dies), then shatters like glass. */
const H=E.H;
const jhs=(i,s)=>{const x=Math.sin(i*127.1+s*311.7)*43758.5453;return x-Math.floor(x);};
const jIn=(x,y,m)=>E.fit(x,y,m);
const castAt=(f,a,col,d)=>{f.sa=a;f.casting=T()+d;f.castCol=col;};
const angDiff=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
function pickAround(prev){let an=rnd()*6.283,n=0;while(prev!==null&&angDiff(an,prev)<1.3&&n++<12)an=rnd()*6.283;return an;}   /* attackers appear at different spots around the enemy */
function jHand(f,col){if(!(f.casting>T()))return;const a=f.sa,hx=f.x+Math.cos(a)*f.r*1.15,hy=f.y+Math.sin(a)*f.r*1.15;g.save();g.shadowColor=f.castCol||col;g.shadowBlur=14;g.beginPath();g.arc(hx,hy,f.r*.26,0,7);g.fillStyle=col;g.fill();g.lineWidth=3;g.strokeStyle=f.castCol||'#fff';g.stroke();g.restore();}
L.gojo=f=>{const tt=T();
 if(f.inf!==undefined&&E.mv('gojo','infinity')&&!f.domActive){const up=f.inf>0&&tt>=f.infBrk;g.save();g.globalAlpha=up?.24+.1*Math.sin(tt*5):(Math.sin(tt*40)>0?.2:0);g.strokeStyle='#8fdcff';g.lineWidth=3;g.setLineDash([6,6]);g.lineDashOffset=-tt*20;g.beginPath();g.arc(f.x,f.y,f.r+ST.gojo.infR,0,7);g.stroke();g.globalAlpha*=.3;g.fillStyle='#8fdcff';g.fill();g.restore();}
 body(f,'#dff1ff','#2a5bff');jHand(f,'#fff');hpt(f,'#000');};
L.sukuna=f=>{body(f,'#ff9fb0','#4a0a14');jHand(f,'#ffd3da');hpt(f,'#000');};
function unlockPulse(f,col){ring(f.x,f.y,f.r*3.2,col,.5);ring(f.x,f.y,f.r*1.9,col,.35);burst(f.x,f.y,14,[col,'#fff'],260,4,0,.5);fx({k:'upulse',dur:.6,draw:(g,k)=>{g.save();g.globalAlpha=.45*(1-k);g.fillStyle=col;g.beginPath();g.arc(f.x,f.y,f.r*(1.2+2.4*k),0,7);g.fill();g.restore();}});}   /* cosmetic: moves unlocked */
E.cond=(f,id)=>{if(id==='tendril'&&f.id==='pv')return f.hp<=f.mx*ST.pv.vtHp/100;
 if(id==='domain'&&(f.id==='gojo'||f.id==='sukuna'))return false;   /* the domain only triggers at 1% health (it is only previewable) */
 if(f.id==='lostlace'){const p=lvPh(f);return id==='cols'||id==='proj'||id==='blob'?p>=2:id==='wave'?p>=3:id==='lmou'?p>=4:true;}
 if(f.id==='lace'){if(id==='moulinet')return lacePh(f)>=3;if(id==='spiral'){const e=eN(f);return !!e&&Math.min(e.x-AR.x,AR.x+AR.w-e.x,e.y-AR.y,AR.y+AR.h-e.y)<ST.lace.spNear;}return true;}
 if(f.id==='frieren'){if(['judradjim','vollzanbel','doom','plasma','golem','zprime'].includes(id)){if(!f.half)return false;if(id==='golem')return F.filter(q=>q.id==='golem'&&q.owner===f&&!q.dead&&!q.dying).length<ST.golem.gMax;}return true;}
 if(f.id!=='gojo')return true;
 const mx=id==='blueMax'||id==='maxRed'||id==='purple200';
 if(f.domActive)return mx;   /* in Unlimited Void Gojo only uses Maximum Output Blue, Maximum Output Red and 200% Hollow Purple */
 return mx?f.hp<=f.mx*.5:true;};   /* outside it, those three unlock below 50% health */
/* ---- Gojo: Infinity ---- */
const infUp=f=>f.inf!==undefined&&f.inf>0&&T()>=f.infBrk&&E.mv('gojo','infinity')&&!f.domActive;
E.infAbsorb=(tg,n)=>{const G=ST.gojo;if(tg.inf===undefined){tg.inf=G.infMax;tg.infBrk=0;}if(!infUp(tg))return n;const a=Math.min(n,tg.inf);tg.inf-=a;ring(tg.x,tg.y,tg.r+G.infR,'#8fdcff',.22);
 if(tg.inf<=0){tg.inf=0;tg.infBrk=T()+G.infBreak;burst(tg.x,tg.y,20,['#8fdcff','#fff'],300,4,0,.6);sh(6);}return n-a;};
/* ---- Domain Expansion ---- */
const domRad=f=>LONG?ST[f.id].domR:Math.max(...[[AR.x,AR.y],[AR.x+AR.w,AR.y],[AR.x,AR.y+AR.h],[AR.x+AR.w,AR.y+AR.h]].map(c=>Math.hypot(c[0]-f.x,c[1]-f.y)))+12;   /* shortform: covers the whole arena */
function startDomain(f){const kind=f.id,Rm=domRad(f),cx=f.x,cy=f.y;{const hl=Math.min(f.mx-f.hp,f.mx*(ST[f.id].domHeal||0));if(hl>0){f.hp+=hl;flt('+'+Math.round(hl),'#22d82e',f);spr('spark',f.x,f.y,1.4);}}f.domActive=1;if(f.id==='kaizo')f.untg=1;   /* V46.1: Kaizo Knight cannot be targeted (or hurt) during Starfall */
 f.frz=T()+1e6;f.vx=f.vy=0;f.lab='DOMAIN EXPANSION';f.casting=0;
 const vx=LONG?cx:AR.x+AR.w/2,vy=LONG?cy:AR.y+AR.h/2,vr=LONG?Rm:Math.max(AR.w,AR.h)*.62;
 E.dom={f,kind,ph:'expand',t0:T(),R:0,Rmax:Rm,cx,cy,vx,vy,vr,end:0,inside:new Set(),acc:0,sl:[],sk:0,start:0};sh(12);(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.thud(1));}
function addSlash(D){const R=D.Rmax,an=rnd()*6.283,off=(rnd()-.5)*R*1.4,dx=Math.cos(an),dy=Math.sin(an),mx=D.cx-dy*off,my=D.cy+dx*off,hl=Math.sqrt(Math.max(0,R*R-off*off));
 D.sl.push({x1:mx-dx*hl,y1:my-dy*hl,x2:mx+dx*hl,y2:my+dy*hl,t:T(),c:'#ffe6e0',w:2});
 const al=[...D.inside].filter(e=>!e.dead);if(al.length&&rnd()<.6){const e=al[(rnd()*al.length)|0],a2=rnd()*6.283,l=e.r*1.7;for(const s of [1,-1])D.sl.push({x1:e.x-Math.cos(a2+s*.6)*l,y1:e.y-Math.sin(a2+s*.6)*l,x2:e.x+Math.cos(a2+s*.6)*l,y2:e.y+Math.sin(a2+s*.6)*l,t:T(),c:'#ff5a4a',w:3});}
 if(D.sl.length>90)D.sl.splice(0,D.sl.length-90);}
function domTick(D,dt){const f=D.f,S=ST[D.kind==='plasma'?'plasmidia':D.kind];if(f.dead){endDomain(D);return;}
 if(D.ph==='expand'){const u=cl((T()-D.t0)/S.domExp,0,1);D.R=D.Rmax*(1-Math.pow(1-u,2));
  const ez=cl((T()-D.t0)/(S.domExp*.4),0,1);E.ts=1-(1-S.domSlow)*ez*ez*(3-2*ez);   /* time slows with a gentle ease-in */
  if(u>=1){D.R=D.Rmax;D.ph='active';D.start=T();D.end=T()+S.domDur;E.ts=1;sh(18);
   for(const e of F){if(e===f||e.dead||e.dying)continue;const inC=D.kind==='gms'?D.caught.has(e):(Math.hypot(e.x-D.cx,e.y-D.cy)<D.Rmax+e.r*.3||e.hid);   /* hidden fighters (Sans mid-dodge) are inside too, so nothing escapes the domain */
    if(inC){if(e.tm!==f.tm)D.inside.add(e);}   /* hidden fighters (shadow emergence, side hops) are always caught */else{e.domOut=1;e.domHold=1;e.frzSave=e.frz;e.frz=T()+1e6;}}   /* outside the circle: time stops */
   f.frz=T();f.next=T()+.4;if(D.kind==='kaizo')E.kDesp(f,D);if(D.kind==='asriel')E.asGo(f,D);if(D.kind==='plasma')E.plGo(f,D);if(D.kind==='gms')E.gmsGo(f,D);if(D.kind==='jevil')E.jevGo(f,D);
   if(!D.inside.size)endDomain(D,D.kind!=='asriel'&&D.kind!=='plasma'&&D.kind!=='gms');}
  return;}
 if(D.ph==='active'){const alive=[...D.inside].filter(e=>!e.dead&&!e.dying);
  for(const e of [f,...alive]){const dx=e.x-D.cx,dy=e.y-D.cy,d=Math.hypot(dx,dy),lim=D.Rmax-e.r;if(d>lim&&d>0){const nx=dx/d,ny=dy/d;e.x=D.cx+nx*lim;e.y=D.cy+ny*lim;const vn=e.vx*nx+e.vy*ny;if(vn>0){e.vx-=2*vn*nx;e.vy-=2*vn*ny;}}}
  if(D.kind==='gms'){for(const e of alive){e.domHold=1;e.frz=Math.max(e.frz,T()+.25);if(!e.kb){e.vx=0;e.vy=0;}}if(!alive.length||T()>=D.end)endDomain(D);return;}   /* Silk Web: the caught are held still while she slashes them */
  if(D.kind==='jevil'){if(!alive.length||T()>=D.end)endDomain(D);return;}   /* Final Chaos: its own scythes run; the domain just holds everyone in */
  if(D.kind==='plasma'){if(!alive.length&&!f.urV||T()>=D.end)endDomain(D);return;}
  if(D.kind==='asriel'){if(!alive.length||T()>=D.end)endDomain(D);return;}   /* Hyper Goner: its own effects run; the domain just holds everyone in */
  if(D.kind==='kaizo'){if(!alive.length||T()>=D.end)endDomain(D);return;}   /* Starfall ends dsEnd seconds after the final slash, or as soon as nobody is left inside */
  f.hp=Math.min(f.mx,f.hp+f.mx*S.domRegen*dt);   /* the caster regenerates instead of being invulnerable */
  D.acc+=dt;
  if(D.kind==='gojo'){for(const e of F)if((e.clone||e.minion)&&!e.dead&&!e.dying&&e.tm!==f.tm&&!D.inside.has(e)){D.inside.add(e);e.domOut=0;}   /* clones and Wither Skeletons born during the domain are frozen too */
  for(const e of [...D.inside].filter(e=>!e.dead&&!e.dying)){e.domHold=1;e.frz=Math.max(e.frz,T()+.25);if(!e.kb){e.vx=0;e.vy=0;}}}   /* frozen with all their attacks */
  else{D.sk-=dt;while(D.sk<=0){D.sk+=.025;addSlash(D);}   /* cosmetic slash storm, twice as often */
   if(D.acc>=.25){const n=S.domDps*D.acc;D.acc=0;const kc='sukuna:'+mvName('sukuna','cleave','CLEAVE'),kd='sukuna:'+mvName('sukuna','dismantle','DISMANTLE');for(const e of alive){dmg(f,e,n/2,{sure:1,noifr:1,snd:1,key:kc});dmg(f,e,n/2,{sure:1,noifr:1,snd:1,key:kd});}}}   /* simple damage over time; counts as Cleave and Dismantle for Mahoraga */
  if(!alive.length||T()>=D.end)endDomain(D);}}
function shatter(D){const bx=LONG?D.cx-D.Rmax:AR.x,by=LONG?D.cy-D.Rmax:AR.y,bw=LONG?D.Rmax*2:AR.w,bh=LONG?D.Rmax*2:AR.h,N=10,cw=bw/N,ch=bh/N,pts=[];
 for(let j=0;j<=N;j++){pts[j]=[];for(let i=0;i<=N;i++){const ed=i===0||j===0||i===N||j===N;pts[j][i]=[bx+i*cw+(ed?0:(rnd()-.5)*cw*.6),by+j*ch+(ed?0:(rnd()-.5)*ch*.6)];}}
 const pal=D.kind==='jevil'?['#ffffff','#f4f4ff','#dcdcf5','#b8b8e8','#8f8fd0']:D.kind==='gms'?['#000000','#111111','#262626','#8a8a8a','#ffffff']:D.kind==='kaizo'?['#12020a','#2a0410','#4a0a14','#85a2fd','#dfe8ff']:D.kind==='gojo'?['#020a14','#06162a','#0b2a45','#12507a','#3a8fc0']:['#1a0202','#330606','#520a0a','#0b2a3a','#a01818'],shards=[];
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=pts[j][i],b=pts[j][i+1],c=pts[j+1][i+1],d=pts[j+1][i];for(const tri of [[a,b,c],[a,c,d]]){const cx=(tri[0][0]+tri[1][0]+tri[2][0])/3,cy=(tri[0][1]+tri[1][1]+tri[2][1])/3;if(Math.hypot(cx-D.cx,cy-D.cy)>D.Rmax)continue;
  shards.push({p:tri.map(q=>[q[0]-cx,q[1]-cy]),x:cx,y:cy,vx:(cx-D.cx)*.4+(rnd()-.5)*120,vy:-60-rnd()*140,rot:(rnd()-.5)*5,col:pal[(rnd()*pal.length)|0],d:rnd()*.25});}}
 const dur=1.7;fx({k:'shatter',dur,draw:(g,k)=>{const tt=k*dur;for(const s of shards){const q=Math.max(0,tt-s.d),x=s.x+s.vx*q,y=s.y+s.vy*q+700*q*q;g.save();g.translate(x,y);g.rotate(s.rot*q);g.globalAlpha=Math.max(0,1-Math.max(0,k-.55)/.45);g.beginPath();s.p.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=s.col;g.fill();g.lineWidth=1.5;g.strokeStyle='rgba(255,255,255,.55)';g.stroke();g.restore();}}});
 ring(D.cx,D.cy,Math.min(D.Rmax,AR.w),'#fff',.5);sh(16);(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.thud(1));burst(D.cx,D.cy,40,['#fff','#cfe9ff'],600,4,300,.9);}
function endDomain(D,empty){const f=D.f;D.ph='done';shatter(D);const el=T()-(D.start||T());
 for(const e of F){if(e.domOut){e.domOut=0;e.next+=el;e.n0+=el;}if(e.domHold){e.domHold=0;e.frz=T();}}   /* everything outside carries on exactly where it stopped */
 f.domActive=0;if(f.id==='kaizo')f.untg=0;f.domUsed=f.id!=='kaizo'?1:0;E.domCdLen=LONG?ST.match.domCdL:ST.match.domCd;E.domCdEnd=T()+E.domCdLen;f.frz=T();f.n0=T();f.next=T()+ST[f.id].gap;f.lab='';E.ts=1;E.dom=null;
 if(D.kind==='kaizo'){const left=[...D.inside].some(e=>!e.dead&&!e.dying);f.kfix=0;f.dying=0;f.frz=T();for(const h of H)if(h.src===f)h.life=0;
  if(f.pvd){f.pvd=0;f.hp=f.mx;f.deathDone=0;return;}   /* Moves page preview: he comes back so it can repeat */
  f.deathDone=1;if(left){f.hp=0;E.die(f);}else{f.hp=1;ring(f.x,f.y,100,'#85a2fd',.5);burst(f.x,f.y,20,['#fff','#85a2fd'],300,4,0,.6);}return;}   /* enemies left inside: he dies; all dead: he lives */
 if(empty){f.hp=0;E.dmg(f,f,1e9,{sure:1,noifr:1});}}   /* nobody inside: the domain shatters and the caster dies */
E.domReady=f=>!!(f&&(f.id==='gojo'||f.id==='sukuna')&&!f.domUsed&&!f.domActive&&!f.dead&&!f.dying&&E.mv(f.id,'domain')&&!E.dom&&T()>=E.domCdEnd);   /* a domain can be started right now */
E.domCheck=(f,force)=>{if((f.id!=='gojo'&&f.id!=='sukuna')||f.domUsed||f.domActive||f.dead||f.dying)return false;if(!E.mv(f.id,'domain'))return false;if(!force&&f.hp>ST[f.id].domThr*f.mx)return false;
 if(E.dom||T()<E.domCdEnd)return false;   /* domain cooldown: nobody can start a domain until it is over */
 f.hp=1;E.domFirst=f;startDomain(f);return true;};
E.domFrozenH=h=>{const D=E.dom;if(!D||D.ph!=='active')return false;if(h.src===D.f)return false;if(h.src&&h.src.domHold)return true;return Math.hypot(h.x-D.cx,h.y-D.cy)>D.Rmax;};
E.domStep=dt=>{
 for(const gj of F){if(gj.dead)continue;
  if(gj.id==='sans'&&!gj.unl&&gj.atkN>=Math.min(...(MOVES.sans.filter(m=>m.needAtk).map(m=>m.needAtk))))gj.unl=1,unlockPulse(gj,'#3bd4ff');
  if(gj.id!=='gojo')continue;const G=ST.gojo;if(gj.inf===undefined){gj.inf=G.infMax;gj.infBrk=0;}
  if(!gj.unl&&gj.hp<=gj.mx*.5){gj.unl=1;unlockPulse(gj,'#3b8cff');}
  if(gj.inf<=0&&T()>=gj.infBrk)gj.inf=G.infMax*.4;else if(T()>=gj.infBrk&&gj.inf<G.infMax)gj.inf=Math.min(G.infMax,gj.inf+G.infRegen*dt);
  if(infUp(gj)){const R=gj.r+G.infR;for(const h of H){if(h.life<=0||h.upd||h.vx===undefined||h.src===gj||(h.src&&h.src.tm===gj.tm))continue;const d=Math.hypot(h.x-gj.x,h.y-gj.y);if(d<R+90){const k=cl((d-R)/90,0,1),m=Math.pow(k,dt*14);h.vx*=m;h.vy*=m;}}}}
 const D=E.dom;if(D)domTick(D,dt);};
function inkBlob(g,x,y,r,col,seed,glow){g.save();g.fillStyle=col;if(glow){g.shadowColor='#fff';g.shadowBlur=18;}g.beginPath();const n=9;for(let i=0;i<=n;i++){const a=i/n*6.283,rr=r*(.7+.5*jhs(i+seed*13,9));g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}g.closePath();g.fill();
 for(let j=0;j<5;j++){g.beginPath();g.arc(x+(jhs(j+seed,10)-.5)*r*3,y+(jhs(j+seed,11)-.5)*r*3,r*(.1+.15*jhs(j,12)),0,7);g.fill();}g.restore();}
function bgVoid(g,D){const R=D.vr,x=D.vx,y=D.vy,tt=T();   /* Unlimited Void: a blue-white black hole with ink splatters */
 const bg=g.createRadialGradient(x,y,R*.1,x,y,R*1.7);bg.addColorStop(0,'#08243d');bg.addColorStop(.5,'#06162a');bg.addColorStop(1,'#020a14');g.fillStyle=bg;g.fillRect(x-R*2.4,y-R*2.4,R*4.8,R*4.8);
 for(let i=0;i<80;i++){g.fillStyle='rgba(180,220,255,'+(.12+.3*jhs(i,3))+')';g.fillRect(x+(jhs(i,1)-.5)*R*2.6,y+(jhs(i,2)-.5)*R*2.6,2,2);}
 g.save();g.translate(x,y);
 for(let k=0;k<6;k++){const rr=R*(.27+.1*k);g.save();g.rotate(tt*(.25-.03*k)*(k%2?1:-1));g.lineWidth=R*(.036-.004*k);g.strokeStyle='rgba(150,205,255,'+(.6-.08*k)+')';g.shadowColor='#6fb8ff';g.shadowBlur=18;g.beginPath();g.arc(0,0,rr,0,6.283);g.stroke();
  g.shadowBlur=0;g.lineWidth=2;g.strokeStyle='rgba(210,235,255,'+(.4-.05*k)+')';for(let j=0;j<5;j++){g.beginPath();const a0=j*1.2566;for(let s=0;s<=20;s++){const a=a0+s*.08,r2=rr-R*.05*s/20*(k%2?-1:1);g.lineTo(Math.cos(a)*r2,Math.sin(a)*r2);}g.stroke();}g.restore();}
 const gl=g.createRadialGradient(0,0,R*.2,0,0,R*.5);gl.addColorStop(0,'rgba(0,0,0,1)');gl.addColorStop(.35,'rgba(60,120,190,.55)');gl.addColorStop(1,'rgba(30,70,130,0)');g.fillStyle=gl;g.beginPath();g.arc(0,0,R*.5,0,7);g.fill();
 g.fillStyle='#000';g.beginPath();g.arc(0,0,R*.2,0,7);g.fill();g.lineWidth=3;g.strokeStyle='rgba(160,210,255,.85)';g.shadowColor='#7fc0ff';g.shadowBlur=16;g.beginPath();g.arc(0,0,R*.2,0,7);g.stroke();g.restore();
 for(let i=0;i<5;i++)inkBlob(g,x+Math.cos(i*1.3+.5)*R*.36,y+Math.sin(i*1.3+.5)*R*.3,R*(.05+.04*jhs(i,5)),'#000',i);
 for(let i=0;i<9;i++){const an=i*.7+.3,rr=R*(.78+.3*jhs(i,6));inkBlob(g,x+Math.cos(an)*rr,y+Math.sin(an)*rr*.8,R*(.07+.09*jhs(i,7)),'#fff',i+20,true);}
 g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.5;for(let i=0;i<22;i++){const an=jhs(i,8)*6.283,rr=R*(.3+.9*jhs(i,9)),l=6+16*jhs(i,10);g.beginPath();g.moveTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr);g.lineTo(x+Math.cos(an+.1)*(rr+l),y+Math.sin(an+.1)*(rr+l));g.stroke();}}
function drawShrine(g,x,base,s){
 g.fillStyle='#07090c';g.beginPath();g.ellipse(x,base,s*.75,s*.07,0,0,7);g.fill();
 const pw=s*.055,ph=s*.5,px=s*.3;g.fillStyle='#ff4b1f';g.shadowColor='#ff6a2a';g.shadowBlur=14;g.fillRect(x-px-pw/2,base-ph,pw,ph);g.fillRect(x+px-pw/2,base-ph,pw,ph);g.shadowBlur=0;
 g.fillStyle='#030304';g.fillRect(x-px,base-ph,px*2,ph);
 g.strokeStyle='#e9f2ff';g.lineWidth=Math.max(2,s*.025);g.lineCap='round';g.beginPath();g.arc(x,base-ph*.62,px*.72,Math.PI*1.1,Math.PI*1.9);g.stroke();g.beginPath();g.arc(x,base-ph*.18,px*.72,Math.PI*.1,Math.PI*.9);g.stroke();
 for(let i=-3;i<=3;i++){const fx0=x+i*px*.22;g.beginPath();g.moveTo(fx0,base-ph*.58);g.lineTo(fx0+px*.04,base-ph*.46);g.stroke();g.beginPath();g.moveTo(fx0,base-ph*.22);g.lineTo(fx0+px*.04,base-ph*.34);g.stroke();}
 const roof=(cy,w,h,c1,c2)=>{g.beginPath();g.moveTo(x-w,cy+h*.6);g.quadraticCurveTo(x-w*.6,cy+h*.45,x,cy-h*.5);g.quadraticCurveTo(x+w*.6,cy+h*.45,x+w,cy+h*.6);g.lineTo(x+w*.9,cy+h);g.lineTo(x-w*.9,cy+h);g.closePath();g.fillStyle=c1;g.fill();g.lineWidth=Math.max(2,s*.014);g.strokeStyle=c2;g.stroke();};
 g.shadowColor='#ff7a1a';g.shadowBlur=18;roof(base-ph-s*.05,px*1.55,s*.13,'#3a1c10','#ff8a2a');g.shadowBlur=0;g.fillStyle='rgba(255,140,40,.85)';g.fillRect(x-px*1.4,base-ph+s*.01,px*2.8,s*.035);
 g.shadowColor='#ff7a1a';g.shadowBlur=12;roof(base-ph-s*.2,px*1.1,s*.12,'#2a1a14','#ff9a3a');g.shadowBlur=0;
 g.fillStyle='#bfe8ff';g.shadowColor='#7fd0ff';g.shadowBlur=14;g.beginPath();g.arc(x,base-ph-s*.2,s*.035,0,7);g.fill();g.shadowBlur=0;
 g.fillStyle='#b9c4e0';g.strokeStyle='#26304a';g.lineWidth=2;for(const sx of [-1,1])for(const k of [0,1]){const bx=x+sx*px*(.5+.38*k),by=base-ph-s*.24;g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo(bx+sx*s*(.1+.03*k),by-s*.18,bx+sx*s*(.02+.1*k),by-s*(.4-.05*k));g.quadraticCurveTo(bx+sx*s*.02,by-s*.2,bx-sx*s*.03,by);g.closePath();g.fill();g.stroke();}}
function bgShrine(g,D){const R=D.vr,x=D.vx,hy=D.vy,tt=T();   /* Malevolent Shrine: veined red sky, the fanged shrine and its reflection on a blue tiled floor */
 const sky=g.createLinearGradient(0,hy-R*1.6,0,hy);sky.addColorStop(0,'#050000');sky.addColorStop(.7,'#1c0000');sky.addColorStop(1,'#3a0505');g.fillStyle=sky;g.fillRect(x-R*2.4,hy-R*2.4,R*4.8,R*2.4);
 g.lineCap='round';g.lineJoin='round';for(let i=0;i<16;i++){g.beginPath();let px=x-R*1.6+jhs(i,1)*R*3.2,py=hy-R*(.15+jhs(i,2)*1.3);g.moveTo(px,py);for(let s=0;s<9;s++){px+=(jhs(i*9+s,3)-.35)*R*.28;py+=(jhs(i*9+s,4)-.5)*R*.16;g.lineTo(px,py);}g.strokeStyle='rgba(200,20,20,'+(.35+.25*Math.sin(tt*1.5+i))+')';g.lineWidth=1.5+jhs(i,5)*2;g.shadowColor='#ff2a2a';g.shadowBlur=10;g.stroke();}g.shadowBlur=0;
 const fog=g.createLinearGradient(0,hy-R*.25,0,hy+R*.05);fog.addColorStop(0,'rgba(255,60,40,0)');fog.addColorStop(1,'rgba(255,120,110,.35)');g.fillStyle=fog;g.fillRect(x-R*2.4,hy-R*.25,R*4.8,R*.3);
 const fl=g.createLinearGradient(0,hy,0,hy+R*1.6);fl.addColorStop(0,'#0b2a3a');fl.addColorStop(1,'#041118');g.fillStyle=fl;g.fillRect(x-R*2.4,hy,R*4.8,R*2.4);
 g.strokeStyle='rgba(60,150,190,.35)';g.lineWidth=1.5;for(let i=-9;i<=9;i++){g.beginPath();g.moveTo(x+i*R*.12,hy);g.lineTo(x+i*R*.5,hy+R*1.8);g.stroke();}for(let j=1;j<8;j++){const yy=hy+R*(j*j*.03+.02);g.beginPath();g.moveTo(x-R*2.4,yy);g.lineTo(x+R*2.4,yy);g.stroke();}
 for(const sx of [-1,1]){const px=x+sx*R*.72,pg=g.createLinearGradient(px-R*.06,0,px+R*.06,0);pg.addColorStop(0,'#0a3a66');pg.addColorStop(.5,'#35b4ff');pg.addColorStop(1,'#0a3a66');g.fillStyle=pg;g.shadowColor='#35b4ff';g.shadowBlur=20;g.fillRect(px-R*.06,hy-R*.55,R*.12,R*1.4);g.shadowBlur=0;}
 g.save();g.translate(0,hy*2);g.scale(1,-1);g.globalAlpha=.55;drawShrine(g,x,hy,R*.9);g.restore();g.fillStyle='rgba(10,70,90,.35)';g.fillRect(x-R*1.3,hy,R*2.6,R*1.2);
 drawShrine(g,x,hy,R*.9);
 const now=T();g.lineCap='round';for(const s of D.sl){const a=(now-s.t)/.35;if(a>=1||a<0)continue;g.globalAlpha=1-a;g.strokeStyle=s.c;g.shadowColor='#ff2a2a';g.shadowBlur=10;g.lineWidth=s.w;g.beginPath();g.moveTo(s.x1,s.y1);g.lineTo(s.x2,s.y2);g.stroke();}g.globalAlpha=1;g.shadowBlur=0;}
function bgStar(g,D){const R=D.vr*1.7,x=D.vx,y=D.vy,Z=D.kz||{t0:T(),Ta:1,Tr:2},el=T()-Z.t0,ab=cl((el-.45)/Math.max(.1,Z.Ta-.45),0,1),pw=el<Z.Tr?ab:1,fl=Z.roar&&T()-Z.roar<.5?1-(T()-Z.roar)/.5:0;   /* Starfall: a dark red sky, radial light rays and spiral energy */
 const bg=g.createRadialGradient(x,y,10,x,y,R*.9);bg.addColorStop(0,'rgb('+((60+70*pw)|0)+',8,16)');bg.addColorStop(1,'#12000a');g.fillStyle=bg;g.fillRect(x-R*1.5,y-R*1.5,R*3,R*3);
 g.save();g.translate(x,y);g.globalCompositeOperation='lighter';for(let i=0;i<22;i++){const a=i*6.2832/22+el*.18,w=.045+.03*Math.sin(i*2.1+el*3);g.globalAlpha=(.05+.07*pw+.22*fl)*(i%2?.7:1);g.fillStyle='#ffd0c8';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a-w)*R,Math.sin(a-w)*R);g.lineTo(Math.cos(a+w)*R,Math.sin(a+w)*R);g.closePath();g.fill();}
 if(el<Z.Tr){g.lineCap='round';for(let arm=0;arm<4;arm++){g.globalAlpha=.32*Math.min(1,ab*3);g.strokeStyle='#85a2fd';g.lineWidth=3;g.beginPath();for(let q=0;q<=60;q++){const u=q/60,r=(1-u)*R*.5*(1-ab*.35)+14,a=arm*1.5708+el*3.4+u*5.5;g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.stroke();}}
 if(fl>0){g.globalAlpha=fl*.4;g.fillStyle='#fff';g.beginPath();g.arc(0,0,R*.25*(1.2-fl),0,7);g.fill();}g.restore();}
E.domBg=g=>{const D=E.dom;if(!D)return;g.save();g.beginPath();g.arc(D.cx,D.cy,D.ph==='expand'?D.R:D.Rmax,0,7);g.clip();
 if(D.ph==='expand'){g.fillStyle='#000';g.fillRect(D.cx-D.Rmax,D.cy-D.Rmax,D.Rmax*2,D.Rmax*2);}else(D.kind==='gojo'?bgVoid:D.kind==='kaizo'?bgStar:D.kind==='plasma'?bgPlasma:D.kind==='jevil'?(g=>E.bgJev(g,D)):D.kind==='gms'?(g=>{g.fillStyle='#000';g.fillRect(D.cx-D.Rmax,D.cy-D.Rmax,D.Rmax*2,D.Rmax*2);}):D.kind==='asriel'?(g=>{g.fillStyle='#06000e';g.fillRect(D.cx-D.Rmax,D.cy-D.Rmax,D.Rmax*2,D.Rmax*2);}):bgShrine)(g,D);g.restore();};   /* drawn under the fighters, so everyone inside stays above the black circle */
E.domMask=g=>{const D=E.dom;if(!D||D.ph==='done')return;const col=D.kind==='gojo'?'#9a6bff':D.kind==='kaizo'?'#85a2fd':D.kind==='asriel'?'#c9a8ff':D.kind==='plasma'?'#33B6E9':D.kind==='jevil'?'#B5E61D':D.kind==='gms'?'#ffffff':'#ff3b3b',r=D.ph==='expand'?D.R:D.Rmax,u=D.ph==='expand'?cl(D.R/D.Rmax,0,1):1;g.save();
 g.fillStyle='rgba(0,0,0,'+(.94*u)+')';g.beginPath();g.rect(AR.x-30,AR.y-30,AR.w+60,AR.h+60);g.arc(D.cx,D.cy,Math.max(1,r),0,7);g.fill('evenodd');   /* everything outside fades to black */
 {g.lineWidth=D.ph==='expand'?3:4;g.strokeStyle=col;g.shadowColor=col;g.shadowBlur=18;g.beginPath();g.arc(D.cx,D.cy,Math.max(1,r),0,7);g.stroke();}g.restore();};
const _nn=E.nextName;E.nextName=f=>f.domActive?(f.id==='kaizo'?'STARFALL':'DOMAIN EXPANSION'):_nn(f);
/* ---- shared slash / flash visuals ---- */
function crescent(g,x,y,ang,len,wid,col,glow){g.save();g.translate(x,y);g.rotate(ang);g.beginPath();g.moveTo(-len/2,0);g.quadraticCurveTo(0,-wid,len/2,0);g.quadraticCurveTo(0,-wid*.38,-len/2,0);g.closePath();g.fillStyle=col;g.shadowColor=glow;g.shadowBlur=16;g.fill();g.restore();}
function sFlash(col,a0){fx({k:'flash',dur:.35,draw:(g,k)=>{g.save();g.globalAlpha=(a0||.4)*(1-k);g.fillStyle=col;g.fillRect(AR.x,AR.y,AR.w,AR.h);g.restore();}});}
/* ---- Gojo attacks ---- */
function blueDraw(g,h,o){const tt=T(),orb=o.orb,fade=Math.min(1,h.life*3,(T()-h.t0)*6);g.save();g.globalAlpha=fade;
 g.strokeStyle='rgba(120,180,255,.5)';g.lineWidth=2;for(let i=0;i<14;i++){const an=jhs(i,1)*6.283+tt*.8,p=((tt*.9+jhs(i,2))%1),rad=o.R*(1-p);g.beginPath();g.moveTo(h.x+Math.cos(an)*rad,h.y+Math.sin(an)*rad);g.lineTo(h.x+Math.cos(an+.25)*(rad-o.R*.12),h.y+Math.sin(an+.25)*(rad-o.R*.12));g.stroke();}
 g.strokeStyle='rgba(120,180,255,.25)';g.lineWidth=3;g.beginPath();g.arc(h.x,h.y,o.R,0,7);g.stroke();
 const gr=g.createRadialGradient(h.x,h.y,orb*.1,h.x,h.y,orb);gr.addColorStop(0,'#eaf4ff');gr.addColorStop(.35,'#6fb0ff');gr.addColorStop(1,'rgba(30,80,255,.85)');g.shadowColor='#3b8cff';g.shadowBlur=26;g.fillStyle=gr;g.beginPath();g.arc(h.x,h.y,orb,0,7);g.fill();
 g.shadowBlur=0;g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.arc(h.x,h.y,orb*(.45+.18*i),tt*(2+i)+i,tt*(2+i)+i+2.2);g.stroke();}g.restore();}
function blueOrb(f,x,y,o){addH({k:'blue',src:f,x,y,vx:0,vy:0,r:0,life:o.dur,nt:0,ang:o.ang||0,
 upd:(h,dt)=>{if(o.mov){const t0=eN(f);if(t0){let da=Math.atan2(t0.y-h.y,t0.x-h.x)-h.ang;da=Math.atan2(Math.sin(da),Math.cos(da));h.ang+=cl(da,-2*dt,2*dt);}h.x+=Math.cos(h.ang)*o.sp*dt;h.y+=Math.sin(h.ang)*o.sp*dt;
   if(h.x<AR.x+o.orb){h.x=AR.x+o.orb;h.ang=Math.PI-h.ang;}if(h.x>AR.x+AR.w-o.orb){h.x=AR.x+AR.w-o.orb;h.ang=Math.PI-h.ang;}if(h.y<AR.y+o.orb){h.y=AR.y+o.orb;h.ang=-h.ang;}if(h.y>AR.y+AR.h-o.orb){h.y=AR.y+AR.h-o.orb;h.ang=-h.ang;}{const n=E.voidPush(h,o.orb);if(n){const ux=Math.cos(h.ang),uy=Math.sin(h.ang),vn=ux*n[0]+uy*n[1];if(vn<0)h.ang=Math.atan2(uy-2*vn*n[1],ux-2*vn*n[0]);}}}
  for(const e of foes(f)){if(e.kb||e.domHold)continue;const dx=h.x-e.x,dy=h.y-e.y,d=Math.hypot(dx,dy)||1;if(d<o.R){const k=1-d/o.R,m=o.pull*k*dt;e.x=cl(e.x+dx/d*m,AR.x+e.r,AR.x+AR.w-e.r);e.y=cl(e.y+dy/d*m,AR.y+e.r,AR.y+AR.h-e.r);{const q=E.fit(e.x,e.y,e.r);e.x=q[0];e.y=q[1];}}}
  for(const q of H){if(q===h||q.life<=0||q.upd||q.vx===undefined||!q.src||q.src.tm===f.tm)continue;const dx=h.x-q.x,dy=h.y-q.y,d=Math.hypot(dx,dy)||1;if(d<o.R){q.vx+=dx/d*o.pull*dt*3;q.vy+=dy/d*o.pull*dt*3;}}
  h.nt-=dt;if(h.nt<=0){h.nt=o.tick;for(const e of foes(f))if(Math.hypot(e.x-h.x,e.y-h.y)<o.orb+e.r)dmg(f,e,o.dm,{noifr:1,snd:1});}},
 draw:(g,h)=>blueDraw(g,h,o)});}
function gBlue(f){const G=ST.gojo,e=eN(f);if(!e)return;castAt(f,Math.atan2(e.y-f.y,e.x-f.x),'#3b8cff',.6);const [px,py]=jIn(e.x,e.y,40);
 schedF(f,.4,()=>blueOrb(f,px,py,{dur:G.blDur,R:G.blR,pull:G.blPull,orb:G.blOrb,dm:G.blDmg,tick:G.blTick,mov:false}));}
function gBlueMax(f){const G=ST.gojo,e=eN(f);if(!e)return;const a=Math.atan2(e.y-f.y,e.x-f.x);castAt(f,a,'#3b8cff',.8);
 schedF(f,.6,()=>blueOrb(f,f.x+Math.cos(a)*(f.r+G.bmOrb),f.y+Math.sin(a)*(f.r+G.bmOrb),{dur:G.bmDur,R:G.bmR,pull:G.bmPull,orb:G.bmOrb,dm:G.bmDmg,tick:.2,mov:true,sp:G.bmSp,ang:a}));}
function gRed(f){const G=ST.gojo,e=eN(f);if(!e)return;castAt(f,Math.atan2(e.y-f.y,e.x-f.x),'#ff3b3b',.5);
 schedF(f,.35,()=>{const e2=eN(f);if(!e2)return;const a2=Math.atan2(e2.y-f.y,e2.x-f.x);f.sa=a2;(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.zap());
  addH({k:'red',src:f,x:f.x+Math.cos(a2)*f.r*1.2,y:f.y+Math.sin(a2)*f.r*1.2,vx:Math.cos(a2)*G.rdSp,vy:Math.sin(a2)*G.rdSp,r:16,dmg:G.rdDmg,life:1.6,die:1,o:{noifr:1,snd:1},
   hit:(h,e3)=>{ring(h.x,h.y,G.rdExpR,'#ff3b3b',.4);ring(h.x,h.y,G.rdExpR*.6,'#fff',.3);spr('spark',h.x,h.y,2.8);burst(h.x,h.y,30,['#ff3b3b','#fff','#ff9a6a'],560,5,0,.6);sh(12);(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.thud(1));sFlash('#ff3b3b',.18);
    const m=Math.hypot(h.vx,h.vy)||1;
    if(!e3.dead&&(!e3.minion||e3.id==='tball')&&!(e3.id==='sans'&&h.ok===false)){e3.kb={n:G.rdWalls,v:1500,src:f,wd:G.rdWd};e3.tw=null;e3.vx=h.vx/m*1500;e3.vy=h.vy/m*1500;}   /* blasted back through several walls */
    for(const o2 of foes(f)){if(o2===e3||o2.dead||(o2.minion&&o2.id!=='tball')||o2.kb)continue;const dx=o2.x-h.x,dy=o2.y-h.y,d=Math.hypot(dx,dy);if(d<G.rdExpR+o2.r){const dd=d||1;o2.kb={n:G.rdWalls,v:1400,src:f,wd:G.rdExpWd};o2.tw=null;o2.vx=dx/dd*1400;o2.vy=dy/dd*1400;}}},   /* the explosion bounces nearby enemies, with far weaker wall damage */
   draw:(g,h)=>{g.save();g.shadowColor='#ff3b3b';g.shadowBlur=22;g.fillStyle='#ff4d3d';g.beginPath();g.arc(h.x,h.y,16,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(h.x,h.y,7,0,7);g.fill();const m=Math.hypot(h.vx,h.vy)||1;g.strokeStyle='rgba(255,80,60,.6)';g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(h.x,h.y);g.lineTo(h.x-h.vx/m*60,h.y-h.vy/m*60);g.stroke();g.restore();}});});}
function purpleDraw(g,x,y,r,tt,vx,vy){g.save();const m=Math.hypot(vx,vy)||1;g.lineCap='round';g.strokeStyle='rgba(179,107,255,.35)';g.lineWidth=r*1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x-vx/m*r*3.4,y-vy/m*r*3.4);g.stroke();
 const gr=g.createRadialGradient(x,y,r*.1,x,y,r);gr.addColorStop(0,'#fff');gr.addColorStop(.35,'#d3a8ff');gr.addColorStop(1,'rgba(120,40,255,.9)');g.shadowColor='#b36bff';g.shadowBlur=36;g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();
 g.shadowBlur=0;g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.arc(x,y,r*(.5+.18*i),tt*(3+i)+i,tt*(3+i)+i+2.4);g.stroke();}g.restore();}
const orbPair=(g,f,k,big)=>{const fa=f.sa,d=f.r+(big?40:34),cx0=f.x+Math.cos(fa)*d,cy0=f.y+Math.sin(fa)*d,sep=(1-k)*(big?90:60),px=-Math.sin(fa),py=Math.cos(fa),r0=big?20:14;g.save();g.shadowBlur=22;
 g.shadowColor='#3b8cff';g.fillStyle='#4a9bff';g.beginPath();g.arc(cx0+px*sep,cy0+py*sep,r0,0,7);g.fill();g.shadowColor='#ff3b3b';g.fillStyle='#ff4d3d';g.beginPath();g.arc(cx0-px*sep,cy0-py*sep,r0,0,7);g.fill();
 if(k>.82){g.shadowColor='#b36bff';g.fillStyle='#c493ff';g.beginPath();g.arc(cx0,cy0,r0*.7+r0*2.2*(k-.82)/.18,0,7);g.fill();}g.restore();};
function gPurple(f){const G=ST.gojo,e=eN(f);if(!e)return;const a=Math.atan2(e.y-f.y,e.x-f.x);castAt(f,a,'#b36bff',G.pCh+.3);
 fx({k:'pmerge',dur:G.pCh,draw:(g,k)=>orbPair(g,f,k,false)});
 schedF(f,G.pCh,()=>{const e2=eN(f),a2=e2?Math.atan2(e2.y-f.y,e2.x-f.x):a;f.sa=a2;(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.slash(2));(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.thud(1));sh(16);sFlash('#b36bff',.18);
  addH({k:'porb',src:f,x:f.x+Math.cos(a2)*(f.r+G.pOrb*.6),y:f.y+Math.sin(a2)*(f.r+G.pOrb*.6),vx:Math.cos(a2)*G.pSp,vy:Math.sin(a2)*G.pSp,r:0,life:3,
   upd:(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;for(const q of foes(f)){if(h.grp.has(q))continue;if(Math.hypot(q.x-h.x,q.y-h.y)<G.pOrb+q.r){h.grp.add(q);dmg(f,q,G.pDmg,{noifr:1,snd:1});burst(q.x,q.y,18,['#b36bff','#fff'],520,5,0,.5);sh(9);}}
    for(const q of H){if(q===h||q.life<=0||(q.src&&q.src.tm===f.tm))continue;if(Math.hypot(q.x-h.x,q.y-h.y)<G.pOrb+20)q.life=0;}   /* erases projectiles in its path */
    if(h.x<AR.x-150||h.x>AR.x+AR.w+150||h.y<AR.y-150||h.y>AR.y+AR.h+150)h.life=0;},
   draw:(g,h)=>purpleDraw(g,h.x,h.y,G.pOrb,T(),h.vx,h.vy)});});}   /* a large orb shot out at high speed */
function beamHit(f,a,w,dm){const x1=f.x,y1=f.y,x2=x1+Math.cos(a)*RAY,y2=y1+Math.sin(a)*RAY;
 for(const e of foes(f))if(segd(e.x,e.y,x1,y1,x2,y2)<w+e.r*.6)dmg(f,e,dm,{noifr:1,snd:1});
 for(const q of H){if(q.life<=0||(q.src&&q.src.tm===f.tm))continue;if(segd(q.x,q.y,x1,y1,x2,y2)<w+24)q.life=0;}return[x1,y1,x2,y2];}
function purpleBeam(f,a,w,dm){const [x1,y1,x2,y2]=beamHit(f,a,w,dm);sh(18);(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.thud(1));(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.slash(2));
 fx({k:'pbeam',dur:.7,draw:(g,k)=>{const wd=w*(k<.15?k/.15:1-(k-.15)/.85*.9);g.save();g.lineCap='round';g.shadowColor='#b36bff';g.shadowBlur=30;g.strokeStyle='rgba(179,107,255,.55)';g.lineWidth=wd*2;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle='#e0c4ff';g.lineWidth=wd*1.1;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle='#fff';g.lineWidth=wd*.45;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.restore();}});
 burst(x1+Math.cos(a)*40,y1+Math.sin(a)*40,30,['#b36bff','#fff'],700,5,0,.6,a);}
function gPurple2(f){const G=ST.gojo,e=eN(f);if(!e)return;
 const fx0=e.x<AR.x+AR.w/2?AR.x+AR.w-60:AR.x+60,fy0=e.y<AR.y+AR.h/2?AR.y+AR.h-60:AR.y+60;jump(f,fx0,fy0,'#b36bff',12);
 const a=Math.atan2(e.y-fy0,e.x-fx0);castAt(f,a,'#b36bff',G.p2Ch+.4);const words=['NINE ROPES','POLARIZED LIGHT','CROW AND DECLARATION','BETWEEN FRONT AND BACK'];
 fx({k:'chant',dur:G.p2Ch,draw:(g,k)=>{E.txt(words[Math.min(3,(k*4)|0)],f.x,f.y-f.r-26,9,'#e0c4ff','center','#000');orbPair(g,f,k,true);}});
 schedF(f,G.p2Ch,()=>{const e2=eN(f),a2=e2?Math.atan2(e2.y-f.y,e2.x-f.x):a;f.sa=a2;purpleBeam(f,a2,G.p2W,G.p2Dmg);});}
function gMaxRed(f){const G=ST.gojo,e=eN(f);if(!e)return;const a=Math.atan2(e.y-f.y,e.x-f.x);castAt(f,a,'#ff3b3b',G.mrCh+.3);
 fx({k:'mrcharge',dur:G.mrCh,draw:(g,k)=>{const d=f.r+34,x=f.x+Math.cos(f.sa)*d,y=f.y+Math.sin(f.sa)*d;g.save();g.shadowColor='#ff3b3b';g.shadowBlur=24;g.fillStyle='#ff4d3d';g.beginPath();g.arc(x,y,8+16*k,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y,3+6*k,0,7);g.fill();g.restore();}});
 schedF(f,G.mrCh,()=>{const e2=eN(f),a2=e2?Math.atan2(e2.y-f.y,e2.x-f.x):a;f.sa=a2;const [x1,y1,x2,y2]=beamHit(f,a2,G.mrW,G.mrDmg);sh(14);(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.thud(1));(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.slash(1.8));sFlash('#ff3b3b',.14);const len=Math.min(RAY,1400);
  fx({k:'mrbeam',dur:.8,draw:(g,k)=>{const wd=G.mrW*(k<.1?k/.1:1-(k-.1)/.9*.85);g.save();g.lineCap='round';g.shadowColor='#ff3b3b';g.shadowBlur=26;g.strokeStyle='rgba(255,70,50,.5)';g.lineWidth=wd*1.6;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle='#ffd0c8';g.lineWidth=wd*.7;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle='#fff';g.lineWidth=wd*.25;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
   g.shadowBlur=0;for(let i=0;i<7;i++){const u=((k*1.6+i/7)%1),p=u*len,cx0=x1+Math.cos(a2)*p,cy0=y1+Math.sin(a2)*p;g.save();g.translate(cx0,cy0);g.rotate(a2);g.strokeStyle='rgba(255,90,70,'+(.45*(1-u))+')';g.fillStyle='rgba(255,90,70,'+(.1*(1-u))+')';g.lineWidth=3;g.beginPath();g.ellipse(0,0,G.mrW*.35,G.mrW*(2.6+1.8*u),0,0,7);g.fill();g.stroke();g.restore();}   /* cosmetic perpendicular energy rings */
   g.restore();}});
  burst(x1+Math.cos(a2)*40,y1+Math.sin(a2)*40,24,['#ff3b3b','#fff'],700,4,0,.6,a2);});}
function gTp(f){const G=ST.gojo;let prev=null;for(let i=0;i<G.tpN;i++)schedF(f,i*G.tpInt,()=>{const e=eN(f);if(!e)return;const an=pickAround(prev);prev=an;const [px,py]=jIn(e.x+Math.cos(an)*(e.r+f.r+8),e.y+Math.sin(an)*(e.r+f.r+8),f.r);jump(f,px,py,'#9fd0ff',10);const a=Math.atan2(e.y-py,e.x-px);castAt(f,a,'#fff',.2);
 spr('punch',e.x,e.y,2.2,a);spr('spark',e.x,e.y,1.4);burst(e.x,e.y,10,['#fff','#9fd0ff'],360,4,0,.4,a);sh(4);(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.thud());(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.slash(.8));dmg(f,e,G.tpDmg,{noifr:1,snd:1});e.vx+=Math.cos(a)*120;e.vy+=Math.sin(a)*120;});}
/* ---- Sukuna attacks ---- */
function sDismantle(f){const S=ST.sukuna;for(let i=0;i<S.dsN;i++)schedF(f,i*.14,()=>{const e=eN(f);if(!e)return;const a=Math.atan2(e.y-f.y,e.x-f.x)+(rnd()-.5)*.55;castAt(f,a,'#ffd3da',.2);(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.slash(.8));sh(3);burst(f.x+Math.cos(a)*f.r,f.y+Math.sin(a)*f.r,6,['#fff','#ff5a4a'],380,3,0,.3,a);
 addH({k:'dis',src:f,x:f.x+Math.cos(a)*f.r,y:f.y+Math.sin(a)*f.r,vx:Math.cos(a)*S.dsSp,vy:Math.sin(a)*S.dsSp,r:38,dmg:S.dsDmg,life:1.3,o:{noifr:1,snd:1},ang:a,
  draw:(g,h)=>{const a2=h.ang;g.save();for(let k=3;k>=1;k--){g.globalAlpha=.22/k;crescent(g,h.x-Math.cos(a2)*k*30,h.y-Math.sin(a2)*k*30,a2+Math.PI/2,130-k*14,38-k*7,'#ffdada','#ff3b3b');}
   g.globalAlpha=.95;crescent(g,h.x,h.y,a2+Math.PI/2,140,44,'#fff5f4','#ff3b3b');g.globalAlpha=.55;crescent(g,h.x,h.y,a2+Math.PI/2,112,26,'#ff9a90','#ff3b3b');g.restore();}});});}   /* symmetric, red-tinted slash waves */
function sCleave(f){const S=ST.sukuna;for(let i=0;i<S.clN;i++)schedF(f,i*.17,()=>{const e=eN(f);if(!e)return;
 if(Math.hypot(e.x-f.x,e.y-f.y)>f.r+e.r+40){const a0=Math.atan2(f.y-e.y,f.x-e.x),[px,py]=jIn(e.x+Math.cos(a0)*(e.r+f.r+10),e.y+Math.sin(a0)*(e.r+f.r+10),f.r);jump(f,px,py,'#ffb0bc',8);}
 castAt(f,Math.atan2(e.y-f.y,e.x-f.x),'#ff5a4a',.15);const ang=rnd()*6.283,len=e.r*6.5,wid=e.r*1.5;
 fx({k:'cleave',dur:.3,draw:(g,k)=>{const sc=.55+.45*Math.min(1,k*4);g.save();g.globalAlpha=1-k*k;crescent(g,e.x,e.y,ang,len*sc,wid*sc,'#fff','#ff3b3b');g.restore();}});   /* a long crescent slash, not a line */
 ring(e.x,e.y,70,'#ff5a4a',.25);burst(e.x,e.y,14,['#fff','#ff5a4a'],420,4,0,.4,ang);(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.slash(.9));sh(6);dmg(f,e,S.clDmg+S.clPct*e.mx,{noifr:1,snd:1});});}   /* adaptive: tougher targets take more */
function sSpider(f){const S=ST.sukuna;castAt(f,Math.PI/2,'#ff5a4a',.9);const LY=4,sp=S.swR/3,Rmax=sp*LY;
 schedF(f,.3,()=>{const rot=rnd()*6.283;(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.thud(1));sh(16);sFlash('#ff3b2b',.16);ring(f.x,f.y,Rmax*.5,'#ff5a4a',.4);
  addH({k:'web',src:f,x:f.x,y:f.y,vx:0,vy:0,r:0,life:1.7,rad:0,rot,
   upd:(h,dt)=>{h.rad=Math.min(Rmax,h.rad+Rmax/.55*dt);const rays=S.swL;
    for(const e of foes(f)){if(h.grp.has(e)||e.hid)continue;let hit=false;for(let i=0;i<rays&&!hit;i++){const an=h.rot+i*6.2832/rays;if(segd(e.x,e.y,h.x,h.y,h.x+Math.cos(an)*h.rad,h.y+Math.sin(an)*h.rad)<S.swW+e.r*.5)hit=true;}
     if(!hit){const d=Math.hypot(e.x-h.x,e.y-h.y);for(let k=1;k<=LY&&!hit;k++){const rr=sp*k;if(rr<=h.rad&&Math.abs(d-rr)<S.swW+e.r*.5)hit=true;}}
     if(hit){h.grp.add(e);dmg(f,e,S.swDmg,{noifr:1,snd:1});spr('rock',e.x,e.y,1.8);burst(e.x,e.y,16,['#8a8a9a','#fff','#ff5a4a'],460,5,500,.7);sh(6);}}
    if(rnd()<dt*40){const an=rnd()*6.283,d=rnd()*h.rad;burst(h.x+Math.cos(an)*d,h.y+Math.sin(an)*d,4,['#6b6b78','#3a3a44','#ff5a4a'],420,6,700,.9);}},
   draw:(g,h)=>{const al=Math.min(1,h.life*2.2);g.save();g.lineCap='round';g.shadowColor='#ff3b2b';g.shadowBlur=10;
    for(let i=0;i<S.swL;i++){const an=h.rot+i*6.2832/S.swL,ex=h.x+Math.cos(an)*h.rad,ey=h.y+Math.sin(an)*h.rad,gr=g.createLinearGradient(h.x,h.y,ex,ey);gr.addColorStop(0,'rgba(255,255,255,'+al+')');gr.addColorStop(1,'rgba(255,255,255,'+(al*.2)+')');g.strokeStyle=gr;g.lineWidth=3;g.beginPath();g.moveTo(h.x,h.y);g.lineTo(ex,ey);g.stroke();}
    for(let k=1;k<=LY;k++){const rr=sp*k;if(rr<=h.rad){g.globalAlpha=al*Math.max(.15,1-.24*(k-1));g.strokeStyle='#ff6a5a';g.lineWidth=Math.max(1.2,3-.4*k);g.beginPath();g.arc(h.x,h.y,rr,0,7);g.stroke();}}g.restore();}});});}   /* outer layers fade, one layer more range */
function sPillar(f,x,y){const S=ST.sukuna;blast(f,x,y,S.dfR,S.dfDmg,{noifr:1,snd:1});(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.thud(1));sh(26);sFlash('#ff8a2a',.3);ring(x,y,S.dfR*1.4,'#ff8a2a',.5);ring(x,y,S.dfR*.8,'#fff',.35);burst(x,y,70,['#ff6a1a','#ffd27a','#fff','#3a3a3a'],800,7,-200,1.3);
 fx({k:'pillar',dur:1.5,draw:(g,k)=>{const hgt=630*Math.min(1,k*4),w=S.dfR*(.6+.5*k),al=1-Math.max(0,(k-.45)/.55);g.save();g.globalAlpha=al;const gr=g.createLinearGradient(0,y,0,y-hgt);gr.addColorStop(0,'#fff3c0');gr.addColorStop(.35,'#ff9a2a');gr.addColorStop(.75,'#c8300a');gr.addColorStop(1,'rgba(60,40,40,.6)');g.fillStyle=gr;g.shadowColor='#ff7a1a';g.shadowBlur=30;g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x-w*.5,y-hgt*.5,x-w*.3,y-hgt);g.lineTo(x+w*.3,y-hgt);g.quadraticCurveTo(x+w*.5,y-hgt*.5,x+w,y);g.closePath();g.fill();g.restore();}});
 addH({k:'burn',src:f,x,y,vx:0,vy:0,r:0,life:S.dfBurnT,nt:0,upd:(h,dt)=>{h.nt-=dt;if(h.nt<=0){h.nt=.3;for(const e of foes(f))if(Math.hypot(e.x-x,e.y-y)<S.dfR*.7+e.r){dmg(f,e,S.dfBurn,{noifr:1,snd:1});if(e.pl)E.soulTint(e,'#ff8a1a');}}if(rnd()<dt*60)burst(x+(rnd()-.5)*S.dfR*1.4,y+(rnd()-.5)*S.dfR*.8,1,['#ff6a1a','#ffd27a'],140,6,-300,.7);},
  draw:(g,h)=>{g.save();g.globalAlpha=Math.min(1,h.life)*.35;g.fillStyle='#ff5a1a';g.beginPath();g.ellipse(x,y,S.dfR*.8,S.dfR*.45,0,0,7);g.fill();g.restore();}});}
function sDivine(f){const S=ST.sukuna,e=eN(f);if(!e)return;const a=Math.atan2(e.y-f.y,e.x-f.x);castAt(f,a,'#ff8a2a',S.dfCh+.1);
 fx({k:'bow',dur:S.dfCh,draw:(g,k)=>{const fa=f.sa,x=f.x+Math.cos(fa)*(f.r+8),y=f.y+Math.sin(fa)*(f.r+8);g.save();g.translate(x,y);g.rotate(fa);g.scale(1.5,1.5);g.shadowColor='#ff7a1a';g.shadowBlur=22;g.strokeStyle='#ffb347';g.lineWidth=4;g.beginPath();g.arc(-10,0,20+10*k,-1.2,1.2);g.stroke();
   g.strokeStyle='#ffd27a';g.lineWidth=3;g.beginPath();g.moveTo(-10-18*k,0);g.lineTo(22+34*k,0);g.stroke();g.fillStyle='#ff6a1a';g.beginPath();g.moveTo(22+34*k,0);g.lineTo(10+34*k,-8);g.lineTo(10+34*k,8);g.fill();g.restore();
   if(rnd()<.5)burst(x+Math.cos(fa)*30,y+Math.sin(fa)*30,2,['#ff6a1a','#ffd27a'],140,4,-200,.4);}});
 schedF(f,S.dfCh,()=>{const e2=eN(f),a2=e2?Math.atan2(e2.y-f.y,e2.x-f.x):a;f.sa=a2;(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.slash(1.5));sh(8);
  addH({k:'arrow',src:f,x:f.x+Math.cos(a2)*(f.r+20),y:f.y+Math.sin(a2)*(f.r+20),vx:Math.cos(a2)*S.dfSp,vy:Math.sin(a2)*S.dfSp,r:0,life:2,
   upd:(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;if(rnd()<dt*80)burst(h.x,h.y,1,['#ff6a1a','#ffd27a'],120,5,-200,.5);let hit=false;for(const q of foes(f))if(Math.hypot(q.x-h.x,q.y-h.y)<q.r+24){hit=true;break;}
    if(hit||h.x<AR.x||h.x>AR.x+AR.w||h.y<AR.y||h.y>AR.y+AR.h){h.life=0;sPillar(f,cl(h.x,AR.x,AR.x+AR.w),cl(h.y,AR.y,AR.y+AR.h));}},
   draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(Math.atan2(h.vy,h.vx));g.scale(1.5,1.5);g.shadowColor='#ff7a1a';g.shadowBlur=24;const gr=g.createLinearGradient(-70,0,10,0);gr.addColorStop(0,'rgba(255,80,0,0)');gr.addColorStop(1,'#ffd27a');g.fillStyle=gr;g.beginPath();g.moveTo(-70,-8);g.lineTo(6,-3);g.lineTo(18,0);g.lineTo(6,3);g.lineTo(-70,8);g.closePath();g.fill();g.restore();}});});}
function sWcs(f){const S=ST.sukuna,e=eN(f);if(!e)return;castAt(f,Math.atan2(e.y-f.y,e.x-f.x),'#fff',S.wcCh+.3);
 fx({k:'wcmark',dur:S.wcCh,draw:(g,k)=>{const t0=eN(f)||e,aa=Math.atan2(t0.y-f.y,t0.x-f.x);g.save();g.globalAlpha=.3+.6*Math.abs(Math.sin(k*20));g.strokeStyle='#ff2a2a';g.lineWidth=3;g.setLineDash([12,8]);g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x+Math.cos(aa)*RAY,f.y+Math.sin(aa)*RAY);g.stroke();g.setLineDash([]);
   const mx=t0.x,my=t0.y;g.strokeStyle='#ff2a2a';g.lineWidth=2;g.beginPath();g.arc(mx,my,t0.r+14+10*k,0,7);g.stroke();for(let i=0;i<4;i++){const an=i*1.5708+k*3;g.beginPath();g.moveTo(mx+Math.cos(an)*(t0.r+8),my+Math.sin(an)*(t0.r+8));g.lineTo(mx+Math.cos(an)*(t0.r+26),my+Math.sin(an)*(t0.r+26));g.stroke();}g.restore();}});   /* the target is marked, like a sight */
 schedF(f,S.wcCh,()=>{const t0=eN(f)||e,aa=Math.atan2(t0.y-f.y,t0.x-f.x),sx=f.x,sy=f.y,ex=sx+Math.cos(aa)*RAY,ey=sy+Math.sin(aa)*RAY,nx=-Math.sin(aa),ny=Math.cos(aa),[c0,c1]=clipRange(sx,sy,Math.cos(aa),Math.sin(aa)),d0=c0-400,d1=c1+400;
  for(const q of foes(f))if(segd(q.x,q.y,sx,sy,ex,ey)<S.wcW+q.r*.6)dmg(f,q,S.wcDmg,{sure:1,noifr:1,snd:1});   /* bypasses dodges, barriers and invulnerability */
  for(const q of H){if(q.life<=0||(q.src&&q.src.tm===f.tm))continue;if(segd(q.x,q.y,sx,sy,ex,ey)<S.wcW+16)q.life=0;}
  const pts=[];for(let u=d0;u<=d1;u+=26)pts.push(u);
  fx({k:'wcgap',dur:1.3,draw:arClip((g,k)=>{const mw=S.wcW*2.4*Math.pow(Math.sin(Math.PI*Math.min(1,k*1.15)),.7),op=1-Math.max(0,(k-.7)/.3);g.save();g.translate(sx,sy);g.rotate(aa);g.globalAlpha=op;
    g.beginPath();pts.forEach((u,i)=>{const j=(i%2?1:-1)*(3+5*jhs(i,2));i?g.lineTo(u,-mw/2+j):g.moveTo(u,-mw/2+j);});for(let i=pts.length-1;i>=0;i--){const j=(i%2?-1:1)*(3+5*jhs(i,3));g.lineTo(pts[i],mw/2+j);}g.closePath();
    g.fillStyle='#04000a';g.fill();g.lineWidth=3;g.strokeStyle='#ff2a2a';g.shadowColor='#ff2a2a';g.shadowBlur=14;g.stroke();
    g.shadowBlur=0;g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.5;for(let i=0;i<5;i++){const o=(i-2)*mw*.55;g.beginPath();g.moveTo(d0,o);g.lineTo(d1,o);g.stroke();}   /* space itself is displaced: echo lines either side of the cut */
    g.fillStyle='rgba(255,70,60,.9)';for(let i=0;i<30;i++){const u=c0+(c1-c0)*jhs(i,4),oy=(jhs(i,5)-.5)*mw*.8;g.fillRect(u,oy,3,3);}g.restore();})});
  fx({k:'wcflash',dur:.4,draw:arClip((g,k)=>{const w=Math.max(0,1-k*1.7)*S.wcW*1.6;g.save();g.translate(sx,sy);g.rotate(aa);g.lineCap='round';g.shadowColor='#fff';g.shadowBlur=26;g.strokeStyle='#fff';g.lineWidth=w+2;g.beginPath();g.moveTo(d0,0);g.lineTo(d0+(d1-d0)*Math.min(1,k*5),0);g.stroke();g.strokeStyle='#ff2a2a';g.lineWidth=w*.4;g.stroke();g.restore();})});
  for(let u=c0;u<c1;u+=90)burst(sx+Math.cos(aa)*u,sy+Math.sin(aa)*u,5,['#fff','#ff5a4a','#222'],520,5,300,.8,aa+1.57);
  sh(26);sFlash('#fff',.3);(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.slash(2));(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.thud(1));ring(sx+Math.cos(aa)*60,sy+Math.sin(aa)*60,160,'#ff2a2a',.5);});}
function sBlack(f){const S=ST.sukuna;let prev=null;for(let i=0;i<S.bfN;i++)schedF(f,i*.45,()=>{const e=eN(f);if(!e)return;const an=pickAround(prev);prev=an;const [px,py]=jIn(e.x+Math.cos(an)*(e.r+f.r+6),e.y+Math.sin(an)*(e.r+f.r+6),f.r);jump(f,px,py,'#ff5a4a',8);
 const a=Math.atan2(e.y-py,e.x-px);castAt(f,a,'#ff2a2a',.25);const dm=S.bfDmg*Math.pow(S.bfMul,i);
 sched(.08,()=>{if(e.dead)return;spr('punch',e.x,e.y,2.4+.5*i,a);spr('slam',e.x,e.y,2+.6*i);ring(e.x,e.y,90+30*i,'#ff2a2a',.35);ring(e.x,e.y,50+20*i,'#fff',.25);
  fx({k:'bflash',dur:.5,draw:(g,k)=>{g.save();g.globalAlpha=1-k;g.lineCap='round';for(let j=0;j<12;j++){const an2=jhs(j,i)*6.283,l1=20+70*k,l2=l1+40+50*jhs(j,3);g.strokeStyle=j%2?'#ff2a2a':'#1a0000';g.lineWidth=6-3*k;g.shadowColor='#ff2a2a';g.shadowBlur=16;g.beginPath();g.moveTo(e.x+Math.cos(an2)*l1,e.y+Math.sin(an2)*l1);g.lineTo(e.x+Math.cos(an2+.3)*(l1+l2)/2+8,e.y+Math.sin(an2+.3)*(l1+l2)/2-8);g.lineTo(e.x+Math.cos(an2)*l2,e.y+Math.sin(an2)*l2);g.stroke();}g.restore();}});
  sh(14+5*i);sFlash('#1a0000',.35);(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.thud(1));burst(e.x,e.y,26+12*i,['#ff2a2a','#000','#fff'],560,5,0,.6,a);dmg(f,e,dm,{noifr:1,snd:1});e.vx+=Math.cos(a)*260;e.vy+=Math.sin(a)*260;});});}   /* each Black Flash hits harder than the last */
function sLightning(f){const S=ST.sukuna;castAt(f,-1.5708,'#ffe35a',.8);
 for(let i=0;i<S.ltN;i++)schedF(f,.3+i*.25,()=>{const l=tgts(f);if(!l.length)return;const e=l[(rnd()*l.length)|0],x=cl(e.x+(rnd()-.5)*150,AR.x+30,AR.x+AR.w-30),y=cl(e.y+(rnd()-.5)*150,AR.y+30,AR.y+AR.h-30);
  fx({k:'ltwarn',dur:S.ltWarn,draw:(g,k)=>{g.save();g.globalAlpha=Math.floor(k*14)%2?.25:.75;g.strokeStyle='#ffe35a';g.lineWidth=3;g.beginPath();g.arc(x,y,S.ltR,0,7);g.stroke();g.restore();}});
  schedF(f,S.ltWarn,()=>{const mk=()=>{const pts=[[x+(rnd()-.5)*30,AR.y-20]],n=7;for(let j=1;j<n;j++)pts.push([x+(rnd()-.5)*80,AR.y-20+(y-AR.y+20)*j/n]);pts.push([x,y]);return pts;},bolts=[mk(),mk()];
   fx({k:'bolt',dur:.4,draw:(g,k)=>{g.save();g.globalAlpha=1-k;g.lineJoin='round';g.shadowColor='#ffe35a';g.shadowBlur=26;bolts.forEach((pts,bi)=>{g.strokeStyle=bi?'rgba(255,247,176,.6)':'#fff7b0';g.lineWidth=(bi?3:7)*(1-k)+2;g.beginPath();pts.forEach((p,j)=>j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();});g.restore();}});
   blast(f,x,y,S.ltR,S.ltDmg,{noifr:1,snd:1});ring(x,y,S.ltR*1.3,'#ffe35a',.35);ring(x,y,S.ltR*.7,'#fff',.25);burst(x,y,26,['#ffe35a','#fff'],560,4,300,.6);sh(12);sFlash('#fff2a0',.14);(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),E.thud(1));(E.so=OW(typeof f!=='undefined'?f:0,'gojo'),zap());});});}
const gDomNow=f=>{f.hp=Math.max(1,f.hp);f.domUsed=0;E.domFirst=f;startDomain(f);};
IMPL.gojo={blue:[gBlue,()=>1.4],blueMax:[gBlueMax,()=>1.4],red:[gRed,()=>1],purple:[gPurple,s=>s.pCh+.9],purple200:[gPurple2,s=>s.p2Ch+1.2],maxRed:[gMaxRed,s=>s.mrCh+.9],tp:[gTp,s=>s.tpN*s.tpInt+.6],domain:[gDomNow,()=>1]};
IMPL.sukuna={dismantle:[sDismantle,s=>s.dsN*.14+.8],cleave:[sCleave,s=>s.clN*.17+.7],spiderweb:[sSpider,()=>2],divine:[sDivine,s=>s.dfCh+1.2],wcs:[sWcs,s=>s.wcCh+1.2],blackflash:[sBlack,s=>s.bfN*.45+.8],lightning:[sLightning,s=>s.ltN*.25+s.ltWarn+1],domain:[gDomNow,()=>1]};

/* ===================== FRIEREN (V18) ===================== */
const lerpC=(a,b,k)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=p(a),B=p(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')';};
E.frMana=f=>lerpC('#5fb8c4','#d0453a',1-cl(f.mana/ST.frieren.mana,0,1));   /* muted cyan, redder as the mana runs low */
const rotD=(a,b)=>{let d=b-a;return Math.atan2(Math.sin(d),Math.cos(d));};
function zig(x1,y1,x2,y2,j,seg){const d=Math.hypot(x2-x1,y2-y1)||1,n=Math.max(3,Math.round(d/seg)),nx=-(y2-y1)/d,ny=(x2-x1)/d,p=[[x1,y1]];for(let i=1;i<n;i++){const k=i/n,o=(rnd()-.5)*2*j;p.push([x1+(x2-x1)*k+nx*o,y1+(y2-y1)*k+ny*o]);}p.push([x2,y2]);return p;}
function strokePts(g,p){g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();}
function sigil(g,x,y,R,rot,al,c1,c2,ang,flat){g.save();g.translate(x,y);g.rotate(ang||0);g.scale(1,flat||.42);g.globalAlpha=al;   /* seen at an angle: a rotating ellipse */g.shadowColor=c2;g.shadowBlur=18;g.strokeStyle=c1;g.lineWidth=2.5;
 g.beginPath();g.arc(0,0,R,0,7);g.stroke();g.beginPath();g.arc(0,0,R*.82,0,7);g.stroke();
 g.save();g.rotate(rot);for(let i=0;i<24;i++){const a=i*Math.PI/12;g.beginPath();g.moveTo(Math.cos(a)*R*.82,Math.sin(a)*R*.82);g.lineTo(Math.cos(a)*R*.94,Math.sin(a)*R*.94);g.stroke();}g.restore();
 g.save();g.rotate(-rot*1.3);for(let k=0;k<2;k++){g.beginPath();for(let i=0;i<3;i++){const a=i*2.0944+k*Math.PI/3;g.lineTo(Math.cos(a)*R*.78,Math.sin(a)*R*.78);}g.closePath();g.stroke();}g.restore();
 g.strokeStyle=c2;g.lineWidth=1.5;g.beginPath();g.arc(0,0,R*.3,0,7);g.stroke();g.restore();}
function rockDraw(g,x,y,r,rot,sd){g.save();g.translate(x,y);g.rotate(rot);g.beginPath();for(let i=0;i<7;i++){const a=i*.8976,k=.75+.25*Math.abs(Math.sin(sd*7.3+i*2.1));g.lineTo(Math.cos(a)*r*k,Math.sin(a)*r*k);}g.closePath();g.fillStyle='#6b5a4a';g.fill();g.lineWidth=2;g.strokeStyle='#2f261d';g.stroke();g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(-r*.25,-r*.25,r*.35,0,7);g.fill();g.restore();}
/* the staff: dark red shaft, gold ferrule, red ribbon, and a gold crescent cradling a red gem */
function drawStaff(g,hx,hy,ua,L,r){g.save();g.translate(hx,hy);g.rotate(ua);const b=-L*.4,tp=L*.6,sw=Math.max(3,r*.12);g.lineCap='round';
 g.strokeStyle='#2a0d0c';g.lineWidth=sw+2.5;g.beginPath();g.moveTo(b,0);g.lineTo(tp,0);g.stroke();g.strokeStyle='#8a2420';g.lineWidth=sw;g.beginPath();g.moveTo(b,0);g.lineTo(tp,0);g.stroke();
 g.fillStyle='#d8b25c';g.strokeStyle='#4a3512';g.lineWidth=1.5;g.beginPath();g.rect(b-r*.08,-sw*.8,r*.34,sw*1.6);g.fill();g.stroke();g.beginPath();g.arc(b-r*.1,0,sw*.75,0,7);g.fill();g.stroke();
 g.strokeStyle='#c8332c';g.lineWidth=sw*.9;for(let i=0;i<4;i++){const x=tp-r*.9+i*r*.12;g.beginPath();g.moveTo(x,-sw*.55);g.lineTo(x+r*.09,sw*.55);g.stroke();}
 g.strokeStyle='#c8332c';g.lineWidth=2;g.beginPath();g.moveTo(tp-r*.55,sw*.4);g.quadraticCurveTo(tp-r*.5,r*.5,tp-r*.8,r*.7);g.stroke();
 const cr=r*.46,cx=tp+cr*.55;g.strokeStyle='#4a3512';g.lineWidth=r*.2;g.beginPath();g.arc(cx,0,cr,.45,6.28-.45+.2);g.stroke();g.strokeStyle='#e2c06c';g.lineWidth=r*.14;g.beginPath();g.arc(cx,0,cr,.45,6.28-.45+.2);g.stroke();
 g.fillStyle='#d8b25c';g.strokeStyle='#4a3512';g.lineWidth=1.5;g.beginPath();g.arc(cx,0,cr*.5,0,7);g.fill();g.stroke();g.shadowColor='#ff3b3b';g.shadowBlur=10;g.fillStyle='#d62a2f';g.beginPath();g.arc(cx,0,cr*.36,0,7);g.fill();g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(cx-cr*.1,-cr*.1,cr*.1,0,7);g.fill();g.restore();}
L.frieren=f=>{const S=ST.frieren,t=T(),r=f.r;if(f.mana===undefined)f.mana=S.mana;
 const e=nearest(f,tgts(f));let fa=f.fa===undefined?0:f.fa;if(e&&!f.dying)fa+=rotD(fa,Math.atan2(e.y-f.y,e.x-f.x))*.3;f.fa=fa;
 body(f,'#EDE9F3','#DCBB7B',4);
 if(!f.dying){const H=[f.x+Math.cos(fa+1.5708)*r*.98+Math.cos(fa)*r*.1,f.y+Math.sin(fa+1.5708)*r*.98+Math.sin(fa)*r*.1];drawStaff(g,H[0],H[1],fa+.5,r*3.2,r);}   /* the staff is held to her side */
 jHand(f,'#bfeaf0');hpt(f,'#3a3350');
 {const w=Math.max(36,r*2.1),x=f.x-w/2,y=f.y+r+24,q=cl(f.mana/S.mana,0,1);g.save();g.fillStyle='#000';g.fillRect(x-2,y-2,w+4,9);g.fillStyle='#1d2a2e';g.fillRect(x,y,w,5);g.fillStyle=E.frMana(f);g.fillRect(x,y,w*q,5);g.restore();}};   /* mana bar */
function hexDome(f,ang,k,broken){const R=f.r*2.1,a=R/3.6,hw=a*Math.sqrt(3),al=1-k,cr=broken?'255,120,110':'210,250,255',cf=broken?'255,90,80':'150,225,235';g.save();g.translate(f.x,f.y);g.beginPath();g.arc(0,0,R,0,7);g.clip();g.lineWidth=1.6;
 for(let q=-6;q<=6;q++)for(let r=-6;r<=6;r++){const cx=a*1.5*q,cy=hw*(r+q/2),d=Math.hypot(cx,cy);if(d>R+a)continue;const hl=Math.max(0,1-Math.abs(rotD(ang,Math.atan2(cy,cx)))/1.2)*Math.max(0,1-Math.abs(d-R*.85)/(R*.6));
  g.beginPath();for(let i=0;i<6;i++){const th=i*Math.PI/3;g.lineTo(cx+Math.cos(th)*a*.94,cy+Math.sin(th)*a*.94);}g.closePath();g.fillStyle='rgba('+cf+','+((.05+.35*hl)*al)+')';g.fill();g.strokeStyle='rgba('+cr+','+((.3+.6*hl)*al)+')';g.stroke();}
 g.restore();g.save();g.strokeStyle='rgba('+cr+','+(.8*al)+')';g.lineWidth=3;g.shadowColor='#7fe0ee';g.shadowBlur=14;g.beginPath();g.arc(f.x,f.y,R,0,7);g.stroke();g.restore();}
function frShield(f,I,broken){const ang=I.h&&I.h.x!==undefined?Math.atan2(I.h.y-f.y,I.h.x-f.x):(I.e?Math.atan2(I.e.y-f.y,I.e.x-f.x):0);(E.so='frieren',E.zap());ring(f.x+Math.cos(ang)*f.r*2,f.y+Math.sin(ang)*f.r*2,f.r*.9,'#bff',.2);burst(f.x+Math.cos(ang)*f.r*2,f.y+Math.sin(ang)*f.r*2,6,['#e8ffff','#7fe0ee'],220,3,0,.3);fx({k:'frsh',dur:.45,draw:(g2,k)=>hexDome(f,ang,k,broken)});}
function dmgInfo(f,src){const h=E.hh||E.hu,spd=h?(Math.hypot(h.vx||0,h.vy||0)||h.sp||0):0;let e=src&&(src.own||src.root||src.owner)||src;if(!e||e.hp===undefined||e===f)e=nearest(f)||e;let kind;
 if(h&&spd>60&&!h.refl)kind='proj';else if(!src||src.hp===undefined)kind='haz';else kind=e&&e.x!==undefined&&Math.hypot(e.x-f.x,e.y-f.y)<(e.r||0)+f.r+140?'melee':'haz';return{kind,h,e,spd};}
E.frDef=(f,src,n,o)=>{if(f.dying||f.dead)return false;const S=ST.frieren,t=T();if(f.mana===undefined)f.mana=S.mana;const I=dmgInfo(f,src);
 const base=I.kind==='proj'?S.shProj:I.kind==='haz'&&!o.sure?S.shHaz:S.shMelee,c=cl(base*n/Math.max(1,S.shRef),S.shMin,S.shMax);   /* weak attacks cost little mana, strong ones a lot */
 if(f.mana>=c){f.mana-=c;frShield(f,I);if(I.kind==='proj'&&I.h)I.h.life=0;if(!o.sure)f.invT=t+.08;return true;}   /* projectiles, melee, lasers, hazards and sure-hit damage are all blocked */
 f.mana=0;frShield(f,I,true);return false;};
const eFace=f=>{const e=eN(f);return e?Math.atan2(e.y-f.y,e.x-f.x):(f.fa||0);};
function fMagic(f){const S=ST.frieren;castAt(f,eFace(f),'#bfeaf0',S.magN*S.magInt+.3);
 for(let i=0;i<S.magN;i++)schedF(f,i*S.magInt,()=>{const e=eN(f);if(!e)return;const a0=rnd()*6.2832,d=f.r*1.4+rnd()*60,x=f.x+Math.cos(a0)*d,y=f.y+Math.sin(a0)*d;(E.so='frieren',E.zap());burst(x,y,4,['#e8ffff','#9fe3f0'],160,3,0,.3);
  addH({k:'fmag',src:f,x,y,vx:Math.cos(a0)*S.magSp*.4,vy:Math.sin(a0)*S.magSp*.4,r:S.magR,dmg:S.magDmg,life:S.magLife,die:1,o:{noifr:1,snd:1},tg:e,ang:a0,tr:[],
   upd:(h,dt)=>{const t0=h.tg&&!h.tg.dead&&!h.tg.dying?h.tg:eN(f);if(t0)h.ang+=cl(rotD(h.ang,Math.atan2(t0.y-h.y,t0.x-h.x)),-S.magTurn*dt,S.magTurn*dt);
    const sp=Math.min(S.magSp,Math.hypot(h.vx,h.vy)+S.magSp*3*dt);h.vx=Math.cos(h.ang)*sp;h.vy=Math.sin(h.ang)*sp;h.x+=h.vx*dt;h.y+=h.vy*dt;h.tr.push([h.x,h.y]);if(h.tr.length>12)h.tr.shift();},
   hit:h=>burst(h.x,h.y,6,['#e8fbff','#9fe3f0'],260,3,0,.35),
   draw:(g,h)=>{g.save();g.lineCap='round';g.lineJoin='round';g.shadowColor='#9fe3f0';g.shadowBlur=14;g.strokeStyle='rgba(159,227,240,.55)';g.lineWidth=h.r*1.3;strokePts(g,h.tr.concat([[h.x,h.y]]));g.strokeStyle='#fff';g.lineWidth=h.r*.5;strokePts(g,h.tr.concat([[h.x,h.y]]));g.fillStyle='#fff';g.beginPath();g.arc(h.x,h.y,h.r*.8,0,7);g.fill();g.restore();}});});}
const SD=62;   /* how far in front of her the sigil floats */
const sigP=(f,a)=>[f.x+Math.cos(a)*(f.r+SD),f.y+Math.sin(a)*(f.r+SD)];
function beamFrom(f,x1,y1,a,w,dm){const x2=x1+Math.cos(a)*RAY,y2=y1+Math.sin(a)*RAY;
 for(const e of foes(f))if(segd(e.x,e.y,x1,y1,x2,y2)<w+e.r*.6)dmg(f,e,dm,{noifr:1,snd:1});
 for(const q of H){if(q.life<=0||(q.src&&q.src.tm===f.tm))continue;if(segd(q.x,q.y,x1,y1,x2,y2)<w+24)q.life=0;}return[x1,y1,x2,y2];}
function zBeam(f,a,w,dm){const [sx,sy]=sigP(f,a),[x1,y1,x2,y2]=beamFrom(f,sx,sy,a,w,dm);sh(16);(E.so='frieren',E.thud(1));(E.so='frieren',E.slash(2));sFlash('#ffffff',.2);
 fx({k:'zbeam',dur:.7,draw:(g,k)=>{const wd=w*(k<.12?k/.12:1-(k-.12)/.88*.92);g.save();g.lineCap='round';g.shadowColor='#fff';g.shadowBlur=34;g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=wd*2;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle='rgba(235,250,255,.85)';g.lineWidth=wd*1.1;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle='#fff';g.lineWidth=wd*.5;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.restore();
   sigil(g,x1,y1,w,k*10,1-k,'#ffffff','#7fd6e6',a+1.5708);}});
 burst(x1+Math.cos(a)*30,y1+Math.sin(a)*30,30,['#fff','#bfeaf0'],700,5,0,.6,a);}
function fZoltraak(f){const S=ST.frieren,a=eFace(f);castAt(f,a,'#e8fbff',S.zCh+.3);
 fx({k:'zsig',dur:S.zCh,draw:(g,k)=>{const fa=f.sa=eFace(f),[sx,sy]=sigP(f,fa);sigil(g,sx,sy,S.zW*Math.min(1,k*3),k*8,Math.min(1,k*4),'#ffffff','#7fd6e6',fa+1.5708);}});
 schedF(f,S.zCh,()=>{const a2=eFace(f);f.sa=a2;zBeam(f,a2,S.zW,S.zDmg);});}
function fZPrime(f){const S=ST.frieren,a=eFace(f);castAt(f,a,'#ffffff',S.zpCh+.3);
 fx({k:'zpsig',dur:S.zpCh,draw:(g,k)=>{const fa=f.sa=eFace(f),[sx,sy]=sigP(f,fa),R=S.zpW*Math.min(1,k*3);sigil(g,sx,sy,R,k*8,Math.min(1,k*4),'#ffffff','#bbbbbb',fa+1.5708);g.save();g.globalAlpha=.5*k;g.fillStyle='#000';g.translate(sx,sy);g.rotate(fa+1.5708);g.scale(1,.42);g.beginPath();g.arc(0,0,R*.78,0,7);g.fill();g.restore();}});
 schedF(f,S.zpCh,()=>{const a2=eFace(f);f.sa=a2;sh(20);(E.so='frieren',E.thud(2));(E.so='frieren',E.slash(2));sFlash('#000000',.3);
  addH({k:'zprime',src:f,x:f.x,y:f.y,vx:0,vy:0,r:0,life:S.zpDur,ang:a2,nt:0,
   upd:(h,dt)=>{const e=eN(f);if(e)h.ang+=cl(rotD(h.ang,Math.atan2(e.y-f.y,e.x-f.x)),-S.zpTrack*dt,S.zpTrack*dt);f.sa=h.ang;[h.x,h.y]=sigP(f,h.ang);h.nt-=dt;
    if(h.nt<=0){h.nt=S.zpTick;const x2=h.x+Math.cos(h.ang)*RAY,y2=h.y+Math.sin(h.ang)*RAY;for(const q of foes(f))if(segd(q.x,q.y,h.x,h.y,x2,y2)<S.zpW+q.r*.6)dmg(f,q,S.zpDmg,{noifr:1,snd:1});for(const q of H){if(q===h||q.life<=0||(q.src&&q.src.tm===f.tm))continue;if(segd(q.x,q.y,h.x,h.y,x2,y2)<S.zpW+24)q.life=0;}sh(7);}},
   draw:(g,h)=>{const tt=T(),el=tt-h.t0,wd=S.zpW*Math.min(1,el/.15)*Math.min(1,Math.max(0,(S.zpDur-el)/.3)+.0001),x2=h.x+Math.cos(h.ang)*RAY,y2=h.y+Math.sin(h.ang)*RAY,nx=-Math.sin(h.ang),ny=Math.cos(h.ang);g.save();g.lineCap='butt';
    g.shadowColor='#fff';g.shadowBlur=34;g.strokeStyle='#fff';g.lineWidth=wd*2+14;g.beginPath();g.moveTo(h.x,h.y);g.lineTo(x2,y2);g.stroke();g.shadowBlur=0;g.strokeStyle='#050507';g.lineWidth=wd*2-6;g.beginPath();g.moveTo(h.x,h.y);g.lineTo(x2,y2);g.stroke();
    for(let i=0;i<9;i++){const off=((i/8)*2-1)*wd*.85;g.setLineDash([70+i*14,150]);g.lineDashOffset=-tt*(1100+i*90);g.strokeStyle='rgba(255,255,255,'+(.55+.35*Math.sin(tt*9+i))+')';g.lineWidth=2+(i%3)*1.5;g.beginPath();g.moveTo(h.x+nx*off,h.y+ny*off);g.lineTo(x2+nx*off,y2+ny*off);g.stroke();}
    g.setLineDash([]);g.restore();sigil(g,h.x,h.y,S.zpW,tt*10,1,'#ffffff','#bbbbbb',h.ang+1.5708);}});});}
function orbPos(f,S,rad){return[f.x,Math.max(AR.y+rad,f.y-f.r*2-rad)];}
function fJud(f){const S=ST.frieren;castAt(f,-1.5708,'#c58bff',S.jdCh+S.jdN*S.jdInt);const tot=S.jdCh+S.jdN*S.jdInt+.5;
 fx({k:'jorb',dur:tot,draw:(g,k)=>{const el=k*tot,rad=Math.max(0,S.jdR*cl(el/S.jdCh,0,1)*(k>.9?(1-k)/.1:1)),[ox,oy]=orbPos(f,S,rad),tt=T();if(rad<2)return;g.save();const gr=g.createRadialGradient(ox,oy,rad*.1,ox,oy,rad);gr.addColorStop(0,'#fff');gr.addColorStop(.4,'#d6aaff');gr.addColorStop(1,'rgba(110,40,230,.85)');g.shadowColor='#b36bff';g.shadowBlur=40;g.fillStyle=gr;g.beginPath();g.arc(ox,oy,rad,0,7);g.fill();g.shadowBlur=8;g.lineCap='round';g.lineJoin='round';
   for(let i=0;i<7;i++){const a=rnd()*6.28,p=zig(ox+Math.cos(a)*rad*.2,oy+Math.sin(a)*rad*.2,ox+Math.cos(a)*rad*1.45,oy+Math.sin(a)*rad*1.45,rad*.22,rad*.3);g.strokeStyle=i%2?'#fff':'#c58bff';g.lineWidth=1.5+rnd()*2;strokePts(g,p);}g.restore();}});
 for(let i=0;i<S.jdN;i++)schedF(f,S.jdCh+i*S.jdInt,()=>{const [ox,oy]=orbPos(f,S,S.jdR);(E.so='frieren',E.zap());sh(8);sFlash('#9b59ff',.1);
  const pool=foes(f).filter(e=>!e.dead&&!e.hid),big=pool.filter(e=>!e.minion),tg3=(big.length?big:pool).sort((a,b)=>b.hp-a.hp).slice(0,S.jdMax);   /* only the highest-health enemies */
  const jdD=tg3.length>=3?S.jdDmg:tg3.length===2?(S.jdDmg+S.jdSolo)/2:S.jdSolo;   /* fewer targets, harder strikes */
  for(const e of tg3){const pts=zig(ox,oy,e.x,e.y,26,34),p2=zig(ox,oy,e.x+(rnd()-.5)*160,e.y+(rnd()-.5)*160,26,34);dmg(f,e,jdD,{noifr:1,snd:1});burst(e.x,e.y,8,['#b36bff','#fff'],320,4,0,.4);
   fx({k:'jbolt',dur:.3,draw:(g,k)=>{g.save();g.globalAlpha=1-k;g.lineJoin='round';g.shadowColor='#b36bff';g.shadowBlur=24;g.strokeStyle='#b36bff';g.lineWidth=8;strokePts(g,pts);g.lineWidth=4;strokePts(g,p2);g.strokeStyle='#fff';g.lineWidth=2.5;strokePts(g,pts);g.restore();}});}});}
function floorY(x,y){let fy=AR.y+AR.h;for(const v of E.VOIDS||[])if(x>v[0]&&x<v[2]&&v[1]>=y-4&&v[1]<fy)fy=v[1];return fy;}   /* the nearest surface below that point (a notch top in the plus arena) */
function fVoll(f){const S=ST.frieren,e=eN(f);if(!e)return;castAt(f,eFace(f),'#ff3b4d',S.vzTel+.2);const by=floorY(e.x,e.y),bx=cl(e.x,AR.x+S.vzW/2,AR.x+AR.w-S.vzW/2),topY=Math.max(AR.y-30,by-S.vzH);
 fx({k:'vztel',dur:S.vzTel,draw:(g,k)=>{g.save();g.globalAlpha=.25+.5*k;g.fillStyle='#ff3b4d';g.shadowColor='#ff2a3a';g.shadowBlur=26;g.beginPath();g.ellipse(bx,by-4,S.vzW*.5*(.4+.6*k),14+10*k,0,0,7);g.fill();g.globalAlpha=.7;sigil(g,bx,by-6,S.vzW*.5*k,k*7,1,'#ff9aa5','#ff2a3a',0,.3);g.globalAlpha=.18*k;g.fillRect(bx-S.vzW/2,topY,S.vzW,by-topY);g.restore();if(rnd()<.5)burst(bx+(rnd()-.5)*S.vzW,by-6,1,['#ff3b4d','#ffd27a'],120,4,-300,.6);}});
 schedF(f,S.vzTel,()=>{(E.so='frieren',E.thud(2));sh(18);sFlash('#ff2a3a',.16);
  addH({k:'vz',src:f,x:bx,y:by,vx:0,vy:0,r:0,life:S.vzDur,nt:0,first:1,
   upd:(h,dt)=>{h.nt-=dt;if(h.nt<=0){h.nt=S.vzTick;const dm=h.first?S.vzDmg:S.vzTickDmg;h.first=0;for(const q of foes(f))if(!q.hid&&Math.abs(q.x-bx)<S.vzW/2+q.r*.6&&q.y>by-S.vzH-q.r&&q.y<by+q.r)dmg(f,q,dm,{noifr:1,snd:1});}if(rnd()<dt*90)burst(bx+(rnd()-.5)*S.vzW*.8,by-rnd()*(by-topY)*.8,1,['#ff3b4d','#ffd27a','#fff'],140,6,-250,.7);},
   draw:(g,h)=>{const tt=T(),el=tt-h.t0,hh=(by-topY)*Math.min(1,el/.22),al=Math.min(1,Math.max(0,(S.vzDur-el)/.4)),w=S.vzW*(.85+.15*Math.sin(tt*18));g.save();g.globalAlpha=al;const gr=g.createLinearGradient(0,by,0,by-hh);gr.addColorStop(0,'#fff0c8');gr.addColorStop(.25,'#ff6a4a');gr.addColorStop(.65,'#c8102e');gr.addColorStop(1,'rgba(90,0,20,.2)');g.fillStyle=gr;g.shadowColor='#ff2a3a';g.shadowBlur=34;g.beginPath();g.moveTo(bx-w*.6,by);
    for(let i=0;i<=16;i++){const k=i/16,y=by-hh*k,wv=w*.5*(1-.45*k)+Math.sin(tt*14+k*9)*w*.06;g.lineTo(bx-wv,y);}for(let i=16;i>=0;i--){const k=i/16,y=by-hh*k,wv=w*.5*(1-.45*k)+Math.sin(tt*12+k*8+2)*w*.06;g.lineTo(bx+wv,y);}g.lineTo(bx+w*.6,by);g.closePath();g.fill();g.restore();}});});}
function doomRock(f,h,S){const ang=rnd()*6.2832,far=Math.hypot(AR.w,AR.h)*.5+140,x=h.x+Math.cos(ang)*far,y=h.y+Math.sin(ang)*far;
 addH({k:'drock',src:f,x,y,vx:0,vy:0,r:13,dmg:S.dmRockDmg,life:4,die:1,o:{noifr:1,snd:1},rot:rnd()*6,sd:rnd()*10,sp:260,
  upd:(q,dt)=>{if(h.life<=0||h.ph!==0){q.life=0;return;}const dx=h.x-q.x,dy=h.y-q.y,d=Math.hypot(dx,dy)||1;q.sp=Math.min(1500,q.sp+900*dt);q.vx=dx/d*q.sp;q.vy=dy/d*q.sp;q.x+=q.vx*dt;q.y+=q.vy*dt;q.rot+=dt*6;if(d<S.dmCore+8){q.life=0;if(h.rk<S.dmCap)h.rk++;}},
  draw:(g,q)=>rockDraw(g,q.x,q.y,13,q.rot,q.sd)});}
function doomBoom(f,h,S){(E.so='frieren',E.thud(2));sh(24);sFlash('#2a1a4a',.3);ring(h.x,h.y,S.dmExpR,'#9b59ff',.5);ring(h.x,h.y,S.dmExpR*.6,'#fff',.35);burst(h.x,h.y,50,['#000','#9b59ff','#fff','#6b5a4a'],900,7,0,1);blast(f,h.x,h.y,S.dmExpR,S.dmExpDmg,{noifr:1,snd:1});
 for(let i=0;i<h.rk;i++){const a=rnd()*6.2832,sp=S.dmEsp*(.7+.6*rnd());addH({k:'drock',src:f,x:h.x+Math.cos(a)*S.dmCore,y:h.y+Math.sin(a)*S.dmCore,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:13,dmg:S.dmERock,life:1.6,die:1,o:{noifr:1,snd:1},rot:rnd()*6,sd:rnd()*10,draw:(g,q)=>rockDraw(g,q.x,q.y,13,q.rot+T()*5,q.sd)});}}
function doomDraw(g,h,S){const t=T(),R=S.dmCore,pul=h.ph===1?1+.08*Math.sin(t*40)*(h.tt/S.dmShell):1;g.save();
 if(h.ph===0){g.globalAlpha=.12+.04*Math.sin(t*5);g.strokeStyle='#9b59ff';g.lineWidth=3;g.setLineDash([14,18]);g.lineDashOffset=-t*60;g.beginPath();g.arc(h.x,h.y,S.dmR,0,7);g.stroke();g.setLineDash([]);g.globalAlpha=1;}
 for(let i=0;i<5;i++){g.strokeStyle='rgba(155,89,255,'+(.5-i*.07)+')';g.lineWidth=3;g.beginPath();g.arc(h.x,h.y,R*(1.25+i*.28)*pul,t*(2.2-i*.3)+i*1.3,t*(2.2-i*.3)+i*1.3+2.1);g.stroke();}
 const gr=g.createRadialGradient(h.x,h.y,R*.2,h.x,h.y,R*1.5*pul);gr.addColorStop(0,'#000');gr.addColorStop(.7,'#000');gr.addColorStop(.85,'rgba(60,20,110,.9)');gr.addColorStop(1,'rgba(60,20,110,0)');g.fillStyle=gr;g.shadowColor='#7a3cff';g.shadowBlur=30;g.beginPath();g.arc(h.x,h.y,R*1.5*pul,0,7);g.fill();g.shadowBlur=0;g.fillStyle='#000';g.beginPath();g.arc(h.x,h.y,R*pul,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2;g.beginPath();g.arc(h.x,h.y,R*pul,0,7);g.stroke();
 if(h.ph===1){const n=Math.min(h.rk,S.dmCap),rr=R*2.1*pul;for(let i=0;i<n;i++){const a=i*6.2832/Math.max(1,n)+t*.8;rockDraw(g,h.x+Math.cos(a)*rr,h.y+Math.sin(a)*rr,10,a+t,i);}}g.restore();}
function fDoom(f){const S=ST.frieren;castAt(f,eFace(f),'#9b59ff',1);const cx=AR.x+AR.w/2,cy=AR.y+AR.h/2;
 schedF(f,.7,()=>{(E.so='frieren',E.thud(1));sh(10);ring(cx,cy,S.dmCore*3,'#7a3cff',.4);
  addH({k:'doom',src:f,x:cx,y:cy,vx:0,vy:0,r:0,life:S.dmDur+S.dmShell+5,ph:0,tt:0,rk:0,sp:0,nt:0,
   upd:(h,dt)=>{h.tt+=dt;if(h.ph===0){
     for(const q of foes(f)){if(q.kb||q.domHold)continue;const dx=h.x-q.x,dy=h.y-q.y,d=Math.hypot(dx,dy)||1;if(d<S.dmR){const k=1-d/S.dmR,m=S.dmPull*(.25+k)*dt;q.x=cl(q.x+dx/d*m,AR.x+q.r,AR.x+AR.w-q.r);q.y=cl(q.y+dy/d*m,AR.y+q.r,AR.y+AR.h-q.r);const z=E.fit(q.x,q.y,q.r);q.x=z[0];q.y=z[1];}}
     h.nt-=dt;if(h.nt<=0){h.nt=.25;for(const q of foes(f))if(Math.hypot(q.x-h.x,q.y-h.y)<S.dmCore+q.r)dmg(f,q,S.dmTick,{noifr:1,snd:1});}
     h.sp+=dt*S.dmRate;while(h.sp>=1){h.sp-=1;doomRock(f,h,S);}
     if(h.tt>=S.dmDur){h.ph=1;h.tt=0;}
    }else if(h.tt>=S.dmShell){doomBoom(f,h,S);h.life=0;}},
   draw:(g,h)=>doomDraw(g,h,S)});});}
function fPlasma(f){const S=ST.frieren,a=eFace(f);castAt(f,a,'#c58bff',S.prCh+.2);
 fx({k:'prtel',dur:S.prCh,draw:(g,k)=>{const fa=f.sa,x2=f.x+Math.cos(fa)*RAY,y2=f.y+Math.sin(fa)*RAY;g.save();g.globalAlpha=.15+.5*k;g.strokeStyle='#c58bff';g.lineWidth=2+4*k;g.setLineDash([16,12]);g.beginPath();g.moveTo(f.x,f.y);g.lineTo(x2,y2);g.stroke();g.setLineDash([]);g.globalAlpha=.8;const cx=f.x+Math.cos(fa)*(f.r+30),cy=f.y+Math.sin(fa)*(f.r+30);g.fillStyle='#e0c4ff';g.shadowColor='#b36bff';g.shadowBlur=20;g.beginPath();g.arc(cx,cy,6+14*k,0,7);g.fill();g.restore();}});
 schedF(f,S.prCh,()=>{const a2=eFace(f);f.sa=a2;const [x1,y1,x2,y2]=beamHit(f,a2,S.prW,S.prDmg),vs=[0,1,2].map(()=>zig(x1,y1,x2,y2,34,40));sh(20);(E.so='frieren',E.zap());(E.so='frieren',E.thud(1));sFlash('#9b59ff',.2);
  fx({k:'plasma',dur:.5,draw:(g,k)=>{const p=vs[Math.floor(k*16)%3],fd=1-k*k;g.save();g.globalAlpha=fd;g.lineJoin='round';g.lineCap='round';g.shadowColor='#b36bff';g.shadowBlur=34;g.strokeStyle='rgba(150,80,255,.7)';g.lineWidth=S.prW*1.7;strokePts(g,p);g.strokeStyle='#d9b8ff';g.lineWidth=S.prW*.7;strokePts(g,p);g.strokeStyle='#fff';g.lineWidth=S.prW*.25;strokePts(g,p);g.restore();}});
  burst(x1+Math.cos(a2)*40,y1+Math.sin(a2)*40,26,['#b36bff','#fff'],700,5,0,.5,a2);});}
const golems=f=>F.filter(q=>q.id==='golem'&&q.owner===f&&!q.dead&&!q.dying);
function fGolem(f){const S=ST.frieren;if(golems(f).length>=ST.golem.gMax)return;const a=eFace(f);castAt(f,a,'#d3a96a',S.gnCh);const [x,y]=E.fit(f.x+Math.cos(a)*(f.r*3.2),f.y+Math.sin(a)*(f.r*3.2),f.r*1.4);
 fx({k:'gnsig',dur:S.gnCh,draw:(g,k)=>sigil(g,x,y,f.r*1.7*Math.min(1,k*3),k*6,Math.min(1,k*4)*(1-k*.3),'#e6c280','#9c7a3c')});
 schedF(f,S.gnCh,()=>{if(golems(f).length>=ST.golem.gMax)return;const k=mkF('golem',f.tm,f.ring,x,y,0);k.minion=1;k.owner=f;k.vx=k.vy=0;k.at=T()+1;k.gN=T()+1.5;k.tN=T()+2.5;F.push(k);(E.so='frieren',E.thud(1));sh(8);spr('poof',x,y,1.8);burst(x,y,22,['#8b6c47','#d3a96a','#4a3523'],420,6,200,.7);});}
function golemAI(q,dt){const G=ST.golem,t=T(),e=eN(q);if(!e)return;const dx=e.x-q.x,dy=e.y-q.y,d=Math.hypot(dx,dy)||1;q.sa=Math.atan2(dy,dx);
 if(q.gw){if(t>=q.gw){q.gw=0;(E.so='frieren',E.thud(2));sh(14);ring(q.x,q.y,G.gR,'#a07a4a',.45);ring(q.x,q.y,G.gR*.6,'#fff',.25);burst(q.x,q.y,26,['#8b6c47','#d3a96a','#fff'],520,6,200,.6);
   for(const o of foes(q)){const ex=o.x-q.x,ey=o.y-q.y,dd=Math.hypot(ex,ey)||1;if(dd<G.gR+o.r){const ok=dmg(q,o,G.gDmg,{noifr:1,snd:1});if(ok!==false&&!o.minion&&!o.kb&&!o.dead){o.vx+=ex/dd*G.gPush;o.vy+=ey/dd*G.gPush;}}}}return;}
 if(d>q.r+e.r+30){q.x+=dx/d*G.mv*dt;q.y+=dy/d*G.mv*dt;q.x=cl(q.x,AR.x+q.r,AR.x+AR.w-q.r);q.y=cl(q.y,AR.y+q.r,AR.y+AR.h-q.r);{const z=E.fit(q.x,q.y,q.r);q.x=z[0];q.y=z[1];}}
 if(d<G.gR*.8&&t>=(q.gN||0)){q.gw=t+G.gTel;q.gN=t+G.gTel+G.gCd;}
 else if(d>260&&t>=(q.tN||0)){q.tN=t+G.tCd*(.8+.4*rnd());const a=q.sa;(E.so='frieren',E.whoosh());addH({k:'gboulder',src:q,x:q.x+Math.cos(a)*q.r,y:q.y+Math.sin(a)*q.r,vx:Math.cos(a)*G.tSp,vy:Math.sin(a)*G.tSp,r:20,dmg:G.tDmg,life:2.5,die:1,o:{noifr:1,snd:1},rot:0,sd:rnd()*10,draw:(g,h)=>rockDraw(g,h.x,h.y,20,T()*7,h.sd)});}}
L.golem=f=>{const G=ST.golem,t=T(),r=f.r;if(f.gw>t){const k=cl(1-(f.gw-t)/G.gTel,0,1);g.save();g.strokeStyle='rgba(255,170,60,'+(.25+.45*k)+')';g.lineWidth=3;g.setLineDash([10,8]);g.beginPath();g.arc(f.x,f.y,G.gR,0,7);g.stroke();g.setLineDash([]);g.fillStyle='rgba(255,170,60,'+(.08+.12*k)+')';g.beginPath();g.arc(f.x,f.y,G.gR*k,0,7);g.fill();g.restore();}
 body(f,'#8b6c47','#3f2e1c',4);hpt(f,'#fff','#000');};
E.frDeath=f=>{const S=ST.frieren,t0=T();f.dying=1;f.hp=0;f.gen++;f.frz=t0+S.dnT+.5;f.vx=f.vy=0;f.invT=t0+S.dnT+1;
 const r=f.r,fa=f.fa||0,hx=f.x+Math.cos(fa+1.5708)*r*.98,hy=f.y+Math.sin(fa+1.5708)*r*.98,ua0=fa+.5;   /* she drops her staff */
 fx({k:'fstaff',dur:S.dnT+6,draw:(g,k)=>{const el=k*(S.dnT+6),fall=cl(el/.5,0,1),ua=ua0+(1.45-ua0)*fall*fall,y=hy+fall*fall*r*.9+Math.abs(Math.sin(el*9))*(el<.8?r*.25*(1-el):0)*(el>.5?1:0);g.save();g.globalAlpha=Math.min(1,(S.dnT+6-el)/1.2);drawStaff(g,hx+fall*r*.4,y,ua,r*3.2,r);g.restore();}});
 sched(S.dnT*.5,()=>{if(f.dead)return;ring(f.x,f.y,f.r*2.5,'#e8ffff',.4);burst(f.x,f.y,20,['#e8ffff','#7fe0ee'],260,3,0,.5);});
 sched(S.dnT,()=>{if(f.dead)return;(E.so='frieren',E.thud(3));sh(30);sFlash('#e8ffff',.45);ring(f.x,f.y,AR.w*.5,'#e8ffff',.7);ring(f.x,f.y,AR.w*.3,'#fff',.5);burst(f.x,f.y,60,['#fff','#bfeaf0','#7fe0ee'],1000,6,0,.9);   /* raw mana pressure, no spell and no gesture */
  for(const e of foes(f)){if(e.dead||(e.minion&&e.id!=='tball'))continue;const dx=e.x-f.x,dy=e.y-f.y,d=Math.hypot(dx,dy)||1,ok=dmg(f,e,S.dnDmg,{noifr:1,snd:1});if(ok!==false&&!e.dead){e.kb={n:S.dnWalls,v:S.dnV,src:f,wd:S.dnWd};e.tw=null;e.vx=dx/d*S.dnV;e.vy=dy/d*S.dnV;}}
  f.dying=0;f.deathDone=1;E.die(f);});};
const _tkFr=E.tick;E.tick=dt=>{_tkFr(dt);const S=ST.frieren,t=T();for(const f of F){if(f.dead)continue;
  if(f.id==='golem'&&f.minion&&!f.dying){golemAI(f,dt);continue;}
  if(f.id!=='frieren'||f.minion||f.dying)continue;if(f.mana===undefined)f.mana=S.mana;
  if(!f.half&&f.hp<=f.mx*S.hfFrac){f.half=1;f.rage=1;f.mana=S.mana;f.flash=t+.3;ring(f.x,f.y,f.r*5,'#bff',.5);ring(f.x,f.y,f.r*9,'#9fe3f0',.7);burst(f.x,f.y,40,['#e8ffff','#7fe0ee'],520,5,0,.8);sh(10);if(f.next>t+1)f.next=t+1;}}};   /* awakening: all mana back, new attacks unlocked */
const _osF=E.onSpawn;E.onSpawn=f=>{if(_osF)_osF(f);if(f.id==='frieren'){f.mana=ST.frieren.mana;f.half=0;}};
IMPL.frieren={magic:[fMagic,s=>s.magN*s.magInt+.9],zoltraak:[fZoltraak,s=>s.zCh+1.1],judradjim:[fJud,s=>s.jdCh+s.jdN*s.jdInt+.9],vollzanbel:[fVoll,s=>s.vzTel+s.vzDur+.6],doom:[fDoom,s=>.7+s.dmDur+s.dmShell+.8],plasma:[fPlasma,s=>s.prCh+.9],golem:[fGolem,s=>s.gnCh+.8],zprime:[fZPrime,s=>s.zpCh+s.zpDur+.8]};

/* ===================== LACE (V19) ===================== */
const lacePh=f=>f.hp<=f.mx*ST.lace.p3?3:f.hp<=f.mx*ST.lace.p2?2:1;
function drawPin(g,hx,hy,ang,L,r,dark){g.save();g.translate(hx,hy);g.rotate(ang);g.lineCap='round';g.lineJoin='round';   /* a long, thin brown pin with a small hooked grip */
 g.strokeStyle='#241a12';g.lineWidth=4.6;g.beginPath();g.moveTo(-r*.25,0);g.lineTo(L*.96,0);g.stroke();g.lineWidth=2.4;g.beginPath();g.moveTo(L*.96,0);g.lineTo(L,0);g.stroke();
 g.strokeStyle=dark?'#15121f':'#8d6b44';g.lineWidth=2.6;g.beginPath();g.moveTo(-r*.25,0);g.lineTo(L*.96,0);g.stroke();g.strokeStyle=dark?'#9a8cff':'#c9a46c';g.lineWidth=1;g.beginPath();g.moveTo(r*.4,-.6);g.lineTo(L*.9,-.6);g.stroke();
 g.strokeStyle='#241a12';g.lineWidth=5;g.beginPath();g.arc(-r*.18,r*.3,r*.3,-1.9,1.5);g.stroke();g.strokeStyle=dark?'#5a4d99':'#dcd6cb';g.lineWidth=2.8;g.beginPath();g.arc(-r*.18,r*.3,r*.3,-1.9,1.5);g.stroke();
 g.restore();}
L.lace=f=>{const t=T(),r=f.r,up=f.pry>t,a=up?-1.5708:(f.fa||0);
 body(f,t<f.flash?'#fff':'#17151d','#f4efe6',3);
 drawPin(g,f.x+Math.cos(a+.9)*r*.92,f.y+Math.sin(a+.9)*r*.92,a,r*2.7,r);
 if(up){g.save();g.globalAlpha=.55+.25*Math.sin(t*40);g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,r+8,0,7);g.stroke();g.restore();}
 hpt(f,'#fff','#000');};
function slashLine(f,x1,y1,x2,y2,w,dm,dur){for(const o of foes(f))if(!o.hid&&segd(o.x,o.y,x1,y1,x2,y2)<w+o.r*.6)dmg(f,o,dm,{noifr:1,snd:1});(E.so='lace',whoosh());
 fx({k:'lsl',dur:dur||.22,draw:(g,k)=>{g.save();g.lineCap='round';g.globalAlpha=1-k;g.shadowColor='#fff';g.shadowBlur=18;g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=w*1.6*(1-k*.5);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle='#fff';g.lineWidth=w*.5*(1-k);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.restore();}});}
function circBurst(f,x,y,R,dm){(E.so='lace',thud(0));sh(8);for(let i=0;i<8;i++){const a=i*Math.PI/4+rnd()*.2;slashLine(f,x-Math.cos(a)*R*1.25,y-Math.sin(a)*R*1.25,x+Math.cos(a)*R*1.25,y+Math.sin(a)*R*1.25,10,0,.3);}
 ring(x,y,R,'#fff',.35);burst(x,y,24,['#fff','#f4efe6'],520,5,0,.5);for(const o of foes(f))if(!o.hid&&Math.hypot(o.x-x,o.y-y)<R+o.r*.6)dmg(f,o,dm,{noifr:1,snd:1});}
function laceFlourish(f){const S=ST.lace,x=f.x,y=f.y,a=f.fa||0;(E.so='lace',whoosh());sh(6);   /* a fast pin flick that hurts nearby targets and knocks thrown tools out of the air */
 fx({k:'lfl',dur:.25,draw:(g,k)=>{g.save();g.globalAlpha=1-k;g.strokeStyle='#fff';g.shadowColor='#fff';g.shadowBlur=14;g.lineWidth=7*(1-k);g.lineCap='round';g.beginPath();g.arc(x,y,S.flR*.8*(.4+.6*k),a-1.1,a+1.1);g.stroke();g.restore();}});
 for(const o of foes(f))if(!o.hid&&Math.hypot(o.x-f.x,o.y-f.y)<S.flR+o.r*.5&&dmg(f,o,S.flDmg,{noifr:1})!==false){const u=Math.atan2(o.y-f.y,o.x-f.x);o.vx=Math.cos(u)*S.flKnock;o.vy=Math.sin(u)*S.flKnock;}
 for(const q of H){if(q.life<=0||!q.src||q.src.tm===f.tm||!(q.r>0))continue;if(Math.hypot(q.x-f.x,q.y-f.y)<S.flR+q.r){q.life=0;burst(q.x,q.y,8,['#fff','#f4efe6'],300,3,0,.4);}}}
function laceBack(f,dist){const e=eN(f);if(!e)return;const a=Math.atan2(f.y-e.y,f.x-e.x),[px,py]=hkIn(f.x+Math.cos(a)*dist,f.y+Math.sin(a)*dist,f.r),x0=f.x,y0=f.y;   /* glide backwards, leaving afterimages */
 for(let i=0;i<4;i++)schedF(f,i*.06,()=>{const gx=f.x,gy=f.y;fx({k:'lbk',dur:.3,draw:(g,k)=>{g.save();g.globalAlpha=.4*(1-k);g.fillStyle='#f4efe6';g.beginPath();g.arc(gx,gy,f.r,0,7);g.fill();g.restore();}});});
 gMove(f,px,py,.3);}
function laceTriple(f){const S=ST.lace;let cancelled=false;
 for(let i=0;i<S.tcN;i++)schedF(f,i*(S.tcTel+S.tcGap),()=>{if(cancelled)return;const t=eN(f);if(!t)return;const a=Math.atan2(t.y-f.y,t.x-f.x),d=Math.hypot(t.x-f.x,t.y-f.y);
  if(i===S.tcN-1&&i>0&&adf(a,f.fa||0)>S.tcBehind*Math.PI/180){cancelled=true;if(rnd()<.5)laceParry(f);else laceBack(f,S.rtDist);return;}   /* the target slipped behind her: cancel into a parry or a backstep */
  const st=Math.min(S.tcStep,Math.max(0,d-f.r*2)),[px,py]=hkIn(f.x+Math.cos(a)*st,f.y+Math.sin(a)*st,f.r);gMove(f,px,py,S.tcTel*.9);
  hkArc(f,a,S.tcR,S.tcAng*Math.PI/360,S.tcDmg,S.tcPush,S.tcTel,i%2);});
 schedF(f,S.tcN*(S.tcTel+S.tcGap)+.1,()=>{if(cancelled)return;laceFlourish(f);schedF(f,.25,()=>laceBack(f,S.rtDist));});}
function laceLunge(f){const S=ST.lace,ph=lacePh(f),n=ph===1?1:ph===2?S.lgN2:S.lgN3;
 const go=i=>{if(i>=n||f.dead||f.dying){laceFlourish(f);schedF(f,.25,()=>laceBack(f,S.rtDist));return;}const e=eN(f);if(!e){return;}
  const a=Math.atan2(e.y-f.y,e.x-f.x),[ex,ey]=hkIn(e.x+Math.cos(a)*S.lgOver,e.y+Math.sin(a)*S.lgOver,f.r),x0=f.x,y0=f.y;f.fa=a;f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+S.lgTel+.1);
  fx({k:'llg',dur:S.lgTel+.2,draw:(g,k)=>{const tt=S.lgTel/(S.lgTel+.2);g.save();g.globalAlpha=k<tt?.12+.3*(k/tt):.6*(1-(k-tt)/(1-tt));g.strokeStyle='#fff';g.lineWidth=S.lgW;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(ex,ey);g.stroke();g.restore();}});
  schedF(f,S.lgTel,()=>{(E.so='lace',whoosh());sh(6);hkRun(f,x0,y0,ex,ey,S.lgSp,S.lgW,S.lgDmg,()=>schedF(f,S.lgGap,()=>go(i+1)));});};
 go(0);}
function laceBalestra(f){const S=ST.lace,ph=lacePh(f),e=eN(f);if(!e)return;const a0=Math.atan2(e.y-f.y,e.x-f.x),sg=rnd()<.5?1:-1,[ax,ay]=hkIn(f.x+Math.cos(a0+sg*.8)*S.bsLeap,f.y+Math.sin(a0+sg*.8)*S.bsLeap,f.r);
 f.air=T()+S.bsAir+.1;gMove(f,ax,ay,S.bsAir);   /* leaps diagonally into the air */
 schedF(f,S.bsAir*.6,()=>hkArc(f,0,S.bsR,Math.PI,S.bsSpin,800,.1,0));   /* spinning slash */
 schedF(f,S.bsAir+.15,()=>{const t=eN(f)||e,a=Math.atan2(t.y-f.y,t.x-f.x),x0=f.x,y0=f.y,[ex,ey]=hkIn(t.x+Math.cos(a)*S.bsSkid,t.y+Math.sin(a)*S.bsSkid,f.r);f.fa=a;f.frz=Math.max(f.frz,T()+S.bsDive+.1);
  fx({k:'lbd',dur:S.bsDive+.2,draw:(g,k)=>{g.save();g.globalAlpha=.1+.3*Math.min(1,k*2);g.strokeStyle='#fff';g.lineWidth=S.lgW;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(ex,ey);g.stroke();g.restore();}});
  schedF(f,S.bsDive,()=>{(E.so='lace',whoosh());sh(8);
   if(ph>=2)for(let i=1;i<=S.bsCirc;i++){const q=i/(S.bsCirc+1),cx=x0+(ex-x0)*q,cy=y0+(ey-y0)*q;   /* three big circles along the skid, detonating into white slashes */
    fx({k:'lcr',dur:S.bsDelay+i*.12,draw:(g,k)=>{g.save();g.globalAlpha=.25+.5*k;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(cx,cy,S.bsCircR,0,7);g.stroke();g.beginPath();g.arc(cx,cy,S.bsCircR*(1-k),0,7);g.stroke();g.restore();}});
    schedF(f,S.bsDelay+i*.12,()=>circBurst(f,cx,cy,S.bsCircR,S.bsCircDmg));}
   hkRun(f,x0,y0,ex,ey,S.bsSp,S.lgW,S.bsDmg,()=>{laceFlourish(f);schedF(f,.25,()=>laceBack(f,S.rtDist));});});});}
function laceParry(f){const S=ST.lace;E.parryStar(f);f.pry=T()+S.pyDur;f.fa=-1.5708;f.frz=Math.max(f.frz,T()+S.pyDur);
 fx({k:'lpy',dur:S.pyDur,draw:(g,k)=>{g.save();g.globalAlpha=.25+.2*Math.sin(k*40);g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,f.r+12+Math.sin(k*30)*3,0,7);g.stroke();g.restore();}});
 schedF(f,S.pyDur,()=>{f.pry=0;});}
function laceRip(f,src){const S=ST.lace,t=T();E.parryFx(f);f.pry=0;f.flash=t+.2;E.sfx&&(E.so='lace',E.sfx('kzBlock',1,1.25));ring(f.x,f.y,f.r+40,'#fff',.25);ring(f.x,f.y,f.r+120,'#f4efe6',.4);burst(f.x,f.y,34,['#fff','#f4efe6'],560,6,0,.6);sh(12);
 const e=src&&src.hp!==undefined&&!src.dead?src:eN(f);if(!e)return;f.frz=Math.max(f.frz,t+.2);
 if(1){f.frz=Math.max(f.frz,t+S.pyN*.13+.25);   /* a forward ground flurry */
  for(let i=0;i<S.pyN;i++)schedF(f,.08+i*.13,()=>{const t2=eN(f)||e,a2=Math.atan2(t2.y-f.y,t2.x-f.x);f.fa=a2;const [px,py]=hkIn(f.x+Math.cos(a2)*50,f.y+Math.sin(a2)*50,f.r);gMove(f,px,py,.1);hkArc(f,a2,S.pyR,.7,S.pyDmg,600,.06,i%2);});}
 else{const a=Math.atan2(e.y-f.y,e.x-f.x),[px,py]=hkIn(e.x+Math.cos(a)*(e.r+f.r+45),e.y+Math.sin(a)*(e.r+f.r+45),f.r);   /* or teleports into the air behind the target for a downward-angled riposte */
  hkFlash(f.x,f.y,f);f.x=px;f.y=py;f.vx=f.vy=0;hkFlash(px,py,f);f.air=t+.5;f.frz=Math.max(f.frz,t+.6);
  schedF(f,.2,()=>{const t2=e.dead?(eN(f)||e):e,b=Math.atan2(t2.y-f.y,t2.x-f.x)+(rnd()<.5?.55:-.55);f.fa=b;slashLine(f,f.x,f.y,f.x+Math.cos(b)*900,f.y+Math.sin(b)*900,34,S.pyBack,.3);sh(14);});}}
const _hkR=E.hkRiposte;E.hkRiposte=(f,src)=>f.id==='lace'?laceRip(f,src):_hkR(f,src);
function laceMoulinet(f){const S=ST.lace;f.frz=Math.max(f.frz,T()+S.mlCh+S.mlN*(S.mlTel+S.mlGap)+S.mlN*S.mlSl*.06+1);f.vx=f.vy=0;ring(f.x,f.y,100,'#fff',.4);burst(f.x,f.y,30,['#fff','#f4efe6'],400,5,0,.6);
 fx({k:'lmc',dur:S.mlCh,draw:(g,k)=>{g.save();g.globalAlpha=.4+.4*k;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,f.r+10+30*(1-k),0,7);g.stroke();g.restore();}});
 for(let c=0;c<S.mlN;c++){const t0=S.mlCh+c*(S.mlTel+S.mlGap);
  schedF(f,t0,()=>{const e=eN(f);if(!e)return;const cx=e.x,cy=e.y,R=S.mlR;   /* a white target circle appears on the target's position */
   fx({k:'lmt',dur:S.mlTel,draw:(g,k)=>{g.save();g.globalAlpha=.3+.6*k;g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();g.lineWidth=2;g.beginPath();g.arc(cx,cy,R*(1-k),0,7);g.stroke();g.beginPath();g.moveTo(cx-R,cy);g.lineTo(cx+R,cy);g.moveTo(cx,cy-R);g.lineTo(cx,cy+R);g.stroke();g.restore();}});
   schedF(f,S.mlTel,()=>{ring(cx,cy,R,'#fff',.3);const caught=foes(f).filter(o=>!o.hid&&!o.dead&&Math.hypot(o.x-cx,o.y-cy)<R+o.r*.5);if(!caught.length)return;
    const o=caught[0];o.frz=Math.max(o.frz||0,T()+S.mlSl*.06+.3);o.vx=o.vy=0;   /* caught: trapped inside a storm of pin slashes, then slammed down */
    for(let i=0;i<S.mlSl;i++)sched(i*.06,()=>{if(o.dead)return;const a=rnd()*Math.PI,L2=260;slashLine(f,o.x-Math.cos(a)*L2,o.y-Math.sin(a)*L2,o.x+Math.cos(a)*L2,o.y+Math.sin(a)*L2,16,S.mlDmg,.2);});
    sched(S.mlSl*.06+.1,()=>{if(o.dead)return;(E.so='lace',thud(1));sh(18);ring(o.x,o.y,R,'#fff',.4);ring(o.x,o.y,R*1.7,'#f4efe6',.55);burst(o.x,o.y,40,['#fff','#f4efe6'],700,6,0,.7);dmg(f,o,S.mlSlam,{noifr:1,snd:1});});});});}}
function laceSpiral(f){const S=ST.lace,e=eN(f);if(!e)return;const [ex,ey]=hkIn(e.x,e.y,f.r),a=Math.atan2(ey-f.y,ex-f.x),x0=f.x,y0=f.y,dist=Math.hypot(ex-x0,ey-y0),run=dist/S.spSp;f.fa=a;f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+S.spTel+run+.3);
 fx({k:'lsp',dur:S.spTel+.15,draw:(g,k)=>{g.save();g.globalAlpha=.1+.3*k;g.strokeStyle='#fff';g.lineWidth=S.lgW*.8;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(ex,ey);g.stroke();g.restore();}});
 schedF(f,S.spTel,()=>{(E.so='lace',whoosh());hkRun(f,x0,y0,ex,ey,S.spSp,S.lgW*.8,S.spDmg,()=>{laceFlourish(f);schedF(f,.25,()=>laceBack(f,S.rtDist));});   /* dashes at the target in circular pin swings */
  for(let i=0;i<S.spN;i++)schedF(f,i*run/S.spN,()=>{const px=f.x,py=f.y,rot=i*1.3;fx({k:'lss',dur:.22,draw:(g,k)=>{g.save();g.globalAlpha=1-k;g.strokeStyle='#fff';g.shadowColor='#fff';g.shadowBlur=12;g.lineWidth=7*(1-k);g.lineCap='round';g.beginPath();g.arc(px,py,S.spR*(.5+.5*k),rot,rot+4.2);g.stroke();g.restore();}});for(const o of foes(f))if(!o.hid&&Math.hypot(o.x-px,o.y-py)<S.spR+o.r*.5)dmg(f,o,S.spSw,{noifr:1,snd:1});});});}
const _tkLace=E.tick;E.tick=dt=>{_tkLace(dt);const S=ST.lace,t=T();for(const f of F){if(f.id!=='lace'||f.dead||f.dying||f.minion)continue;
  const ph=lacePh(f);if(!f.ph)f.ph=1;if(ph>f.ph){f.ph=ph;f.rage=1;f.flash=t+.3;ring(f.x,f.y,f.r*5,'#fff',.5);ring(f.x,f.y,f.r*9,'#f4efe6',.7);burst(f.x,f.y,40,['#fff','#f4efe6'],520,5,0,.8);sh(10);if(f.next>t+1)f.next=t+1;}
  if(f.kb&&t>=(f.lrN||0)){f.lrN=t+S.lrCd;f.kb=null;const cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,[px,py]=hkIn(2*cx-f.x,2*cy-f.y,f.r);   /* ledge recovery: leaps back to the opposite side */
   hkFlash(f.x,f.y,f);f.vx=f.vy=0;gMove(f,px,py,.35);}}};
const lcW=(fn,dur)=>[(f,e)=>{fn(f,e);schedF(f,dur(ST.lace)-.1,()=>{const t=eN(f);if(t&&!f.dead&&!f.dying&&E.mv('lace','parry')&&Math.hypot(t.x-f.x,t.y-f.y)<ST.lace.pyNear)laceParry(f);});},s=>dur(s)+s.pyDur];   /* Parry & Riposte is a passive: after an attack, if the enemy is too close she guards */
IMPL.lace={triple:lcW(laceTriple,s=>s.tcN*(s.tcTel+s.tcGap)+1),lunge:lcW(laceLunge,s=>s.lgN3*(s.lgTel+AR.w/s.lgSp+s.lgGap)+1),balestra:lcW(laceBalestra,s=>s.bsAir+.15+s.bsDive+1.4),moulinet:lcW(laceMoulinet,s=>s.mlCh+s.mlN*(s.mlTel+s.mlGap)+s.mlSl*.06+1),spiral:lcW(laceSpiral,s=>s.spTel+AR.w/s.spSp+1)};

/* ===================== LOST LACE (V19.2, reworked V19.3) ===================== */
const lvPh=f=>{const S=ST.lostlace;return f.hp<=f.mx*S.p4?4:f.hp<=f.mx*S.p3?3:f.hp<=f.mx*S.p2?2:1;};
const VB='#050508',VW='#e8e4ff',VV='#9a8cff',VD='#2a2440',rpick=a=>a[Math.floor(rnd()*a.length)];
function voidLine(f,x1,y1,x2,y2,w,dm,dur){if(dm>0){for(const o of foes(f))if(!o.hid&&segd(o.x,o.y,x1,y1,x2,y2)<w+o.r*.6)dmg(f,o,dm,{noifr:1,snd:1});}(E.so='lostlace',whoosh());
 fx({k:'vln',dur:dur||.24,draw:(g,k)=>{g.save();g.lineCap='round';g.globalAlpha=1-k*k;g.shadowColor=VV;g.shadowBlur=16;g.strokeStyle=VW;g.lineWidth=w*1.7*(1-k*.4);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.shadowBlur=0;g.strokeStyle=VB;g.lineWidth=w*1.15*(1-k*.4);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.restore();}});}
function tendril(f,x1,y1,x2,y2,w,dm){for(const o of foes(f))if(!o.hid&&segd(o.x,o.y,x1,y1,x2,y2)<w+o.r*.6)dmg(f,o,dm,{noifr:1,snd:1});(E.so='lostlace',whoosh());
 const a=Math.atan2(y2-y1,x2-x1),L2=Math.hypot(x2-x1,y2-y1),ph=rnd()*6;
 fx({k:'vtd',dur:.5,draw:(g,k)=>{const len=L2*Math.min(1,k*5),al=k<.6?1:1-(k-.6)/.4;g.save();g.translate(x1,y1);g.rotate(a);g.globalAlpha=al;g.beginPath();g.moveTo(0,-w);for(let i=1;i<=14;i++){const q=i/14;g.lineTo(len*q,-w*(1-q)+Math.sin(q*9+ph+k*14)*w*.35);}for(let i=14;i>=0;i--){const q=i/14;g.lineTo(len*q,w*(1-q)+Math.sin(q*9+ph+1+k*14)*w*.35);}g.closePath();g.fillStyle=VB;g.fill();g.shadowColor=VV;g.shadowBlur=12;g.strokeStyle=VW;g.lineWidth=2;g.stroke();g.restore();}});}
function vCirc(f,x,y,R,dm,n){(E.so='lostlace',thud(1));sh(12);const N=n||8;for(let i=0;i<N;i++){const a=i*Math.PI*2/N+rnd()*.2;voidLine(f,x-Math.cos(a)*R*1.2,y-Math.sin(a)*R*1.2,x+Math.cos(a)*R*1.2,y+Math.sin(a)*R*1.2,9,0,.32);}
 ring(x,y,R,VW,.35);ring(x,y,R*.6,VV,.4);burst(x,y,30,[VB,VV,VW],560,6,0,.6);for(const o of foes(f))if(!o.hid&&Math.hypot(o.x-x,o.y-y)<R+o.r*.6)dmg(f,o,dm,{noifr:1,snd:1});}
function farSpot(f){const es=foes(f).filter(e=>!e.dead&&!e.hid);let best=null,bd=-1;for(let i=0;i<24;i++){const [x,y]=hkIn(AR.x+f.r+rnd()*(AR.w-f.r*2),AR.y+f.r+rnd()*(AR.h-f.r*2),f.r);let d=1e9;for(const e of es)d=Math.min(d,Math.hypot(e.x-x,e.y-y));if(!es.length)d=Math.hypot(x-f.x,y-f.y);if(d>bd){bd=d;best=[x,y];}}return best||[f.x,f.y];}
const tele=(x0,y0,x1,y1,w,tel)=>fx({k:'vtl',dur:tel+.2,draw:(g,k)=>{const tt=tel/(tel+.2);g.save();g.globalAlpha=k<tt?.12+.35*(k/tt):.5*(1-(k-tt)/(1-tt));g.strokeStyle=VV;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.restore();}});
function colWave(f,xs,w,tel,dm,hold,td){const y1=AR.y,y2=AR.y+AR.h;
 fx({k:'vcw',dur:tel,draw:(g,k)=>{g.save();for(const x of xs){g.globalAlpha=.12+.4*k;g.fillStyle=VD;g.fillRect(x-w/2,y1,w,y2-y1);g.globalAlpha=.3+.5*k;g.strokeStyle=VW;g.lineWidth=2;g.setLineDash([12,10]);g.strokeRect(x-w/2,y1,w,y2-y1);}g.restore();}});
 schedF(f,tel,()=>{(E.so='lostlace',thud(1));sh(14);for(const o of foes(f))if(!o.hid)for(const x of xs)if(Math.abs(o.x-x)<w/2+o.r*.6){dmg(f,o,dm,{noifr:1,snd:1});break;}
  addH({k:'vcol',src:f,x:xs[0],y:y1,vx:0,vy:0,r:0,life:hold,nt:.2,
   upd:(h,dt)=>{h.nt-=dt;if(h.nt<=0){h.nt=.2;for(const o of foes(f))if(!o.hid)for(const x of xs)if(Math.abs(o.x-x)<w/2+o.r*.6){dmg(f,o,td,{noifr:1,snd:1});break;}}},
   draw:(g,h)=>{const tt=T(),el=tt-h.t0,al=Math.min(1,Math.max(0,(hold-el)/.2)+.0001),gr=Math.min(1,el/.12);g.save();g.globalAlpha=al;for(const x of xs){g.fillStyle='rgba(5,5,8,.7)';g.fillRect(x-w/2,y2-(y2-y1)*gr,w,(y2-y1)*gr);for(let s=0;s<3;s++){const off=(s-1)*w*.28;g.beginPath();for(let q=0;q<=24;q++){const yy=y2-(y2-y1)*gr*q/24,xx=x+off+Math.sin(q*.7+tt*9+s*2)*w*.18;if(q)g.lineTo(xx,yy);else g.moveTo(xx,yy);}g.lineCap='round';g.strokeStyle=VW;g.lineWidth=9;g.stroke();g.strokeStyle=VB;g.lineWidth=6;g.stroke();}}g.restore();}});});}
function vSpike(f,x,y,R,dm,tel){const ph=rnd()*6;   /* a small eruption of Void tendrils from the floor */
 fx({k:'vsp',dur:tel+.45,draw:(g,k)=>{const tt=tel/(tel+.45);g.save();if(k<tt){g.globalAlpha=.15+.35*(k/tt);g.strokeStyle=VW;g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();g.arc(x,y,R,0,7);g.stroke();}else{const q=(k-tt)/(1-tt),h=R*1.8*Math.sin(Math.min(1,q*1.6)*Math.PI*.5)*(1-q*.5);g.globalAlpha=1-q*q;g.fillStyle=VB;g.strokeStyle=VW;g.shadowColor=VV;g.shadowBlur=10;g.lineWidth=2;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(x+i*R*.5-R*.22,y);g.lineTo(x+i*R*.5+Math.sin(ph+i+q*8)*4,y-h*(1-Math.abs(i)*.3));g.lineTo(x+i*R*.5+R*.22,y);g.closePath();g.fill();g.stroke();}}g.restore();}});
 schedF(f,tel,()=>{burst(x,y,8,[VB,VV,VW],260,4,0,.4);for(const o of foes(f))if(!o.hid&&Math.hypot(o.x-x,o.y-y)<R+o.r*.6)dmg(f,o,dm,{noifr:1,snd:1});});}
function vDouble(f,o){const S=ST.lostlace;sh(10);   /* her pin connected: two quick slashes end the attack */
 for(let i=0;i<2;i++)schedF(f,i*.12,()=>{if(o.dead)return;const a=Math.atan2(o.y-f.y,o.x-f.x)+(i?.7:-.7),L2=240;voidLine(f,o.x-Math.cos(a)*L2,o.y-Math.sin(a)*L2,o.x+Math.cos(a)*L2,o.y+Math.sin(a)*L2,15,S.dbDmg,.22);});}
function vRun(f,x0,y0,x1,y1,sp,w,dm,done){const L2=Math.max(1,Math.hypot(x1-x0,y1-y0)),a=Math.atan2(y1-y0,x1-x0),tried=new Set();let s=0,gt=0;f.fa=a;
 addH({k:'vrun',src:f,x:x0,y:y0,r:0,life:L2/sp+1,upd:(h,dt)=>{f.frz=Math.max(f.frz,T()+.15);s=Math.min(L2,s+sp*dt);f.x=x0+Math.cos(a)*s;f.y=y0+Math.sin(a)*s;f.vx=f.vy=0;let hit=null;
  for(const o of foes(f))if(!tried.has(o)&&!o.hid&&!o.dead&&Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.r*.6+w/2-f.r*.2){tried.add(o);if(dmg(f,o,dm)!==false){hit=o;break;}}
  burst(f.x,f.y,3,[VV,VW],160,5,0,.45);gt+=dt;if(gt>.022){gt=0;const gx=f.x,gy=f.y;fx({k:'vgh',dur:.32,draw:(g,k)=>{g.save();g.globalAlpha=.5*(1-k);g.fillStyle=VV;g.beginPath();g.arc(gx,gy,Math.max(0,f.r*(1-k*.3)),0,7);g.fill();g.restore();}});}
  if(hit||s>=L2){h.life=0;f.vx=f.vy=0;if(hit)vDouble(f,hit);done&&done(!!hit);}}});}
function vLeap(f,cb){const S=ST.lostlace,e=eN(f);if(!e){cb();return;}const a=rnd()*6.283,[x,y]=hkIn(e.x+Math.cos(a)*S.lpD,e.y+Math.sin(a)*S.lpD,f.r);f.air=T()+S.lpT+.2;ring(f.x,f.y,f.r*2,VV,.3);gMove(f,x,y,S.lpT,cb);}
function vAway(f,d,tt,cb){const e=eN(f);const a=e?Math.atan2(f.y-e.y,f.x-e.x):rnd()*6.283,[x,y]=hkIn(f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,f.r);gMove(f,x,y,tt,cb);}
function vTend(f,aim,cb){const S=ST.lostlace,x=f.x,y=f.y,as=[];for(let i=0;i<S.tnN;i++)as.push(aim+(S.tnN>1?(i/(S.tnN-1)-.5)*2:0)*S.tnSpread*Math.PI/180);f.fa=aim;f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+S.tnTel+.4);
 fx({k:'vtt',dur:S.tnTel,draw:(g,k)=>{g.save();g.globalAlpha=.15+.4*k;g.strokeStyle=VW;g.lineWidth=2;g.setLineDash([10,8]);for(const a of as){g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*S.tnLen,y+Math.sin(a)*S.tnLen);g.stroke();}g.restore();}});
 as.forEach((a,i)=>schedF(f,S.tnTel+i*S.tnStag,()=>{if(!i)sh(10);tendril(f,x,y,x+Math.cos(a)*S.tnLen,y+Math.sin(a)*S.tnLen,S.tnW,S.tnDmg);}));
 schedF(f,S.tnTel+S.tnN*S.tnStag+.25,cb);}
function aTend(f,fin){const e=eN(f);if(!e){fin();return;}vTend(f,Math.atan2(e.y-f.y,e.x-f.x),()=>vAway(f,ST.lostlace.atBack,.35,fin));}   /* aerial: lashes diagonally down, propelled backwards */
function aLunge(f,fin){const S=ST.lostlace,e=eN(f);if(!e){fin();return;}const a=Math.atan2(e.y-f.y,e.x-f.x)+(rnd()-.5)*2*S.alDev*Math.PI/180,x0=f.x,y0=f.y,d=Math.hypot(e.x-f.x,e.y-f.y),[ex,ey]=hkIn(x0+Math.cos(a)*(d+S.alSlide),y0+Math.sin(a)*(d+S.alSlide),f.r);f.fa=a;f.frz=Math.max(f.frz,T()+S.alTel+.3);
 tele(x0,y0,ex,ey,S.alW,S.alTel);schedF(f,S.alTel,()=>{(E.so='lostlace',whoosh());sh(7);vRun(f,x0,y0,ex,ey,S.alSp,S.alW,S.alDmg,()=>schedF(f,.25,fin));});}
const aerial=(f,fin)=>rpick([aLunge,aTend])(f,fin);
function vTcut(f,fin){const S=ST.lostlace;let stop=0;
 const sl=i=>{if(stop||f.dead||f.dying)return;const t=eN(f);if(!t){stop=1;fin();return;}const d=Math.hypot(t.x-f.x,t.y-f.y),a=Math.atan2(t.y-f.y,t.x-f.x);
  if(i===2){if(d<S.tcNear){stop=1;fin();return;}if(d>S.tcFar){stop=1;vTend(f,a,fin);return;}}   /* third slash: cancelled when too close (parry) or swapped for Void Tendrils when far */
  const st=Math.min(S.tcStep,Math.max(0,d-f.r*2)),[px,py]=hkIn(f.x+Math.cos(a)*st,f.y+Math.sin(a)*st,f.r),hp0=t.hp;gMove(f,px,py,S.tcTel*.9);hkArc(f,a,S.tcR,S.tcAng*Math.PI/360,S.tcDmg,S.tcPush,S.tcTel,i%2);
  schedF(f,S.tcTel+.03,()=>{if(t.hp<hp0&&!t.dead){stop=1;fin();return;}if(i<2)schedF(f,S.tcGap,()=>sl(i+1));else{stop=1;fin();}});};sl(0);}
function vBal(f,fin){const S=ST.lostlace,e=eN(f);if(!e){fin();return;}let stop=0;const a0=Math.atan2(e.y-f.y,e.x-f.x),sg=rnd()<.5?1:-1,[ax,ay]=hkIn(f.x+Math.cos(a0+sg*.6)*S.bsLeap,f.y+Math.sin(a0+sg*.6)*S.bsLeap,f.r);f.air=T()+S.bsAir+.2;
 fx({k:'vbs',dur:S.bsAir,draw:(g,k)=>{g.save();g.strokeStyle=VW;g.shadowColor=VV;g.shadowBlur=14;g.lineWidth=5;g.globalAlpha=1-k*.5;const a=k*Math.PI*6,R=S.bsR*.8;g.beginPath();g.arc(f.x,f.y,R,a,a+2.2);g.stroke();g.beginPath();g.arc(f.x,f.y,R,a+Math.PI,a+Math.PI+2.2);g.stroke();g.restore();}});
 gMove(f,ax,ay,S.bsAir);   /* a circular slash around her as she leaps */
 fx({k:'vbci',dur:S.bsAir,draw:(g,k)=>{g.save();g.globalAlpha=.25+.5*k;g.strokeStyle=VW;g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,S.bsR,0,7);g.stroke();g.beginPath();g.arc(f.x,f.y,S.bsR*(1-k),0,7);g.stroke();g.restore();}});   /* base Lace's circle indicator */
 for(let k=1;k<=6;k++)schedF(f,S.bsAir*k/7,()=>{if(stop)return;for(const o of foes(f))if(!o.hid&&!o.dead&&Math.hypot(o.x-f.x,o.y-f.y)<S.bsR+o.r*.5&&dmg(f,o,S.bsDmg,{noifr:1})!==false){stop=1;vDouble(f,o);schedF(f,.5,fin);return;}});
 schedF(f,S.bsAir+.05,()=>{if(!stop){stop=1;aerial(f,fin);}});}   /* at the height of the jump: Aerial Lunge or Aerial Void Tendrils */
function vLLunge(f,fin){const S=ST.lostlace;let stop=0;
 const lg=(swipe,cb)=>{const e=eN(f);if(!e||stop){stop=1;fin();return;}const a0=Math.atan2(e.y-f.y,e.x-f.x),[bx,by]=hkIn(f.x-Math.cos(a0)*S.llBack,f.y-Math.sin(a0)*S.llBack,f.r);f.fa=a0;gMove(f,bx,by,S.llTel*.8);   /* raises her pin and steps back */
  schedF(f,S.llTel,()=>{const t=eN(f)||e,a=Math.atan2(t.y-f.y,t.x-f.x),x0=f.x,y0=f.y,[ex,ey]=hkIn(t.x+Math.cos(a)*S.llOver,t.y+Math.sin(a)*S.llOver,f.r);f.fa=a;tele(x0,y0,ex,ey,S.llW,.2);
   schedF(f,.2,()=>{(E.so='lostlace',whoosh());sh(7);const L2=Math.hypot(ex-x0,ey-y0);for(let q=S.llTStep;q<L2;q+=S.llTStep){const px=x0+Math.cos(a)*q,py=y0+Math.sin(a)*q;sched(q/S.llSp,()=>vSpike(f,px,py,S.llTR,S.llTDmg,S.llTTel));}   /* tendrils lash out of the ground behind her */
    vRun(f,x0,y0,ex,ey,S.llSp,S.llW,S.llDmg,hit=>{if(hit){stop=1;fin();return;}if(swipe){const t2=eN(f)||t;hkArc(f,Math.atan2(t2.y-f.y,t2.x-f.x),S.tcR,S.tcAng*Math.PI/360,S.llSwDmg,S.tcPush,.22,0);schedF(f,.5,()=>{stop=1;fin();});}else cb();});});});};
 lg(0,()=>schedF(f,S.llGap,()=>lg(0,()=>{const r=rnd();if(r<.6)schedF(f,S.llGap,()=>lg(1));else if(r<.8){const e=eN(f);if(!e){fin();return;}vTend(f,Math.atan2(e.y-f.y,e.x-f.x),fin);}else vBal(f,fin);})));}
function vLob(f,x0,y0,x1,y1,tt,R,dm){fx({k:'vlob',dur:tt,draw:(g,k)=>{g.save();g.globalAlpha=.25+.4*k;g.strokeStyle=VW;g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();g.arc(x1,y1,R,0,7);g.stroke();g.setLineDash([]);const x=x0+(x1-x0)*k,y=y0+(y1-y0)*k-Math.sin(k*Math.PI)*120;g.globalAlpha=1;g.fillStyle=VB;g.strokeStyle=VW;g.shadowColor=VV;g.shadowBlur=14;g.lineWidth=2.5;g.beginPath();g.arc(x,y,16,0,7);g.fill();g.stroke();g.restore();}});
 schedF(f,tt,()=>{ring(x1,y1,R,VW,.3);burst(x1,y1,14,[VB,VV,VW],380,5,0,.5);(E.so='lostlace',thud(0));sh(7);for(const o of foes(f))if(!o.hid&&Math.hypot(o.x-x1,o.y-y1)<R+o.r*.6)dmg(f,o,dm,{noifr:1,snd:1});});}
/* V39: Void Portals: three void vortex portals open at random places, each fires a Void Bolt at a nearby enemy, then shrinks away */
function vBolt(f,x,y,tx,ty,S){const a=Math.atan2(ty-y,tx-x),ux=Math.cos(a),uy=Math.sin(a),t0=T();(E.so='lostlace',whoosh());
 addH({k:'vbolt',src:f,x,y,r:S.prR,dmg:S.prDmg,life:3,die:1,o:{noifr:1,snd:1},upd:(h,dt)=>{h.x+=ux*S.prSp*dt;h.y+=uy*S.prSp*dt;if(outAR(h,120))h.life=0;if(Math.random()<dt*40)burst(h.x,h.y,1,[VV,VW],60,4,0,.3);},hit:h=>{burst(h.x,h.y,14,[VB,VV,VW],380,5,0,.5);ring(h.x,h.y,S.prR*3,VW,.3);(E.so='lostlace',thud(0));},
  draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(a);const tl=S.prR*4,gr=g.createLinearGradient(0,0,-tl,0);gr.addColorStop(0,'rgba(154,140,255,.7)');gr.addColorStop(1,'rgba(154,140,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(0,-S.prR*.8);g.lineTo(-tl,0);g.lineTo(0,S.prR*.8);g.fill();g.shadowColor=VV;g.shadowBlur=16;g.fillStyle=VB;g.strokeStyle=VW;g.lineWidth=2.5;g.beginPath();g.arc(0,0,S.prR,0,7);g.fill();g.stroke();g.restore();}});}
function vVortex(g,x,y,R,k,spin){g.save();g.translate(x,y);g.globalAlpha=Math.min(1,k*1.5);g.fillStyle=VB;g.shadowColor=VV;g.shadowBlur=18;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.strokeStyle=VW;g.lineWidth=3;g.stroke();g.shadowBlur=0;g.strokeStyle=VV;g.lineWidth=2.5;for(let i=0;i<3;i++){const a0=spin+i*2.094;g.beginPath();for(let q=0;q<=12;q++){const rr=R*(.15+.8*q/12),aa=a0+q*.28;if(q)g.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr);else g.moveTo(Math.cos(aa)*rr,Math.sin(aa)*rr);}g.stroke();}g.restore();}
function vProj(f,fin){const S=ST.lostlace,air=rnd()<.5;
 const cast=()=>{const total=(S.prN-1)*S.prInt+.3+S.prWait+.3;f.frz=Math.max(f.frz,T()+total+.3);f.fa=f.fa||0;ring(f.x,f.y,f.r*2.2,VW,.3);
  for(let i=0;i<S.prN;i++){const [px,py]=hkIn(AR.x+60+rnd()*(AR.w-120),AR.y+60+rnd()*(AR.h-120),30),d0=i*S.prInt,t0=T()+d0;let shot=0;
   fx({k:'vport',dur:d0+.3+S.prWait+.3,draw:(g,k)=>{const q=T()-t0;if(q<0)return;const gr=Math.min(1,q/.3),sr=q>.3+S.prWait?Math.max(0,1-(q-.3-S.prWait)/.3):1;vVortex(g,px,py,S.prPR*gr*sr,gr*sr,q*9);}});
   schedF(f,d0+.3+S.prWait,()=>{if(shot)return;shot=1;const es=foes(f).filter(o=>!o.hid&&!o.dead);let t=null,bd=1e9;for(const o of es){const d=Math.hypot(o.x-px,o.y-py);if(d<bd){bd=d;t=o;}}if(t&&bd<=S.prRange*1.6)vBolt(f,px,py,t.x,t.y,S);});}
  schedF(f,total+.1,()=>air?vAway(f,S.atBack*1.2,.35,fin):fin());};
 if(air)vLeap(f,cast);else cast();}
/* V39: Void Saws: six blobs scatter around the arena, half a second after landing each becomes a void vortex sawblade that spins for a second, then shrinks away */
function vBlobs(f,fin){const S=ST.lostlace,air=rnd()<.5;
 const cast=()=>{f.frz=Math.max(f.frz,T()+S.bbFly+S.bbDelay+S.bbSaw+.5);f.air=T()+.5;
  for(let i=0;i<S.bbN;i++){const [lx,ly]=hkIn(AR.x+50+rnd()*(AR.w-100),AR.y+50+rnd()*(AR.h-100),S.bbR*.4),sx=f.x,sy=f.y;   /* scattered at random */
   addH({k:'vblob',src:f,x:sx,y:sy,vx:0,vy:0,r:S.bbR0,dmg:S.bbFlyDmg,die:1,life:S.bbFly+.5,o:{noifr:1,snd:1},
    upd:(h,dt)=>{const k=Math.min(1,(T()-h.t0)/S.bbFly);h.x=sx+(lx-sx)*k;h.y=sy+(ly-sy)*k;if(k>=1){h.life=0;vSaw(f,lx,ly);}},
    hit:h=>burst(h.x,h.y,6,[VV,VW],240,3,0,.4),
    draw:(g,h)=>{const k=Math.min(1,(T()-h.t0)/S.bbFly);g.save();g.fillStyle=VB;g.strokeStyle=VW;g.shadowColor=VV;g.shadowBlur=12;g.lineWidth=2.5;g.beginPath();g.arc(h.x,h.y-Math.sin(k*Math.PI)*70,Math.max(1,h.r),0,7);g.fill();g.stroke();g.restore();}});}
  schedF(f,S.bbFly+S.bbDelay+S.bbSaw+.4,()=>air?vAway(f,S.atBack*1.2,.35,fin):fin());};
 if(air)vLeap(f,cast);else cast();}
function vSaw(f,x,y){const S=ST.lostlace,t0=T();let tk=0;const tot=S.bbDelay+S.bbSaw+.3;
 addH({k:'vsaw',src:f,x,y,r:0,life:tot,upd:(h,dt)=>{const q=T()-t0;if(q<S.bbDelay||q>S.bbDelay+S.bbSaw)return;tk-=dt;if(tk>0)return;tk=S.bbTick;const R=S.bbR*(q>S.bbDelay?1:0);for(const o of foes(f))if(!o.hid&&!o.dead&&Math.hypot(o.x-x,o.y-y)<R+o.r*.6)dmg(f,o,S.bbDmg,{noifr:1,snd:1});},
  draw:g=>{const q=T()-t0;g.save();if(q<S.bbDelay){const k=q/S.bbDelay;g.globalAlpha=.4+.4*Math.sin(k*30);g.fillStyle=VB;g.strokeStyle=VW;g.lineWidth=2;g.beginPath();g.arc(x,y,S.bbR0*(1+k*.5),0,7);g.fill();g.stroke();g.globalAlpha=.3;g.setLineDash([6,6]);g.beginPath();g.arc(x,y,S.bbR,0,7);g.stroke();}
   else{const s=q-S.bbDelay,gr=Math.min(1,s/.12),sr=s>S.bbSaw?Math.max(0,1-(s-S.bbSaw)/.3):1,R=S.bbR*gr*sr,sp=s*26;g.translate(x,y);g.shadowColor=VV;g.shadowBlur=16;g.fillStyle=VB;g.strokeStyle=VW;g.lineWidth=3;g.beginPath();for(let i=0;i<16;i++){const a=sp+i*Math.PI/8,rr=i%2?R*.8:R;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}g.closePath();g.fill();g.stroke();g.shadowBlur=0;g.strokeStyle=VV;g.lineWidth=2.5;for(let i=0;i<3;i++){const a0=-sp*1.3+i*2.094;g.beginPath();for(let w=0;w<=10;w++){const rr=R*(.1+.65*w/10),aa=a0+w*.3;if(w)g.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr);else g.moveTo(Math.cos(aa)*rr,Math.sin(aa)*rr);}g.stroke();}}
   g.restore();}});}
function vCols(f,fin){const S=ST.lostlace,xs=[];for(let i=0;i<S.cvN;i++)xs.push(AR.x+AR.w*(i+.5)/S.cvN);   /* four evenly spaced columns sprout as she begins her next attack */
 f.fa=-1.5708;f.frz=Math.max(f.frz,T()+S.cvTel);ring(f.x,f.y,80,VW,.3);colWave(f,xs,S.cvW,S.cvTel,S.cvDmg,S.cvHold,S.cvTick);
 schedF(f,S.cvTel*.55,()=>vLeap(f,()=>aerial(f,fin)));}
function waveOne(f,dir,delay){const S=ST.lostlace,e=eN(f),x0=dir>0?AR.x-S.wvW:AR.x+AR.w+S.wvW,gy=cl((e?e.y:AR.y+AR.h/2)+(rnd()-.5)*300,AR.y+S.wvGap/2,AR.y+AR.h-S.wvGap/2);
 schedF(f,delay,()=>{for(const q of H)if(q.life>0&&q.src&&q.src.tm!==f.tm&&q.r>0)q.life=0;   /* the wave destroys any lingering tools */
  const tp=AR.y,bt=AR.y+AR.h,ex=dir>0?AR.x:AR.x+AR.w;sh(8);
  fx({k:'vwt',dur:S.wvTel,draw:(g,k)=>{g.save();g.globalAlpha=.15+.4*Math.abs(Math.sin(k*18));g.fillStyle=VD;g.fillRect(dir>0?ex:ex-30,tp,30,gy-S.wvGap/2-tp);g.fillRect(dir>0?ex:ex-30,gy+S.wvGap/2,30,bt-gy-S.wvGap/2);g.globalAlpha=.6;g.strokeStyle=VW;g.lineWidth=3;g.setLineDash([10,8]);g.beginPath();g.moveTo(AR.x,gy-S.wvGap/2);g.lineTo(AR.x+AR.w,gy-S.wvGap/2);g.moveTo(AR.x,gy+S.wvGap/2);g.lineTo(AR.x+AR.w,gy+S.wvGap/2);g.stroke();g.restore();}});
  schedF(f,S.wvTel,()=>{(E.so='lostlace',thud(1));sh(16);const hit=new Set();
   addH({k:'vwave',src:f,x:x0,y:AR.y,vx:0,vy:0,r:0,life:(AR.w+S.wvW*3)/S.wvSp+.4,
    upd:(h,dt)=>{h.x+=dir*S.wvSp*dt;for(const o of foes(f)){if(o.hid||hit.has(o))continue;if(Math.abs(o.x-h.x)<S.wvW/2+o.r*.5&&Math.abs(o.y-gy)>S.wvGap/2-o.r*.3){hit.add(o);if(dmg(f,o,S.wvDmg,{noifr:1,snd:1})!==false){o.vx=dir*S.wvPush;o.vy=0;}}}if((dir>0&&h.x>AR.x+AR.w+S.wvW*2)||(dir<0&&h.x<AR.x-S.wvW*2))h.life=0;},
    draw:(g,h)=>{const tt=T(),x=h.x,tail=dir*-S.wvW*3,y1=AR.y,y2=AR.y+AR.h,top=gy-S.wvGap/2,bot=gy+S.wvGap/2;g.save();g.beginPath();g.rect(AR.x-4,AR.y-4,AR.w+8,AR.h+8);g.clip();const seg=(ya,yb)=>{if(yb<=ya)return;g.beginPath();g.moveTo(x+tail,ya);g.lineTo(x,ya);for(let yy=ya;yy<=yb;yy+=14)g.lineTo(x+dir*(S.wvW*.5+Math.sin(yy*.05+tt*8)*18),yy);g.lineTo(x,yb);g.lineTo(x+tail,yb);g.closePath();g.fillStyle=VB;g.fill();g.shadowColor=VV;g.shadowBlur=18;g.strokeStyle=VW;g.lineWidth=3;g.stroke();g.shadowBlur=0;};seg(y1,top);seg(bot,y2);g.restore();}});});});}
const waveTime=s=>s.wvTel+(AR.w+s.wvW*3)/s.wvSp+.4;
function vWaves(f){const S=ST.lostlace,one=waveTime(S),dir=rnd()<.5?1:-1;   /* she dives and stays under while two waves sweep the arena, first one way and then the other */
 voidOut(f,2*one+.3);waveOne(f,dir,S.vaT+.4);waveOne(f,-dir,S.vaT+.4+one);}
function vMou(f,fin){const S=ST.lostlace,e=eN(f);if(!e){fin();return;}const R=S.lmR,n=2+Math.floor(rnd()*3),cs=[[e.x,e.y]];   /* 2-4 circles, one on the target; she teleports through them and ends on the raised one */
 for(let q=0;q<80&&cs.length<n;q++){const [x,y]=hkIn(AR.x+AR.w*rnd(),AR.y+AR.h*rnd(),R*.5);if(cs.every(c=>Math.hypot(c[0]-x,c[1]-y)>R*1.6))cs.push([x,y]);}
 const byD=cs.slice(1).sort((a,b)=>Math.hypot(a[0]-e.x,a[1]-e.y)-Math.hypot(b[0]-e.x,b[1]-e.y)),elev=byD[0]||cs[0],order=cs.filter(c=>c!==elev).sort(()=>rnd()-.5);order.push(elev);
 f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+S.lmTel+order.length*S.lmStep+3);ring(f.x,f.y,100,VW,.4);
 fx({k:'vmt',dur:S.lmTel,draw:(g,k)=>{g.save();g.shadowColor=VV;g.shadowBlur=12;for(const c of cs){const up=c===elev?-S.lmRise:0;g.globalAlpha=.3+.6*k;g.strokeStyle=VW;g.lineWidth=4;g.beginPath();g.arc(c[0],c[1]+up,R,0,7);g.stroke();g.lineWidth=2;g.beginPath();g.arc(c[0],c[1]+up,R*(1-k),0,7);g.stroke();if(up){g.setLineDash([8,8]);g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(c[0],c[1]+up);g.stroke();g.setLineDash([]);}}g.restore();}});
 const slam=()=>{let tx=f.x,ty=f.y;const t=eN(f);if(t&&Math.hypot(t.x-f.x,t.y-f.y)>S.lmFar){const a=Math.atan2(f.y-t.y,f.x-t.x);[tx,ty]=hkIn(t.x+Math.cos(a)*120,t.y+Math.sin(a)*120,f.r);hkFlash(f.x,f.y,f);f.x=tx;f.y=ty;hkFlash(tx,ty,f);}   /* too far: teleports next to the target to slam */
  vCirc(f,f.x,f.y,S.lmEndR,S.lmEndDmg,10);for(let i=0;i<S.lmTN;i++){const a=rnd()*6.283,d=60+rnd()*S.lmTRange,[px,py]=hkIn(f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,S.lmTR);vSpike(f,px,py,S.lmTR,S.lmTDmg,.4+rnd()*.3);}schedF(f,1.1,fin);};
 const step=i=>{if(f.dead||f.dying)return;if(i>=order.length){slam();return;}const c=order[i],up=c===elev?0:0;hkFlash(f.x,f.y,f);f.x=c[0];f.y=c[1];f.vx=f.vy=0;hkFlash(c[0],c[1],f);
  for(let q=0;q<7;q++)sched(q*.03,()=>{const a=rnd()*Math.PI,L2=R*1.1;voidLine(f,c[0]-Math.cos(a)*L2,c[1]-Math.sin(a)*L2,c[0]+Math.cos(a)*L2,c[1]+Math.sin(a)*L2,10,0,.22);});ring(c[0],c[1],R,VW,.3);
  const caught=foes(f).filter(o=>!o.hid&&!o.dead&&Math.hypot(o.x-c[0],o.y-c[1])<R+o.r*.5);
  if(caught.length){const o=caught[0];o.frz=Math.max(o.frz||0,T()+S.lmSl*.06+.4);o.vx=o.vy=0;   /* caught: a torrent of slashes, then slammed into the floor, ending the attack */
   for(let q=0;q<S.lmSl;q++)sched(q*.06,()=>{if(o.dead)return;const a=rnd()*Math.PI,L2=260;voidLine(f,o.x-Math.cos(a)*L2,o.y-Math.sin(a)*L2,o.x+Math.cos(a)*L2,o.y+Math.sin(a)*L2,14,S.lmSlDmg,.22);});
   sched(S.lmSl*.06+.12,()=>{if(o.dead)return;f.x=o.x;f.y=o.y;vCirc(f,o.x,o.y,S.lmEndR*.8,S.lmSlam,10);schedF(f,.8,fin);});return;}
  for(const o of foes(f))if(!o.hid&&Math.hypot(o.x-c[0],o.y-c[1])<R+o.r*.5)dmg(f,o,S.lmDmg,{noifr:1,snd:1});
  schedF(f,S.lmStep,()=>step(i+1));};
 schedF(f,S.lmTel,()=>step(0));}
/* --- the Void: every attack ends by sinking into it (or a parry / hop first) --- */
function voidOut(f,extra){const S=ST.lostlace;if(f.dead||f.dying)return;const t=T(),ph=lvPh(f),gm=ph===2||ph===4?.55:ph===3?1.3:1,gp=S.vaGap*gm+(extra||0),ex=f.x,ey=f.y;f.vt0=t;f.vt1=t+S.vaT+gp;f.invT=Math.max(f.invT||0,f.vt1+.1);f.frz=Math.max(f.frz,f.vt1);
 ring(f.x,f.y,f.r*2.5,VW,.35);burst(f.x,f.y,30,[VB,VV,VW],420,5,0,.6);
 if((ph===2&&rnd()<S.ldvC)||ph>=3)colWave(f,[ex],S.ldvW,S.vaT+gp,S.ldvDmg,.4,5);   /* Lashing Dive: a column lashes from where she sank, as she resurfaces */
 schedF(f,S.vaT,()=>{const [x,y]=farSpot(f);f.x=x;f.y=y;f.vx=f.vy=0;});
 schedF(f,S.vaT+gp,()=>{ring(f.x,f.y,f.r*3,VW,.4);ring(f.x,f.y,f.r*5,VV,.5);burst(f.x,f.y,34,[VB,VV,VW],520,5,0,.7);sh(6);const b=rnd()*6.283;f.vx=Math.cos(b)*f.sp;f.vy=Math.sin(b)*f.sp;f.frz=0;});}
function vHop(f){const S=ST.lostlace,n=1+Math.floor(rnd()*2),adv=rnd()<.5;   /* small hops to close in or back off, up to two in a row */
 const h=i=>{if(i>=n||f.dead||f.dying)return;const e=eN(f);if(!e)return;const a=Math.atan2(e.y-f.y,e.x-f.x)+(adv?0:Math.PI),[x,y]=hkIn(f.x+Math.cos(a)*S.hopD,f.y+Math.sin(a)*S.hopD,f.r);f.air=T()+S.hopT+.1;gMove(f,x,y,S.hopT,()=>h(i+1));};h(0);}
function lvEnd(f){const S=ST.lostlace,e=eN(f);if(f.dead||f.dying)return;if(!f.pyGo&&e&&E.mv('lostlace','parry')&&Math.hypot(e.x-f.x,e.y-f.y)<S.pyNear){f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+.55);schedF(f,.5,()=>{f.pyGo=1;lvEnd(f);});return;}   /* V45.10: parries start half a second later */
 
 if(e&&E.mv('lostlace','parry')&&Math.hypot(e.x-f.x,e.y-f.y)<S.pyNear){f.pyGo=0;E.parryStar(f);f.pry=T()+S.pyDur;f.fa=-1.5708;f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+S.pyDur+.1);   /* passive Parry & Riposte */
  fx({k:'vpy',dur:S.pyDur,draw:(g,k)=>{g.save();g.globalAlpha=.3+.2*Math.sin(k*40);g.strokeStyle=VW;g.shadowColor=VV;g.shadowBlur=12;g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,f.r+12+Math.sin(k*30)*3,0,7);g.stroke();g.restore();}});
  schedF(f,S.pyDur,()=>{f.pry=0;schedF(f,Math.max(0,(f.rip||0)-T())+.05,()=>lvEnd2(f));});return;}
 f.pyGo=0;lvEnd2(f);}
function lvEnd2(f){const S=ST.lostlace;if(f.dead||f.dying)return;if(rnd()<S.hopC){vHop(f);return;}voidOut(f);}
const lvWrap=(fn,dur,noEnd)=>[(f,e)=>{let done=0;const fin=()=>{if(done||f.dead||f.dying)return;done=1;const S=ST.lostlace;if(!noEnd){f.next=Math.min(f.next,T()+S.vaT+S.vaGap+S.gap+.5);f.frz=Math.min(f.frz,T()+.1);lvEnd(f);}};fn(f,fin);if(!noEnd)schedF(f,dur(ST.lostlace)-.05,fin);},s=>dur(s)+(noEnd?0:s.vaT+s.vaGap+s.pyDur+.6)];
function vRip(f,src){const S=ST.lostlace,t=T();E.parryFx(f);f.pry=0;f.flash=t+.2;E.sfx&&(E.so='lostlace',E.sfx('kzBlock',1,1.25));ring(f.x,f.y,f.r+40,VW,.25);ring(f.x,f.y,f.r+120,VV,.4);burst(f.x,f.y,34,[VB,VV,VW],560,6,0,.6);sh(12);
 const e=src&&src.hp!==undefined&&!src.dead?src:eN(f);if(!e)return;f.frz=Math.max(f.frz,t+.2);
 if(rnd()<.5){f.rip=t+S.pyN*.1+.4;f.frz=Math.max(f.frz,f.rip);   /* dashes forward slightly into a quick flurry */
  for(let i=0;i<S.pyN;i++)schedF(f,.08+i*.1,()=>{const t2=eN(f)||e,a=Math.atan2(t2.y-f.y,t2.x-f.x)+(rnd()-.5)*.5;f.fa=a;const [px,py]=hkIn(f.x+Math.cos(a)*45,f.y+Math.sin(a)*45,f.r);gMove(f,px,py,.08);voidLine(f,f.x,f.y,f.x+Math.cos(a)*S.pyR,f.y+Math.sin(a)*S.pyR,18,S.pyDmg,.18);});}
 else{const a=Math.atan2(e.y-f.y,e.x-f.x),[px,py]=hkIn(e.x+Math.cos(a)*(e.r+f.r+45),e.y+Math.sin(a)*(e.r+f.r+45),f.r);f.rip=t+.35+S.pyN*.08+.6;f.frz=Math.max(f.frz,f.rip);   /* or teleports behind it, flurries downwards and leaps away */
  hkFlash(f.x,f.y,f);f.x=px;f.y=py;f.vx=f.vy=0;hkFlash(px,py,f);f.air=t+.7;
  for(let i=0;i<S.pyN;i++)schedF(f,.2+i*.08,()=>{const t2=e.dead?(eN(f)||e):e,b=Math.atan2(t2.y-f.y,t2.x-f.x)+(rnd()-.5)*.4;f.fa=b;voidLine(f,f.x,f.y,f.x+Math.cos(b)*S.pyR*1.3,f.y+Math.sin(b)*S.pyR*1.3,18,S.pyDmg,.18);});
  schedF(f,.3+S.pyN*.08,()=>vAway(f,S.atBack*1.4,.3));}}
const _hkR2=E.hkRiposte;E.hkRiposte=(f,src)=>f.id==='lostlace'?vRip(f,src):_hkR2(f,src);
L.lostlace=f=>{const t=T(),r=f.r;let al=1;if(f.vt0!==undefined){if(t<f.vt0+ST.lostlace.vaT&&t>=f.vt0)al=1-(t-f.vt0)/ST.lostlace.vaT;else if(t>=f.vt0+ST.lostlace.vaT&&t<f.vt1)al=0;else if(t>=f.vt1&&t<f.vt1+.3)al=(t-f.vt1)/.3;}
 if(al<=0)return;g.save();g.globalAlpha=al;const up=f.pry>t,a=up?-1.5708:(f.fa||0);
 for(let i=0;i<7;i++){const q=t*1.6+i*.9,rr=r*(1.15+.35*Math.sin(t*3+i));g.strokeStyle='rgba(154,140,255,'+(.3+.2*Math.sin(t*4+i))+')';g.lineWidth=2.5;g.lineCap='round';g.beginPath();g.arc(f.x,f.y,rr,q,q+.7);g.stroke();}
 body(f,t<f.flash?'#fff':VB,VW,3);drawPin(g,f.x+Math.cos(a+.9)*r*.92,f.y+Math.sin(a+.9)*r*.92,a,r*2.7,r,1);
 if(up){g.globalAlpha=.55+.25*Math.sin(t*40);g.strokeStyle=VW;g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,r+8,0,7);g.stroke();}
 g.restore();hpt(f,'#fff','#000');};
const _tkLost=E.tick;E.tick=dt=>{_tkLost(dt);const t=T();for(const f of F){if(f.id!=='lostlace'||f.dead||f.dying||f.minion)continue;const ph=lvPh(f);if(!f.ph)f.ph=1;
  if(ph>f.ph){f.ph=ph;f.rage=1;f.flash=t+.3;ring(f.x,f.y,f.r*5,VW,.5);ring(f.x,f.y,f.r*9,VV,.7);burst(f.x,f.y,50,[VB,VV,VW],560,6,0,.8);sh(14);if(f.next>t+1)f.next=t+1;
   const want={2:'cols',3:'wave',4:'lmou'}[ph],q=E.seq(f),i=q.findIndex(a=>IMPL.lostlace[want]&&a[1]===IMPL.lostlace[want][0]);if(i>=0)f.qi=i;}}};   /* each new phase opens with its signature attack */
const lw=(fn,d,ne)=>lvWrap(fn,d,ne);
IMPL.lostlace={tcut:lw(vTcut,s=>s.tcN*(s.tcTel+s.tcGap)+s.tnTel+s.tnN*s.tnStag+.8),llunge:lw(vLLunge,s=>3*(s.llTel+.4+AR.w/s.llSp+s.llGap)+s.tnTel+1.6),tend:lw((f,fin)=>{const t=eN(f);if(!t){fin();return;}vTend(f,Math.atan2(t.y-f.y,t.x-f.x),fin);},s=>s.tnTel+s.tnN*s.tnStag+.6),
 atend:lw((f,fin)=>vLeap(f,()=>aTend(f,fin)),s=>s.lpT+s.tnTel+s.tnN*s.tnStag+1),alunge:lw((f,fin)=>vLeap(f,()=>aLunge(f,fin)),s=>s.lpT+s.alTel+(s.lpD+s.alSlide)/s.alSp+.8),bal:lw(vBal,s=>s.bsAir+s.tnTel+s.tnN*s.tnStag+1.2),
 cols:lw(vCols,s=>s.cvTel+s.lpT+s.tnTel+s.tnN*s.tnStag+1.5),proj:lw(vProj,s=>s.lpT+(s.prN-1)*s.prInt+.9+s.prWait+1),blob:lw(vBlobs,s=>s.lpT+s.bbFly+s.bbDelay+s.bbSaw+1),
 wave:lw(vWaves,s=>2*waveTime(s)+.3+s.vaT+s.vaGap+.5,1),lmou:lw(vMou,s=>s.lmTel+5*s.lmStep+s.lmSl*.06+2.6)};

/* ===================== ASRIEL (V20) ===================== */
const RB=['#ff3b3b','#ff9d2e','#ffe94a','#4cff6a','#3fb6ff','#a56bff'];
const hsl=(k,l)=>'hsl('+(((k*360)%360)+360)%360+',95%,'+(l||64)+'%)';
function asStar(g,x,y,R,rot,fill,stroke){g.beginPath();for(let i=0;i<10;i++){const rr=i%2?R*.45:R,a=rot+i*Math.PI/5-1.5708;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}g.closePath();g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=1.6;g.stroke();}}
const SPR={},starSpr=(hue,R)=>{const q=(Math.round((((hue%1)+1)%1)*24))%24,key=q+'_'+Math.round(R);let c=SPR[key];if(!c){const sz=Math.ceil(R*2+6);c=document.createElement('canvas');c.width=c.height=sz;asStar(c.getContext('2d'),sz/2,sz/2,R,0,hsl(q/24),'#fff');SPR[key]=c;}return c;};   /* pre-rendered stars: no per-frame gradients or shadow blur */
let asCnt=0;
const outAR=(h,m)=>h.x<AR.x-m||h.x>AR.x+AR.w+m||h.y<AR.y-m||h.y>AR.y+AR.h+m;
function asShot(f,x,y,vx,vy,r,dm,life,hue,ex){const g0=T();if(asCnt>380&&!(ex&&ex.big))return null;asCnt++;return addH(Object.assign({k:'asp',src:f,x,y,vx,vy,r,dmg:dm,life,die:1,o:{snd:1},rot:rnd()*6,
 upd:(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;h.rot+=dt*5;if(outAR(h,120))h.life=0;},
 hit:h=>burst(h.x,h.y,5,[RB[0],RB[2],RB[4]],220,3,0,.35),
 draw:(g,h)=>{const c=starSpr(hue+(T()-g0)*.4,Math.max(2,h.r*1.5));g.save();g.translate(h.x,h.y);g.rotate(h.rot);g.drawImage(c,-c.width/2,-c.height/2);g.restore();}},ex||{}));}
const asGone=f=>f.dead||f.dying;
const asS=(id,v,r)=>{E.so='asriel';play(id,v||1,r||1);};   /* V45.12: Asriel's Undertale sound set */
const asP2=()=>asS('asHeavy');   /* phase 2 transition */
/* --- Fire Magic: twin swaying streams of rotating fireballs --- */
function asFire(f){const S=ST.asriel;gMove(f,AR.x+AR.w/2,AR.y+AR.h*.22,.4);const t0=T();
 for(let e=0;e<2;e++){addH({k:'asfe',src:f,x:AR.x+AR.w*(e?.7:.3),y:AR.y+6,r:0,life:S.fmDur+.5,nt:.3,
  upd:(h,dt)=>{const el=T()-t0;if(asGone(f)){h.life=0;return;}const ph=el*S.fmSw+e*Math.PI,bx=AR.x+AR.w*(e?.7:.3);h.x=bx+Math.sin(ph)*AR.w*S.fmAmp;h.nt-=dt;if(el>.3&&el<S.fmDur&&h.nt<=0){h.nt=S.fmInt;
    addH({k:'asfb',src:f,x:h.x,y:AR.y+4,vx:Math.cos(ph)*AR.w*S.fmAmp*S.fmSw*.45,vy:S.fmSp,r:S.fmR,dmg:0,life:3.2,die:1,o:{snd:1},rot:rnd()*6,upd:(q,d2)=>{q.x+=q.vx*d2;q.y+=q.vy*d2;q.rot+=d2*9;if(q.y>AR.y+AR.h+60)q.life=0;},
     hit:q=>{burst(q.x,q.y,14,['#ffb347','#ff5a1f','#fff'],320,4,0,.5);ring(q.x,q.y,q.r*3,'#ff9a2e',.3);blast(f,q.x,q.y,q.r*3,S.fmDmg,{noifr:1,snd:1});},   /* V48.5: stars explode on contact */
     draw:(g,q)=>{g.save();g.translate(q.x,q.y);g.rotate(q.rot);const gr=g.createRadialGradient(0,0,1,0,0,q.r*1.5);gr.addColorStop(0,'#fff6c8');gr.addColorStop(.5,'#ff9a2e');gr.addColorStop(1,'rgba(255,60,20,0)');g.fillStyle=gr;g.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3,rr=i%2?q.r*1.5:q.r*.9;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}g.closePath();g.fill();g.restore();}});}},
  draw:(g,h)=>{g.save();g.globalAlpha=.9;g.fillStyle='#ff9a2e';g.shadowColor='#ff5a1f';g.shadowBlur=16;g.beginPath();g.arc(h.x,AR.y+10,12,0,7);g.fill();g.restore();}});}}
/* --- Star Blazing: stars from the upper corners that detonate into rings of small stars --- */
function asVolley(f,n,dur){const S=ST.asriel;for(let i=0;i<n;i++)schedF(f,i*dur/n,()=>{const left=i%2===0,x0=left?AR.x+12:AR.x+AR.w-12,y0=AR.y+12,tx=AR.x+AR.w*(.2+.6*rnd()),ty=AR.y+AR.h*(.35+.4*rnd()),a=Math.atan2(ty-y0,tx-x0),d=Math.hypot(tx-x0,ty-y0),fuse=d/S.sbSp,hue=rnd();asS('asStar',1,Math.pow(.94,Math.floor(i/3)));   /* pitch drops a little every 3 stars */
 const pop=h=>{if(h.ex1)return;h.ex1=1;h.life=0;asS('asBoom');ring(h.x,h.y,50,hsl(hue),.3);burst(h.x,h.y,14,RB,320,4,0,.5);const o0=rnd()*6;for(let k=0;k<S.sbK;k++){const b=o0+k*Math.PI*2/S.sbK;asShot(f,h.x,h.y,Math.cos(b)*S.sbSSp,Math.sin(b)*S.sbSSp,S.sbSR,S.sbSDmg,S.sbLife,hue+k/S.sbK*.5);}};
 asShot(f,x0,y0,Math.cos(a)*S.sbSp,Math.sin(a)*S.sbSp,S.sbR,0,fuse+1,hue,{big:1,
  upd:(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;h.rot+=dt*5;if(T()-h.t0>=fuse)pop(h);},
  hit:h=>{if(h.ex1)return;blast(f,h.x,h.y,S.sbR*2.2,S.sbDmg,{noifr:1,snd:1});pop(h);}});});}   /* V49.2: Star Blazing stars explode on enemy contact */
const AS_PAUSE=1.2;   /* lets the spellcast sound play before any star appears */
function asStarBlaze(f){const S=ST.asriel;asS('asSpell');gMove(f,AR.x+AR.w/2,AR.y+AR.h*.3,.4);schedF(f,AS_PAUSE,()=>asVolley(f,S.sbN,S.sbDur));}
/* --- Galacta Blazing: a Star Blazing volley, then a colossal star that explodes into a spiral --- */
function asGalacta(f){const S=ST.asriel,cx=AR.x+AR.w/2,cy=AR.y+AR.h/2;asS('asSpell');gMove(f,cx,AR.y+AR.h*.3,.4);schedF(f,AS_PAUSE,()=>asVolley(f,S.gaVol,3.2));
 const t0=3.4+AS_PAUSE,hit=new Set();schedF(f,t0,()=>{let ph=0;asS('asStar',1,.4);addH({k:'asmega',src:f,x:cx,y:AR.y-S.gaR,r:0,life:S.gaDesc+.6,
  upd:(h,dt)=>{const k=Math.min(1,(T()-h.t0)/S.gaDesc);h.y=AR.y-S.gaR+(cy-(AR.y-S.gaR))*k;for(const o of foes(f))if(!o.hid&&!hit.has(o)&&Math.hypot(o.x-h.x,o.y-h.y)<S.gaR*.8+o.r*.5){hit.add(o);dmg(f,o,S.gaDmg,{noifr:1,snd:1});}
   if(k>=1&&!h.ex){h.ex=1;h.life=0;asS('asBoom',1,.7);sh(24);sFlash('#fff',.4);ring(h.x,h.y,S.gaR*1.4,'#fff',.5);burst(h.x,h.y,60,RB,900,6,0,.8);const n=Math.round(S.gaDur/S.gaInt);   /* a rapid, dense spiral of pellet stars */
    for(let i=0;i<n;i++)sched(i*S.gaInt,()=>{if(asGone(f)&&!f.dying)return;for(let a=0;a<S.gaArms;a++){const b=i*S.gaTurn+a*Math.PI*2/S.gaArms;asShot(f,cx,cy,Math.cos(b)*S.gaSp,Math.sin(b)*S.gaSp,S.gaPR,S.gaPDmg,3.5,i*.02+a/S.gaArms);}});}},
  draw:(g,h)=>{g.save();g.globalAlpha=.9;g.shadowColor='#fff';g.shadowBlur=30;asStar(g,h.x,h.y,S.gaR,T()*.6,'rgba(255,230,120,.85)','#fff');asStar(g,h.x,h.y,S.gaR*.55,-T()*.9,'rgba(255,120,220,.8)','#fff');g.restore();}});});}
/* --- Shocker Breaker: exclamation warnings, then towering lightning and wide sweeping waves --- */
const asBot=x=>{for(let y=AR.y+AR.h-2;y>AR.y;y-=6){const q=E.fit(x,y,3);if(Math.abs(q[0]-x)<.5&&Math.abs(q[1]-y)<.5)return y;}return AR.y+AR.h;};   /* bottom edge of the arena at this x (the plus arena has notches) */
function bolt(f,xs,w,dm){asS((f.litN=(f.litN||0)+1)%2?'asLit1':'asLit2');sh(14);sFlash('#fff6a0',.25);for(const o of foes(f))if(!o.hid)for(const x of xs)if(Math.abs(o.x-x)<w/2+o.r*.6){dmg(f,o,dm,{noifr:1,snd:1});break;}
 const seeds=xs.map(()=>rnd()*9);fx({k:'asbolt',dur:.35,draw:(g,k)=>{g.save();E.arPath(g);g.clip();g.globalAlpha=1-k*k;g.lineJoin='round';xs.forEach((x,j)=>{g.fillStyle='rgba(255,246,160,'+(.3*(1-k))+')';g.fillRect(x-w/2,AR.y,w,AR.h);for(let p=0;p<7;p++){g.beginPath();for(let y=AR.y,i=0;y<=AR.y+AR.h+40;y+=40,i++){const xx=x+Math.sin(i*1.1+seeds[j]+k*14)*w*.04;if(i)g.lineTo(xx,y);else g.moveTo(xx,y);}g.strokeStyle=p===6?'#fff':RB[p];g.lineWidth=p===6?w*.12:w*(.86-p*.11);g.shadowColor=RB[p%6];g.shadowBlur=p===0?14:0;g.stroke();}});g.restore();}});}
/* the warning: a red-bordered square with an exclamation mark at the bottom of the arena, as wide as the bolt that is about to land */
function warnCols(xs,w,tel){fx({k:'aswn',dur:tel,draw:(g,k)=>{g.save();E.arPath(g);g.clip();const on=Math.sin(k*30)>-.3,bw=Math.max(4,w*.09);for(const x of xs){const y=asBot(x)-w-2;g.globalAlpha=on?1:.45;g.fillStyle='rgba(40,0,0,.55)';g.fillRect(x-w/2,y,w,w);g.strokeStyle='#ff2a2a';g.lineWidth=bw;g.strokeRect(x-w/2+bw/2,y+bw/2,w-bw,w-bw);g.fillStyle='#ff2a2a';g.font='bold '+Math.round(w*.75)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('!',x,y+w/2+2);}g.restore();}});}
/* seven rounds: two of evenly spaced bolts (a gap as wide as a bolt between them, swapping gaps the second time), three single bolts aimed at the enemy, then two more evenly spaced rounds with bolts 50% wider */
function asShock(f){const S=ST.asriel,cx=AR.x+AR.w/2;asS('asSpell');f.litN=0;gMove(f,cx,AR.y+AR.h*.25,.4);const base=1.1+S.skTel;
 [[0,1,0],[1,1,.33],[-1,1,.99],[-1,1,1.32],[-1,1,1.65],[0,1.5,2.31],[1,1.5,2.64]].forEach(([off,sc,at])=>{const w=S.skW*sc;   /* strikes land .33s apart, with a .66s breather after rounds 2 and 5 */
  schedF(f,base+at-S.skTel,()=>{const xs=[];if(off<0){const e=eN(f);xs.push(e?cl(e.x,AR.x+w/2,AR.x+AR.w-w/2):AR.x+w+rnd()*(AR.w-2*w));}else for(let x=AR.x+w/2+off*w;x<=AR.x+AR.w-w/2+.5;x+=(LONG?3:2)*w)xs.push(x);   /* V47.1: on the medium and large arenas the gaps between the arena-wide beams are twice as wide (2 beam widths instead of 1) */
   warnCols(xs,w,S.skTel);schedF(f,S.skTel,()=>bolt(f,xs,w,S.skDmg));});});}
/* --- Chaos Saber: one blade cleaves along the enemy; on the 7th cut a second blade appears and the two cross --- */
function asSlash(f,a,px,py,S,mute,after){const dx=Math.cos(a),dy=Math.sin(a),L2=2200;
 fx({k:'assw',dur:S.csTel+.4,draw:(g,k)=>{const tt=S.csTel/(S.csTel+.4);g.save();E.arPath(g);g.clip();g.lineCap='round';if(k<tt){g.globalAlpha=.25+.5*(k/tt);g.strokeStyle='#fff';g.lineWidth=3;g.setLineDash([14,10]);g.beginPath();g.moveTo(px-dx*L2,py-dy*L2);g.lineTo(px+dx*L2,py+dy*L2);g.stroke();}else{const q=(k-tt)/(1-tt);g.globalAlpha=1-q;RB.forEach((c,j)=>{g.strokeStyle=c;g.lineWidth=S.csW*(1-j*.14)*(1-q*.5);g.beginPath();g.moveTo(px-dx*L2,py-dy*L2);g.lineTo(px+dx*L2,py+dy*L2);g.stroke();});g.strokeStyle='#fff';g.lineWidth=S.csW*.12;g.beginPath();g.moveTo(px-dx*L2,py-dy*L2);g.lineTo(px+dx*L2,py+dy*L2);g.stroke();}g.restore();}});
 schedF(f,S.csTel,()=>{if(!mute)asS('asCut');sh(16);f.cutT=T();for(const o of foes(f))if(!o.hid&&segd(o.x,o.y,px-dx*L2,py-dy*L2,px+dx*L2,py+dy*L2)<S.csW/2+o.r*.6)dmg(f,o,S.csDmg,{noifr:1,snd:1});if(after)after();});}
function asSaber(f){const S=ST.asriel,cx=AR.x+AR.w/2,N=S.csN,gap=S.csTel+S.csGap,t7=.5+N*gap,PA=1.1;gMove(f,cx,AR.y+AR.h/2,.4);asS('asSword');f.sab=T()+t7+PA+S.csTel+1.2;f.sab2=0;f.cutT=-9;f.sw=1;
 for(let i=0;i<N;i++)schedF(f,.5+i*gap,()=>{const e=eN(f);if(!e)return;const a=(i%2?-1:1)*(.55+rnd()*.5)+(rnd()<.5?0:Math.PI);f.fa=a;f.sw=i%2?-1:1;f.cutT=-9;asSlash(f,a,e.x,e.y,S);});   /* plain cuts: no stars */
 schedF(f,t7,()=>{if(asGone(f))return;asS('asSega');f.sab2=T();f.cutT=-9;const e=eN(f);if(e)f.fa=Math.atan2(e.y-f.y,e.x-f.x);   /* he pauses while a second blade appears */
  schedF(f,PA,()=>{const e2=eN(f);if(!e2||asGone(f))return;const px=e2.x,py=e2.y,a0=(rnd()<.5?-1:1)*(.55+rnd()*.5),a1=a0+.55,a2=a0-.55;f.fa=a0;f.sw=1;f.cutT=-9;
   asSlash(f,a1,px,py,S,0,()=>{   /* the two cuts cross: cosmetic slashes, and stars burst out of the crossing point */
    sh(22);sFlash('#fff',.3);ring(px,py,90,'#fff',.3);burst(px,py,24,RB,500,4,0,.5);const n=S.csSparks*2,o0=rnd()*6;for(let k=0;k<n;k++){const b=o0+k*Math.PI*2/n,sp=220+rnd()*240;asShot(f,px,py,Math.cos(b)*sp,Math.sin(b)*sp,9,S.csSpDmg,1.8,rnd());}
    const seeds=[rnd()*6,rnd()*6,rnd()*6];fx({k:'asxs',dur:.4,draw:(g,k)=>{g.save();E.arPath(g);g.clip();g.lineCap='round';g.strokeStyle='#fff';g.shadowColor='#fff';g.shadowBlur=14;for(const [a,wd] of [[a1,1],[a2,1],[a0+1.57+seeds[0]*.2,.45],[a0+seeds[1]*.5,.35],[a0-1.2+seeds[2]*.2,.3]]){const L=360*(.4+.6*Math.min(1,k*4)),dx=Math.cos(a)*L,dy=Math.sin(a)*L;g.globalAlpha=(1-k)*wd+.05;g.lineWidth=(10-8*k)*wd;g.beginPath();g.moveTo(px-dx,py-dy);g.lineTo(px+dx,py+dy);g.stroke();}g.restore();}});});
   asSlash(f,a2,px,py,S,1);});});}
/* --- Chaos Buster: arm cannon, energy bullets, then a rainbow laser --- */
function rbBeam(g,x,y,a,len,w,al){g.save();g.translate(x,y);g.rotate(a);g.lineCap='butt';g.globalAlpha=al;RB.forEach((c,j)=>{g.fillStyle=c;const ww=w*(1-j*.15)*(1+.05*Math.sin(T()*30+j));g.shadowColor=c;g.shadowBlur=14;g.fillRect(0,-ww/2,len,ww);});g.shadowBlur=0;g.fillStyle='#fff';g.fillRect(0,-w*.1,len,w*.2);g.restore();}
/* a diamond bullet: a white-rimmed black square standing on its corner with a white heart. It never rotates */
function drawDia(g,x,y,r){const s=r*1.5;g.save();g.translate(x,y);g.beginPath();g.moveTo(0,-s);g.lineTo(s,0);g.lineTo(0,s);g.lineTo(-s,0);g.closePath();g.fillStyle='#000';g.fill();g.lineWidth=Math.max(2,r*.28);g.strokeStyle='#fff';g.stroke();g.beginPath();g.moveTo(0,-s*.42);g.lineTo(s*.42,0);g.lineTo(0,s*.42);g.lineTo(-s*.42,0);g.closePath();g.fillStyle='#fff';g.fill();g.restore();}
function asDia(f,x,y,vx,vy,r,dm){return addH({k:'asp',src:f,x,y,vx,vy,r,dmg:dm,life:3.5,die:1,o:{snd:1},upd:(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;if(outAR(h,80))h.life=0;},hit:h=>burst(h.x,h.y,4,['#fff','#bfe9ff'],200,3,0,.3),draw:(g,h)=>drawDia(g,h.x,h.y,h.r)});}
/* Chaos Buster: he dashes to a bottom corner, a plain blaster appears and nine waves of diamonds (3 lanes, 4 lanes, 3 ...) follow flashing warning lanes; the finisher charges (rainbow panels light up along the blaster) and fires a beam */
function asBuster(f){const S=ST.asriel,e0=eN(f),left=e0?e0.x>AR.x+AR.w/2:rnd()<.5,bx=left?AR.x+f.r+14:AR.x+AR.w-f.r-14,by=AR.y+AR.h-f.r-10;
 f.cbRb=0;f.cb=T()+.6+S.cbN*S.cbInt+.4+S.cbTel+S.cbDur+1.2;gMove(f,bx,by,.3);(E.so='asriel',whoosh());
 const aimAt=()=>{const e=eN(f);if(e)f.fa=Math.atan2(e.y-f.y,e.x-f.x);};aimAt();
 for(let i=0;i<S.cbN;i++)schedF(f,.6+i*S.cbInt,()=>{const e=eN(f);if(!e)return;const nl=i%2?4:3,sp=1.5/(nl-1);f.fa=Math.atan2(AR.y+AR.h/2-f.y,AR.x+AR.w/2-f.x)+(rnd()-.5)*.1;const a0=f.fa,mx=f.x+Math.cos(a0)*f.r*3.7,my=f.y+Math.sin(a0)*f.r*3.7;   /* he aims first: the middle of the fan is where the blaster points, and the lanes start at its muzzle */   /* the lanes fan out over almost 90 degrees from the corner */
  const lanes=[];for(let k=0;k<nl;k++)lanes.push(a0+(k-(nl-1)/2)*sp);
  fx({k:'asbl',dur:S.cbTW,draw:(g,k)=>{g.save();E.arPath(g);g.clip();g.globalAlpha=(Math.sin(k*34)>-.2?.75:.25);g.strokeStyle='#ff4a4a';g.lineWidth=3;g.setLineDash([16,10]);for(const a of lanes){g.beginPath();g.moveTo(mx,my);g.lineTo(mx+Math.cos(a)*2600,my+Math.sin(a)*2600);g.stroke();}g.restore();}});
  for(let q=0;q<3;q++)schedF(f,q*S.cbTW/3,()=>asS('asTarget'));   /* the target blips while the lanes flash */
  schedF(f,S.cbTW,()=>{for(let j=0;j<S.cbLn;j++)schedF(f,j*.07,()=>{if(asGone(f))return;const x0=f.x+Math.cos(f.fa)*f.r*3.7,y0=f.y+Math.sin(f.fa)*f.r*3.7;for(const a of lanes)asDia(f,x0,y0,Math.cos(a)*S.cbSp,Math.sin(a)*S.cbSp,S.cbR,S.cbDmg);if(j===0)asS('asBullet');});});});
 const t1=.6+S.cbN*S.cbInt+.4;schedF(f,t1,()=>{const e=eN(f);if(!e)return;aimAt();asS('asSega');
  fx({k:'asbc',dur:S.cbTel,draw:(g,k)=>{f.cbRb=k;aimAt();g.save();g.globalAlpha=.3+.4*k;g.strokeStyle='#fff';g.lineWidth=2;g.setLineDash([12,8]);g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x+Math.cos(f.fa)*2000,f.y+Math.sin(f.fa)*2000);g.stroke();g.setLineDash([]);g.globalAlpha=.8;g.fillStyle=hsl(k*3);g.beginPath();g.arc(f.x+Math.cos(f.fa)*f.r*3.9,f.y+Math.sin(f.fa)*f.r*3.9,6+k*22,0,7);g.fill();g.restore();}});
  schedF(f,S.cbTel,()=>{aimAt();f.cbRb=1;sh(18);asS('asCharge');addH({k:'asbeam',src:f,x:f.x,y:f.y,r:0,life:S.cbDur+.1,nt:0,
   upd:(h,dt)=>{const e2=eN(f);if(e2){const d=rotD(f.fa,Math.atan2(e2.y-f.y,e2.x-f.x));f.fa+=cl(d,-S.cbTurn*dt,S.cbTurn*dt);}h.nt-=dt;if(h.nt<=0){h.nt=.1;const mx=f.x+Math.cos(f.fa)*f.r*3.7,my=f.y+Math.sin(f.fa)*f.r*3.7,ex=mx+Math.cos(f.fa)*2200,ey=my+Math.sin(f.fa)*2200;for(const o of foes(f))if(!o.hid&&segd(o.x,o.y,mx,my,ex,ey)<S.cbW/2+o.r*.6)dmg(f,o,S.cbDmg2,{noifr:1,snd:1});}if(T()-h.t0>S.cbDur)h.life=0;},
   draw:(g,h)=>{g.save();g.beginPath();g.rect(AR.x,AR.y,AR.w,AR.h);g.clip();const k=(T()-h.t0)/S.cbDur;rbBeam(g,f.x+Math.cos(f.fa)*f.r*3.7,f.y+Math.sin(f.fa)*f.r*3.7,f.fa,2400,S.cbW*Math.min(1,k*8)*(1-Math.max(0,k-.85)*5),1);g.restore();}});});});}
/* --- Hyper Goner: a domain. A smaller goat-skull vortex inhales enemies and damaging diamonds. Longforms limit its range --- */
/* Hyper Goner is now a real domain (E.dom): it opens when he first falls, has a cooldown shared with every other domain, and if the cooldown is running he skips straight to phase 2 */
function asSwitch(f){const S=ST.asriel;asP2();sh(14);sFlash('#fff',.5);ring(f.x,f.y,160,'#fff',.6);burst(f.x,f.y,60,RB,800,6,0,.9);f.dying=0;f.as2=1;f.rage=1;f.mx=S.p2hp;f.hp=S.p2hp;f.invT=T()+.8;f.frz=T()+.3;f.next=T()+1;f.flash=T()+.4;f.qi=0;f.gen++;}
function asDomain(f){const S=ST.asriel,cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,RM=LONG?S.hgR:Math.hypot(AR.w,AR.h)*.6;f.dying=1;f.hp=1;f.gen++;f.vx=f.vy=0;f.x=cx;f.y=cy;f.sab=f.cb=0;f.invT=T()+S.domExp+S.hgT+2;
 startDomain(f);const D=E.dom;D.kind='asriel';D.cx=cx;D.cy=cy;D.Rmax=RM;f.lab='HYPER GONER';f.frz=T()+1e6;}
function asGoner(f,D){asS('asLaugh');asS('asSuck');const S=ST.asriel,t0=T(),cx=D.cx,cy=D.cy,RM=D.Rmax,EX=.05;f.dying=1;f.hid=1;f.hp=1;f.gen++;f.vx=f.vy=0;f.invT=t0+S.hgT+2;   /* invisible and untargetable until phase 2 */f.frz=t0+S.hgT+2;f.sab=f.cb=0;D.end=t0+S.hgT+.15;
 hkFlash&&hkFlash(f.x,f.y,f);sh(12);sFlash('#000',.4);const Rn=el=>RM*Math.min(1,el/EX);
 fx({k:'asgone',dur:S.hgT,draw:(g,k)=>{const el=k*S.hgT,R=Rn(el),gr=Math.min(1,el/EX);g.save();g.beginPath();g.rect(AR.x,AR.y,AR.w,AR.h);g.clip();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();g.fillStyle='rgba(6,0,14,'+.78*gr+')';g.fillRect(cx-R,cy-R,R*2,R*2);
  for(let i=0;i<4;i++){g.strokeStyle='rgba(200,170,255,'+.2*gr+')';g.lineWidth=3;g.beginPath();for(let a=0;a<=6.3;a+=.12){const q=((el*.5+i/4+a/40)%1);g.lineTo(cx+Math.cos(a*3+el*3+i)*R*(1-q)*.95,cy+Math.sin(a*3+el*3+i)*R*(1-q)*.95);}g.stroke();}
  g.restore();g.save();g.strokeStyle='rgba(220,200,255,'+.8*gr+')';g.lineWidth=4;g.shadowColor='#c9a8ff';g.shadowBlur=18;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();g.restore();   /* the domain's edge */
  g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();for(let i=0;i<40;i++){const ph=((el*.4+i*.137)%1),rad=R*Math.pow(1-ph,1.5)+30,a=i*2.399+el*1.2*(1+ph),sz=3+7*ph;g.save();g.translate(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad);g.globalAlpha=gr*(.3+.7*ph);g.fillStyle=i%3?'#bfe9ff':'#fff';g.beginPath();g.moveTo(0,-sz);g.lineTo(sz,0);g.lineTo(0,sz);g.lineTo(-sz,0);g.closePath();g.fill();g.restore();}g.restore();   /* diamonds and debris spiral in */
  const s=34+34*gr+4*Math.sin(el*8);g.save();g.globalAlpha=gr;g.shadowColor='#c9a8ff';g.shadowBlur=18;g.fillStyle='#f4f1f8';
  for(const sd of[-1,1]){g.beginPath();g.moveTo(cx+sd*s*.5,cy-s*.55);g.quadraticCurveTo(cx+sd*s*1.15,cy-s*.75,cx+sd*s*1.05,cy-s*1.45);g.quadraticCurveTo(cx+sd*s*.8,cy-s*.95,cx+sd*s*.35,cy-s*.7);g.closePath();g.fill();}   /* horns */
  g.beginPath();g.ellipse(cx,cy-s*.1,s*.72,s*.66,0,0,7);g.fill();g.beginPath();g.moveTo(cx-s*.34,cy+s*.3);g.lineTo(cx-s*.26,cy+s*.95);g.lineTo(cx+s*.26,cy+s*.95);g.lineTo(cx+s*.34,cy+s*.3);g.closePath();g.fill();g.shadowBlur=0;   /* a goat's skull: round cranium, narrow muzzle */
  g.fillStyle='#000';for(const sd of[-1,1]){g.beginPath();g.ellipse(cx+sd*s*.3,cy-s*.15,s*.17,s*.22,sd*.2,0,7);g.fill();g.beginPath();g.ellipse(cx+sd*s*.08,cy+s*.5,s*.05,s*.09,0,0,7);g.fill();}
  g.strokeStyle='#000';g.lineWidth=2;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(cx+i*s*.1,cy+s*.7);g.lineTo(cx+i*s*.1,cy+s*.95);g.stroke();}g.restore();}});
 addH({k:'asinhale',src:f,x:cx,y:cy,r:0,life:S.hgT,nt:.07,upd:(h,dt)=>{const el=T()-h.t0,gr=Math.min(1,el/EX),R=Rn(el);for(const o of foes(f)){if(o.hid||o.dead)continue;const dx=cx-o.x,dy=cy-o.y,d=Math.hypot(dx,dy)||1;if(d<R&&d>20){const q=E.fit(o.x+dx/d*S.hgPull*gr*dt,o.y+dy/d*S.hgPull*gr*dt,o.r);o.x=q[0];o.y=q[1];}}
  h.nt-=dt;if(h.nt<=0&&el>EX*.6&&el<S.hgT-.6){h.nt=S.hgInt;const a=rnd()*6.283,rad=R*.95;   /* damaging diamonds are sucked toward the skull */
   addH({k:'asdia',src:f,x:cx+Math.cos(a)*rad,y:cy+Math.sin(a)*rad,vx:0,vy:0,r:20,dmg:S.hgDDmg,life:5,die:1,o:{snd:1},rad,ang:a,sp:S.hgDSp,rot:rnd()*6,
    upd:(q,d2)=>{q.sp*=1+d2*.9;q.rad-=q.sp*d2;q.ang+=d2*(1.1+80/Math.max(60,q.rad));q.x=cx+Math.cos(q.ang)*q.rad;q.y=cy+Math.sin(q.ang)*q.rad;if(q.rad<25)q.life=0;},
    hit:q=>burst(q.x,q.y,5,['#bfe9ff','#fff'],220,3,0,.35),
    draw:(g,q)=>drawDia(g,q.x,q.y,q.r)});}}});
 sched(S.hgT,()=>{if(f.dead)return;asP2();sh(34);sFlash('#fff',.8);ring(cx,cy,RM,'#fff',.7);burst(cx,cy,80,RB,1100,6,0,1);   /* the timeline shatters */
  for(const o of foes(f))if(!o.hid&&!o.dead&&Math.hypot(o.x-cx,o.y-cy)<RM)dmg(f,o,S.hgEnd,{noifr:1,snd:1});
  f.hid=0;f.dying=0;f.as2=1;f.rage=1;f.mx=S.p2hp;f.hp=S.p2hp;f.invT=T()+.8;f.frz=T()+.5;f.next=T()+1.6;f.flash=T()+.4;f.qi=0;f.gen++;});}
/* --- Phase 2: Rainbow Bolts. Each bolt follows an arc along the side of the arena (no homing) down toward the bottom; once it reaches the end of that path its homing grows exponentially. Contact with an enemy or the far wall pops it --- */
const asReach=(x,y,ux,uy,r)=>{let d=0;for(;d<2800;d+=8){const px=x+ux*(d+8),py=y+uy*(d+8),q=E.fit(px,py,r);if(Math.abs(q[0]-px)>.5||Math.abs(q[1]-py)>.5)break;}return d;};   /* how far a ball can travel from here in a direction */
function asWings(f){const S=ST.asriel,cx=AR.x+AR.w/2;asS('asSpell');gMove(f,cx,AR.y+AR.h*.28,.4);f.wing=T()+S.wgDur+.6;
 const n=Math.round(S.wgDur/S.wgInt);for(let i=0;i<n;i++)schedF(f,.5+i*S.wgInt,()=>{if(asGone(f))return;if(i%2===0)asS('asStar');for(let k=0;k<S.wgN;k++){
  if(asCnt>380)break;asCnt++;const side=(i+k)%2?1:-1,x0=f.x+side*f.r*3.2,y0=f.y-f.r*.4,hue=rnd();
  const dx=Math.max(50,asReach(x0,y0,side,0,8)-40)*(.65+.35*rnd()),dy=Math.max(50,asReach(x0+side*dx,y0,0,1,8)-44)*(.7+.3*rnd())/1.18;   /* the hook at the end of the arc dips 18% below dy, so scale it to stay clear of the floor */   /* each bolt bends down at its own depth, so they fan out */
  const rot=(rnd()-.5)*.1,cr=Math.cos(rot),sr=Math.sin(rot),TE=1.75,tr=[];let th=0,hm=-1;   /* hm < 0: still following its path */
  const P=q=>{const ox=side*dx*Math.sin(q),oy=dy*(1-Math.cos(q));return[x0+ox*cr-oy*sr,y0+ox*sr+oy*cr];},D=q=>{const ox=side*dx*Math.cos(q),oy=dy*Math.sin(q);return[ox*cr-oy*sr,ox*sr+oy*cr];};
  const boom=h=>{burst(h.x,h.y,12,RB,320,4,0,.5);ring(h.x,h.y,34,hsl(hue),.3);};
  addH({k:'asbolt',src:f,x:x0,y:y0,vx:0,vy:0,r:S.wgR,dmg:S.wgDmg,life:12,die:1,o:{snd:1},tr,
   upd:(h,dt)=>{if(hm<0){const d=D(th);th+=S.wgSp*dt/Math.max(30,Math.hypot(d[0],d[1]));if(th>=TE){th=TE;hm=0;const a=Math.atan2(D(TE)[1],D(TE)[0]);h.vx=Math.cos(a)*S.wgSp;h.vy=Math.sin(a)*S.wgSp;}const q=P(th);h.x=q[0];h.y=q[1];}
    else{hm+=dt;const e=nearest(h,foes(f).filter(o=>!o.hid));let a=Math.atan2(h.vy,h.vx);if(e){const d=rotD(a,Math.atan2(e.y-h.y,e.x-h.x)),trn=Math.min(18,S.wgTurn*Math.exp(2.2*hm));a+=cl(d,-trn*dt,trn*dt);}h.vx=Math.cos(a)*S.wgSp;h.vy=Math.sin(a)*S.wgSp;h.x+=h.vx*dt;h.y+=h.vy*dt;
     const q=E.fit(h.x,h.y,3),nx=q[0]-h.x,ny=q[1]-h.y,nl=Math.hypot(nx,ny);if(nl>.5){const ux=nx/nl,uy=ny/nl,dv=h.vx*ux+h.vy*uy;if(dv<0){h.vx-=dv*ux;h.vy-=dv*uy;}h.x=q[0];h.y=q[1];}}   /* walls never destroy a bolt: it slides along them until its homing pulls it back toward an enemy */   /* reached the far wall */
    tr.push([h.x,h.y,T()]);while(tr.length&&T()-tr[0][2]>S.wgTrail)tr.shift();},
   hit:h=>boom(h),
   draw:(g,h)=>{g.save();g.lineCap='round';g.lineJoin='round';for(let j=1;j<tr.length;j++){const k=j/tr.length;g.globalAlpha=k*.85;g.strokeStyle=hsl(hue+tr[j][2]*.6);g.lineWidth=2+S.wgR*1.6*k;g.beginPath();g.moveTo(tr[j-1][0],tr[j-1][1]);g.lineTo(tr[j][0],tr[j][1]);g.stroke();}
    g.globalAlpha=1;g.fillStyle='#fff';g.shadowColor=hsl(hue+T()*.6);g.shadowBlur=12;g.beginPath();g.arc(h.x,h.y,S.wgR*1.1,0,7);g.fill();g.restore();}});}});}
/* --- Final: Angel of Death --- */
function asFinal(f){const S=ST.asriel,t0=T(),cx=AR.x+AR.w/2;f.dying=1;f.hp=0;f.gen++;f.vx=f.vy=0;f.invT=t0+S.fbT+1;f.frz=t0+S.fbT+1;f.wing=t0+S.fbT+.5;f.fbT=t0;f.sab=f.cb=0;gMove(f,cx,AR.y+AR.h*.3,.5);sFlash('#fff',.3);
 {const e=eN(f);f.fa=e?Math.atan2(e.y-f.y,e.x-f.x):1.5708;}const ch=S.fbCh,dur=S.fbT-ch;   /* aimed at the closest enemy from the very start */
 asS('asSpell');asS('asSega');fx({k:'asfc',dur:ch,draw:(g,k)=>{g.save();g.globalAlpha=.3+.6*k;g.fillStyle=hsl(k*2);g.shadowColor='#fff';g.shadowBlur=30;g.beginPath();g.arc(f.x,f.y+f.r*.2,4+k*40,0,7);g.fill();g.restore();}});
 sched(ch,()=>{if(f.dead)return;{const e=eN(f);if(e)f.fa=Math.atan2(e.y-f.y,e.x-f.x);}sh(24);asS('asCharge');const frozen=new Set();addH({k:'asfin',src:f,x:f.x,y:f.y,r:0,life:dur+.1,nt:0,
  upd:(h,dt)=>{const el=T()-h.t0;if(T()>=(h.hl||0)){h.hl=T()+1.4;asS('asHold');}const e=eN(f);if(e){const d=rotD(f.fa,Math.atan2(e.y-f.y,e.x-f.x));f.fa+=cl(d,-S.fbTurn*dt,S.fbTurn*dt);}h.nt-=dt;if(h.nt<=0){h.nt=.12;const w=S.fbW*Math.min(1,el*3)*(1+el*.06),dm=S.fbD0+(S.fbD1-S.fbD0)*Math.min(1,el/dur),ex=f.x+Math.cos(f.fa)*2400,ey=f.y+Math.sin(f.fa)*2400;
    for(const o of foes(f))if(!o.hid&&!o.dead&&segd(o.x,o.y,f.x,f.y,ex,ey)<w/2+o.r*.6){o.frz=Math.max(o.frz||0,T()+.25);o.vx=o.vy=0;dmg(f,o,dm,{noifr:1,snd:1});}}   /* the SOUL is locked in place while the beam surges */
   if(el>dur)h.life=0;sh(3);},
  draw:(g,h)=>{const el=T()-h.t0,w=S.fbW*Math.min(1,el*3)*(1+el*.06);g.save();g.beginPath();g.rect(AR.x,AR.y,AR.w,AR.h);g.clip();rbBeam(g,f.x,f.y,f.fa,2400,w,1);g.restore();}});});
 sched(S.fbT,()=>{if(f.dead)return;sh(30);sFlash('#fff',.7);ring(f.x,f.y,AR.w*.4,'#fff',.6);burst(f.x,f.y,80,RB,900,6,0,1);f.dying=0;f.deathDone=1;if(F.some(o=>!o.dead&&!o.dying&&!o.minion&&o.tm!==f.tm))E.die(f);else{f.hp=Math.max(1,f.hp);f.invT=0;f.frz=0;}});}   /* he survives if every enemy is already dead */   /* then he dies if enemies remain */
const _tkAs=E.tick;E.tick=dt=>{_tkAs(dt);if(F.some(f=>f.id==='asriel'))asCnt=H.reduce((n,q)=>n+(q.k==='asp'&&q.life>0?1:0),0);};
E.asGo=asGoner;
E.asDeath=f=>{if(!f.as2){if(!E.mv('asriel','goner'))return false;if(E.dom||T()<E.domCdEnd)asSwitch(f);else asDomain(f);return true;}if(!E.mv('asriel','final'))return false;asFinal(f);return true;};
/* Chaos Saber (a notched blade, thorny guard and hooked grip) and Chaos Buster (a white barrel with rainbow panels, grey crown and a spiked flare) */
function drawSaberShape(g,L,t){g.save();g.fillStyle='#fff';g.strokeStyle='#fff';g.shadowColor=hsl(t*.5);g.shadowBlur=12;g.lineCap='round';g.lineJoin='round';
 g.lineWidth=L*.06;g.beginPath();g.moveTo(0,L*.02);g.lineTo(L*.3,0);g.stroke();g.lineWidth=L*.03;g.beginPath();g.arc(L*.015,L*.06,L*.045,-1.2,1.9);g.stroke();   /* grip with a small hook */
 g.lineWidth=L*.02;for(const q of[[.2,-.15],[.3,-.13],[.13,-.08],[.22,.15],[.33,.14],[.14,.09]]){g.beginPath();g.moveTo(L*.25,0);g.lineTo(L*q[0],L*q[1]);g.stroke();}   /* thorny guard */
 g.beginPath();g.moveTo(L*.28,-L*.045);g.lineTo(L*.6,-L*.045);g.lineTo(L*.66,-L*.12);g.lineTo(L*.8,-L*.14);g.lineTo(L,-L*.02);g.lineTo(L*.93,L*.03);g.lineTo(L*.85,L*.085);g.lineTo(L*.7,L*.065);g.lineTo(L*.28,L*.065);g.closePath();g.fill();   /* the blade */
 g.shadowBlur=0;g.strokeStyle='#382040';g.lineWidth=L*.014;for(let i=0;i<3;i++){g.beginPath();g.moveTo(L*(.8+i*.035),-L*.1);g.lineTo(L*(.84+i*.035),-L*.05);g.stroke();}g.restore();}
function drawBusterShape(g,L,t,rb){const w=L*.2;g.save();g.lineJoin='round';
 g.fillStyle='#fff';g.strokeStyle='#cfd3da';g.lineWidth=2;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(L*.12,i*w*.18);g.lineTo(-L*.12,i*w*.5-Math.sign(i||1)*w*.1);g.lineTo(L*.1,i*w*.18+w*.12);g.closePath();g.fill();g.stroke();}   /* spiked flare at the back */
 g.beginPath();g.ellipse(L*.5,0,L*.42,w,0,0,7);g.fill();g.stroke();   /* the barrel */
 const cols=['#e63b2e','#ff8f1f','#ffe34a','#d9f56a','#38c25a','#31b5d8','#1fa3c9'];cols.forEach((c,i)=>{g.fillStyle=i>=Math.round((rb||0)*cols.length)?'#9aa0aa':c;g.globalAlpha=.92;g.fillRect(L*(.14+i*.1),-w*.62,L*.075,w*1.24);});g.globalAlpha=1;   /* plain white until it charges; the rainbow panels light up from the back to the muzzle */
 g.fillStyle='#aab0be';g.beginPath();g.moveTo(L*.88,-w*.5);g.lineTo(L*1.12,0);g.lineTo(L*.88,w*.5);g.lineTo(L*.95,0);g.closePath();g.fill();g.strokeStyle='#8a90a0';g.stroke();   /* grey crown */
 g.strokeStyle='#cfd3da';g.lineWidth=3;for(const s of[-1,1]){g.beginPath();g.moveTo(L*.78,s*w*.9);g.quadraticCurveTo(L*.98,s*w*1.6,L*1.04,s*w*1.1);g.stroke();}g.restore();}
L.asriel=f=>{const t=T(),r=f.r,p2=f.as2;
 const wings=(sp,al,sc)=>{g.save();g.globalAlpha=al;for(const s of[-1,1]){for(let i=0;i<9;i++){const a=-1.15+i*.26+Math.sin(t*2+i)*.03*sp,L=r*sc*(1.6+i*.22*(i<5?1:-1)+.5);g.strokeStyle=hsl(i/9+t*.1,70);g.lineWidth=Math.max(2,r*.16);g.lineCap='round';g.beginPath();g.moveTo(f.x+s*r*.5,f.y);g.quadraticCurveTo(f.x+s*Math.cos(a)*L*.7,f.y+Math.sin(a)*L*.9,f.x+s*Math.cos(a)*L,f.y+Math.sin(a)*L);g.stroke();}}g.restore();};
 if(p2&&!(f.wing>t))wings(1,.85,1);
 if(f.wing>t){const k=Math.min(1,(f.wing-t)/.5);wings(1.5,.55*k,Math.max(AR.w,AR.h)/(r*4.5));}
 if(f.sab>t){const cp=f.cutT>0&&t>=f.cutT?Math.min(1,(t-f.cutT)/.14):0,sw=f.sw||1,ang=-1.1+2.2*cp;   /* raised while the cut is warned, then it swings through the line */
  if(f.cutT>0&&t-f.cutT<.4){const fd=1-(t-f.cutT)/.4,R=r*.7+r*4.2*.62;g.save();g.translate(f.x,f.y);g.lineCap='round';for(const s of(f.sab2?[1,-1]:[1])){const a0=(f.fa||0)+s*sw*-1.1,a1=(f.fa||0)+s*sw*ang;for(let w2=0;w2<3;w2++){g.globalAlpha=fd*(w2?.6:.3);g.strokeStyle=w2===0?'#fff':hsl(t*.6+w2*.3,80);g.shadowColor='#fff';g.shadowBlur=w2?0:16;g.lineWidth=r*(w2===0?1.1:.5-w2*.15);g.beginPath();g.arc(0,0,R+w2*r*.25,Math.min(a0,a1),Math.max(a0,a1));g.stroke();}}g.restore();}   /* the cut leaves a glowing crescent behind each blade */
  for(const s of(f.sab2?[1,-1]:[1])){const k2=s<0?Math.min(1,(t-f.sab2)/.5):1;g.save();g.globalAlpha=k2;g.translate(f.x,f.y);g.rotate((f.fa||0)+s*sw*ang);g.translate(r*.7,0);const sc=s<0?.4+.6*k2:1;g.scale(sc,sc);drawSaberShape(g,r*4.2,t);g.restore();}}
 if(f.cb>t){g.save();g.translate(f.x,f.y);g.rotate(f.fa||0);g.translate(r*.5,0);drawBusterShape(g,r*3.4,t,f.cbRb);g.restore();}
 body(f,t<f.flash?'#fff':'#382040','#fff',3);
 g.save();g.globalAlpha=.55;const gr=g.createLinearGradient(f.x-r,f.y-r,f.x+r,f.y+r);for(let i=0;i<=6;i++)gr.addColorStop(i/6,hsl(i/6+t*.25,60));g.strokeStyle=gr;g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,r,0,7);g.stroke();g.restore();   /* a slowly moving rainbow tint on the white rim */
 if(p2&&f.dying){g.save();g.globalAlpha=.35+.2*Math.sin(t*20);g.fillStyle='#fff';g.beginPath();g.arc(f.x,f.y,r*1.4,0,7);g.fill();g.restore();}
 hpt(f,'#fff','#000');};
IMPL.asriel={fire:[asFire,s=>s.fmDur+.9],star:[asStarBlaze,s=>AS_PAUSE+s.sbDur+2],galacta:[asGalacta,s=>AS_PAUSE+3.4+s.gaDesc+s.gaDur+2],shock:[asShock,s=>1.1+s.skTel+2.64+.9],saber:[asSaber,s=>.5+s.csN*(s.csTel+s.csGap)+1.1+s.csTel+1.4],buster:[asBuster,s=>.6+s.cbN*s.cbInt+.4+s.cbTel+s.cbDur+1.2],wings:[asWings,s=>s.wgDur+1.2]};

/* ===================== FLOWERY (V21) ===================== */
const FWI='#F7E86C',FWO='#6D5542',FWB='#4aa3ff',FWPAIR=[['seth','aqua'],['green','orange'],['blue','yellow']],
 FWC={aqua:'#4fd1e0',seth:'#9a7bd9',green:'#58c94a',orange:'#ff9a2e',blue:'#3d7bff',yellow:'#ffe14a'},FWW=['HOPE','FLOWERY','JARONA','LOVE','FRIENDS','DREAMS','KRIS','SUSIE','RALSEI'];
const WSP={};function wordSpr(w){let c=WSP[w];if(!c){c=document.createElement('canvas');let x=c.getContext('2d');x.font='bold 9px monospace';c.width=Math.ceil(x.measureText(w).width)+2;c.height=11;x=c.getContext('2d');x.font='bold 9px monospace';x.fillStyle='#fff';x.textBaseline='top';x.fillText(w,1,1);WSP[w]=c;}return c;}   /* pixellated words: drawn tiny, scaled up unsmoothed */
const fwAl=f=>F.filter(a=>a.al&&a.owner===f&&!a.dead&&!a.dying),fwFar=f=>{let b=null,bd=-1;for(const o of tgts(f)){const d=Math.hypot(o.x-f.x,o.y-f.y);if(d>bd){bd=d;b=o;}}return b;};
function fwBall(g,x,y,r,fill){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=fill;g.fill();g.lineWidth=4;g.strokeStyle=FWO;g.stroke();}
function fwFan(f,x,y,tx,ty){const S=ST.flowery,a=Math.atan2(ty-y,tx-x);(E.so='flowery',whoosh());   /* a spinning fan */
 addH({k:'fwfan',src:f,x,y,vx:Math.cos(a)*S.fanSp,vy:Math.sin(a)*S.fanSp,r:S.fanR,dmg:S.fanDmg,life:S.fanLife,die:1,o:{snd:1},rot:rnd()*6,upd:(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;h.rot+=dt*14;if(outAR(h,100))h.life=0;},hit:h=>burst(h.x,h.y,6,['#fff','#F7E86C'],240,3,0,.4),
  draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(h.rot);g.fillStyle='#fff';g.strokeStyle='#bbb';g.lineWidth=1.5;for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(h.r*.2,-h.r*1.3,h.r*1.1,-h.r*.7);g.quadraticCurveTo(h.r*.9,-h.r*.1,0,0);g.fill();g.stroke();}g.restore();}});}
/* --- Bamboo stalks (blue sections are safe gaps) and the lily pad --- */
function fwStalk(f,gy,gh){const S=ST.flowery,W=S.stW,spd=S.stSp,hit=new Set();
 addH({k:'fwst',src:f,x:AR.x+AR.w+W,y:AR.y,r:0,life:(AR.w+W*3)/spd+.4,upd:(h,dt)=>{h.x-=spd*dt;for(const o of foes(f)){if(o.hid||o.dead||hit.has(o)||Math.abs(o.x-h.x)>W/2+o.r*.6||o.lily>T())continue;if(gh>0&&o.y-o.r*.4>gy-gh/2&&o.y+o.r*.4<gy+gh/2)continue;hit.add(o);dmg(f,o,S.stDmg,{noifr:1,snd:1});}if(h.x<AR.x-W*2)h.life=0;},
  draw:(g,h)=>{g.save();g.beginPath();g.rect(AR.x,AR.y,AR.w,AR.h);g.clip();const x=h.x-W/2,seg=(a,b,c)=>{if(b<=a)return;g.fillStyle=c;g.fillRect(x,a,W,b-a);g.strokeStyle='#9bb';g.lineWidth=2;g.strokeRect(x,a,W,b-a);};
   if(gh>0){seg(AR.y,gy-gh/2,'#fff');seg(gy-gh/2,gy+gh/2,FWB);seg(gy+gh/2,AR.y+AR.h,'#fff');}else seg(AR.y,AR.y+AR.h,'#fff');
   g.strokeStyle='#8aa';g.lineWidth=2;for(let yy=AR.y+50;yy<AR.y+AR.h;yy+=100){g.beginPath();g.moveTo(x-3,yy);g.lineTo(x+W+3,yy);g.stroke();}g.restore();}});}
function fwPad(f,py){const S=ST.flowery;
 addH({k:'fwpad',src:f,x:AR.x+AR.w+S.stW,y:py,r:0,life:(AR.w+S.stW*3)/S.stSp+.4,upd:(h,dt)=>{h.x-=S.stSp*dt;for(const o of foes(f))if(!o.hid&&!o.dead&&!(o.lily>T())&&Math.hypot(o.x-h.x,o.y-h.y)<S.stPad+o.r*.6){o.lily=T()+S.stLily;ring(o.x,o.y,60,FWB,.4);burst(o.x,o.y,14,[FWB,'#fff'],300,4,0,.5);
    addH({k:'fwlr',src:f,x:o.x,y:o.y,r:0,life:S.stLily,upd:q=>{q.x=o.x;q.y=o.y;if(o.dead||!(o.lily>T()))q.life=0;},draw:(g,q)=>{g.save();g.globalAlpha=.6;g.strokeStyle=FWB;g.lineWidth=3;g.beginPath();g.arc(q.x,q.y,o.r+10+Math.sin(T()*12)*3,0,7);g.stroke();g.restore();}});}   /* airborne: obstacles pass harmlessly beneath */
   if(h.x<AR.x-60)h.life=0;},
  draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.fillStyle=FWB;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(0,0,S.stPad,.35,Math.PI*2-.35);g.lineTo(0,0);g.closePath();g.fill();g.stroke();g.restore();}});}
function fwStalks(f,N,lily,done){const S=ST.flowery,e0=eN(f);let gy=e0?e0.y:AR.y+AR.h/2;
 for(let i=0;i<N;i++)schedF(f,i*S.stInt,()=>{const last=lily&&i===N-1,den=Math.max(1,N-(lily?2:1)),gh=last?0:Math.max(S.stGmin,S.stG0-Math.min(i,den)*(S.stG0-S.stGmin)/den);gy=cl(gy+(rnd()-.5)*2*S.stDev,AR.y+gh/2+10,AR.y+AR.h-gh/2-10);fwStalk(f,gy,gh);
  if(lily&&i===N-2){const e=eN(f);schedF(f,S.stInt*.5,()=>fwPad(f,e?cl(e.y,AR.y+60,AR.y+AR.h-60):gy));}});
 schedF(f,N*S.stInt+(AR.w+S.stW*3)/S.stSp,done);}
/* --- Jarona: charge up (flashes white), then a blue dash. A hit knocks the target back and recoils Flowery --- */
function fwDash(f,who,e,fans,cb,S0){const S=S0||ST.flowery,real=who===f,x0=who.x,y0=who.y;let a=Math.atan2(e.y-y0,e.x-x0),ux=Math.cos(a),uy=Math.sin(a),d=Math.hypot(e.x-x0,e.y-y0)+S.jaOver,s=0,done=0;
 who.col='w';f.fa=a;if(real)f.frz=Math.max(f.frz,T()+S.jaWind+d/S.jaSp+1);flt('JARONA!','#fff',{x:who.x,y:who.y,r:f.r});
 const fin=h=>{if(done)return;done=1;who.col=0;cb&&cb(h);};
 schedF(f,S.jaWind,()=>{{const e2=(real?eN(f):nearest(who,tgts(f)))||e;a=Math.atan2(e2.y-y0,e2.x-x0);ux=Math.cos(a);uy=Math.sin(a);d=Math.hypot(e2.x-x0,e2.y-y0)+S.jaOver;f.fa=a;}   /* the target is chosen after the charge-up, not before */
  who.col='b';(E.so='flowery',whoosh());
  addH({k:'fwdash',src:f,x:x0,y:y0,r:0,life:d/S.jaSp+1,upd:(h,dt)=>{s=Math.min(d,s+S.jaSp*dt);who.x=x0+ux*s;who.y=y0+uy*s;if(real){f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+.2);}burst(who.x,who.y,2,[FWB,'#fff'],120,4,0,.35);
   for(const o of foes(f)){if(o.hid||o.dead||done)continue;if(Math.hypot(o.x-who.x,o.y-who.y)<f.r+o.r*.7){h.life=0;const ok=dmg(f,o,S.jaDmg,{noifr:1,snd:1});sh(12);E.thud&&(E.so='flowery',E.thud(1));ring(who.x,who.y,70,'#fff',.35);burst(who.x,who.y,18,['#fff',FWB],480,5,0,.5);
     if(ok!==false&&!o.dead){o.vx=ux*S.jaKb;o.vy=uy*S.jaKb;for(let k=0;k<fans;k++)fwFan(f,who.x,who.y,o.x,o.y);}   /* knockback and, in Jarona β, a fan for every hit */
     s=Math.max(0,s-S.jaRec);who.x=x0+ux*s;who.y=y0+uy*s;fin(1);return;}}   /* recoil */
   if(s>=d){h.life=0;fin(0);}}});});}
/* --- Speedblitz (replaces Jarona beta): Gojo's Spatial Teleport, 25% quicker; each strike leaves a translucent afterimage that lingers for one attack --- */
function fwSpeed(f,fin){const S=ST.flowery;let prev=null;f.frz=Math.max(f.frz,T()+S.sbN*S.sbInt+.25);f.vx=f.vy=0;
 for(let i=0;i<S.sbN;i++)schedF(f,i*S.sbInt,()=>{const e=eN(f);if(!e)return;const x0=f.x,y0=f.y,rr=f.r,an=pickAround(prev);prev=an;
  fx({k:'fwafter',low:1,dur:S.sbInt,draw:(g,k)=>{g.save();g.globalAlpha=.4*(1-k*k);g.fillStyle='#F7E86C';g.strokeStyle='#6D5542';g.lineWidth=3;g.beginPath();g.arc(x0,y0,rr,0,7);g.fill();g.stroke();g.restore();}});
  const [px,py]=jIn(e.x+Math.cos(an)*(e.r+f.r+8),e.y+Math.sin(an)*(e.r+f.r+8),f.r);jump(f,px,py,'#F7E86C',10);const a=Math.atan2(e.y-py,e.x-px);f.fa=a;
  spr('punch',e.x,e.y,2.2,a);spr('spark',e.x,e.y,1.4);burst(e.x,e.y,10,['#fff','#F7E86C'],360,4,0,.4,a);sh(4);(E.so='flowery',E.thud&&E.thud());dmg(f,e,S.sbDmg/(S.dmul||1),{noifr:1,snd:1});e.vx+=Math.cos(a)*120;e.vy+=Math.sin(a)*120;});
 schedF(f,S.sbN*S.sbInt+.1,fin);}
function fwJarona(f,n,fans,fin,beta){const S0=ST.flowery,S=beta?Object.assign({},S0,{jaSp:S0.jbSp,jaWind:S0.jbWind,jaGap:S0.jbGap}):S0,go=i=>{if(i>=n||f.dead||f.dying){fin();return;}const e=eN(f);if(!e){fin();return;}fwDash(f,f,e,fans,()=>schedF(f,S.jaGap,()=>go(i+1)),S);};go(0);}
/* --- Jarona Δ: four copies orbit the enemy, then each Jarona once; the last one calls a barrage of fans --- */
function fwDelta(f,fin){const S=ST.flowery,e=eN(f);if(!e){fin();return;}f.fwHide=T()+60;f.untg=1;f.frz=Math.max(f.frz,T()+60);const base=rnd()*6.283,cs=[];let ce=e;
 for(let i=0;i<4;i++){cs.push({x:e.x,y:e.y,col:0,gone:0,orb:1,a:base+i*Math.PI/2});}
 const place=(c,dt)=>{c.a+=dt*S.clSp;const [x,y]=hkIn(ce.x+Math.cos(c.a)*S.clD,ce.y+Math.sin(c.a)*S.clD,f.r);c.x=x;c.y=y;};
 for(const c of cs){place(c,0);burst(c.x,c.y,20,['#fff',FWI,FWB],360,5,0,.5);}
 addH({k:'fwcl',src:f,x:f.x,y:f.y,r:0,life:30,upd:(h,dt)=>{if(f.dead||f.dying){h.life=0;return;}if(!ce.dead&&!ce.hid){}else ce=eN(f)||ce;for(const c of cs)if(c.orb&&!c.gone)place(c,dt);},
  draw:(g,h)=>{for(const c of cs){if(c.gone)continue;fwBall(g,c.x,c.y,f.r,c.col==='w'?'#fff':c.col==='b'?FWB:FWI);}}});
 const end=()=>{f.fwHide=0;f.untg=fwAl(f).length?1:0;f.frz=T()+.2;const c=cs[3];f.x=c.x;f.y=c.y;fin();};
 const go=i=>{if(i>=4||f.dead||f.dying){end();return;}const t=eN(f);if(!t){end();return;}ce=t;cs[i].orb=0;fwDash(f,cs[i],t,0,()=>{cs[i].gone=1;
   if(i===3){const c=cs[3],n=S.clBar;for(let k=0;k<n;k++)fwFan(f,c.x,c.y,t.x+Math.cos(k*6.283/n)*180,t.y+Math.sin(k*6.283/n)*180);sh(14);}   /* the last copy: a barrage of fans */
   schedF(f,.3,()=>go(i+1));});};
 schedF(f,S.clOrb,()=>go(0));}
/* --- Prism Blow: a cone of pink petals. Anyone caught is stunned until the attack ends and weakened --- */
function fwPrism(f,fin){const S=ST.flowery,e=eN(f);if(!e){fin();return;}const a=Math.atan2(e.y-f.y,e.x-f.x),x=f.x,y=f.y,half=S.pbAng*Math.PI/360,R=S.pbR,tel=S.pbTel,dur=S.pbDur,t0=T(),end=t0+tel+dur;f.fa=a;f.vx=f.vy=0;f.frz=Math.max(f.frz,end+.2);
 const pet=[];for(let i=0;i<70;i++)pet.push({o:rnd(),ang:(rnd()*2-1)*.95,sp:.8+rnd()*.9,rot:rnd()*6,sz:5+rnd()*6});
 fx({k:'fwpb',dur:tel+dur,draw:(g,k)=>{const el=k*(tel+dur);g.save();if(el<tel){g.globalAlpha=.12+.25*(el/tel);g.fillStyle='#ff9fd0';g.beginPath();g.moveTo(x,y);g.arc(x,y,R,a-half,a+half);g.closePath();g.fill();}else{const q=el-tel;g.globalAlpha=.1;g.fillStyle='#ff9fd0';g.beginPath();g.moveTo(x,y);g.arc(x,y,R,a-half,a+half);g.closePath();g.fill();g.globalAlpha=Math.min(1,(dur-q)/.3);
   for(const p of pet){const u=((q*p.sp*.9+p.o)%1),r=u*R,an=a+p.ang*half,px=x+Math.cos(an)*r+Math.sin(q*6+p.rot)*8,py=y+Math.sin(an)*r+Math.cos(q*6+p.rot)*8;g.save();g.translate(px,py);g.rotate(p.rot+q*5);g.fillStyle=u<.5?'#ffb3d9':'#ff8ec4';g.beginPath();g.ellipse(0,0,p.sz,p.sz*.55,0,0,7);g.fill();g.restore();}}g.restore();}});
 const caught=new Set();schedF(f,tel,()=>{sh(8);(E.so='flowery',whoosh());addH({k:'fwpbh',src:f,x,y,r:0,life:dur+.1,
  upd:(h,dt)=>{for(const o of foes(f)){if(o.hid||o.dead)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<R+o.r*.5&&adf(Math.atan2(o.y-y,o.x-x),a)<half+Math.atan2(o.r,Math.max(d,1))){if(!caught.has(o)){caught.add(o);o.wkn=S.pbMul;o.wkN=S.pbWkN;o.wkT=T()+S.pbWkT;flt('STUNNED','#ff9fd0',o);burst(o.x,o.y,12,['#ffb3d9','#fff'],260,4,0,.5);}}
    if(caught.has(o)&&T()<end){o.frz=Math.max(o.frz||0,end+.05);o.vx=o.vy=0;}}}});});
 schedF(f,tel+dur+.25,fin);}
/* --- Mysterious Wind: yellow petals orbit and converge, then a shockwave sends nearby enemies flying --- */
function fwWind(f,fin){const S=ST.flowery,ch=S.mwCh;f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+ch+.8);const pet=[];for(let i=0;i<64;i++)pet.push({a:rnd()*6.283,r:.5+rnd()*.5,w:1.2+rnd()*1.2,rot:rnd()*6,sz:5+rnd()*5});
 fx({k:'fwmw',dur:ch,draw:(g,k)=>{g.save();for(const p of pet){const u=1-Math.pow(k,1.3),rad=S.mwR*1.1*p.r*u+f.r*.6,an=p.a+k*ch*p.w*(1+k*2);g.save();g.translate(f.x+Math.cos(an)*rad,f.y+Math.sin(an)*rad);g.rotate(an+1.5708+p.rot);g.globalAlpha=.4+.6*k;g.fillStyle='#ffe34a';g.beginPath();g.ellipse(0,0,p.sz*.55,p.sz,0,0,7);g.fill();g.restore();}g.restore();}});
 schedF(f,ch,()=>{const x=f.x,y=f.y;(E.so='flowery',thud(2));sh(24);sFlash('#fff6a0',.35);ring(x,y,S.mwR,'#ffe34a',.5);ring(x,y,S.mwR*.6,'#fff',.4);burst(x,y,50,['#ffe34a','#fff6a0','#fff'],900,5,0,.8);
  fx({k:'fwmd',dur:.8,draw:(g,k)=>{g.save();g.globalAlpha=1-k;for(const p of pet){const rad=S.mwR*(.2+1.1*k)*(p.r+.3),an=p.a+k*2;g.save();g.translate(x+Math.cos(an)*rad,y+Math.sin(an)*rad);g.rotate(an+p.rot+k*8);g.fillStyle='#ffe34a';g.beginPath();g.ellipse(0,0,p.sz*.55,p.sz,0,0,7);g.fill();g.restore();}g.restore();}});
  for(const o of foes(f)){if(o.hid||o.dead)continue;const dx=o.x-x,dy=o.y-y,d=Math.hypot(dx,dy)||1;if(d<S.mwR+o.r){const ok=dmg(f,o,S.mwDmg,{noifr:1,snd:1});if(ok!==false&&!o.dead){const k=1-d/(S.mwR+o.r)*.4;o.vx=dx/d*S.mwKb*k;o.vy=dy/d*S.mwKb*k;}}}});
 schedF(f,ch+.7,fin);}
/* --- Thorn Thicket: thick vines drop from the ceiling at slight angles and act as walls until they dissipate --- */
function fwVines(f,fin){const S=ST.flowery,n=S.vnN;f.frz=Math.max(f.frz,T()+n*S.vnInt+S.vnTel+.5);
 for(let i=0;i<n;i++)schedF(f,i*S.vnInt,()=>{const xt=cl(AR.x+AR.w*((i+.5)/n)+(rnd()-.5)*AR.w/n*.8,AR.x+20,AR.x+AR.w-20),ang=(rnd()-.5)*2*S.vnAng*Math.PI/180,dx=Math.sin(ang),dy=Math.cos(ang),Lf=AR.h/dy+30,tel=S.vnTel,hit=new Set();
  fx({k:'fwvt',dur:tel,draw:(g,k)=>{g.save();g.globalAlpha=.2+.4*k;g.strokeStyle='#8fbf5a';g.lineWidth=3;g.setLineDash([10,8]);g.beginPath();g.moveTo(xt,AR.y);g.lineTo(xt+dx*Lf,AR.y+dy*Lf);g.stroke();g.restore();}});
  schedF(f,tel,()=>{(E.so='flowery',thud(0));sh(8);addH({k:'fwvine',src:f,x:xt,y:AR.y,r:0,life:S.vnLife+.6,
   upd:(h,dt)=>{const el=T()-h.t0,len=Lf*Math.min(1,el/.22);h.len=len;if(el>S.vnLife){h.life=Math.min(h.life,Math.max(0,.6-(el-S.vnLife)));}if(h.life<=0)return;const x1=xt+dx*len,y1=AR.y+dy*len,w=S.vnW/2;
    for(const o of foes(f)){if(o.hid||o.dead)continue;const vx=x1-xt,vy=y1-AR.y,L2=vx*vx+vy*vy||1,u=cl(((o.x-xt)*vx+(o.y-AR.y)*vy)/L2,0,1),cx=xt+vx*u,cy=AR.y+vy*u,ddx=o.x-cx,ddy=o.y-cy,d=Math.hypot(ddx,ddy);
     if(d<w+o.r){if(!hit.has(o)){hit.add(o);dmg(f,o,S.vnDmg,{noifr:1,snd:1});}const nx=d>0.01?ddx/d:1,ny=d>0.01?ddy/d:0;o.x=cx+nx*(w+o.r);o.y=cy+ny*(w+o.r);const vn=(o.vx||0)*nx+(o.vy||0)*ny;if(vn<0){o.vx-=2*vn*nx;o.vy-=2*vn*ny;}}}},   /* contact hurts, and the vine blocks movement */
   draw:(g,h)=>{const el=T()-h.t0,al=h.life>.6?1:Math.max(0,h.life/.6),len=h.len||0,x1=xt+dx*len,y1=AR.y+dy*len;g.save();g.beginPath();g.rect(AR.x,AR.y,AR.w,AR.h);g.clip();g.globalAlpha=al;g.lineCap='round';g.strokeStyle='#6d8a4a';g.lineWidth=S.vnW+6;g.beginPath();g.moveTo(xt,AR.y);g.lineTo(x1,y1);g.stroke();g.strokeStyle='#2c4a2a';g.lineWidth=S.vnW;g.stroke();
    g.fillStyle='#3d2a18';g.strokeStyle='#6d8a4a';g.lineWidth=1.5;for(let q=30;q<len;q+=44){const px=xt+dx*q,py=AR.y+dy*q,sg=(Math.floor(q/44)%2)?1:-1;g.beginPath();g.moveTo(px+dy*sg*S.vnW*.45,py-dx*sg*S.vnW*.45);g.lineTo(px+dy*sg*S.vnW*1.1+dx*10,py-dx*sg*S.vnW*1.1+dy*10);g.lineTo(px+dy*sg*S.vnW*.45+dx*18,py-dx*sg*S.vnW*.45+dy*18);g.closePath();g.fill();g.stroke();}g.restore();}});});});
 schedF(f,n*S.vnInt+S.vnTel+.5,fin);}
/* --- Allies --- */
function fwSummon(f,st){FWPAIR[st].forEach((nm,i)=>{const A=ST['fw'+nm];const a=(i?1:-1)*1.1-1.5708,[x,y]=hkIn(f.x+Math.cos(a)*150,f.y+Math.sin(a)*150,f.r),k=mkF('fw'+nm,f.tm,f.ring,x,y,0);k.al=nm;k.hp=k.mx=A.hp;k.minion=1;k.owner=f;k.vx=k.vy=0;k.oa=a;k.aN=T()+1.6;k.bk=new Map();F.push(k);
  ring(x,y,70,'#fff',.4);burst(x,y,26,['#fff',FWC[nm],FWI],420,5,0,.6);});sh(10);sFlash('#fff',.25);}
function fwMove(q,tx,ty,sp,dt){const dx=tx-q.x,dy=ty-q.y,d=Math.hypot(dx,dy);if(d<4)return;const m=Math.min(d,sp*dt);q.x+=dx/d*m;q.y+=dy/d*m;const z=E.fit(q.x,q.y,q.r);q.x=z[0];q.y=z[1];}
function fwKnife(q,x,y,a,sp){const A=ST[q.id];addH({k:'fwkn',src:q,x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:6,dmg:A.aqDmg,life:2.4,die:1,o:{snd:1},upd:(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;if(outAR(h,100))h.life=0;},
 draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(Math.atan2(h.vy,h.vx));g.fillStyle='#fff';g.strokeStyle='#aab';g.lineWidth=1;g.beginPath();g.moveTo(15,0);g.lineTo(-3,-4.5);g.lineTo(-8,-2);g.lineTo(-8,2);g.lineTo(-3,4.5);g.closePath();g.fill();g.stroke();g.fillStyle='#888';g.fillRect(-13,-1.5,6,3);g.restore();}});}
function fwFist(q,x,y){const A=ST[q.id];addH({k:'fwfist',src:q,x,y,vx:0,vy:0,r:11,dmg:A.fiDmg,life:4,die:1,o:{snd:1},ang:rnd()*6.283,
 upd:(h,dt)=>{const e=eN(q);if(e)h.ang+=cl(rotD(h.ang,Math.atan2(e.y-h.y,e.x-h.x)),-A.fiTurn*dt,A.fiTurn*dt);h.x+=Math.cos(h.ang)*A.fiSp*dt;h.y+=Math.sin(h.ang)*A.fiSp*dt;if(outAR(h,100))h.life=0;},
 draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(h.ang);g.fillStyle='#fff';g.strokeStyle='#999';g.lineWidth=1.5;g.beginPath();g.arc(0,0,h.r,0,7);g.fill();g.stroke();for(let i=-1;i<=1;i++){g.beginPath();g.arc(h.r*.7,i*h.r*.55,h.r*.35,0,7);g.fill();g.stroke();}g.restore();}});}
function fwBooks(q){const A=ST[q.id];for(const o of foes(q)){if(o.hid||o.dead||q.bk.has(o))continue;q.bk.set(o,1);
 addH({k:'fwbook',src:q,x:o.x,y:o.y,r:0,life:1e6,a:rnd()*6.283,nx:T()+.8+rnd()*A.seInt,upd:(h,dt)=>{if(q.dead||q.dying||o.dead){h.life=0;q.bk.delete(o);return;}h.a+=dt*2.2;h.x=o.x+Math.cos(h.a)*A.seBr;h.y=o.y+Math.sin(h.a)*A.seBr;
   if(T()>=h.nx&&!o.hid){h.nx=T()+A.seInt;const w=rpick(FWW),a=Math.atan2(o.y-h.y,o.x-h.x);addH({k:'fwword',src:q,x:h.x,y:h.y,vx:Math.cos(a)*A.seSp,vy:Math.sin(a)*A.seSp,r:13,dmg:A.seDmg,life:3,die:1,o:{snd:1},w,upd:(p,d2)=>{p.x+=p.vx*d2;p.y+=p.vy*d2;if(outAR(p,100))p.life=0;},
     draw:(g,p)=>{const c=wordSpr(p.w);g.save();g.imageSmoothingEnabled=false;g.shadowColor='#fff';g.shadowBlur=0;g.drawImage(c,p.x-c.width*1.5,p.y-c.height*1.5,c.width*3,c.height*3);g.restore();}});}},
  draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(h.a+1.5708);g.fillStyle='#fff';g.strokeStyle='#888';g.lineWidth=1.5;g.beginPath();g.moveTo(0,-8);g.lineTo(-15,-12);g.lineTo(-15,10);g.lineTo(0,14);g.lineTo(15,10);g.lineTo(15,-12);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(0,-8);g.lineTo(0,14);g.stroke();g.restore();}});}}
function fwAI(q,dt){const A=ST[q.id],f=q.owner,t=T(),e=eN(q);if(!f||q.dying)return;q.sa=e?Math.atan2(e.y-q.y,e.x-q.x):0;const nm=q.al;
 if(nm==='orange'){q.os=q.os||0;
  if(q.os===0){if(e){const d=Math.hypot(e.x-q.x,e.y-q.y);if(d>A.orRange)fwMove(q,e.x,e.y,A.mv,dt);if(t>=q.aN&&d<A.orRange*1.3){q.os=1;q.wt=t+A.orWind;}}}
  else if(q.os===1){if(t>=q.wt){if(!e){q.os=0;return;}q.os=2;q.ux=Math.cos(q.sa);q.uy=Math.sin(q.sa);q.dl=Math.hypot(e.x-q.x,e.y-q.y)+120;q.ds=0;q.dh=0;(E.so='flowery',whoosh());}}
  else if(q.os===2){const m=A.orSp*dt;q.ds+=m;q.x+=q.ux*m;q.y+=q.uy*m;const z=E.fit(q.x,q.y,q.r);q.x=z[0];q.y=z[1];burst(q.x,q.y,1,['#fff'],100,3,0,.3);
   let hit=null;for(const o of foes(q))if(!o.hid&&!o.dead&&Math.hypot(o.x-q.x,o.y-q.y)<q.r+o.r*.7){hit=o;break;}
   if(hit||q.ds>=q.dl){if(hit){dmg(q,hit,A.orDmg,{noifr:1,snd:1});sh(8);}q.hp-=A.orRec;flt&&flt('-'+A.orRec,'#ff9a2e',q);q.x-=q.ux*A.orBack;q.y-=q.uy*A.orBack;{const z2=E.fit(q.x,q.y,q.r);q.x=z2[0];q.y=z2[1];}   /* recoil */
    if(q.hp<=0){q.hp=0;E.die(q);return;}for(const s of[-1,1])fwFist(q,q.x+Math.cos(q.sa+1.5708)*s*q.r,q.y+Math.sin(q.sa+1.5708)*s*q.r);q.os=0;q.aN=t+A.orGap;}}
  return;}
 q.oa+=dt*(nm==='green'?.5:.6);const dist=nm==='green'?A.grNear:A.alDist;fwMove(q,f.x+Math.cos(q.oa)*dist,f.y+Math.sin(q.oa)*dist,A.mv,dt);
 if(nm==='seth')fwBooks(q);
 if(nm==='aqua'&&e&&t>=q.aN){q.aN=t+A.aqGap+A.aqDur;const a0=q.sa,n=Math.round(A.aqDur/A.aqInt);   /* rope-like waves of knives from both hands */
  for(let i=0;i<n;i++)sched(i*A.aqInt,()=>{if(q.dead||q.dying)return;for(const h of[-1,1]){const a=a0+Math.sin(i*A.aqInt*A.aqW+(h>0?0:Math.PI))*A.aqA;fwKnife(q,q.x+Math.cos(a0+1.5708)*h*q.r,q.y+Math.sin(a0+1.5708)*h*q.r,a,A.aqSp);}});(E.so='flowery',whoosh());}
 if(nm==='green'&&t>=q.aN){q.aN=t+A.grGap;let best=null,bf=.999;for(const c of[f,...fwAl(f)]){if(c===q)continue;const cap=c===f?(f.fwCap||f.mx):c.mx,fr=c.hp/cap;if(fr<bf){bf=fr;best=c;}}
  if(best){const tx=best,x0=q.x,y0=q.y;fx({k:'fwegg',dur:.6,draw:(g,k)=>{const x=x0+(tx.x-x0)*k,y=y0+(tx.y-y0)*k-Math.sin(k*Math.PI)*70;g.save();g.fillStyle='#fff';g.strokeStyle='#9c9';g.lineWidth=2;g.beginPath();g.ellipse(x,y,8,11,k*6,0,7);g.fill();g.stroke();g.restore();}});
   sched(.6,()=>{if(tx.dead||tx.dying)return;const cap=tx===f?(f.fwCap||f.mx):tx.mx,h=Math.min(A.grHeal,cap-tx.hp);if(h>0){tx.hp+=h;flt&&flt('+'+Math.round(h),'#22d82e',tx);}burst(tx.x,tx.y,10,['#fff','#7fe07f'],240,3,0,.5);});}}
 if(nm==='yellow'&&e&&t>=q.aN){q.aN=t+A.yeGap;for(const o of foes(q).filter(o=>!o.hid&&!o.dead).slice(0,2))for(let i=0;i<A.yeN;i++){const a=rnd()*6.283,[fx0,fy0]=hkIn(o.x+Math.cos(a)*A.yeR,o.y+Math.sin(a)*A.yeR,16);   /* damaging blue flowers appear around the enemy... */
   const fl=addH({k:'fwfl',src:q,x:fx0,y:fy0,vx:0,vy:0,r:13,dmg:A.yeFlDmg,life:A.yeDel+1.2,die:1,o:{snd:1},draw:(g,h)=>{const k=Math.min(1,(T()-h.t0)/.3);g.save();g.translate(h.x,h.y);g.scale(k,k);g.fillStyle=FWB;g.strokeStyle='#fff';g.lineWidth=1.5;for(let p=0;p<6;p++){g.rotate(Math.PI/3);g.beginPath();g.ellipse(0,-9,5,8,0,0,7);g.fill();g.stroke();}g.fillStyle='#fff';g.beginPath();g.arc(0,0,4,0,7);g.fill();g.restore();}});
   if(!fl)continue;sched(A.yeDel,()=>{if(q.dead||fl.life<=0)return;const sx=q.x,sy=q.y;let k=0;   /* ...he shoots them and they burst into eight short-lived shots */
    addH({k:'fwys',src:q,x:sx,y:sy,r:0,life:2,upd:(h,dt)=>{const dx=fl.x-h.x,dy=fl.y-h.y,d=Math.hypot(dx,dy);if(d<20||fl.life<=0){h.life=0;if(fl.life>0){fl.life=0;ring(fl.x,fl.y,40,'#fff',.3);for(let j=0;j<8;j++){const b=j*Math.PI/4;addH({k:'fwyp',src:q,x:fl.x,y:fl.y,vx:Math.cos(b)*A.yeSp,vy:Math.sin(b)*A.yeSp,r:7,dmg:A.yePDmg,life:A.yeLife,die:1,o:{snd:1},upd:(p,d2)=>{p.x+=p.vx*d2;p.y+=p.vy*d2;},draw:(g,p)=>{g.save();g.fillStyle='#fff';g.shadowColor='#fff';g.shadowBlur=6;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill();g.restore();}});}}return;}h.x+=dx/d*820*dt;h.y+=dy/d*820*dt;},
     draw:(g,h)=>{g.fillStyle='#fff';g.beginPath();g.arc(h.x,h.y,5,0,7);g.fill();}});});}}
 if(nm==='blue'&&e&&t>=q.aN){q.aN=t+A.blGap;for(let i=0;i<A.bfN;i++){const a=rnd()*6.283,ph=rnd()*6;   /* a swarm of butterflies */
  addH({k:'fwbf',src:q,x:q.x+Math.cos(a)*q.r*1.5,y:q.y+Math.sin(a)*q.r*1.5,vx:0,vy:0,r:8,dmg:A.bfDmg,life:A.bfLife,die:1,o:{snd:1},
   upd:(h,dt)=>{const o=eN(q);if(!o)return;const el=T()-h.t0,d=Math.atan2(o.y-h.y,o.x-h.x)+Math.sin(el*5+ph)*.9;h.x+=Math.cos(d)*A.bfSp*dt;h.y+=Math.sin(d)*A.bfSp*dt;},
   draw:(g,h)=>{const w=Math.abs(Math.sin((T()-h.t0)*18+ph));g.save();g.translate(h.x,h.y);g.fillStyle='#fff';g.strokeStyle='#8ab';g.lineWidth=1;for(const s of[-1,1]){g.beginPath();g.ellipse(s*7*w+s*2,-3,7*(.4+.6*w),9,s*.4,0,7);g.fill();g.stroke();g.beginPath();g.ellipse(s*5*w+s*2,6,5*(.4+.6*w),6,-s*.4,0,7);g.fill();g.stroke();}g.restore();}});}}}
E.fwAlDie=q=>{if(q.al!=='green'||q.fwFl)return;q.fwFl=1;const A=ST[q.id];for(let i=0;i<A.grFl;i++){const [x,y]=hkIn(AR.x+AR.w*(.15+.7*rnd()),AR.y+AR.h*(.15+.7*rnd()),A.grFlR);   /* large, lingering white flames */
 addH({k:'fwflame',src:q,x,y,r:0,life:A.grFlLife+.5,nt:.3,upd:(h,dt)=>{h.nt-=dt;if(T()-h.t0<.5)return;if(h.nt<=0){h.nt=.3;for(const o of foes(q))if(!o.hid&&Math.hypot(o.x-h.x,o.y-h.y)<A.grFlR+o.r*.5)dmg(q,o,A.grFlDmg,{noifr:1,snd:1});}},
  draw:(g,h)=>{const el=T()-h.t0,k=Math.min(1,el/.5)*Math.min(1,Math.max(0,(A.grFlLife+.5-el)/.6)),R=A.grFlR;g.save();g.globalAlpha=.85*k;g.shadowColor='#fff';g.shadowBlur=18;for(let j=0;j<3;j++){g.fillStyle=j?'rgba(255,255,255,.9)':'rgba(220,235,255,.6)';g.beginPath();g.moveTo(h.x-R*(1-j*.3),h.y+R*.5);g.quadraticCurveTo(h.x-R*.6*(1-j*.3),h.y-R*(.6+.2*Math.sin(el*9+j)),h.x+Math.sin(el*7+j)*R*.2,h.y-R*(1.5-j*.35));g.quadraticCurveTo(h.x+R*.7*(1-j*.3),h.y-R*.3,h.x+R*(1-j*.3),h.y+R*.5);g.closePath();g.fill();}g.restore();}});}ring(q.x,q.y,100,'#fff',.5);};
/* --- Omega Flowery --- */
function fwBoom(f,x,y,R,dm,del){const S=ST.flowery;fx({k:'fwbt',dur:del,draw:(g,k)=>{g.save();g.globalAlpha=.3+.4*k;g.strokeStyle=hsl(k*2);g.lineWidth=3;g.setLineDash([8,6]);g.beginPath();g.arc(x,y,R,0,7);g.stroke();g.restore();}});
 schedF(f,del,()=>{(E.so='flowery',thud(1));sh(10);const cs=[0,.3,.6].map(o=>({o,a:rnd()*6.283,d:R*(.15+.3*rnd()),r:R*(.3+.25*rnd())}));
  fx({k:'fwbm',dur:.7,draw:(g,k)=>{g.save();g.globalAlpha=1-k*k;cs.forEach((c,i)=>{const cx=x+Math.cos(c.a)*c.d,cy=y+Math.sin(c.a)*c.d;g.fillStyle=hsl(c.o+x*.001+i*.3);g.beginPath();g.arc(cx,cy,c.r*Math.min(1,k*5)*(1-k*.3),0,7);g.fill();g.strokeStyle=hsl(c.o+.5+i*.2);g.lineWidth=7*(1-k);g.beginPath();g.arc(cx,cy,c.r*(1+k*1.6),0,7);g.stroke();});g.fillStyle='#fff';g.beginPath();g.arc(x,y,R*.25*(1-k),0,7);g.fill();g.restore();}});
  for(const o of foes(f))if(!o.hid&&!o.dead&&Math.hypot(o.x-x,o.y-y)<R+o.r*.6)dmg(f,o,dm,{noifr:1,snd:1});});}
function fwOmega(f){const S=ST.flowery,t0=T();f.dying=1;f.hp=1;f.gen++;f.vx=f.vy=0;f.om=t0;f.frz=t0+99;f.fwHide=0;f.col=0;f.untg=0;sh(20);sFlash('#fff',.6);ring(f.x,f.y,200,'#fff',.6);burst(f.x,f.y,60,RB,800,6,0,.9);
 const dash=(x1,y1,sp,perStep,done)=>{const x0=f.x,y0=f.y,d=Math.max(1,Math.hypot(x1-x0,y1-y0)),ux=(x1-x0)/d,uy=(y1-y0)/d;let s=0,nx=0;f.fa=Math.atan2(uy,ux);
  addH({k:'fwom',src:f,x:x0,y:y0,r:0,life:d/sp+1,upd:(h,dt)=>{s=Math.min(d,s+sp*dt);f.x=x0+ux*s;f.y=y0+uy*s;f.frz=T()+.3;burst(f.x,f.y,3,RB,200,5,0,.5);if(perStep&&s>=nx){nx+=perStep;fwBoom(f,f.x,f.y,S.omR,S.omDmg,S.omDel);}if(s>=d){h.life=0;done();}}});};
 let i=0;const step=()=>{if(f.dead)return;if(i>=S.omN){fin();return;}i++;const far=fwFar(f);if(!far){fin();return;}const a=Math.atan2(far.y-f.y,far.x-f.x),[ex,ey]=hkIn(far.x+Math.cos(a)*110,far.y+Math.sin(a)*110,f.r);dash(ex,ey,S.omSp,S.omStep,()=>schedF(f,.3,step));};   /* each dash goes for the farthest enemy */
 const live=()=>F.some(o=>!o.dead&&!o.dying&&!o.minion&&o.tm!==f.tm);const stay=()=>{f.dying=0;f.deathDone=1;f.frz=0;f.vx=f.vy=0;f.hp=Math.max(1,f.hp);};   /* if every enemy is already dead he lives */
 const fin=()=>{const e=fwFar(f);if(!e){if(live())return void(f.dying=0,f.deathDone=1,E.die(f));stay();return;}f.col='w';sh(12);ring(f.x,f.y,160,'#fff',.4);   /* one more dash, straight at the enemy */
  sched(S.omWind,()=>{if(f.dead)return;const t2=fwFar(f)||e;let done=0;const x0=f.x,y0=f.y,a=Math.atan2(t2.y-y0,t2.x-x0),d=Math.hypot(t2.x-x0,t2.y-y0)+200;let s=0;(E.so='flowery',whoosh());
   addH({k:'fwomf',src:f,x:x0,y:y0,r:0,life:d/S.omFinSp+1,upd:(h,dt)=>{s=Math.min(d,s+S.omFinSp*dt);f.x=x0+Math.cos(a)*s;f.y=y0+Math.sin(a)*s;f.frz=T()+.3;burst(f.x,f.y,4,RB,260,6,0,.5);for(const o of foes(f))if(!done&&!o.hid&&!o.dead&&Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.r*.7){done=1;sh(30);E.sh=Math.max(E.sh,40);E.hsT=performance.now()+1000;E.zm={x:o.x,y:o.y,z:1.5,t0:performance.now(),hold:performance.now()+1000,until:performance.now()+1350};(E.so='flowery',thud(3));sFlash('#fff',.6);ring(f.x,f.y,300,'#fff',.6);burst(f.x,f.y,60,RB,900,7,0,.9);dmg(f,o,S.omFinDmg,{noifr:1,snd:1});ring(o.x,o.y,S.omAoeR,'#fff',.6);ring(o.x,o.y,S.omAoeR*.6,'#ffe566',.5);burst(o.x,o.y,70,RB,1000,7,0,1);for(const q of foes(f)){if(q.hid||q.dead)continue;const dd=Math.hypot(q.x-o.x,q.y-o.y);if(dd>S.omAoeR+q.r)continue;if(q!==o)dmg(f,q,S.omAoeDmg,{noifr:1,snd:1});if(!q.dead){const aa=Math.atan2(q.y-o.y,q.x-o.x);q.vx=Math.cos(aa)*S.omAoeKb;q.vy=Math.sin(aa)*S.omAoeKb;}}}
    if(done||s>=d){h.life=0;sched(.5,()=>{if(f.dead)return;if(!live()){stay();return;}f.dying=0;f.deathDone=1;E.die(f);});}}});});};   /* if the enemy survives, Flowery dies */
 sched(.8,step);}
E.fwDeath=f=>{if(!E.mv('flowery','omega'))return false;fwOmega(f);return true;};
const _tkFw=E.tick;E.tick=dt=>{_tkFw(dt);const S=ST.flowery,t=T();for(const q of F)if(q.al&&!q.dead&&!q.dying)fwAI(q,dt);
 for(const f of F){if(f.id!=='flowery'||f.dead||f.dying||f.minion)continue;const al=fwAl(f),th=[S.p1,S.p2,S.p3];f.fwSt=f.fwSt||0;
  if(f.fwSt<3&&(E.TMR||!al.length)&&f.hp<=f.mx*th[f.fwSt]){if(!E.TMR){f.hp=f.mx*th[f.fwSt];f.fwCap=f.hp;f.untg=1;}fwSummon(f,f.fwSt);f.fwSt++;f.flash=t+.3;}   /* Timer: every set of allies can stand at once, since the ball keeps taking damage */   /* allies appear at 75%, 50% and 25%; he cannot be hurt until both fall */
  if(f.untg){if(!fwAl(f).length){f.untg=0;f.flash=t+.4;ring(f.x,f.y,f.r*5,'#fff',.5);sh(10);if(f.hp>f.fwCap)f.hp=f.fwCap;}}}};
L.flowery=f=>{const t=T(),r=f.r;if(f.fwHide>t)return;
 if(f.om){g.save();g.shadowColor=hsl(t*.7);g.shadowBlur=30;for(let k=0;k<22;k++){const a=k*Math.PI*2/22+t*2,L2=r*(1.5+.7*Math.sin(t*11+k*1.7));g.fillStyle=hsl(k/22+t*.8,60);g.beginPath();g.moveTo(f.x+Math.cos(a-.12)*r,f.y+Math.sin(a-.12)*r);g.lineTo(f.x+Math.cos(a)*(r+L2),f.y+Math.sin(a)*(r+L2));g.lineTo(f.x+Math.cos(a+.12)*r,f.y+Math.sin(a+.12)*r);g.closePath();g.fill();}g.restore();   /* a rainbow super-saiyan aura */
  g.save();fwBall(g,f.x,f.y,r,hsl(t*.9,70));g.restore();hpt(f,'#fff','#000');return;}
 g.save();if(f.untg)g.globalAlpha=.55;const fill=t<f.flash||f.col==='w'?'#fff':f.col==='b'?FWB:FWI;fwBall(g,f.x,f.y,r,fill);
 if(f.untg){g.globalAlpha=.4+.25*Math.sin(t*6);g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,r+8,0,7);g.stroke();}g.restore();hpt(f,'#fff','#000');};
L.fwaqua=L.fwseth=L.fwgreen=L.fworange=L.fwblue=L.fwyellow=q=>{const t=T(),c=FWC[q.al]||'#fff';body(q,t<q.flash||(q.al==='orange'&&q.os===1)?'#fff':c,'#fff',3);g.save();g.fillStyle='#000';g.font='bold 8px monospace';g.textAlign='center';g.fillText((q.al||'').toUpperCase(),q.x,q.y+q.r+11);g.restore();hpt(q,'#fff','#000');};
const fwEnd=f=>{f.frz=T()+.05;f.next=T()+ST.flowery.gap;f.col=0;f.fwHide=0;};
const fwT=(fn,dur)=>[f=>fn(f,()=>fwEnd(f)),dur];
const fwJ=s=>s.jaWind+.55+s.jaGap,fwSt=(n,s)=>n*s.stInt+(AR.w+s.stW*3)/s.stSp+.6;
IMPL.flowery={stalks:fwT((f,fin)=>fwStalks(f,ST.flowery.stN,1,fin),s=>fwSt(s.stN,s)),jarona:fwT((f,fin)=>fwJarona(f,ST.flowery.jaN,0,fin),s=>s.jaN*fwJ(s)+.6),prism:fwT(fwPrism,s=>s.pbTel+s.pbDur+.8),jaronab:fwT(fwSpeed,s=>s.sbN*s.sbInt+.6),
 wind:fwT(fwWind,s=>s.mwCh+1.2),jaronad:fwT(fwDelta,s=>s.clOrb+4*fwJ(s)+1.4),thicket:fwT(fwVines,s=>s.vnN*s.vnInt+s.vnTel+1)};

/* ===================== ASSASSIN BEAR / CYBEAR (V22) ===================== */
const bearClaw=(f,a,cy,reach,ang)=>fx({k:'bclaw',dur:cy?.34:.3,x:f.x,y:f.y,draw:(g,k,al)=>{g.save();g.translate(f.x,f.y);g.rotate(a);g.lineCap='round';
  const head=-ang/2+ang*Math.min(1,k*3.2),N=cy?16:13;   /* the claw sweeps through the arc, leaving a crescent of fine streaks that fades */
  for(let i=0;i<N;i++){const u=i/(N-1),R=reach*(.52+.48*u)*(.9+.1*Math.sin(i*2.3)),len=ang*(.55+.35*Math.sin(i*1.7+1)**2),t0=Math.max(-ang/2,head-len),w=(cy?5.5:6.5)*(1-Math.abs(u-.55)*.9)*Math.max(.15,al);
   if(head<=t0)continue;const A0=t0*Math.PI/180,A1=head*Math.PI/180;g.globalAlpha=Math.min(1,al*1.6);
   if(cy){g.strokeStyle=i%3===0?'#ffffff':i%3===1?'#7defff':'#19b8ff';g.lineWidth=w;g.beginPath();g.arc(0,0,R,A0,A1);g.stroke();}
   else{g.strokeStyle='#ff1a1a';g.lineWidth=w+2.5;g.beginPath();g.arc(0,0,R,A0,A1);g.stroke();g.strokeStyle=i%4===0?'#555':'#000';g.lineWidth=w;g.stroke();}}
  g.restore();}});
function bearSwing(f,e){const S=ST[f.id],cy=f.id==='cybear',a=Math.atan2(e.y-f.y,e.x-f.x),ha=S.arc*Math.PI/360;f.sa=a;f.cswing=T()+.2;bearClaw(f,a,cy,S.reach,S.arc);whoosh&&(E.so=OW(typeof f!=='undefined'?f:0,'assbear'),whoosh());
 for(const o of foes(f)){if(o.hid||o.dead||o.dying)continue;const d=Math.hypot(o.x-f.x,o.y-f.y);if(d>S.reach+o.r)continue;let da=Math.atan2(o.y-f.y,o.x-f.x)-a;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)>ha+Math.asin(Math.min(1,o.r/Math.max(d,1))))continue;dmg(f,o,S.dmg,{snd:1});}}
const bearBody=f=>{const cy=f.id==='cybear';body(f,T()<f.flash?'#fff':(cy?'#c9ccd1':'#000'),cy?'#00e5ff':'#ff1a1a',3);hpt(f,cy?'#000':'#fff',cy?'#fff':'#000');};
L.assbear=L.cybear=f=>{bearBody(f);};
const _tkBr=E.tick;E.tick=dt=>{_tkBr(dt);const t=T();for(const f of F){if((f.id!=='assbear'&&f.id!=='cybear')||f.dead||f.dying||f.minion)continue;const S=ST[f.id],e=eN(f);if(!e)continue;
  if(!f.kb&&f.frz<=t){const a=Math.atan2(e.y-f.y,e.x-f.x);f.vx=Math.cos(a)*S.mv;f.vy=Math.sin(a)*S.mv;f.sp=S.mv;}
  if(!(f.bcd>t)&&Math.hypot(e.x-f.x,e.y-f.y)<S.reach*.9+e.r){f.bcd=t+S.cd;bearSwing(f,e);}}};
IMPL.assbear=IMPL.cybear={};E.bearSwing=bearSwing;
/* ===================== SONIC (V23) ===================== */
const SNB='#2a45b0',SNR='#9c2a30',SNG='#ffd84a',EMC=['#ff3b3b','#3fb6ff','#4cff6a','#ffe94a','#a56bff','#ff9d2e','#ffffff'];
const snS=f=>ST.sonic,snD=(f,o,n,op)=>dmg(f,o,n*(f.sup?ST.sonic.supDmg:1),op);
const snEnd=f=>{f.ball=0;f.sqx=f.sqy=1;f.next=T()+ST.sonic.gap*(f.sup?ST.sonic.supGap:1);f.frz=T()+.05;};
const snT=(fn,dur)=>[f=>fn(f,()=>snEnd(f)),dur];
/* a spin dash style charge-through at a target; ends on a hit, or after running past it */
function snDash(f,e,sp,dm,kb,over,cb){const x0=f.x,y0=f.y,a=Math.atan2(e.y-y0,e.x-x0),ux=Math.cos(a),uy=Math.sin(a),d=Math.hypot(e.x-x0,e.y-y0)+over;let s=0,done=0;f.ball=1;f.fa=a;(E.so='sonic',whoosh());
 addH({k:'sndash',src:f,x:x0,y:y0,r:0,life:d/sp+1,upd:(h,dt)=>{if(f.dead||f.dying){h.life=0;return;}const sp2=sp*(f.sup?ST.sonic.supSp:1);s=Math.min(d,s+sp2*dt);[f.x,f.y]=E.fit(x0+ux*s,y0+uy*s,f.r);f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+.2);burst(f.x,f.y,2,[SNB,'#fff'],120,4,0,.35);
  for(const o of foes(f)){if(done||o.hid||o.dead)continue;if(Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.r*.7){done=1;h.life=0;const ok=snD(f,o,dm,{noifr:1,snd:1});sh(10);E.thud&&(E.so='sonic',E.thud(1));ring(f.x,f.y,70,'#fff',.35);burst(f.x,f.y,16,['#fff',SNB,SNR],460,5,0,.5);if(ok!==false&&!o.dead){o.vx=ux*kb;o.vy=uy*kb;}
    f.vx=-ux*200;f.vy=-uy*200;cb&&cb(1);return;}}
  if(s>=d){done=1;h.life=0;cb&&cb(0);}}});}
function snSpin(f,fin){const S=ST.sonic,go=i=>{if(i>=S.sdN||f.dead||f.dying){fin();return;}const e=eN(f);if(!e){fin();return;}f.ball=1;f.fa=Math.atan2(e.y-f.y,e.x-f.x);f.vx=f.vy=0;f.frz=T()+S.sdCh+1;flt('SPIN DASH','#fff',{x:f.x,y:f.y,r:f.r});
  fx({k:'snrev',dur:S.sdCh,draw:(g,k)=>{g.save();g.globalAlpha=.5*k;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,f.r+6+k*14,0,7);g.stroke();g.restore();}});
  for(let q=0;q<8;q++)schedF(f,q*S.sdCh/8,()=>{burst(f.x-Math.cos(f.fa)*f.r,f.y-Math.sin(f.fa)*f.r,3,['#bbb','#fff'],200,4,0,.4);f.sqx=1.1+rnd()*.1;f.sqy=.85;});
  schedF(f,S.sdCh,()=>{const e2=eN(f)||e;snDash(f,e2,S.sdSp,S.sdDmg,S.sdKb,S.sdOver,()=>schedF(f,.25,()=>go(i+1)));});};go(0);}
function snHoming(f,fin){const S=ST.sonic,go=i=>{if(i>=S.hmN||f.dead||f.dying){fin();return;}const e=eN(f);if(!e){fin();return;}f.ball=1;f.vx=f.vy=0;f.frz=T()+1;
  fx({k:'snlock',dur:.2,draw:(g,k)=>{g.save();g.globalAlpha=1-k*.4;g.strokeStyle=SNR;g.lineWidth=3;g.translate(e.x,e.y);g.rotate(k*3);const R=e.r+28-k*14;g.beginPath();g.arc(0,0,R,0,7);g.moveTo(-R-8,0);g.lineTo(-R+8,0);g.moveTo(R-8,0);g.lineTo(R+8,0);g.moveTo(0,-R-8);g.lineTo(0,-R+8);g.moveTo(0,R-8);g.lineTo(0,R+8);g.stroke();g.restore();}});
  schedF(f,.2,()=>{const e2=eN(f)||e;snDash(f,e2,S.hmSp,S.hmDmg,S.hmKb||350,40,()=>schedF(f,S.hmGap,()=>go(i+1)));});};go(0);}
function snBoom(f,fin){const S=ST.sonic,go=i=>{if(i>=S.sbN||f.dead||f.dying){fin();return;}const e=eN(f);if(!e){fin();return;}const a0=Math.atan2(e.y-f.y,e.x-f.x);f.fa=a0;f.vx=f.vy=0;f.frz=T()+.6;f.sqx=1.2;f.sqy=.85;(E.so='sonic',whoosh());
  const n=S.sbPer;for(let k=0;k<n;k++){const a=a0+(k-(n-1)/2)*S.sbSpread*Math.PI/180,sp=S.sbSp*(f.sup?S.supSp:1);
   addH({k:'snboom',src:f,x:f.x+Math.cos(a)*f.r,y:f.y+Math.sin(a)*f.r,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:S.sbR,dmg:S.sbDmg*(f.sup?S.supDmg:1),life:3,die:1,o:{snd:1},ang:a,upd:(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;if(outAR(h,80))h.life=0;},hit:h=>burst(h.x,h.y,8,['#fff','#7bd3ff'],260,3,0,.4),
    draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(h.ang);g.lineCap='round';for(const [w,c] of [[10,'#2a9dff'],[4,'#fff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(-h.r*.5,0,h.r*1.5,-1,1);g.stroke();}g.restore();}});}
  ring(f.x,f.y,50,'#7bd3ff',.25);schedF(f,S.sbInt,()=>go(i+1));};go(0);}
function snTornado(f,fin){const S=ST.sonic,R=S.btR*(f.sup?1.3:1);f.ball=1;f.vx=f.vy=0;f.frz=T()+S.btCh+S.btDur+.6;flt('BLUE TORNADO','#7bd3ff',{x:f.x,y:f.y,r:f.r});const cx=f.x,cy=f.y,t0=T();
  fx({k:'sntc',dur:S.btCh,draw:(g,k)=>{g.save();g.globalAlpha=.6*k;g.strokeStyle='#7bd3ff';g.lineWidth=4;g.beginPath();g.arc(cx,cy,R*k,0,7);g.stroke();g.restore();}});
  schedF(f,S.btCh,()=>{sh(8);let nt=0;addH({k:'sntor',src:f,x:cx,y:cy,r:0,life:S.btDur+.2,upd:(h,dt)=>{if(f.dead||f.dying){h.life=0;return;}const el=T()-h.t0;f.rot=(f.rot||0)+dt*26;nt-=dt;const tk=nt<=0;if(tk)nt=.25;
    for(const o of foes(f)){if(o.dead||o.hid)continue;const dx=cx-o.x,dy=cy-o.y,d=Math.hypot(dx,dy);if(d>R+o.r)continue;const pull=Math.min(d,S.btPull*dt);if(d>8){o.x+=dx/d*pull;o.y+=dy/d*pull;}if(tk)snD(f,o,S.btDmg,{noifr:1});}
    burst(cx+(rnd()-.5)*R,cy+(rnd()-.5)*R,1,['#7bd3ff','#fff'],80,4,0,.5);if(el>=S.btDur){h.life=0;sh(14);ring(cx,cy,R,'#fff',.5);
     for(const o of foes(f)){if(o.dead||o.hid)continue;const d=Math.hypot(cx-o.x,cy-o.y);if(d>R+o.r)continue;const a=rnd()*6.283;snD(f,o,S.btFling,{noifr:1,snd:1});if(!o.dead){o.vx=Math.cos(a)*S.btKb;o.vy=Math.sin(a)*S.btKb;}}fin();}},
   draw:(g,h)=>{const el=T()-h.t0;g.save();g.translate(cx,cy);for(let i=0;i<14;i++){const u=i/14,rr=R*(.15+.85*u),a=el*(9-6*u)+i*1.7;g.globalAlpha=.55;g.strokeStyle=i%2?'#fff':'#2a9dff';g.lineWidth=4;g.beginPath();g.arc(0,0,rr,a,a+1.2);g.stroke();}g.restore();}});});}
function snControl(f,fin){const S=ST.sonic;f.frz=T()+S.ccT+1;f.vx=f.vy=0;flt('CHAOS CONTROL','#4cff6a',{x:f.x,y:f.y,r:f.r});sFlash('#4cff6a',.4);sh(8);E.thud&&(E.so='sonic',E.thud(1));
  for(const o of foes(f)){if(o.dead||o.hid)continue;o.frz=Math.max(o.frz||0,T()+S.ccT);o.vx=o.vy=0;ring(o.x,o.y,o.r+30,'#4cff6a',.4);}
  const go=i=>{if(i>=S.ccN||f.dead||f.dying){fin();return;}const e=eN(f);if(!e){fin();return;}const a=rnd()*6.283,[nx,ny]=E.fit(e.x+Math.cos(a)*(e.r+f.r+8),e.y+Math.sin(a)*(e.r+f.r+8),f.r);burst(f.x,f.y,8,['#4cff6a','#fff'],260,4,0,.4);f.x=nx;f.y=ny;f.fa=Math.atan2(e.y-ny,e.x-nx);f.frz=T()+1;
   fx({k:'snsl',dur:.18,draw:(g,k)=>{g.save();g.globalAlpha=1-k;g.strokeStyle='#fff';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(e.x-Math.cos(f.fa+1)*60,e.y-Math.sin(f.fa+1)*60);g.lineTo(e.x+Math.cos(f.fa+1)*60,e.y+Math.sin(f.fa+1)*60);g.stroke();g.restore();}});
   snD(f,e,S.ccDmg,{noifr:1,snd:1});burst(e.x,e.y,10,['#fff','#4cff6a',SNB],340,4,0,.4);schedF(f,S.ccInt,()=>go(i+1));};go(0);}
/* wall run: stick to the nearest wall, rev up like a squashed tyre, then race round the inside of the arena */
function snPoly(m){const x0=AR.x,y0=AR.y,x1=AR.x+AR.w,y1=AR.y+AR.h;let P;if(E.PLUS){const cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,H=E.PHT,a=cx-H,b=cx+H,c=cy-H,d=cy+H;P=[[a,y0],[b,y0],[b,c],[x1,c],[x1,d],[b,d],[b,y1],[a,y1],[a,d],[x0,d],[x0,c],[a,c]];}else P=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
  const n=P.length,nm=i=>{const A=P[i],B=P[(i+1)%n],dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1;return[-dy/l,dx/l];};
  return P.map((p,i)=>{const a=nm((i+n-1)%n),b=nm(i);return[p[0]+(a[0]+b[0])*m,p[1]+(a[1]+b[1])*m];});}
function snLoop(f,fin){const S=ST.sonic,m=f.r+4,V=snPoly(m),n=V.length,segs=[];let tot=0;for(let i=0;i<n;i++){const A=V[i],B=V[(i+1)%n],l=Math.hypot(B[0]-A[0],B[1]-A[1]);segs.push({A,B,l,s0:tot});tot+=l;}
  let best=1e9,s0=0,sx=f.x,sy=f.y;for(const g2 of segs){const dx=g2.B[0]-g2.A[0],dy=g2.B[1]-g2.A[1],u=cl(((f.x-g2.A[0])*dx+(f.y-g2.A[1])*dy)/(g2.l*g2.l),0,1),px=g2.A[0]+dx*u,py=g2.A[1]+dy*u,d=Math.hypot(f.x-px,f.y-py);if(d<best){best=d;s0=g2.s0+u*g2.l;sx=px;sy=py;}}
  const at=s=>{s=((s%tot)+tot)%tot;for(const g2 of segs)if(s<=g2.s0+g2.l){const u=(s-g2.s0)/g2.l;return[g2.A[0]+(g2.B[0]-g2.A[0])*u,g2.A[1]+(g2.B[1]-g2.A[1])*u,Math.atan2(g2.B[1]-g2.A[1],g2.B[0]-g2.A[0])];}return[segs[0].A[0],segs[0].A[1],0];};
  f.ball=1;f.vx=f.vy=0;f.frz=T()+30;flt('WALL RUN','#fff',{x:f.x,y:f.y,r:f.r});
  gMove(f,sx,sy,.3,()=>{   /* stuck to the wall: a couple of small bounces, then the tyre spin-up */
   const t0=T(),CH=S.rpCh;addH({k:'snwall',src:f,x:sx,y:sy,r:0,life:CH+.1,upd:(h,dt)=>{if(f.dead||f.dying){h.life=0;return;}const el=T()-t0,k=el/CH;f.frz=T()+.3;f.vx=f.vy=0;
    const [px,py,ang]=at(s0),nx=Math.sin(ang)*-1,ny=Math.cos(ang),bo=el<CH*.4?Math.abs(Math.sin(el*14))*10*(1-el/(CH*.4)):0;f.x=px+nx*bo;f.y=py+ny*bo;
    f.rot=(f.rot||0)+dt*(6+k*60);f.sqx=1+.25*k+.05*Math.sin(el*40);f.sqy=1-.28*k;if(k>.3)burst(f.x-nx*f.r,f.y-ny*f.r,1,['#bbb','#fff'],160,4,0,.4);if(el>=CH){h.life=0;go();}}});});
  const go=()=>{let s=0;const hit=new Map(),L=S.rpLaps*tot;(E.so='sonic',whoosh());sh(6);addH({k:'snloop',src:f,x:sx,y:sy,r:0,life:L/S.rpSp+2,upd:(h,dt)=>{if(f.dead||f.dying){h.life=0;f.sqx=f.sqy=1;return;}const sp=S.rpSp*(f.sup?S.supSp:1);s=Math.min(L,s+sp*dt);const [px,py,ang]=at(s0+s);f.x=px;f.y=py;f.vx=f.vy=0;f.frz=T()+.3;f.rot=(f.rot||0)+dt*sp/f.r;f.fa=ang;f.sqx=1.3;f.sqy=.8;
    burst(px,py,2,[SNB,'#fff',SNR],140,4,0,.35);
    for(const o of foes(f)){if(o.hid||o.dead)continue;if(Math.hypot(o.x-px,o.y-py)<f.r+o.r+S.rpW&&!(hit.get(o)>T())){hit.set(o,T()+S.rpHitCd);const ok=snD(f,o,S.rpDmg,{noifr:1,snd:1});sh(8);burst(o.x,o.y,10,['#fff',SNR],360,4,0,.4);if(ok!==false&&!o.dead){const nx=-Math.sin(ang),ny=Math.cos(ang);o.vx=nx*S.rpKb;o.vy=ny*S.rpKb;}}}
    if(s>=L){h.life=0;f.sqx=f.sqy=1;f.vx=Math.cos(ang)*300;f.vy=Math.sin(ang)*300;fin();}}});};}
function snBlast(f,fin){const S=ST.sonic;f.vx=f.vy=0;f.frz=T()+S.cbN*.7+.8;flt('CHAOS BLAST','#ffd84a',{x:f.x,y:f.y,r:f.r});const go=i=>{if(i>=S.cbN||f.dead||f.dying){fin();return;}
  fx({k:'sncb',dur:.4,draw:(g,k)=>{g.save();g.globalAlpha=.8*k;g.strokeStyle='#ffd84a';g.lineWidth=6;g.beginPath();g.arc(f.x,f.y,S.cbR*(1-k)*.6+f.r,0,7);g.stroke();g.restore();}});
  schedF(f,.4,()=>{sh(16);sFlash('#ffd84a',.35);ring(f.x,f.y,S.cbR,'#fff',.5);ring(f.x,f.y,S.cbR*.7,SNG,.4);burst(f.x,f.y,40,[SNG,'#fff'],700,6,0,.8);
   for(const o of foes(f)){if(o.dead||o.hid)continue;const d=Math.hypot(o.x-f.x,o.y-f.y);if(d>S.cbR+o.r)continue;snD(f,o,S.cbDmg,{noifr:1,snd:1});if(!o.dead){const a=Math.atan2(o.y-f.y,o.x-f.x);o.vx=Math.cos(a)*S.cbKb;o.vy=Math.sin(a)*S.cbKb;}}
   schedF(f,.3,()=>go(i+1));});};go(0);}
IMPL.sonic={spin:snT(snSpin,s=>s.sdN*(s.sdCh+.9)+.4),homing:snT(snHoming,s=>s.hmN*.8+.5),boom:snT(snBoom,s=>s.sbN*(s.sbInt+.7)+.3),loop:snT(snLoop,s=>s.rpCh+s.rpLaps*(AR.w*4)/s.rpSp+1.2),tornado:snT(snTornado,s=>s.btCh+s.btDur+.6),control:snT(snControl,s=>s.ccN*(s.ccInt+.05)+s.ccT*.3+.8),blast:snT(snBlast,s=>s.cbN*.8+.6)};
const _tkSn=E.tick;E.tick=dt=>{_tkSn(dt);const t=T();for(const f of F){if(f.id==='sonic'&&(f.dead||f.dying)&&f.emer&&f.emer.length)f.emer.length=0;if(f.id!=='sonic'||f.dead||f.dying||f.minion)continue;const S=ST.sonic;
  if(!f.emer){f.emer=[];f.emN=0;f.emT=t+S.emFirst;f.sqx=f.sqy=1;
   addH({k:'snem',src:f,x:f.x,y:f.y,r:0,life:1e6,upd:()=>{},draw:(g,h)=>{if(f.dead||f.dying)return;for(const q of f.emer){const bob=Math.sin(T()*4+q.i)*3;g.save();g.translate(q.x,q.y+bob);g.rotate(Math.PI/4);g.shadowColor=q.c;g.shadowBlur=14;g.fillStyle=q.c;g.strokeStyle='#fff';g.lineWidth=2;g.fillRect(-9,-9,18,18);g.strokeRect(-9,-9,18,18);g.restore();}
    if(!f.dead&&!f.dying&&!f.sup&&f.emN>0)for(let i=0;i<f.emN;i++){g.save();g.translate(f.x+Math.cos(T()*3+i*6.283/Math.max(1,f.emN))*(f.r+16),f.y+Math.sin(T()*3+i*6.283/Math.max(1,f.emN))*(f.r+16));g.rotate(Math.PI/4);g.fillStyle=EMC[i];g.fillRect(-4,-4,8,8);g.restore();}}});}
  if(f.sup){if(t>=f.sup){f.sup=0;f.emT=t+S.emInt;flt('NORMAL','#fff',f);ring(f.x,f.y,100,'#fff',.4);}else f.hp=Math.max(1,f.hp-S.supDrain*dt);}
  else{if(f.emer.length+f.emN<7&&t>=f.emT){f.emT=t+S.emInt;let x,y,k=0;do{x=AR.x+60+rnd()*(AR.w-120);y=AR.y+60+rnd()*(AR.h-120);[x,y]=E.fit(x,y,24);k++;}while(k<40&&(E.VOIDS||[]).some(v=>x>v[0]-30&&x<v[2]+30&&y>v[1]-30&&y<v[3]+30));f.emer.push({x,y,c:EMC[f.emer.length+f.emN],i:f.emer.length});burst(x,y,12,['#fff',EMC[f.emN]],200,4,0,.5);}
   for(let i=f.emer.length-1;i>=0;i--){const q=f.emer[i];if(Math.hypot(q.x-f.x,q.y-f.y)<f.r+S.emR){f.emer.splice(i,1);f.emN++;burst(q.x,q.y,18,[q.c,'#fff'],320,4,0,.6);ring(q.x,q.y,50,q.c,.3);flt('CHAOS EMERALD '+f.emN+'/7',q.c,f);}}
   if(f.emN>=7&&!f.dying){f.emN=0;f.emer.length=0;f.sup=t+S.supDur;f.hp=Math.min(f.mx,f.hp+S.supHeal);f.flash=t+.5;sh(20);sFlash('#ffd84a',.6);ring(f.x,f.y,300,SNG,.7);ring(f.x,f.y,180,'#fff',.5);burst(f.x,f.y,60,[SNG,'#fff',SNR],800,6,0,.9);flt('SUPER SONIC','#ffd84a',{x:f.x,y:f.y,r:f.r});}}
  f.sp=S.mv*(f.sup?S.supSp:1);
  if(!f.kb&&f.frz<=t&&f.emer.length&&!f.sup){const q=f.emer.reduce((b,c)=>Math.hypot(c.x-f.x,c.y-f.y)<Math.hypot(b.x-f.x,b.y-f.y)?c:b),a=Math.atan2(q.y-f.y,q.x-f.x),c0=Math.atan2(f.vy,f.vx),dd=rotD(c0,a),na=c0+cl(dd,-S.emTurn*dt,S.emTurn*dt);f.vx=Math.cos(na)*f.sp;f.vy=Math.sin(na)*f.sp;}   /* he runs after the emeralds */
  if(f.frz<=t){f.ball=0;f.sqx=f.sqy=1;f.rot=0;}
  if(f.sup&&f.frz<=t){const m=Math.hypot(f.vx,f.vy)||1;f.vx*=f.sp/m;f.vy*=f.sp/m;}}};
L.sonic=f=>{const sup=f.sup>T(),fill=T()<f.flash?'#fff':sup?'#ffd84a':SNB,ln=sup?'#fff':SNR;g.save();
  if(sup){g.shadowColor='#ffd84a';g.shadowBlur=26+8*Math.sin(T()*12);}
  g.translate(f.x,f.y);g.rotate(f.ball?(f.rot||0):0);g.scale(f.sqx||1,f.sqy||1);g.beginPath();g.arc(0,0,f.r,0,7);g.fillStyle=fill;g.fill();g.lineWidth=4;g.strokeStyle=ln;g.stroke();g.shadowBlur=0;
  if(f.ball){g.strokeStyle=sup?'#fff6c0':'#9fb4ff';g.lineWidth=2.5;for(let i=0;i<3;i++){g.beginPath();g.arc(0,0,f.r*(.35+i*.2),i*2,i*2+2.2);g.stroke();}}
  g.restore();hpt(f,'#fff','#000');};
/* ===================== MARIO (V25) ===================== */
const MR='#d8232a',MBL='#2a45d8',MFM={pound:'mush',fireb:'fire',tail:'leaf',hammer:'ham',shell:'shell',sdash:'star',sburst:'star',mstomp:'mega'};
const MPU={mush:{n:'SUPER MUSHROOM',c:'#ff4a4a',th:'tMush',du:'dMush',mv:['pound']},fire:{n:'FIRE FLOWER',c:'#ff9d2e',th:'tFire',du:'dFire',mv:['fireb']},leaf:{n:'SUPER LEAF',c:'#c8802a',th:'tLeaf',du:'dLeaf',mv:['tail']},ham:{n:'HAMMER SUIT',c:'#3fae4a',th:'tHam',du:'dHam',mv:['hammer']},shell:{n:'BLUE SHELL',c:'#3fa0ff',th:'tShell',du:'dShell',mv:['shell']},star:{n:'SUPER STAR',c:'#ffe94a',th:'tStar',du:'dStar',mv:['sdash','sburst']},mega:{n:'MEGA MUSHROOM',c:'#7dff6a',th:'tMega',du:'dMega',mv:['mstomp']}};
const mEnd=f=>{f.shl=0;f.dsh=0;f.next=T()+ST.mario.gap;f.frz=T()+.05;};
const mT=(fn,dur)=>[f=>fn(f,()=>mEnd(f)),dur];
const mDead=f=>f.dead||f.dying;
/* AOE landing: damage, knockback away from the point */
function mShock(f,x,y,R,dm,kb,col){ring(x,y,R,col||'#fff',.35);ring(x,y,R*.6,col||'#ffe566',.3);burst(x,y,Math.min(40,10+R/10),['#fff',col||'#ffe566',MR],Math.max(300,R*2.2),5,0,.6);sh(Math.min(24,4+R/25));E.thud&&(E.so='mario',E.thud(R>150?1:0));
 for(const o of foes(f)){if(o.hid||o.dead)continue;const dx=o.x-x,dy=o.y-y,d=Math.hypot(dx,dy);if(d>R+o.r)continue;const ok=dmg(f,o,dm,{noifr:1,snd:1});if(ok!==false&&!o.dead&&!o.minion&&!o.kb&&kb){const dd=d||1;o.vx=dx/dd*kb;o.vy=dy/dd*kb;}}}
/* a jump: tweens to the spot with an arc height drawn by the look */
function mJump(f,x,y,d,h,cb){const [x1,y1]=E.fit(x,y,f.r);f.vx=f.vy=0;f.tw={t0:T(),d,x0:f.x,y0:f.y,x1,y1};f.jj={t0:T(),t1:T()+d,h};f.frz=T()+d+.15;(E.so='mario',whoosh());schedF(f,d,cb);}
const mLead=(e,d)=>[e.x+(e.vx||0)*d*.5,e.y+(e.vy||0)*d*.5];
function mStomp(f,fin){const S=ST.mario,e=eN(f);if(!e){fin();return;}const [x,y]=mLead(e,S.jsAir);flt('STOMP','#fff',{x:f.x,y:f.y,r:f.r});mJump(f,x,y,S.jsAir,1,()=>{mShock(f,f.x,f.y,S.jsR,S.jsDmg,S.jsKb);schedF(f,.35,fin);});}
function mTriple(f,fin){const S=ST.mario,go=i=>{if(i>=3||mDead(f)){schedF(f,.2,fin);return;}const e=eN(f);if(!e){fin();return;}const [x,y]=mLead(e,S.trAir);const last=i===2;if(i===0)flt('TRIPLE JUMP','#fff',{x:f.x,y:f.y,r:f.r});
  mJump(f,x,y,S.trAir*(last?1.3:1),last?1.6:.8+i*.2,()=>{mShock(f,f.x,f.y,S.trR*(1+.35*i),S.trDmg*Math.pow(S.trGrow,i),S.jsKb*(1+i*.3));schedF(f,.1,()=>go(i+1));});};go(0);}
function mPound(f,fin){const S=ST.mario,e=eN(f);if(!e){fin();return;}flt('GROUND POUND','#ff4a4a',{x:f.x,y:f.y,r:f.r});mJump(f,e.x,e.y,S.gpAir,1.8,()=>{mShock(f,f.x,f.y,S.gpR,S.gpDmg,S.gpKb,'#ff9d6a');schedF(f,.4,fin);});}
function mFire(f,fin){const S=ST.mario,go=i=>{if(i>=S.fbN||mDead(f)){schedF(f,.2,fin);return;}const e=eN(f);if(!e){fin();return;}f.vx=f.vy=0;f.frz=T()+.5;const a=Math.atan2(e.y-f.y,e.x-f.x)+(rnd()-.5)*.12;f.fa=a;let bn=0;(E.so='mario',whoosh());if(i===0)flt('FIREBALLS','#ff9d2e',{x:f.x,y:f.y,r:f.r});
  addH({k:'mfire',src:f,x:f.x+Math.cos(a)*f.r,y:f.y+Math.sin(a)*f.r,vx:Math.cos(a)*S.fbSp,vy:Math.sin(a)*S.fbSp,r:S.fbR,dmg:S.fbDmg,life:5,die:1,o:{snd:1},
   upd:(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;h.rot=(h.rot||0)+dt*14;let b=0;if(h.x<AR.x+h.r||h.x>AR.x+AR.w-h.r){h.vx*=-1;h.x=cl(h.x,AR.x+h.r,AR.x+AR.w-h.r);b=1;}if(h.y<AR.y+h.r||h.y>AR.y+AR.h-h.r){h.vy*=-1;h.y=cl(h.y,AR.y+h.r,AR.y+AR.h-h.r);b=1;}if(b){bn++;burst(h.x,h.y,5,['#ff9d2e','#ffe94a'],200,3,0,.3);if(bn>S.fbBnc)h.life=0;}if(Math.random()<dt*30)burst(h.x,h.y,1,['#ff6a1a','#ffe94a'],60,3,0,.3);},
   hit:h=>{burst(h.x,h.y,10,['#ff6a1a','#ffe94a','#fff'],300,4,0,.4);},
   draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(h.rot||0);g.shadowColor='#ff6a1a';g.shadowBlur=14;g.fillStyle='#ff6a1a';g.beginPath();g.arc(0,0,h.r,0,7);g.fill();g.fillStyle='#ffe94a';g.beginPath();g.arc(h.r*.15,-h.r*.1,h.r*.6,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(h.r*.25,-h.r*.2,h.r*.25,0,7);g.fill();g.restore();}});
  schedF(f,S.fbInt,()=>go(i+1));};go(0);}
function mTail(f,fin){const S=ST.mario,e=eN(f);if(!e){fin();return;}const a=Math.atan2(e.y-f.y,e.x-f.x),d=Math.max(0,Math.hypot(e.x-f.x,e.y-f.y)-f.r-e.r-24);flt('TAIL SPIN','#c8802a',{x:f.x,y:f.y,r:f.r});
  const spin=i=>{if(i>=S.lfN||mDead(f)){schedF(f,.2,fin);return;}f.vx=f.vy=0;f.frz=T()+.45;f.spn=T();const x=f.x,y=f.y;fx({k:'mtail',dur:.3,draw:(g,k)=>{g.save();g.globalAlpha=1-k*.5;g.strokeStyle='#e0a050';g.lineWidth=10;g.lineCap='round';g.beginPath();g.arc(f.x,f.y,f.r+14,k*8,k*8+4.2);g.stroke();g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,f.r+14,k*8+.4,k*8+3.6);g.stroke();g.restore();}});
   schedF(f,.15,()=>{mShock(f,f.x,f.y,S.lfR,S.lfDmg,S.lfKb,'#e0a050');schedF(f,.25,()=>spin(i+1));});};
  if(d<30){spin(0);return;}mJump(f,f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,Math.max(.2,d/S.lfDash),.4,()=>spin(0));}
function mHammer(f,fin){const S=ST.mario,go=v=>{if(v>=S.hmV||mDead(f)){schedF(f,.2,fin);return;}const e=eN(f);if(!e){fin();return;}f.vx=f.vy=0;f.frz=T()+.8;const a0=Math.atan2(e.y-f.y,e.x-f.x);f.fa=a0;(E.so='mario',whoosh());if(v===0)flt('HAMMER TOSS','#3fae4a',{x:f.x,y:f.y,r:f.r});
  for(let k=0;k<S.hmN;k++){const a=a0+(k-(S.hmN-1)/2)*S.hmSpread*Math.PI/180/Math.max(1,S.hmN-1)*2;
   addH({k:'mham',src:f,x:f.x+Math.cos(a)*f.r,y:f.y+Math.sin(a)*f.r,vx:Math.cos(a)*S.hmSp,vy:Math.sin(a)*S.hmSp,r:S.hmR,dmg:S.hmDmg,life:3.5,die:1,o:{snd:1},upd:(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;h.rot=(h.rot||0)+dt*16;if(outAR(h,80))h.life=0;},hit:h=>{burst(h.x,h.y,10,['#999','#fff','#3fae4a'],300,4,0,.4);},
    draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(h.rot||0);g.fillStyle='#8a5a2a';g.fillRect(-3,-h.r*.9,6,h.r*1.8);g.fillStyle='#555';g.strokeStyle='#ddd';g.lineWidth=2;g.fillRect(-h.r*.9,-h.r*1.1,h.r*1.8,h.r*.8);g.strokeRect(-h.r*.9,-h.r*1.1,h.r*1.8,h.r*.8);g.restore();}});}
  schedF(f,S.hmInt,()=>go(v+1));};go(0);}
function mShell(f,fin){const S=ST.mario,e=eN(f);if(!e){fin();return;}flt('SHELL SPIN','#3fa0ff',{x:f.x,y:f.y,r:f.r});let a=Math.atan2(e.y-f.y,e.x-f.x),vx=Math.cos(a)*S.shSp,vy=Math.sin(a)*S.shSp;const t0=T()+.35,cd=new Map();f.shl=1;f.vx=f.vy=0;f.frz=T()+S.shDur+.6;
  addH({k:'mshell',src:f,x:f.x,y:f.y,r:0,life:S.shDur+1,upd:(h,dt)=>{if(mDead(f)){h.life=0;f.shl=0;return;}if(T()<t0){f.vx=f.vy=0;return;}if(T()>t0+S.shDur){h.life=0;fin();return;}
    f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+.2);let nx=f.x+vx*dt,ny=f.y+vy*dt,b=0;if(nx<AR.x+f.r||nx>AR.x+AR.w-f.r){vx=-vx;b=1;}if(ny<AR.y+f.r||ny>AR.y+AR.h-f.r){vy=-vy;b=1;}[f.x,f.y]=E.fit(nx,ny,f.r);if(b){burst(f.x,f.y,8,['#3fa0ff','#fff'],300,4,0,.35);sh(4);E.thud&&(E.so='mario',E.thud(0));}
    for(const o of foes(f)){if(o.hid||o.dead||(cd.get(o)||0)>T())continue;if(Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.r){cd.set(o,T()+S.shCd);const ok=dmg(f,o,S.shDmg,{noifr:1,snd:1});sh(6);burst(o.x,o.y,10,['#fff','#3fa0ff'],340,4,0,.4);if(ok!==false&&!o.dead&&!o.minion&&!o.kb){const d=Math.hypot(o.x-f.x,o.y-f.y)||1;o.vx=(o.x-f.x)/d*500;o.vy=(o.y-f.y)/d*500;}
      const d=Math.hypot(o.x-f.x,o.y-f.y)||1;const nxn=(f.x-o.x)/d,nyn=(f.y-o.y)/d,vn=vx*nxn+vy*nyn;if(vn<0){vx-=2*vn*nxn;vy-=2*vn*nyn;}}}}});}
function mDash(f,e,sp,dm,kb,over,cb){const x0=f.x,y0=f.y,a=Math.atan2(e.y-y0,e.x-x0),ux=Math.cos(a),uy=Math.sin(a),d=Math.hypot(e.x-x0,e.y-y0)+over;let s=0,done=0;f.dsh=1;f.fa=a;(E.so='mario',whoosh());
 addH({k:'mdash',src:f,x:x0,y:y0,r:0,life:d/sp+1,upd:(h,dt)=>{if(mDead(f)){h.life=0;return;}s=Math.min(d,s+sp*dt);[f.x,f.y]=E.fit(x0+ux*s,y0+uy*s,f.r);f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+.2);burst(f.x,f.y,2,['#ffe94a','#fff','#ff9d2e'],140,4,0,.35);
  for(const o of foes(f)){if(done||o.hid||o.dead)continue;if(Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.r*.7){done=1;h.life=0;const ok=dmg(f,o,dm,{noifr:1,snd:1});sh(10);E.thud&&(E.so='mario',E.thud(1));ring(f.x,f.y,70,'#ffe94a',.35);burst(f.x,f.y,16,['#fff','#ffe94a',MR],460,5,0,.5);if(ok!==false&&!o.dead&&!o.minion&&!o.kb){o.vx=ux*kb;o.vy=uy*kb;}f.dsh=0;f.vx=-ux*200;f.vy=-uy*200;cb&&cb(1);return;}}
  if(s>=d){done=1;h.life=0;f.dsh=0;cb&&cb(0);}}});}
function mStarDash(f,fin){const S=ST.mario,go=i=>{if(i>=S.stN||mDead(f)){fin();return;}const e=eN(f);if(!e){fin();return;}f.vx=f.vy=0;f.frz=T()+.5;f.fa=Math.atan2(e.y-f.y,e.x-f.x);if(i===0)flt('STAR DASH','#ffe94a',{x:f.x,y:f.y,r:f.r});schedF(f,.18,()=>{const e2=eN(f)||e;mDash(f,e2,S.stSp,S.stDmg,S.stKb,90,()=>schedF(f,.12,()=>go(i+1)));});};go(0);}
function mStarBurst(f,fin){const S=ST.mario,ring1=o=>{const n=S.sbN;for(let k=0;k<n;k++){const a=o+k*6.2832/n;
   addH({k:'mstar',src:f,x:f.x+Math.cos(a)*f.r,y:f.y+Math.sin(a)*f.r,vx:Math.cos(a)*S.sbSp,vy:Math.sin(a)*S.sbSp,r:14,dmg:S.sbDmg,life:3,die:1,o:{snd:1},upd:(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;h.rot=(h.rot||0)+dt*9;if(outAR(h,80))h.life=0;},hit:h=>burst(h.x,h.y,8,['#ffe94a','#fff'],280,3,0,.4),
    draw:(g,h)=>{g.save();g.shadowColor='#ffe94a';g.shadowBlur=12;g.fillStyle='#ffe94a';g.strokeStyle='#fff';g.lineWidth=2;star6(h.x,h.y,h.r,h.rot||0);g.fill();g.stroke();g.restore();}});}};
  f.vx=f.vy=0;f.frz=T()+1;flt('STARMAN BURST','#ffe94a',{x:f.x,y:f.y,r:f.r});ring(f.x,f.y,90,'#ffe94a',.4);ring1(rnd()*6);schedF(f,.4,()=>{ring1(rnd()*6);ring(f.x,f.y,90,'#fff',.3);});schedF(f,.9,fin);}
function mMega(f,fin){const S=ST.mario,e=eN(f);if(!e){fin();return;}flt('MEGA STOMP','#7dff6a',{x:f.x,y:f.y,r:f.r});mJump(f,e.x,e.y,S.mgAir,1.2,()=>{mShock(f,f.x,f.y,S.mgR,S.mgDmg,S.mgKb,'#7dff6a');sFlash('#7dff6a',.25);schedF(f,.5,fin);});}
IMPL.mario={stomp:mT(mStomp,s=>s.jsAir+.7),triple:mT(mTriple,s=>s.trAir*3.6+1),pound:mT(mPound,s=>s.gpAir+.8),fireb:mT(mFire,s=>s.fbN*(s.fbInt+.1)+.7),tail:mT(mTail,s=>s.lfN*.9+1.2),hammer:mT(mHammer,s=>s.hmV*(s.hmInt+.2)+.6),shell:mT(mShell,s=>s.shDur+.9),sdash:mT(mStarDash,s=>s.stN*.9+.6),sburst:mT(mStarBurst,s=>1.4),mstomp:mT(mMega,s=>s.mgAir+1.1)};
const mPrevCond=E.cond;E.cond=(f,id)=>{if(f.id==='mario'){const fm=MFM[id];return f.pu?fm===f.pu.k:!fm;}return mPrevCond?mPrevCond(f,id):true;};
function mIcon(g,k,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.lineWidth=2;g.strokeStyle='#fff';
 const cap=(c)=>{g.fillStyle=c;g.beginPath();g.arc(0,-2,12,Math.PI,0);g.lineTo(12,2);g.lineTo(-12,2);g.closePath();g.fill();g.stroke();g.fillStyle='#f5deb3';g.fillRect(-6,2,12,9);g.strokeRect(-6,2,12,9);g.fillStyle='#fff';g.beginPath();g.arc(-5,-6,3,0,7);g.arc(5,-6,3,0,7);g.arc(0,-9,2.5,0,7);g.fill();};
 if(k==='mush')cap('#ff3b3b');else if(k==='mega'){g.scale(1.25,1.25);cap('#4cff6a');}
 else if(k==='fire'){g.fillStyle='#3fae4a';g.fillRect(-2,0,4,12);for(let i=0;i<5;i++){const a=i*1.2566;g.fillStyle=i%2?'#ffe94a':'#ff6a1a';g.beginPath();g.arc(Math.cos(a)*7,-4+Math.sin(a)*7,5,0,7);g.fill();}g.fillStyle='#fff';g.beginPath();g.arc(0,-4,4,0,7);g.fill();}
 else if(k==='leaf'){g.fillStyle='#c8802a';g.beginPath();g.moveTo(-12,8);g.quadraticCurveTo(-8,-12,12,-10);g.quadraticCurveTo(12,8,-12,8);g.fill();g.stroke();g.strokeStyle='#7a4a12';g.beginPath();g.moveTo(-10,7);g.lineTo(8,-7);g.stroke();}
 else if(k==='ham'){g.fillStyle='#3a7d3a';g.beginPath();g.arc(0,0,11,Math.PI,0);g.lineTo(11,6);g.lineTo(-11,6);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(-9,0,18,3);g.fillStyle='#555';g.fillRect(-4,-14,8,5);}
 else if(k==='shell'){g.fillStyle='#2a6bd8';g.beginPath();g.arc(0,0,11,0,7);g.fill();g.stroke();g.fillStyle='#fff';for(let i=0;i<6;i++){const a=i*1.0472;g.beginPath();g.moveTo(Math.cos(a)*11,Math.sin(a)*11);g.lineTo(Math.cos(a+.3)*17,Math.sin(a+.3)*17);g.lineTo(Math.cos(a+.6)*11,Math.sin(a+.6)*11);g.fill();}}
 else if(k==='star'){g.fillStyle='#ffe94a';g.shadowColor='#ffe94a';g.shadowBlur=14;star6(0,0,13,-1.5708);g.fill();g.stroke();g.shadowBlur=0;g.fillStyle='#000';g.fillRect(-4,-2,2,5);g.fillRect(2,-2,2,5);}
 g.restore();}
const mAvail=f=>{const S=ST.mario,p=f.hp/f.mx*100;return Object.keys(MPU).filter(k=>p<=S[MPU[k].th]&&MPU[k].mv.some(id=>E.mv('mario',id)));};
const _tkMr=E.tick;E.tick=dt=>{_tkMr(dt);const t=T();for(const f of F){if(f.id==='mario'&&mDead(f)&&f.pui&&f.pui.length)f.pui.length=0;if(f.id!=='mario'||mDead(f)||f.minion)continue;const S=ST.mario;
  if(!f.pui){f.pui=[];f.puT=t+S.puFirst;f.r0=f.r;f.pu=null;f.sqx=f.sqy=1;
   addH({k:'mpu',src:f,x:f.x,y:f.y,r:0,life:1e6,upd:()=>{},draw:(g,h)=>{if(mDead(f))return;for(const q of f.pui){const bob=Math.sin(T()*4+q.i)*3,age=T()-q.t0,left=S.puLife-age;if(left<3&&Math.floor(T()*8)%2)continue;g.save();g.shadowColor=MPU[q.k].c;g.shadowBlur=16;mIcon(g,q.k,q.x,q.y+bob,1.3);g.restore();}}});}
  if(!f.pu&&f.pui.length+0<S.puMax&&t>=f.puT){f.puT=t+S.puInt;const al=mAvail(f);if(al.length){const k=al[Math.floor(rnd()*al.length)];let x,y,n=0;do{x=AR.x+50+rnd()*(AR.w-100);y=AR.y+50+rnd()*(AR.h-100);[x,y]=E.fit(x,y,24);n++;}while(n<40&&(E.VOIDS||[]).some(v=>x>v[0]-30&&x<v[2]+30&&y>v[1]-30&&y<v[3]+30));f.pui.push({x,y,k,t0:t,i:f.pui.length});burst(x,y,12,['#fff',MPU[k].c],220,4,0,.5);ring(x,y,40,MPU[k].c,.3);}}
  for(let i=f.pui.length-1;i>=0;i--){const q=f.pui[i];if(t-q.t0>S.puLife){f.pui.splice(i,1);continue;}
   if(!f.pu&&Math.hypot(q.x-f.x,q.y-f.y)<f.r+S.puR){f.pui.splice(i,1);const P=MPU[q.k];f.pu={k:q.k,end:t+S[P.du]};flt(P.n+'!',P.c,{x:f.x,y:f.y,r:f.r});burst(q.x,q.y,24,[P.c,'#fff'],380,5,0,.7);ring(f.x,f.y,110,P.c,.5);sh(8);f.flash=t+.25;
    if(q.k==='mush')f.hp=Math.min(f.mx,f.hp+S.muHeal);if(q.k==='mega'){f.hp=Math.min(f.mx,f.hp+S.mgHeal);sh(16);}f.qi=0;f.next=Math.min(f.next,t+.3);}}
  if(f.pu&&t>=f.pu.end&&f.frz<=t&&!f.shl){flt('POWER DOWN','#fff',f);ring(f.x,f.y,80,'#fff',.35);f.pu=null;f.qi=0;}
  const k=f.pu&&f.pu.k,tr=f.r0*(k==='mush'?S.muSz:k==='mega'?S.mgSz:1);f.r+=(tr-f.r)*Math.min(1,dt*6);f.r=Math.max(6,f.r);
  f.sp=S.mv*(k==='star'?S.stSpd:1);
  if(k==='star')f.invT=Math.max(f.invT||0,t+.25);
  if(k==='mega'&&t>=(f.crT||0)){f.crT=t+.4;for(const o of foes(f)){if(o.hid||o.dead||o.minion&&0)continue;if(Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.r)dmg(f,o,S.mgCrush,{noifr:1,snd:1});}}
  if(!f.kb&&f.frz<=t&&!f.pu&&f.pui.length){const q=f.pui.reduce((b,c)=>Math.hypot(c.x-f.x,c.y-f.y)<Math.hypot(b.x-f.x,b.y-f.y)?c:b),a=Math.atan2(q.y-f.y,q.x-f.x),c0=Math.atan2(f.vy,f.vx),dd=rotD(c0,a),na=c0+cl(dd,-S.puTurn*dt,S.puTurn*dt);f.vx=Math.cos(na)*f.sp;f.vy=Math.sin(na)*f.sp;}   /* he runs after the powerups */
  if(f.frz<=t){f.shl=0;f.sqx=f.sqy=1;}
  if(f.frz<=t&&k==='star'){const m=Math.hypot(f.vx,f.vy)||1;f.vx*=f.sp/m;f.vy*=f.sp/m;}}};
const mCol=f=>{const k=f.pu&&f.pu.k;return k==='fire'?['#fff2e0',MR]:k==='leaf'?['#c8802a','#5a3510']:k==='ham'?['#3a7d3a','#e8e8e8']:k==='shell'||f.shl?['#2a6bd8','#fff']:k==='star'?['hsl('+Math.floor(T()*600)%360+',100%,60%)','#fff']:k==='mega'?['#ff6a6a','#2a45d8']:[MR,MBL];};
L.mario=f=>{const [fl,ln]=mCol(f),jh=f.jj&&T()<f.jj.t1?Math.sin(Math.PI*(T()-f.jj.t0)/(f.jj.t1-f.jj.t0))*f.jj.h:0,k=f.pu&&f.pu.k;
  if(jh>0){g.save();g.globalAlpha=.3;g.fillStyle='#000';g.beginPath();g.ellipse(f.x,f.y+f.r*.4,f.r*(1-jh*.12),f.r*.35,0,0,7);g.fill();g.restore();}
  g.save();if(k){g.shadowColor=MPU[k].c;g.shadowBlur=18+4*Math.sin(T()*10);}
  g.translate(f.x,f.y-jh*f.r*.9);const sc=1+jh*.22;g.scale(sc*(f.sqx||1),sc*(f.sqy||1));if(f.shl||f.dsh)g.rotate(T()*22);
  g.beginPath();g.arc(0,0,f.r,0,7);g.fillStyle=T()<f.flash?'#fff':fl;g.fill();g.lineWidth=4;g.strokeStyle=ln;g.stroke();g.shadowBlur=0;
  if(f.shl){g.strokeStyle='#fff';g.lineWidth=3;for(let i=0;i<6;i++){const a=i*1.0472;g.beginPath();g.moveTo(Math.cos(a)*f.r*.5,Math.sin(a)*f.r*.5);g.lineTo(Math.cos(a)*f.r*.95,Math.sin(a)*f.r*.95);g.stroke();}}
  if(f.spn&&T()-f.spn<.3){g.rotate(0);}
  g.restore();hpt(f,'#fff','#000');if(f.pu){const left=Math.max(0,f.pu.end-T())/Math.max(1,ST.mario[MPU[f.pu.k].du]);g.save();g.fillStyle='#000a';g.fillRect(f.x-f.r,f.y+f.r+6,f.r*2,5);g.fillStyle=MPU[f.pu.k].c;g.fillRect(f.x-f.r,f.y+f.r+6,f.r*2*left,5);g.restore();}};
/* ===================== TROBBIO (V26) ===================== */
const TRF='#FF3366',TRL='#9c1238',TRG='#ffd1dc';
const isTr=f=>f.id==='trobbio'||f.id==='ttrob',TT=f=>f.id==='ttrob';
const tEnd=f=>{f.hid=0;f.dsh=0;f.pdr=0;f.air=0;f.next=T()+ST[f.id].gap;f.frz=T()+.05;};
const tT=(fn,dur)=>[f=>fn(f,()=>tEnd(f)),dur];
const tDmg=(f,o,n,wh)=>{const S=ST[f.id];return dmg(f,o,n*(f.ph2?(wh?S.p2Wh:S.p2Mul):1),{noifr:1,snd:1});};
const tPos=(m)=>{let x,y,k=0;do{x=AR.x+m+rnd()*(AR.w-2*m);y=AR.y+m+rnd()*(AR.h-2*m);[x,y]=E.fit(x,y,20);k++;}while(k<40&&(E.VOIDS||[]).some(v=>x>v[0]-30&&x<v[2]+30&&y>v[1]-30&&y<v[3]+30));return[x,y];};
/* Tormented: trail sparkles that explode after a delay */
function tSpk(f,x,y){const S=ST[f.id];if(!S.spDelay)return;const t0=T();fx({k:'tspk',dur:S.spDelay,draw:(g,k)=>{const a=(T()-t0)/S.spDelay;g.save();g.globalAlpha=.9;g.fillStyle=Math.floor(T()*12)%2?'#b46bff':'#fff';g.shadowColor='#b46bff';g.shadowBlur=10;star6(x,y,5+6*a,T()*4);g.fill();g.restore();}});
 sched(S.spDelay,()=>{ring(x,y,S.spR,'#b46bff',.25);burst(x,y,14,['#b46bff','#fff',TRF],380,4,0,.5);for(const o of foes(f)){if(o.hid||o.dead)continue;if(Math.hypot(o.x-x,o.y-y)<S.spR+o.r)tDmg(f,o,S.spDmg,1);}});}
/* Wondrous Whirlwind: spins at the target, ricochets off walls, then sends out two curving whirlwinds */
function tWhirl(f,fin,air){const S=ST[f.id],e=eN(f);if(!e){fin();return;}flt('WONDROUS WHIRLWIND','#ffd1dc',{x:f.x,y:f.y,r:f.r});
 const go=()=>{const a=Math.atan2(e.y-f.y,e.x-f.x);let vx=Math.cos(a)*S.wwSp,vy=Math.sin(a)*S.wwSp;const t0=T(),cd=new Map();f.dsh=1;f.pdr=T()+S.wwDur+.3;f.vx=f.vy=0;f.frz=T()+S.wwDur+1;(E.so=OW(typeof f!=='undefined'?f:0,'trobbio'),whoosh());
  addH({k:'twhirl',src:f,x:f.x,y:f.y,r:0,life:S.wwDur+1,upd:(h,dt)=>{if(f.dead||f.dying){h.life=0;f.dsh=0;return;}
   if(T()>t0+S.wwDur){h.life=0;f.dsh=0;f.pdr=0;const ha=Math.atan2(vy,vx);f.vx=f.vy=0;f.frz=T()+.6;flt('TA-DA!','#fff',f);ring(f.x,f.y,90,TRG,.4);ring(f.x,f.y,170,TRF,.55);ring(f.x,f.y,260,'#fff',.7);burst(f.x,f.y,60,[TRF,'#ffd84a','#fff'],760,6,0,.9);sFlash('#ff3366',.25);sh(12);
    for(const sg of [-1,1]){const aa=ha+sg*1.1;let ang=aa;addH({k:'twind',src:f,x:f.x,y:f.y,r:S.wsR,dmg:S.wsDmg*(f.ph2?S.p2Wh:S.p2Mul),life:3.2,die:1,o:{snd:1},upd:(q,d2)=>{ang-=sg*S.wsCurve*d2;q.x+=Math.cos(ang)*S.wsSp*d2;q.y+=Math.sin(ang)*S.wsSp*d2;q.rot=(q.rot||0)+d2*14;if(outAR(q,80))q.life=0;burst(q.x,q.y,2,[TRF,'#fff','#ffd84a'],140,4,0,.45);if(TT(f)&&T()>=(q.spT||0)){q.spT=T()+S.spInt*1.6;tSpk(f,q.x,q.y);}},hit:q=>{burst(q.x,q.y,28,[TRF,'#fff','#ffd84a'],520,5,0,.6);ring(q.x,q.y,80,TRF,.3);sh(4);},
     draw:(g,q)=>{g.save();g.translate(q.x,q.y);g.rotate(q.rot||0);g.lineCap='round';g.shadowColor=TRF;g.shadowBlur=22;for(let i=0;i<3;i++){g.strokeStyle=i?'#fff':TRF;g.lineWidth=i?3:7;g.beginPath();g.arc(0,0,q.r*(1-i*.28),i,i+4.4);g.stroke();}g.restore();}});}
    schedF(f,.7,fin);return;}
   let nx=f.x+vx*dt,ny=f.y+vy*dt;const [fx_,fy_]=E.fit(nx,ny,f.r);let bnc=0;if(Math.abs(fx_-nx)>.5){vx=-vx;bnc=1;}if(Math.abs(fy_-ny)>.5){vy=-vy;bnc=1;}f.x=fx_;f.y=fy_;f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+.2);f.pdr=Math.max(f.pdr,T()+.2);
   if(TT(f)&&T()>=(f.spT||0)){f.spT=T()+S.spInt;tSpk(f,f.x,f.y);}burst(f.x,f.y,3,[TRF,'#fff','#ffd84a'],220,5,0,.5);if(Math.random()<dt*30)ring(f.x,f.y,f.r+30,TRG,.25);if(bnc){ring(f.x,f.y,90,'#fff',.35);burst(f.x,f.y,26,[TRF,'#ffd84a','#fff'],560,5,0,.6);sh(7);E.thud&&(E.so=OW(typeof f!=='undefined'?f:0,'trobbio'),E.thud(0));}
   for(const o of foes(f)){if(o.hid||o.dead||(cd.get(o)||0)>T())continue;if(Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.r){cd.set(o,T()+S.wwCd);const ok=tDmg(f,o,S.wwDmg,1);sh(6);burst(o.x,o.y,10,[TRF,'#fff'],320,4,0,.4);if(ok!==false&&!o.dead&&!o.minion&&!o.kb){const d=Math.hypot(o.x-f.x,o.y-f.y)||1;o.vx=(o.x-f.x)/d*S.wwKb;o.vy=(o.y-f.y)/d*S.wwKb;}}}}});};
 if(air)mJump(f,e.x-Math.cos(Math.atan2(e.y-f.y,e.x-f.x))*150,e.y-Math.sin(Math.atan2(e.y-f.y,e.x-f.x))*150,.35,1,go);else go();}
/* Fabulous Fireworks: five sparkling circles that burst after a delay */
function tFire(f,fin,air){const S=ST[f.id],e=eN(f);if(!e){fin();return;}f.vx=f.vy=0;const pre=TT(f)?S.flDelay+.35:0;f.frz=T()+pre+S.fwDelay+S.fwN*S.fwInt+.8;flt(TT(f)?'FELL FIREWORKS':'FABULOUS FIREWORKS','#ffd1dc',{x:f.x,y:f.y,r:f.r});
 if(TT(f))tLines(f);
 if(!air){mJump(f,f.x,f.y,.45,1.2,()=>{});f.frz=T()+S.fwDelay+S.fwN*S.fwInt+.8;}
 const sub=pre+0;for(let i=0;i<S.fwN;i++){const [x,y]=i===0?[e.x,e.y]:(air&&i<3?[e.x+(rnd()-.5)*320,e.y+(rnd()-.5)*320]:tPos(50));const [px,py]=E.fit(x,y,10),t0=T()+sub+i*S.fwInt;
  fx({k:'tfwc',dur:sub+S.fwDelay+i*S.fwInt,draw:(g,k)=>{const age=Math.max(0,(T()-t0)/S.fwDelay);g.save();g.translate(px,py);g.globalAlpha=.9;g.shadowColor=TRF;g.shadowBlur=18;g.strokeStyle=TRF;g.lineWidth=5;g.beginPath();g.arc(0,0,S.fwR*(.35+.65*Math.min(1,age)),0,7);g.stroke();g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.arc(0,0,S.fwR*(.2+.5*Math.min(1,age)),0,7);g.stroke();for(let j=0;j<6;j++){const a=T()*3+j*1.047,rr=S.fwR*.7;g.fillStyle=j%2?'#fff':'#ffd84a';star6(Math.cos(a)*rr,Math.sin(a)*rr,5,a);g.fill();}g.restore();}});
  sched(sub+S.fwDelay+i*S.fwInt,()=>{ring(px,py,S.fwR,'#fff',.4);ring(px,py,S.fwR*.6,TRF,.35);ring(px,py,S.fwR*1.4,'#ffd84a',.5);burst(px,py,80,[TRF,'#ffd84a','#fff','#7bd3ff','#b46bff'],780,6,160,1);burst(px,py,24,['#fff'],1100,3,0,.5);sFlash('#ffd1dc',.12);sh(8);E.thud&&(E.so=OW(typeof f!=='undefined'?f:0,'trobbio'),E.thud(1));
   for(const o of foes(f)){if(o.hid||o.dead)continue;if(Math.hypot(o.x-px,o.y-py)<S.fwR+o.r)tDmg(f,o,S.fwDmg);}});}
 schedF(f,sub+S.fwDelay+S.fwN*S.fwInt+.2,fin);}
/* Fell Fireworks opener: four telegraphed lines in a + or x through his body */
function tLines(f){const S=ST[f.id],x=f.x,y=f.y,cross=rnd()<.5,L0=Math.hypot(AR.w,AR.h),t0=T();const dirs=cross?[.7854,2.356,3.927,5.498]:[0,1.5708,3.1416,4.712];
 fx({k:'tlines',dur:S.flDelay+.3,draw:(g,k)=>{const a=Math.min(1,(T()-t0)/S.flDelay);g.save();g.lineCap='round';for(const d of dirs){g.strokeStyle=a<1?'rgba(255,51,102,'+(.3+.5*a)+')':'rgba(255,255,255,'+(1-(T()-t0-S.flDelay)/.3)+')';g.lineWidth=a<1?6:S.flW;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(d)*L0,y+Math.sin(d)*L0);g.stroke();}g.restore();}});
 sched(S.flDelay,()=>{sh(10);sFlash('#ff3366',.15);E.thud&&(E.so=OW(typeof f!=='undefined'?f:0,'trobbio'),E.thud(1));for(const d of dirs){for(let k=1;k<12;k++)burst(x+Math.cos(d)*k*90,y+Math.sin(d)*k*90,3,[TRF,'#fff','#b46bff'],300,5,0,.5);}
  for(const o of foes(f)){if(o.hid||o.dead)continue;for(const d of dirs){if(segd(o.x,o.y,x,y,x+Math.cos(d)*L0,y+Math.sin(d)*L0)<o.r+S.flW/2){tDmg(f,o,S.flDmg);break;}}}});}
/* Glitter Bombs: bounce, prime, then release a pillar of damaging smoke along a row or column */
function tBomb(f,x,y,a,delay){const S=ST[f.id],horiz=rnd()<.5,cross=rnd()<.5,dirs=TT(f)?(cross?[[.7071,.7071],[.7071,-.7071]]:[[1,0],[0,1]]):[horiz?[1,0]:[0,1]],nb=1+Math.floor(rnd()*S.tbBounce);let vx=Math.cos(a)*S.tbSp,vy=Math.sin(a)*S.tbSp,n=0,st=0,t0=T(),t1=0,t2=0;const hit=new Set();
 addH({k:'tbomb',src:f,x,y,r:0,life:8,upd:(h,dt)=>{if(st===0){h.x+=vx*dt;h.y+=vy*dt;let b=0;if(h.x<AR.x+12||h.x>AR.x+AR.w-12){vx=-vx;h.x=cl(h.x,AR.x+12,AR.x+AR.w-12);b=1;}if(h.y<AR.y+12||h.y>AR.y+AR.h-12){vy=-vy;h.y=cl(h.y,AR.y+12,AR.y+AR.h-12);b=1;}if(b)n++;if(!b)for(const o of foes(f)){if(!o.hid&&!o.dead&&Math.hypot(o.x-h.x,o.y-h.y)<o.r+11){h.ctc=1;break;}}vx*=Math.exp(-dt*1.4);vy*=Math.exp(-dt*1.4);if(h.ctc){st=1;t1=T()-S.tbPrime-.01;}else if(n>=nb||T()-t0>S.tbFly){st=1;t1=T()+delay;}}   /* V48.5: detonates on contact with an enemy */
   else if(st===1&&T()>t1+S.tbPrime){st=2;t2=T();sh(9);sFlash('#d9a6c4',.15);ring(h.x,h.y,70,'#fff',.35);burst(h.x,h.y,40,['#d9a6c4','#fff',TRF],600,6,0,.7);E.thud&&(E.so=OW(typeof f!=='undefined'?f:0,'trobbio'),E.thud(1));}
   else if(st===2){const k=T()-t2;if(k>S.tbBurn){h.life=0;return;}for(let j=0;j<4;j++){const u=(rnd()-.5);{const d=dirs[Math.floor(rnd()*dirs.length)],l=(rnd()-.5)*2*Math.hypot(AR.w,AR.h)*.6;burst(h.x+d[0]*l-d[1]*u*S.tbW,h.y+d[1]*l+d[0]*u*S.tbW,1,['#d9a6c4','#fff','#b98aa8'],90,7,-40,.6);}}for(const o of foes(f)){if(hit.has(o)||o.hid||o.dead)continue;let inb=0;for(const d of dirs)if(Math.abs((o.x-h.x)*d[1]-(o.y-h.y)*d[0])<o.r+S.tbW/2)inb=1;if(inb){hit.add(o);tDmg(f,o,S.tbDmg);}}}},
  draw:(g,h)=>{g.save();if(st===2){const k=Math.min(1,(T()-t2)/S.tbBurn);g.globalAlpha=.75*(1-k*.7);g.fillStyle=TT(f)?'#c79bd9':'#d9a6c4';for(const d of dirs){g.save();g.translate(h.x,h.y);g.rotate(Math.atan2(d[1],d[0]));g.fillRect(-Math.hypot(AR.w,AR.h),-S.tbW/2,2*Math.hypot(AR.w,AR.h),S.tbW);g.restore();}g.globalAlpha=1;}
   if(st<2){g.translate(h.x,h.y);const pr=st===1&&T()>t1;g.fillStyle=pr&&Math.floor(T()*10)%2?'#fff':TRF;g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(0,0,11,0,7);g.fill();g.stroke();g.fillStyle='#ffd84a';g.fillRect(-1,-17,2,7);if(st===1){g.shadowColor='#fff';g.shadowBlur=12;g.strokeStyle='#ffffff88';g.beginPath();for(const d of dirs){g.moveTo(-d[0]*AR.w,-d[1]*AR.w);g.lineTo(d[0]*AR.w,d[1]*AR.w);}g.stroke();}}g.restore();}});}
function tBombs(f,fin,air){const S=ST[f.id],e=eN(f);if(!e){fin();return;}f.vx=f.vy=0;f.frz=T()+S.tbN*S.tbGap+1.6;flt('GLITTER BOMBS','#ffd1dc',{x:f.x,y:f.y,r:f.r});const a0=Math.atan2(e.y-f.y,e.x-f.x);(E.so=OW(typeof f!=='undefined'?f:0,'trobbio'),whoosh());
 for(let i=0;i<S.tbN;i++)schedF(f,i*S.tbGap,()=>tBomb(f,f.x,f.y,a0+(i-(S.tbN-1)/2)*.5,i*.25));
 schedF(f,S.tbN*S.tbGap+1.4,fin);}
/* Flutter: drifts across the arena (vulnerable) before an aerial attack */
function tFlutter(f,fin){const S=ST[f.id],cx=AR.x+AR.w/2,nx=f.x<cx?AR.x+AR.w-70:AR.x+70;flt('FLUTTER','#ffd1dc',{x:f.x,y:f.y,r:f.r});mJump(f,nx,f.y+(rnd()-.5)*160,S.fluT,1.3,()=>{const p=(TT(f)?[tFire,tBombs,tWhirl,tFlutter]:[tFire,tBombs,tWhirl])[Math.floor(rnd()*(TT(f)?4:3))];p(f,fin,true);});}
/* Floorboard Shuffle: sink, rattle across to the far side, then pop out with a leap into an aerial attack */
function tShuffle(f,fin,chain){const S=ST[f.id],cx=AR.x+AR.w/2,cy=AR.y+AR.h/2;const [x1,y1]=E.fit(2*cx-f.x,2*cy-f.y,f.r);flt('FLOORBOARD SHUFFLE','#ffd1dc',{x:f.x,y:f.y,r:f.r});ring(f.x,f.y,80,TRL,.4);ring(f.x,f.y,40,'#fff',.3);burst(f.x,f.y,40,['#6b3a1a','#c89a5a','#e8cf9a'],520,6,300,.8);sh(5);
 f.hid=1;f.vx=f.vy=0;f.tw={t0:T(),d:S.fsT,x0:f.x,y0:f.y,x1,y1};f.frz=T()+S.fsT+S.fsRattle+.8;
 fx({k:'trattle',dur:S.fsT+S.fsRattle,draw:(g,k)=>{g.save();g.strokeStyle='#c89a5a';g.lineWidth=4;for(let i=0;i<5;i++){const ox=x1+(rnd()-.5)*70,oy=y1+(rnd()-.5)*10;g.beginPath();g.moveTo(ox-14,oy);g.lineTo(ox+14,oy);g.stroke();}g.restore();}});
 schedF(f,S.fsT+S.fsRattle,()=>{f.hid=0;f.x=x1;f.y=y1;burst(x1,y1,50,['#6b3a1a','#c89a5a',TRF,'#ffd84a'],620,6,300,.8);ring(x1,y1,110,TRF,.45);ring(x1,y1,60,'#fff',.3);sh(8);E.thud&&(E.so=OW(typeof f!=='undefined'?f:0,'trobbio'),E.thud(0));
  if(!chain){schedF(f,.3,fin);return;}
  mJump(f,x1,y1,.5,1.6,()=>{const p=(TT(f)?[tFire,tBombs,tWhirl,tFlutter]:[tFire,tBombs,tWhirl])[Math.floor(rnd()*(TT(f)?4:3))];p(f,fin,true);});});}
/* Hidden Glitter Bombs (phase 1): bombs thrown out of a hatch in the centre */
function tHidden(f,fin){const S=ST[f.id],cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,[x1,y1]=E.fit(cx,cy,f.r);flt('HIDDEN GLITTER BOMBS','#ffd1dc',{x:f.x,y:f.y,r:f.r});f.hid=1;f.vx=f.vy=0;f.tw={t0:T(),d:S.fsT,x0:f.x,y0:f.y,x1,y1};f.frz=T()+S.fsT+S.tbN*S.tbGap+2.6;
 schedF(f,S.fsT+.2,()=>{ring(x1,y1,60,'#c89a5a',.3);const e=eN(f),a0=e?Math.atan2(e.y-y1,e.x-x1):0;for(let i=0;i<S.tbN;i++)schedF(f,i*S.tbGap,()=>tBomb(f,x1,y1,a0+(i-(S.tbN-1)/2)*.6,i*.25));});
 schedF(f,S.fsT+.4+S.tbN*S.tbGap,()=>{f.hid=0;tShuffle(f,fin,false);});}
/* Passionate Pyrotechnics (phase 2): five fire pillars, he erupts from the fifth */
function tPyro(f,fin){const S=ST[f.id];flt(TT(f)?'PROFANE PYROTECHNICS':'PYROTECHNICS','#ffd84a',{x:f.x,y:f.y,r:f.r});ring(f.x,f.y,50,TRL,.3);f.hid=1;f.vx=f.vy=0;f.frz=T()+S.pyN*S.pyInt+S.pyTel+3.5;let lx=f.x,ly=f.y;
 for(let i=0;i<S.pyN;i++){const [px,py]=i===0?(eN(f)?[eN(f).x,eN(f).y]:tPos(60)):tPos(60),t0=i*S.pyInt,last=i===Math.min(4,S.pyN-1);if(last){lx=px;ly=py;}
  fx({k:'tpyf',dur:t0+S.pyTel+.1,draw:(g,k)=>{if(T()<E.t-0){}const age=(T()-(0))*0;g.save();g.translate(px,py);g.strokeStyle='#ff9d2e';g.globalAlpha=.8;g.lineWidth=3;g.setLineDash([6,6]);g.beginPath();g.arc(0,0,S.pyR*.9,0,7);g.stroke();for(let j=0;j<10;j++){g.fillStyle=j%2?'#ffd84a':TRF;g.fillRect((rnd()-.5)*S.pyR,(rnd()-.5)*S.pyR,4,4);}g.restore();}});
  schedF(f,t0+S.pyTel,()=>{ring(px,py,S.pyR,'#ff9d2e',.45);ring(px,py,S.pyR*1.8,'#ff3b1a',.5);burst(px,py,90,['#ff6a1a','#ffd84a','#fff','#ff3b1a'],820,7,-120,1);burst(px,py,20,['#fff'],1000,3,0,.4);sFlash('#ff6a1a',.18);sh(11);E.thud&&(E.so=OW(typeof f!=='undefined'?f:0,'trobbio'),E.thud(1));
   addH({k:'tpil',src:f,x:px,y:py,r:0,life:.45,upd:(h,dt)=>{if(!h.d){h.d=new Set();}for(const o of foes(f)){if(h.d.has(o)||o.hid||o.dead)continue;if(Math.hypot(o.x-px,o.y-py)<S.pyR+o.r){h.d.add(o);tDmg(f,o,S.pyDmg);}}},draw:(g,h)=>{g.save();g.globalAlpha=Math.max(0,h.life/.45);const gr=g.createRadialGradient(px,py,4,px,py,S.pyR);gr.addColorStop(0,'#fff');gr.addColorStop(.4,'#ffd84a');gr.addColorStop(1,'#ff3b1a');g.fillStyle=gr;g.beginPath();g.arc(px,py,S.pyR,0,7);g.fill();g.restore();}});
   if(last){f.hid=0;f.x=px;f.y=py;mJump(f,px,py,.5,1.7,()=>{const p=(TT(f)?[tFire,tBombs,tWhirl,tFlutter]:[tFire,tBombs,tWhirl])[Math.floor(rnd()*(TT(f)?4:3))];p(f,fin,true);});}});}}
IMPL.trobbio=IMPL.ttrob={whirl:tT(tWhirl,s=>s.wwDur+1.2),fireworks:tT(tFire,s=>s.fwDelay+s.fwN*s.fwInt+.6),bombs:tT(tBombs,s=>s.tbN*s.tbGap+1.2),shuffle:tT((f,fin)=>tShuffle(f,fin,true),s=>s.fsT+s.fsRattle+2),hidden:tT(tHidden,s=>s.fsT+s.tbN*s.tbGap+2),pyro:tT(tPyro,s=>s.pyN*s.pyInt+s.pyTel+3)};
const _trPrevCond=E.cond;E.cond=(f,id)=>{if(isTr(f)){if(id==='hidden')return !f.ph2;if(id==='pyro')return !!f.ph2;return true;}return _trPrevCond?_trPrevCond(f,id):true;};
const _tkTr=E.tick;E.tick=dt=>{_tkTr(dt);const t=T();for(const f of F){if(!isTr(f)||f.dead||f.dying||f.minion)continue;const S=ST[f.id];f.sp=S.mv;
  if(TT(f)&&!f.opened){f.opened=1;flt('TORMENT TROBBIO','#b46bff',{x:f.x,y:f.y,r:f.r});sFlash('#fff',.5);sh(18);ring(f.x,f.y,S.opR,'#fff',.5);ring(f.x,f.y,S.opR*.6,'#b46bff',.5);burst(f.x,f.y,70,['#fff','#b46bff',TRF],900,6,0,.9);for(const o of foes(f)){if(Math.hypot(o.x-f.x,o.y-f.y)<S.opR+o.r)tDmg(f,o,S.opDmg);}}
  if(!f.ph2&&f.hp<=f.mx*S.p2){f.ph2=1;E.cancelAtk&&E.cancelAtk(f);f.hid=0;f.tw=null;f.vx=f.vy=0;f.frz=t+1.3;f.next=t+1.5;f.pdr=0;f.flash=t+.3;sh(14);sFlash('#ff3366',.35);ring(f.x,f.y,260,TRF,.7);ring(f.x,f.y,140,'#fff',.5);burst(f.x,f.y,50,[TRF,'#ffd84a','#fff'],700,6,0,.8);flt('TROBBIO!','#fff',{x:f.x,y:f.y,r:f.r});}
  if(f.frz<=t&&!f.kb&&!f.hid){f.dsh=0;
   const e=eN(f);
   if(e){const d=Math.hypot(e.x-f.x,e.y-f.y);
    if(d<S.dgR+f.r+e.r&&t>=(f.dgT||0)){f.dgT=t+S.dgCd;const a=Math.atan2(f.y-e.y,f.x-e.x);f.vx=Math.cos(a)*S.dgSp;f.vy=Math.sin(a)*S.dgSp;ring(f.x,f.y,60,'#fff',.25);burst(f.x,f.y,10,[TRF,'#fff'],200,3,0,.3);f.dsh=1;f.dshT=t+.25;}   /* Whirlwind Dodge */
    else if(t>=(f.flT||0)){f.flT=t+S.flGap;const a=Math.atan2(e.y-f.y,e.x-f.x)+(rnd()-.5)*2.2;f.vx=Math.cos(a)*S.flSp;f.vy=Math.sin(a)*S.flSp;f.fa=a;burst(f.x,f.y,16,[TRF,'#ffd84a','#fff'],320,4,0,.45);ring(f.x,f.y,50,TRF,.25);f.flsh=t+.15;}}}   /* Flourish: short dashes */
  if(f.dshT&&t>f.dshT){f.dshT=0;f.dsh=0;}
  if(f.dsh&&f.pdr>t){f.trl=f.trl||[];f.trl.push({x:f.x,y:f.y,t});}if(f.trl){while(f.trl.length&&t-f.trl[0].t>.3)f.trl.shift();}
  if(f.ph2&&Math.random()<dt*30)burst(f.x+(rnd()-.5)*f.r,f.y+f.r*.4,1,['#ff6a1a','#ffd84a'],70,4,-80,.5);}};
L.ttrob=L.trobbio=f=>{const TQ=TT(f);const jh=f.jj&&T()<f.jj.t1?Math.sin(Math.PI*(T()-f.jj.t0)/(f.jj.t1-f.jj.t0))*f.jj.h:0;if(f.hid){const t=T();g.save();g.strokeStyle='#c89a5a';g.lineWidth=3;g.globalAlpha=.8;for(let i=0;i<3;i++){const ox=f.x+Math.sin(t*40+i*2)*8,oy=f.y+i*5-5;g.beginPath();g.moveTo(ox-14,oy);g.lineTo(ox+14,oy);g.stroke();}g.restore();return;}
  if(jh>0){g.save();g.globalAlpha=.3;g.fillStyle='#000';g.beginPath();g.ellipse(f.x,f.y+f.r*.4,f.r*(1-jh*.12),f.r*.35,0,0,7);g.fill();g.restore();}
  if(f.trl){for(const q of f.trl){const a=Math.max(0,1-(T()-q.t)/.3);g.save();g.globalAlpha=a*.35;g.fillStyle=TRF;g.beginPath();g.arc(q.x,q.y,f.r*a,0,7);g.fill();g.restore();}}
  g.save();g.translate(f.x,f.y-jh*f.r*.9);const sc=1+jh*.2;g.scale(sc,sc);const wh=f.dsh&&f.pdr>T();if(wh)g.rotate(T()*24);
  g.shadowColor=TQ?'#974498':'#ff3366';g.shadowBlur=f.ph2?16:8;
  g.beginPath();g.arc(0,0,f.r,0,7);g.fillStyle=T()<f.flash?'#fff':(TQ?'#44355D':TRF);g.fill();g.lineWidth=4;g.strokeStyle=TQ?'#974498':TRL;g.stroke();g.shadowBlur=0;
  if(wh){g.strokeStyle='#ffd1dc';g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.arc(0,0,f.r*(.4+i*.25),i*2,i*2+2.4);g.stroke();}}
  g.restore();hpt(f,'#fff','#000');};
/* ===================== YHARON (V28) ===================== */
const YC='#C84A3E',YL='#4A2E24',YF=['#ff9d2e','#ffd84a','#ff4a1a','#fff'];
const yD=(f,o,n)=>dmg(f,o,n*(f.sub>=2?ST.yharon.p2Mul:1),{noifr:1,snd:1});
const yEnd=f=>{f.dsh=0;f.pdr=0;f.fbl=0;f.untg=0;f.next=T()+ST.yharon.gap;f.frz=T()+.05;};
const yT=(fn,dur)=>[f=>fn(f,()=>yEnd(f)),dur];
const yDead=f=>f.dead||f.dying;
/* a lingering flarenado / infernado: damages everyone inside every tick */
function yNado(f,x,y,R,dur,dps,col){const S=ST.yharon,t0=T();ring(x,y,R,col||'#ff9d2e',.4);burst(x,y,30,YF,520,6,0,.7);sh(6);let tk=0;
 addH({k:'ynado',src:f,x,y,r:0,life:dur,upd:(h,dt)=>{tk-=dt;if(Math.random()<dt*40)burst(x+(rnd()-.5)*R*1.6,y+(rnd()-.5)*R*1.6,1,YF,120,5,-120,.6);if(tk>0)return;tk=.25;for(const o of foes(f)){if(o.hid||o.dead)continue;if(Math.hypot(o.x-x,o.y-y)<R+o.r)yD(f,o,dps*.25);}},
  draw:(g,h)=>{const k=Math.min(1,(T()-t0)/.25),a=Math.min(1,h.life/.5);g.save();g.globalAlpha=.55*a;const gr=g.createRadialGradient(x,y,4,x,y,R*k);gr.addColorStop(0,'#fff6c0');gr.addColorStop(.5,'#ff9d2e');gr.addColorStop(1,'rgba(255,60,20,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,R*k,0,7);g.fill();g.globalAlpha=.8*a;g.strokeStyle='#ffd84a';g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.arc(x,y,R*k*(.4+i*.28),T()*5+i*2,T()*5+i*2+3.4);g.stroke();}g.restore();}});}
const yInf=()=>{const S=ST.yharon;return null;};
/* a charge at the target: normal or fast (roar first, 40% damage reduction, twice the speed and distance) */
function yCharge(f,fast,cb,tele){const S=ST.yharon,go=()=>{const e=eN(f);if(!e){cb();return;}const x0=f.x,y0=f.y,a=Math.atan2(e.y-y0,e.x-x0),ux=Math.cos(a),uy=Math.sin(a),d=(Math.hypot(e.x-x0,e.y-y0)+S.chOver)*(fast?S.fcDist:1),sp=fast?S.fcSp:S.chSp,dm=fast?S.fcDmg:S.chDmg;let s=0;const cd=new Map();f.dsh=1;f.fa=a;f.vx=f.vy=0;f.frz=T()+d/sp+.6;(E.so='yharon',whoosh());
  addH({k:'ycharge',src:f,x:x0,y:y0,r:0,life:d/sp+1,upd:(h,dt)=>{if(yDead(f)){h.life=0;return;}const px=f.x,py=f.y;s=Math.min(d,s+sp*dt);[f.x,f.y]=E.fit(x0+ux*s,y0+uy*s,f.r);f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+.2);burst(f.x,f.y,3,YF,fast?420:260,6,0,.5);if(Math.random()<dt*20)ring(f.x,f.y,f.r+20,'#ff9d2e',.25);
    for(const o of foes(f)){if(o.hid||o.dead||(cd.get(o)||0)>T())continue;if(Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.r){cd.set(o,T()+.35);const ok=yD(f,o,dm);sh(fast?12:8);E.thud&&(E.so='yharon',E.thud(1));ring(o.x,o.y,80,'#fff',.3);burst(o.x,o.y,24,YF,560,6,0,.6);if(ok!==false&&!o.dead&&!o.minion&&!o.kb){o.vx=ux*S.chKb;o.vy=uy*S.chKb;}}}
    if(s>=d||(Math.hypot(f.x-px,f.y-py)<.1&&s>20)){h.life=0;f.dsh=0;schedF(f,.2,cb);}}});};
 if(tele){const e=eN(f);if(e){const a=rnd()*6.283,[x,y]=E.fit(e.x+Math.cos(a)*360,e.y+Math.sin(a)*360,f.r);ring(f.x,f.y,70,'#ffd84a',.3);burst(f.x,f.y,24,YF,500,5,0,.5);f.x=x;f.y=y;ring(x,y,80,'#ffd84a',.35);burst(x,y,24,YF,500,5,0,.5);}}
 if(fast){f.vx=f.vy=0;f.frz=T()+S.roar+.2;f.pdr=T()+S.roar+.1;flt('ROAR','#ffd84a',{x:f.x,y:f.y,r:f.r});ring(f.x,f.y,120,'#ff9d2e',S.roar);sh(8);schedF(f,S.roar,go);}else go();}
function yCharges(f,fin,n,fastFrom){const go=i=>{if(i>=n||yDead(f)){fin();return;}yCharge(f,i>=fastFrom,()=>go(i+1),f.sub>=3&&i>=fastFrom);};go(0);}
const yN2=()=>{};
/* Flare Bombs: a line of slow bombs that speed up and weakly home in */
function yBombs(f,fin){const S=ST.yharon,e=eN(f);if(!e){fin();return;}f.vx=f.vy=0;f.frz=T()+1;flt('FLARE BOMBS','#ffd84a',{x:f.x,y:f.y,r:f.r});const a0=Math.atan2(e.y-f.y,e.x-f.x),nx=-Math.sin(a0),ny=Math.cos(a0);(E.so='yharon',whoosh());
 for(let i=0;i<S.fbN;i++){const off=(i-(S.fbN-1)/2)*70;let ang=a0,sp=S.fbSp0;addH({k:'ybomb',src:f,x:f.x+nx*off,y:f.y+ny*off,r:16,dmg:S.fbDmg*(f.sub>=2?S.p2Mul:1),life:5,die:1,o:{snd:1},
  upd:(h,dt)=>{const t=eN(f);if(t){const dd=rotD(ang,Math.atan2(t.y-h.y,t.x-h.x));ang+=cl(dd,-S.fbTurn*dt,S.fbTurn*dt);}sp+=S.fbAcc*dt;h.x+=Math.cos(ang)*sp*dt;h.y+=Math.sin(ang)*sp*dt;if(Math.random()<dt*30)burst(h.x,h.y,1,YF,60,4,0,.3);if(outAR(h,120))h.life=0;},
  hit:h=>{burst(h.x,h.y,16,YF,420,5,0,.5);ring(h.x,h.y,50,'#ff9d2e',.25);},
  draw:(g,h)=>{g.save();g.shadowColor='#ff6a1a';g.shadowBlur=16;g.fillStyle='#ff6a1a';g.beginPath();g.arc(h.x,h.y,h.r,0,7);g.fill();g.fillStyle='#ffd84a';g.beginPath();g.arc(h.x,h.y,h.r*.55,0,7);g.fill();g.restore();}});}
 schedF(f,1,fin);}
/* Flare Tornadoes: two fall diagonally away, then each becomes a lingering flarenado */
function yTornado(f,fin){const S=ST.yharon,e=eN(f);if(!e){fin();return;}f.vx=f.vy=0;f.frz=T()+1.3;flt('FLARE TORNADOES','#ffd84a',{x:f.x,y:f.y,r:f.r});const a0=Math.atan2(e.y-f.y,e.x-f.x);(E.so='yharon',whoosh());
 for(const sg of[-1,1]){const a=a0+sg*.7;const t0=T();addH({k:'ytor',src:f,x:f.x,y:f.y,r:0,life:S.tnLife+.5,upd:(h,dt)=>{h.x+=Math.cos(a)*S.tnSp*dt;h.y+=Math.sin(a)*S.tnSp*dt;burst(h.x,h.y,2,YF,100,5,0,.4);const out=h.x<AR.x+20||h.x>AR.x+AR.w-20||h.y<AR.y+20||h.y>AR.y+AR.h-20;if(out||T()-t0>S.tnLife){h.life=0;const [x,y]=E.fit(h.x,h.y,30);yNado(f,x,y,S.nadoR,S.nadoDur,S.nadoDps);}},
   draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(T()*12);g.fillStyle='#ff6a1a';g.shadowColor='#ff6a1a';g.shadowBlur=18;for(let i=0;i<3;i++){g.beginPath();g.arc(Math.cos(i*2.1)*12,Math.sin(i*2.1)*12,9,0,7);g.fill();}g.restore();}});}
 schedF(f,1.2,fin);}
/* Infernado (V39): a column of segmented fire whose segments sway slightly left and right in a wave */
function yBig(f,fin){const S=ST.yharon,e=eN(f);if(!e){fin();return;}f.vx=f.vy=0;f.frz=T()+S.infTel+.5;flt('INFERNADO','#ffd84a',{x:f.x,y:f.y,r:f.r});(E.so='yharon',whoosh());
 const p2=f.sub>=2,hw=S.infR*(p2?.75:1),dur=S.infDur*(p2?1.5:1),cx=cl(e.x,AR.x+hw,AR.x+AR.w-hw),yb=AR.y+AR.h,H=AR.h*.92,n=Math.round(S.infSeg),sh2=H/n,tel=T();
 fx({k:'yinft',dur:S.infTel,draw:(g,k)=>{g.save();g.globalAlpha=.15+.3*k*(.6+.4*Math.sin(T()*30));g.fillStyle='#ff6a1a';g.fillRect(cx-hw,AR.y,hw*2,AR.h);g.restore();}});
 schedF(f,S.infTel,()=>{if(yDead(f))return;ring(cx,yb,hw*1.4,'#ff9d2e',.4);burst(cx,yb,30,YF,520,6,0,.7);sh(8);const t0=T();let tk=0;
  addH({k:'yinf',src:f,x:cx,y:yb,r:0,life:dur,upd:(h,dt)=>{const q=T()-t0,gr=Math.min(1,q/.35);tk-=dt;if(Math.random()<dt*50)burst(cx+(rnd()-.5)*hw*2,yb-rnd()*H*gr,1,YF,100,5,-120,.6);if(tk>0)return;tk=.25;
    for(const o of foes(f)){if(o.hid||o.dead)continue;for(let i=0;i<n;i++){const top=yb-(i+1)*sh2,off=Math.sin(q*3.2+i*.75)*S.infAmp;if(top+sh2<yb-H*gr)continue;if(Math.abs(o.x-(cx+off))<hw+o.r*.5&&o.y>top-o.r*.5&&o.y<top+sh2+o.r*.5){yD(f,o,S.infDps*.25);break;}}}},
   draw:(g,h)=>{const q=T()-t0,gr=Math.min(1,q/.35),a=Math.min(1,h.life/.5);g.save();g.globalAlpha=a;for(let i=0;i<n;i++){const k2=Math.min(1,Math.max(0,(gr*n-i)));if(k2<=0)continue;const off=Math.sin(q*3.2+i*.75)*S.infAmp,top=yb-(i+1)*sh2,w=hw*(.9+.1*Math.sin(q*5+i)),x=cx+off,gd=g.createLinearGradient(x-w,0,x+w,0);gd.addColorStop(0,'#ff4a1a');gd.addColorStop(.3,'#ff9d2e');gd.addColorStop(.5,'#ffe07a');gd.addColorStop(.7,'#ff9d2e');gd.addColorStop(1,'#ff4a1a');g.globalAlpha=a*k2;g.fillStyle=gd;g.shadowColor='#ff6a1a';g.shadowBlur=14;g.beginPath();g.roundRect?g.roundRect(x-w,top,w*2,sh2+3,9):g.rect(x-w,top,w*2,sh2+3);g.fill();g.shadowBlur=0;g.fillStyle='rgba(120,30,10,.35)';g.beginPath();g.ellipse(x-w*.3,top+sh2*.5,w*.22,sh2*.28,.5,0,7);g.fill();g.beginPath();g.ellipse(x+w*.35,top+sh2*.45,w*.16,sh2*.22,-.4,0,7);g.fill();}g.restore();}});});
 schedF(f,S.infTel+.8,fin);}
/* Flare Dust bullet hell: becomes a fireball above the player (untouchable, costs health), fires rings with random gaps or a star */
function yHell(f,fin){const S=ST.yharon,e=eN(f);if(!e){fin();return;}const star=f.sub>=3;flt('FLARE DUST','#ffd84a',{x:f.x,y:f.y,r:f.r});
 const lead=Math.sign(e.vx||0),[x,y]=E.fit(e.x-lead*220,e.y-200+rnd()*60,f.r);ring(f.x,f.y,80,'#ffd84a',.3);burst(f.x,f.y,30,YF,600,6,0,.6);f.x=x;f.y=y;f.vx=f.vy=0;f.fbl=1;f.untg=1;f.invT=T()+S.hlRings*S.hlInt+.8;f.frz=T()+S.hlRings*S.hlInt+.8;
 f.hp=Math.max(1,f.hp-f.mx*S.hlSelf*Math.max(.1,f.hp/f.mx));ring(x,y,90,'#fff',.4);
 for(let r=0;r<S.hlRings;r++)schedF(f,.4+r*S.hlInt,()=>{if(yDead(f))return;const n=S.hlN,gap=3+Math.floor(rnd()*6),g0=Math.floor(rnd()*n),off=rnd()*6.283,spd=S.hlSp*(1+r*.04);(E.so='yharon',whoosh());
  for(let i=0;i<n;i++){const k=(i-g0+n)%n;if(!star&&k<gap)continue;const a=off+i*6.2832/n,sm=star?(.55+.45*Math.abs(Math.cos(a*2.5-off))):1,vx=Math.cos(a)*spd*sm,vy=Math.sin(a)*spd*sm;
   addH({k:'ydust',src:f,x:f.x+Math.cos(a)*f.r*.8,y:f.y+Math.sin(a)*f.r*.8,vx,vy,r:9,dmg:S.hlDmg*(f.sub>=2?S.p2Mul:1),life:6,die:1,o:{snd:1},upd:(h,dt)=>{h.x+=h.vx*dt;h.y+=h.vy*dt;if(outAR(h,60))h.life=0;},hit:h=>burst(h.x,h.y,6,YF,260,3,0,.3),
    draw:(g,h)=>{g.save();g.shadowColor='#ff9d2e';g.shadowBlur=10;g.fillStyle='#ffd84a';g.beginPath();g.arc(h.x,h.y,h.r,0,7);g.fill();g.fillStyle='#ff6a1a';g.beginPath();g.arc(h.x,h.y,h.r*.55,0,7);g.fill();g.restore();}});}});
 schedF(f,.4+S.hlRings*S.hlInt+.5,()=>{f.fbl=0;f.untg=0;ring(f.x,f.y,90,'#ffd84a',.3);fin();});}
/* homing flare bomb (the Flare Bombs projectile): hangs in place, then after a long delay accelerates at the target's original position and keeps going */
const yBombDraw=(g,h)=>{g.save();g.shadowColor='#ff6a1a';g.shadowBlur=16;g.fillStyle='#ff6a1a';g.beginPath();g.arc(h.x,h.y,h.r,0,7);g.fill();g.fillStyle='#ffd84a';g.beginPath();g.arc(h.x,h.y,h.r*.55,0,7);g.fill();g.restore();};
function yDust(f,x,y,tx,ty){const S=ST.yharon,t0=T();let go=0,sp=S.fbSp0,ang=0;addH({k:'ybomb',src:f,x,y,r:16,dmg:S.rgDmg*(f.sub>=2?S.p2Mul:1),life:S.rgDelay+7,die:1,o:{snd:1},
  upd:(h,dt)=>{if(T()-t0<S.rgDelay){if(Math.random()<dt*6)burst(h.x,h.y,1,YF,40,3,0,.3);return;}if(!go){go=1;ang=Math.atan2(ty-h.y,tx-h.x);}sp+=S.fbAcc*dt;h.x+=Math.cos(ang)*sp*dt;h.y+=Math.sin(ang)*sp*dt;if(Math.random()<dt*30)burst(h.x,h.y,1,YF,60,4,0,.3);if(outAR(h,160))h.life=0;},
  hit:h=>{burst(h.x,h.y,16,YF,420,5,0,.5);ring(h.x,h.y,50,'#ff9d2e',.25);},draw:yBombDraw});}
/* flies in a loop leaving a ring of homing dusts */
function yRing(f,fin){const S=ST.yharon,e=eN(f);if(!e){fin();return;}const tx=e.x,ty=e.y,R=170,cx=f.x,cy=f.y,[cx2,cy2]=E.fit(cx,cy,R*.4),t0=T(),dur=S.rgDur;let a0=Math.atan2(cy2-cy,cx2-cx);f.vx=f.vy=0;f.frz=T()+dur+.8;f.dsh=1;flt('FLARE RING','#ffd84a',{x:f.x,y:f.y,r:f.r});(E.so='yharon',whoosh());let last=0;
 addH({k:'yring',src:f,x:f.x,y:f.y,r:0,life:dur+.5,upd:(h,dt)=>{if(yDead(f)){h.life=0;return;}const k=(T()-t0)/dur;if(k>=1){h.life=0;f.dsh=0;schedF(f,.3,fin);return;}const a=k*6.2832;const [nx,ny]=E.fit(cx2+Math.cos(a-1.5708)*R,cy2+Math.sin(a-1.5708)*R+R*0,f.r);f.x=nx;f.y=ny;f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+.2);if(T()-last>dur/S.rgN){last=T();yDust(f,f.x,f.y,tx,ty);burst(f.x,f.y,6,YF,180,4,0,.3);}}});}
/* Dragon Fireballs: lobbed fireballs that land, then rain back down */
function yFire(f,fin){const S=ST.yharon;f.vx=f.vy=0;f.frz=T()+S.dfN*S.dfInt+1.8;flt('DRAGON FIREBALLS','#ffd84a',{x:f.x,y:f.y,r:f.r});(E.so='yharon',whoosh());
 const boom=(x,y,R,dm,col)=>{ring(x,y,R,col,.4);burst(x,y,40,YF,640,6,0,.7);sh(6);E.thud&&(E.so='yharon',E.thud(0));for(const o of foes(f)){if(o.hid||o.dead)continue;if(Math.hypot(o.x-x,o.y-y)<R+o.r)yD(f,o,dm);}};
 const mark=(x,y,R,dur)=>{const t0=T();fx({k:'ymk',dur,draw:(g,k)=>{g.save();g.strokeStyle='rgba(255,106,26,.9)';g.lineWidth=3;g.setLineDash([6,5]);g.beginPath();g.arc(x,y,R*(.4+.6*Math.min(1,(T()-t0)/dur)),0,7);g.stroke();g.restore();}});};
 for(let i=0;i<S.dfN;i++)schedF(f,i*S.dfInt,()=>{const e=eN(f);if(!e)return;const [x,y]=E.fit(e.x+(rnd()-.5)*160,e.y+(rnd()-.5)*160,20);mark(x,y,S.dfR,S.dfDelay);burst(f.x,f.y,8,YF,300,4,0,.3);
  sched(S.dfDelay,()=>{boom(x,y,S.dfR,S.dfDmg,'#ff9d2e');for(let k=0;k<5;k++){const [rx,ry]=E.fit(x+(rnd()-.5)*S.dfSpread,y+(rnd()-.5)*S.dfSpread,16);mark(rx,ry,S.dfR2,.6);sched(.6,()=>boom(rx,ry,S.dfR2,S.dfDmg2,'#ffd84a'));}});});
 schedF(f,S.dfN*S.dfInt+1.6,fin);}
IMPL.yharon={charge:yT((f,fin)=>yCharges(f,fin,2,f.sub>=3?0:2),s=>3),fcharge:yT((f,fin)=>yCharges(f,fin,f.sub>=3?3:1,0),s=>5),bombs:yT(yBombs,s=>2),tornado:yT(yTornado,s=>2.2),bigtor:yT(yBig,s=>2),hell:yT(yHell,s=>s.hlRings*s.hlInt+1.6),ring:yT(yRing,s=>s.rgDur+1.4),fireballs:yT(yFire,s=>s.dfN*s.dfInt+3)};
const YALLOW={1:['charge','bombs','fcharge','tornado','bigtor','ring','hell'],2:['charge','bigtor','fireballs','hell','fcharge','ring'],3:['fcharge','hell','fireballs','bigtor','charge']};
const _yPrevCond=E.cond;E.cond=(f,id)=>{if(f.id==='yharon')return (YALLOW[f.sub||1]||[]).includes(id);return _yPrevCond?_yPrevCond(f,id):true;};
const ySub=f=>{const p=f.hp/f.mx,S=ST.yharon;return p>S.p2?1:p>S.p3?2:3;};   
const _tkYh=E.tick;E.tick=dt=>{_tkYh(dt);const t=T();for(const f of F){
  if(f.id==='yharon'&&f.dead&&!f.ydd){f.ydd=1;const S=ST.yharon;for(let i=0;i<S.dtN;i++){const a=i*6.2832/S.dtN;let r=0;const x0=f.x,y0=f.y;addH({k:'ydb',src:f,x:x0,y:y0,r:0,life:S.dtT+.2,upd:(h,dt2)=>{r+=S.dtSp*dt2;h.x=x0+Math.cos(a)*r;h.y=y0+Math.sin(a)*r;if(Math.random()<dt2*20)burst(h.x,h.y,1,YF,80,4,0,.3);if(r>S.dtSp*S.dtT){h.life=0;const [bx,by]=E.fit(h.x,h.y,10);ring(bx,by,S.dtR,'#ff9d2e',.4);burst(bx,by,30,YF,560,6,0,.7);sh(6);for(const o of foes(f)){if(!o.dead&&Math.hypot(o.x-bx,o.y-by)<S.dtR+o.r)dmg(f,o,S.dtDmg,{noifr:1,snd:1});}}},draw:(g,h)=>{g.save();g.shadowColor='#ff6a1a';g.shadowBlur=14;g.fillStyle='#ff6a1a';g.beginPath();g.arc(h.x,h.y,9,0,7);g.fill();g.restore();}});}}
  if(f.id!=='yharon'||f.dead||f.dying||f.minion)continue;const S=ST.yharon;
  const ns=ySub(f);if(f.sub!==ns){const old=f.sub||0;f.sub=ns;f.qi=0;if(old&&ns===2){f.next=t+1.4;f.frz=Math.max(f.frz,t+1.2);sh(16);sFlash('#ff6a1a',.35);ring(f.x,f.y,AR.w*.5,'#ff6a1a',.8);burst(f.x,f.y,70,YF,800,7,0,1);flt('THE AIR IS GETTING WARMER','#ffd84a',{x:f.x,y:f.y,r:f.r});}else if(old){ring(f.x,f.y,160,'#ffd84a',.4);flt('PHASE '+ns,'#ffd84a',f);}}
  if(f.frz<=t&&!f.fbl&&!f.hid){const cd=f.ctcd=f.ctcd||new Map();for(const o of foes(f)){if(o.hid||o.dead||(cd.get(o)||0)>t)continue;if(Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.r){cd.set(o,t+.5);yD(f,o,S.ctDmg);burst(o.x,o.y,8,YF,300,4,0,.4);}}}}};
L.yharon=f=>{const t=T();g.save();if(f.fbl){g.shadowColor='#ff9d2e';g.shadowBlur=30;const gr=g.createRadialGradient(f.x,f.y,2,f.x,f.y,f.r*.9);gr.addColorStop(0,'#fff6c0');gr.addColorStop(.5,'#ffb02e');gr.addColorStop(1,'#ff4a1a');g.fillStyle=gr;g.beginPath();g.arc(f.x,f.y,f.r*(.75+.06*Math.sin(t*20)),0,7);g.fill();g.restore();hpt(f,'#fff','#000');return;}
  if(f.dsh){g.globalAlpha=.9;g.shadowColor='#ff6a1a';g.shadowBlur=26;}
  g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fillStyle=t<f.flash?'#fff':YC;g.fill();g.lineWidth=5;g.strokeStyle=YL;g.stroke();g.shadowBlur=0;
  g.strokeStyle='#ffb02e';g.lineWidth=2.5;g.lineCap='round';const a0=f.fa||0;for(let i=-2;i<=2;i++){const a=a0+Math.PI+i*.35;g.beginPath();g.moveTo(f.x+Math.cos(a)*f.r*.5,f.y+Math.sin(a)*f.r*.5);g.lineTo(f.x+Math.cos(a)*f.r*(.95-Math.abs(i)*.08),f.y+Math.sin(a)*f.r*(.95-Math.abs(i)*.08));g.stroke();}
  g.restore();hpt(f,'#fff','#000');};
/* ===================== SUPREME CALAMITAS (V29) ===================== */
const CB='#ff3b3b',CB2='#ffb0a0',CF=['#ff3b3b','#ff7a5a','#b09f5a','#fff'];
const cS=(f,d,fn)=>sched(d,()=>{if(f.dead||f.dying)return;fn();});   /* not cancelled by stuns, so a cut-off attack can never leave her idle */
const cAlive=a=>a&&a.some(m=>!m.dead&&!m.dying);
const cMk=(f,id,x,y,rm,hp)=>{const m=mkF(id,f.tm,f.ring,x,y,0,rm);m.minion=1;m.noai=1;m.owner=f;m.vx=m.vy=0;m.born=T();F.push(m);spr('poof',x,y,1.2);ring(x,y,60,CB,.4);return m;};
/* generic brimstone projectile */
function cP(f,x,y,a,sp,o){if(H.length>420&&!o.big)return;let ang=a,s=sp,age=0;const S=ST.calamitas;addH({k:'cp',src:f,x,y,r:o.r||8,dmg:o.boom?0:o.dmg,life:o.life||6,die:1,o:{snd:1},
 upd:(h,dt)=>{age+=dt;if(o.home&&age<(o.homeT||9)){const t=eN(f);if(t){const dd=rotD(ang,Math.atan2(t.y-h.y,t.x-h.x));ang+=cl(dd,-o.home*dt,o.home*dt);}}s+=(o.acc||0)*dt;if(o.wave)ang=a+Math.sin(age*5)*.5;h.x+=Math.cos(ang)*s*dt;h.y+=Math.sin(ang)*s*dt;
  if(o.boom){const t=eN(f);if(age>o.boomT||(t&&Math.hypot(t.x-h.x,t.y-h.y)<o.boomD&&age>.5)){h.life=0;o.boom(h);return;}}if(outAR(h,90))h.life=0;},
 hit:h=>{burst(h.x,h.y,8,CF,300,4,0,.4);if(o.boom&&!h.bm){h.bm=1;h.life=0;o.boom(h);}},   /* V48.5: exploding shots detonate on contact instead of dealing direct damage */
 draw:(g,h)=>{g.save();g.translate(h.x,h.y);g.rotate(Math.atan2(Math.sin(ang),Math.cos(ang)));g.fillStyle=o.col||CB;g.beginPath();if(o.shape==='slash'){g.arc(0,0,h.r*1.4,-1.2,1.2);g.arc(-h.r*.6,0,h.r*1.1,1.2,-1.2,true);}else if(o.shape==='fist'){g.rect(-h.r,-h.r*.7,h.r*2,h.r*1.4);}else{g.ellipse(0,0,h.r*1.5,h.r*.8,0,0,7);}g.fill();g.fillStyle=o.col2||CB2;g.beginPath();g.arc(h.r*.2,0,h.r*.4,0,7);g.fill();g.restore();}});}
const cRing=(f,x,y,n,sp,dm,off,acc)=>{for(let i=0;i<n;i++)cP(f,x,y,(off||0)+i*6.2832/n,sp,{r:6,dmg:dm,acc:acc||0,life:5});};
const cHalf=f=>cAlive(f.sep)?.5:1;
const cEnd=f=>{f.atk=0;f.dsh=0;f.al=0;f.ci=(f.ci+1)%CYC.length;f.pos='above';f.next=T()+ST.calamitas.gap*(f.ph2?.7:1);};
const cT=(fn,dur)=>[f=>{f.atk=1;fn(f,()=>cEnd(f));},dur];
const CYC=['darts','hell','giga2','charge4','giga2','hell','darts','charge2','darts','hell','giga4','hell','charge2','darts','giga4','charge4','darts','charge2','darts','charge2'];
/* shots: darts fan / fire & giga blasts */
function cFire(f,x,y,giga){const S=ST.calamitas;const n=giga?S.gbN:S.fbN;cP(f,x,y,Math.atan2((eN(f)||f).y-y,(eN(f)||f).x-x),giga?S.gbSp:S.fbSp,{r:giga?18:12,dmg:giga?S.gbDmg:S.fbDmg,home:giga?.9:1.5,homeT:2.2,life:4.5,col:'#ff6a3b',boomT:giga?2.4:1.8,boomD:giga?90:70,
 boom:h=>{ring(h.x,h.y,giga?110:70,'#ff7a5a',.35);burst(h.x,h.y,giga?12:6,CF,420,5,0,.5);sh(giga?8:4);cRing(f,h.x,h.y,n,S.rgSp,S.dtDmg,rnd()*6);}});}
function cDarts(f,fin){const S=ST.calamitas,N=Math.round((f.ph2?S.dbN+1:S.dbN)*cHalf(f)+.01)||1;f.pos='above';let i=0;const burst1=()=>{if(f.dead||f.dying){return;}if(i>=N){cS(f,.5,fin);return;}i++;const e=eN(f);if(!e){fin();return;}const a0=Math.atan2(e.y-f.y,e.x-f.x),r=rnd();
  if(r<.18&&i>1){flt('FIREBLAST','#ff7a5a',{x:f.x,y:f.y-f.r,r:f.r});cFire(f,f.x,f.y,false);}else if(r<.3&&i>1){flt('GIGABLAST','#ff7a5a',{x:f.x,y:f.y-f.r,r:f.r});cFire(f,f.x,f.y,true);}
  else for(let k=0;k<8;k++)cP(f,f.x,f.y,a0+(k-3.5)*.2,S.dtSp,{r:6,dmg:S.dtDmg,life:5});(E.so='calamitas',whoosh());cS(f,S.dbInt*(f.ph2?.75:1)*(cAlive(f.sep)?1.4:1),burst1);};burst1();}
function cHell(f,fin){const S=ST.calamitas,N=Math.round(S.hbN*cHalf(f));let side=f.x>AR.x+AR.w/2?1:-1;f.pos='side';f.side=side;flt('HELLBLASTS','#ff7a5a',{x:f.x,y:f.y-f.r,r:f.r});let i=0;const go=()=>{if(f.dead||f.dying)return;if(i>=N){cS(f,.5,fin);return;}i++;const e=eN(f);if(e){const a=Math.atan2(0,-f.side)+(rnd()-.5)*.25;cP(f,f.x,f.y+(rnd()-.5)*f.r,a,S.hbSp0,{r:9,dmg:S.hbDmg,acc:S.hbAcc,life:6});(E.so='calamitas',whoosh());}cS(f,S.hbInt*(f.ph2?.75:1),go);};cS(f,.5,go);}
function cGiga(f,fin,n){const S=ST.calamitas;n=Math.max(1,Math.round(n*cHalf(f)));f.pos='side';let i=0;const go=()=>{if(f.dead||f.dying)return;if(i>=n){cS(f,.6,fin);return;}i++;flt('GIGABLAST','#ff7a5a',{x:f.x,y:f.y-f.r,r:f.r});cFire(f,f.x,f.y,true);cS(f,S.gbInt*(f.ph2?.75:1),go);};cS(f,.4,go);}
/* charge: translucent warning, skull shield, dash through the target */
function cCharge(f,fin,n){const S=ST.calamitas;n=f.ph2?Math.max(1,Math.round(n/2)):n;let i=0;f.pos='';const one=()=>{if(f.dead||f.dying)return;if(i>=n){f.dsh=0;cS(f,.4,fin);return;}i++;const e=eN(f);if(!e){fin();return;}f.vx=f.vy=0;f.al=1;f.frz=T()+S.chWarn+2;const wt=S.chWarn*(f.ph2?.7:1);
  cS(f,wt,()=>{const e2=eN(f);if(!e2){fin();return;}f.al=0;const a=Math.atan2(e2.y-f.y,e2.x-f.x),ux=Math.cos(a),uy=Math.sin(a),d=Math.hypot(e2.x-f.x,e2.y-f.y)+S.chOver,x0=f.x,y0=f.y;let s=0;const cd=new Map();f.dsh=1;f.fa=a;(E.so='calamitas',whoosh());
   addH({k:'ccharge',src:f,x:x0,y:y0,r:0,life:d/S.chSp+1,upd:(h,dt)=>{if(f.dead||f.dying){h.life=0;return;}s=Math.min(d,s+S.chSp*dt);[f.x,f.y]=E.fit(x0+ux*s,y0+uy*s,f.r);f.vx=f.vy=0;f.frz=T()+.3;burst(f.x,f.y,2,CF,200,5,0,.4);
    for(const o of foes(f)){if(o.hid||o.dead||(cd.get(o)||0)>T())continue;if(Math.hypot(o.x-f.x,o.y-f.y)<f.r*1.3+o.r){cd.set(o,T()+.4);if(dmg(f,o,S.chDmg,{noifr:1,snd:1})!==false){sh(8);ring(o.x,o.y,70,'#fff',.25);burst(o.x,o.y,18,CF,500,5,0,.5);if(!o.minion&&!o.kb){o.vx=ux*600;o.vy=uy*600;}}}}
    if(s>=d){h.life=0;f.dsh=0;f.frz=T()+.2;cS(f,S.chGap*(f.ph2?.7:1),one);}}});});};one();}
/* bullet hell: waves of hellblast lines (+extras by level) while she is untouchable */
function cBH(f,lv,done){const S=ST.calamitas;f.bh=1;f.pos='';f.vx=f.vy=0;f.frz=T()+99;flt('BULLET HELL','#ff3b3b',{x:f.x,y:f.y-f.r,r:f.r});sFlash('#ff3b3b',.2);
 const W=[[['d','r','l'],['l','r'],['d','l','r']],[['u','r'],['l','r','d'],['u','r','l']],[['d','l'],['l','r'],['d','l','r']],[['u','r'],['r','l'],['u','r','l']],[['d'],['l','r'],['d','l','r']]][Math.min(lv,4)];
 const cnt=lv>=3?.7:1;W.forEach((ds,wi)=>cS(f,.6+wi*S.bhWave,()=>{for(const d of ds){const horiz=d==='l'||d==='r',L=horiz?AR.h:AR.w,n=Math.min(Math.round(L/S.bhSp*cnt),24),gaps=[rnd()*n,rnd()*n];for(let i=0;i<n;i++){if(gaps.some(g=>Math.abs(i-g)<2.2))continue;const p=(i+.5)*L/n;let x,y,a;
    if(d==='d'){x=AR.x+p;y=AR.y-20;a=1.5708;}else if(d==='u'){x=AR.x+p;y=AR.y+AR.h+20;a=-1.5708;}else if(d==='r'){x=AR.x-20;y=AR.y+p;a=0;}else{x=AR.x+AR.w+20;y=AR.y+p;a=3.1416;}
    cP(f,x,y,a,S.bhV,{r:11,dmg:S.bhDmg,life:8});}}
  if(lv>=1)for(let k=0;k<2;k++)cS(f,k*.5,()=>{const sx=rnd()<.5?AR.x:AR.x+AR.w;cFire(f,sx,AR.y+rnd()*AR.h,false);});
  if(lv>=2&&wi===1)cFire(f,AR.x+rnd()*AR.w,rnd()<.5?AR.y:AR.y+AR.h,true);
  if(lv>=4)for(let k=0;k<5;k++)cP(f,AR.x-20,AR.y+(k+.5)*AR.h/5,0,260,{r:11,dmg:S.bhDmg,wave:1,life:9,col:'#ffb04a'});}));
 cS(f,.6+W.length*S.bhWave+1.2,()=>{f.bh=0;f.frz=0;done&&done();});}
/* Sepulcher: a ball that charges her every few seconds, releasing a dense ring of accelerating darts */
function cBros(f){const S=ST.calamitas,e=eN(f);const cx=e?e.x:AR.x+AR.w/2,cy=e?e.y:AR.y+AR.h/2;ring(f.x,f.y,100,'#ff3b3b',.4);const [x,y]=E.fit(cx,cy-260,f.r);f.x=x;f.y=y;
 const [lx,ly]=E.fit(cx-380,cy,34),[rx,ry]=E.fit(cx+380,cy,34);const a=cMk(f,'catast',lx,ly,1),b=cMk(f,'cataclys',rx,ry,1);a.bro='slash';b.bro='fist';a.nx=b.nx=T()+1.5;a.side=-1;b.side=1;f.bros=[a,b];flt('CALAMITY KIN','#ff7a5a',{x:f.x,y:f.y,r:f.r});}
function cSeekers(f){const S=ST.calamitas;f.sks=[];for(let i=0;i<S.skN;i++){const m=cMk(f,'soulsk',f.x,f.y,.5);m.ang=i*6.2832/S.skN;f.sks.push(m);}f.skNext=T()+2;flt('SOUL SEEKERS','#e0405a',{x:f.x,y:f.y,r:f.r});}
/* Whispering Maelstrom: drifts toward the nearest enemy, damage grows toward its centre */
function cMael(f){const S=ST.calamitas;let tk=0,x=f.x,y=f.y;f.mael=1;addH({k:'cmael',src:f,x,y,r:0,life:9999,upd:(h,dt)=>{if(f.dead){h.life=0;return;}const e=eN(f);const sp=S.mlSp*(cAlive(f.sks)?.8:1);if(e){const d=Math.hypot(e.x-x,e.y-y)||1;x+=(e.x-x)/d*sp*dt;y+=(e.y-y)/d*sp*dt;}h.x=x;h.y=y;tk-=dt;if(Math.random()<dt*50)burst(x+(rnd()-.5)*S.mlR*1.6,y+(rnd()-.5)*S.mlR*1.6,1,CF,60,4,0,.5);
  if(tk<=0){tk=.4;for(const o of foes(f)){if(o.hid||o.dead||o.minion)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<S.mlR+o.r){const k=1-d/(S.mlR+o.r);dmg(f,o,S.mlDps*.4*k*k*2,{noifr:1,snd:1});}}}},
 draw:(g,h)=>{g.save();const R=S.mlR;const gr=g.createRadialGradient(x,y,6,x,y,R);gr.addColorStop(0,'rgba(20,0,0,.8)');gr.addColorStop(.6,'rgba(160,20,30,.35)');gr.addColorStop(1,'rgba(255,60,60,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,R,0,7);g.fill();g.strokeStyle='rgba(255,120,100,.6)';g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.arc(x,y,R*(.25+i*.2),T()*3+i*1.7,T()*3+i*1.7+3);g.stroke();}g.restore();}});}
IMPL.calamitas={darts:cT(cDarts,s=>4),hell:cT(cHell,s=>4),giga2:cT((f,fin)=>cGiga(f,fin,2),s=>4),giga4:cT((f,fin)=>cGiga(f,fin,4),s=>6),charge4:cT((f,fin)=>cCharge(f,fin,4),s=>6),charge2:cT((f,fin)=>cCharge(f,fin,2),s=>4)};
const _cPrev=E.cond;E.cond=(f,id)=>{if(f.id==='calamitas')return !f.atk&&!f.bh&&!f.busy&&CYC[f.ci||0]===id;return _cPrev?_cPrev(f,id):true;};
{const _rc=E.cond;E.cond=(f,id)=>{if(f.id==='radiance')return (RDALLOW[f.sub||1]||[]).includes(id);return _rc?_rc(f,id):true;};}
{const _hc=E.cond;E.cond=(f,id)=>{if(f.id==='hornet'){const S=ST.hornet;if(id==='bind')return hoBindOK(f);if((f.silk||0)<S.cost)return false;return !(hoBindOK(f)&&f.hp<f.mx*.7);}return _hc?_hc(f,id):true;};}
/* event queue triggered by health */
const cEv=[[1.01,'intro'],[.75,'bh1'],[.5,'bh2'],[.3,'bh3'],[.2,'sk'],[.1,'bh4']];
function cRun(f,k,fin){const S=ST.calamitas;if(k==='intro')cBH(f,0,fin);else if(k==='bh1')cBH(f,1,fin);else if(k==='bh2')cBH(f,2,()=>{cBros(f);fin();});else if(k==='bh3')cBH(f,3,()=>{cMael(f);fin();});else if(k==='sk'){cSeekers(f);fin();}else if(k==='bh4')cBH(f,4,fin);}
const _tkC=E.tick;E.tick=dt=>{_tkC(dt);const t=T();for(const f of F){if(f.id!=='calamitas'||f.minion)continue;const S=ST.calamitas;
  if(f.dead||f.dying){for(const m of F)if(m.owner===f&&!m.dead&&m.minion&&m.noai)E.die(m);continue;}
  if(f.ci===undefined){f.ci=0;f.ev=0;f.pos='above';f.next=99;}
  if(f.ev<cEv.length&&!f.atk&&!f.bh&&!f.busy&&f.hp<=cEv[f.ev][0]*f.mx){const k=cEv[f.ev][1];f.ev++;f.busy=1;f.next=t+99;f.vx=f.vy=0;f.bhT=t;cRun(f,k,()=>{f.busy=0;f.next=t+S.gap;});}
  if(f.atk&&!f.atkT)f.atkT=t;if(!f.atk)f.atkT=0;if(f.atk&&t-f.atkT>12){f.dsh=0;f.al=0;f.frz=0;cEnd(f);f.atkT=0;}   /* watchdog */
  f.pdr=f.bh?t+.2:0;   /* targetable during bullet hells, but with heavy damage reduction (pfDR) */
  f.untg=(cAlive(f.bros)||cAlive(f.sks))?1:0;
  if(f.bros&&!f.bdone&&!cAlive(f.bros)){f.bdone=1;f.ph2=1;f.next=t+1.5;ring(f.x,f.y,200,'#ff3b3b',.6);sh(10);flt('SHE LAUGHS','#ff7a5a',{x:f.x,y:f.y,r:f.r});}
  if(f.hp<=.4*f.mx&&!f.bros)f.ph2=1;
  /* hover: above or beside the target */
  if(!f.bh&&!f.dsh&&!f.al&&f.pos){const e=eN(f);if(e){const tx=f.pos==='side'?e.x+(f.side||1)*320:e.x,ty=f.pos==='side'?e.y:e.y-250;const [px,py]=E.fit(tx,ty,f.r);const d=Math.hypot(px-f.x,py-f.y);if(d>6){const v=Math.min(d/dt,S.mv*(f.ph2?1.3:1));f.x+=(px-f.x)/d*v*dt;f.y+=(py-f.y)/d*v*dt;}f.vx=f.vy=0;if(t>=f.next-.03&&!f.atk&&!f.busy)f.frz=Math.min(f.frz,t);else f.frz=Math.max(f.frz,t+.12);}}   /* when an attack is due, stop holding her still so the engine can start it (the hold used to block every attack after a bullet hell) */
  /* brothers */
  for(const m of f.bros||[]){if(m.dead)continue;const e=eN(f);if(!e)continue;const p2=m.hp<=.4*m.mx||f.bros.some(o=>o!==m&&o.dead);m.frz=t+.2;m.t2=(m.t2||0)+dt;const tx=e.x+m.side*380,ty=e.y+Math.sin(m.t2)*60;const [px,py]=E.fit(tx,ty,m.r);m.x+=(px-m.x)*Math.min(1,dt*2);m.y+=(py-m.y)*Math.min(1,dt*2);
   if(t>=m.nx){m.nx=t+S.brGap;m.side*=-1;const n=S.brN,iv=S.brInt*(p2?.65:1);m.bn=0;for(let i=0;i<n;i++)cS(f,i*iv,()=>{if(m.dead||f.dead)return;const e2=eN(f);if(!e2)return;const a=Math.atan2(e2.y-m.y,e2.x-m.x);
     if(m.bro==='fist'){if(p2&&i%3===2){for(const s of[-.3,.3])cP(f,m.x,m.y,a+s,S.brSp,{r:20,dmg:S.brDmg,shape:'fist',col:'#c24a9a',col2:'#ffd0f0'});}else cP(f,m.x,m.y,a,S.brSp,{r:20,dmg:S.brDmg,shape:'fist',col:'#c24a9a',col2:'#ffd0f0'});
      if(p2&&i===n-1){const sx=m.x,sy=m.y;cP(f,m.x,m.y,a,S.brSp*.6,{r:36,dmg:S.brDmg,col:'#c24a9a',life:1.1,boomT:.9,boomD:0,boom:h=>{ring(h.x,h.y,90,'#c24a9a',.4);const b=Math.atan2(sy-h.y,sx-h.x);for(let j=0;j<6;j++)cS(f,j*.12,()=>cP(f,h.x,h.y,b,S.brSp,{r:20,dmg:S.brDmg,shape:'fist',col:'#c24a9a',col2:'#ffd0f0'}));}});}}
     else{cP(f,m.x,m.y,a,S.brSp*(p2&&i%3===2?1.3:1),{r:19,dmg:S.brDmg,shape:'slash',col:'#2fd3d0',col2:'#e0ffff',acc:p2&&i%3===2?500:0});
      if(p2&&i===n-1){const mv=e2.vx||0,mvy=e2.vy||0,l=Math.hypot(mv,mvy)||1,tx2=e2.x+mv/l*120,ty2=e2.y+mvy/l*120,a2=Math.atan2(ty2-m.y,tx2-m.x),ex=tx2+Math.cos(a2)*380,ey=ty2+Math.sin(a2)*380,sx2=tx2-Math.cos(a2)*380,sy2=ty2-Math.sin(a2)*380;fx({k:'csl',dur:.9,draw:(g,k)=>{g.save();g.strokeStyle='rgba(47,211,208,.8)';g.lineWidth=2+k*10;g.beginPath();g.moveTo(sx2,sy2);g.lineTo(ex,ey);g.stroke();g.restore();}});
       sched(.9,()=>{burst(tx2,ty2,30,['#2fd3d0','#fff'],600,5,0,.5);sh(6);for(const o of foes(f)){if(o.dead||o.hid)continue;if(segd(o.x,o.y,sx2,sy2,ex,ey)<42+o.r)dmg(f,o,S.brDmg*1.6,{noifr:1,snd:1});}});}}});}}
  /* soul seekers */
  if(f.sks){let k=0;const alive=f.sks.filter(m=>!m.dead&&!m.dying);for(const m of alive){m.ang+=dt*1.3;m.x=f.x+Math.cos(m.ang)*(f.r+70);m.y=f.y+Math.sin(m.ang)*(f.r+70);m.frz=t+.2;}
   if(alive.length&&t>=f.skNext){f.skNext=t+S.skInt;for(const m of alive){const e=eN(f);if(e)cP(f,m.x,m.y,Math.atan2(e.y-m.y,e.x-m.x),S.skSp,{r:6,dmg:S.skDmg,life:5});}(E.so='calamitas',whoosh());}}
}};
L.catast=f=>{body(f,f.fill,f.line,4);hpt(f,'#fff','#000');};L.cataclys=L.catast;L.soulsk=L.catast;
L.calamitas=f=>{const t=T(),r=f.r,fa=f.dsh?'#ff2a2a':CB;g.save();
 /* cosmetic force field */
 const dtk=Math.max(0,Math.min(.1,t-(f.shT===undefined?t:f.shT)));f.shT=t;f.shK=(f.shK||1)+((f.bh?1.5:1)-(f.shK||1))*Math.min(1,dtk*3);   /* the field swells smoothly during a bullet hell and eases back afterwards */
 const R=r*(f.dsh?1.55:1.38)*f.shK*(1+.03*Math.sin(t*4)),gr=g.createRadialGradient(f.x,f.y,r*.85,f.x,f.y,R);gr.addColorStop(0,'rgba(255,40,60,0)');gr.addColorStop(.75,'rgba(255,60,80,.18)');gr.addColorStop(.93,'rgba(255,70,90,'+(f.ph2?.75:.5)+')');gr.addColorStop(1,'rgba(255,70,90,0)');g.fillStyle=gr;g.beginPath();g.arc(f.x,f.y,R,0,7);g.fill();
 if(f.al)g.globalAlpha=.4+.2*Math.sin(t*30);
 g.beginPath();g.arc(f.x,f.y,r,0,7);g.fillStyle=t<f.flash?'#fff':f.fill;g.fill();g.lineWidth=5;g.strokeStyle=f.line;g.stroke();
 if(f.dsh){g.fillStyle='rgba(190,50,40,.9)';g.strokeStyle='#3a0a0a';g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,r*1.2,0,7);g.fill();g.stroke();g.fillStyle='#1a0000';for(const s of[-1,1]){g.beginPath();g.ellipse(f.x+s*r*.45,f.y-r*.1,r*.22,r*.3,0,0,7);g.fill();g.beginPath();g.moveTo(f.x+s*r*.8,f.y-r*.9);g.lineTo(f.x+s*r*1.25,f.y-r*1.35);g.lineTo(f.x+s*r*1.0,f.y-r*.6);g.fill();}g.beginPath();g.moveTo(f.x,f.y+r*.05);g.lineTo(f.x-r*.12,f.y+r*.3);g.lineTo(f.x+r*.12,f.y+r*.3);g.fill();}
 g.restore();hpt(f,'#fff','#000');};
/* ===================== ZOMBIES (V24) ===================== */
if(E.ZOM){
const zS=()=>ST.zombie,zNum=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,','),zr=hp=>Math.max(8,Math.min(38,9+5.2*Math.log2(hp+1)));
const zDmg=n=>zS().zDmg*Math.pow(2,Math.floor((n-1)/zS().zDmgW));
const zHp=n=>Math.max(1,Math.round(zS().zHpN*n)),zHpT=n=>Math.max(1,Math.ceil(zS().zHpS*n)),zHpB=n=>Math.max(1,Math.round(zS().zHpB*n));
const zCount=n=>n<=1?zS().zN1:n===2?zS().zN2:zS().zN+Math.floor((n-3)/zS().zNStep);
let zOR=null,zNext=0,zLast=1e9,zDealt=0,zTaken=0,zPkNext=-1,zLogged=0,zNeed=1;
function zMake(hp,boss,small){const S=zS(),r=boss?64:small?9:zr(hp),x=AR.x+r+rnd()*(AR.w-2*r),y=AR.y-r-8-rnd()*(boss?10:44),z=mkF('zombie',9,'#0d3a14',x,y,0);z.r=r;z.hp=z.mx=hp;z.minion=1;z.zom=1;z.zb=boss?1:0;z.vx=z.vy=0;z.php=hp;z.in=0;z.cd=0;z.ea=Math.PI/2+(rnd()-.5)*S.zAng*Math.PI/180;z.name='Zombie';F.push(z);return z;}
function zWave(n){const S=zS();if(n>=5&&(n-5)%S.zSwW===0){const hp=zHpT(n);for(let i=0;i<S.zSw;i++)zMake(hp,0,1);return;}
 const c=zCount(n),hp=zHp(n);for(let i=0;i<c;i++)zMake(hp);if(n%S.zBossW===0)zMake(zHpB(n),1);}
function zInit(){E.zw=0;zNext=.6;zDealt=0;zTaken=0;zPkNext=-1;zLogged=0;E.zDealt=0;E.zTaken=0;E.PK.length=0;
 for(const x of [AR.x+50,AR.x+AR.w-50])E.PK.push({x,y:AR.y+AR.h*.45,v:zS().zPk});
 E.zHud=g=>{const n=Math.max(1,E.zw),cx=AR.x+AR.w/2;txt('Wave '+E.zw,cx,34,22,'#1faa2b','center','#000');txt('Zombie Damage: '+zNum(zDmg(n)),cx,64,11,'#1faa2b','center','#000');txt('Damage: '+zNum(zTaken),cx,94,11,'#ff5a5a','center','#000');txt('Damage Dealt: '+zNum(zDealt),cx,116,11,'#ff5a5a','center','#000');
   g.save();g.strokeStyle='#8a8a8a';g.lineWidth=5;g.beginPath();g.moveTo(AR.x,AR.y);g.lineTo(AR.x+AR.w,AR.y);g.stroke();g.restore();};
}
E.zPk=()=>{const S=zS();if(E.PK.length>=S.zPkMax){zPkNext=-1;return;}if(zPkNext<0)zPkNext=T()+S.zPkInt;if(T()>=zPkNext){E.PK.push({x:AR.x+50+rnd()*(AR.w-100),y:AR.y+90+rnd()*(AR.h-150),v:S.zPk});zPkNext=-1;}};
E.zHit=(z,n)=>{if(z.php===undefined)return;const a=Math.min(n,Math.max(0,z.php));zDealt+=a;z.php-=a;};   /* count damage at the moment it lands, so fast kills (Crossbow bolts) are never lost */
E.zEnd=()=>{if(zLogged)return;zLogged=1;try{const sec=CHARS.find(c=>c.id===(E.OR[0]||{}).id);if(loadCfg().roster.length===1&&E.OR[0]&&sec&&!sec.special&&typeof lbAdd==='function')lbAdd(E.OR[0].id,E.zw,zDealt,ST);}catch(e){}};
const _tkZ=E.tick;E.tick=dt=>{_tkZ(dt);const t=T();if(t<zLast-.3||E.zw===undefined||zOR!==E.OR[0])zInit();zOR=E.OR[0];zLast=t;if(E.over&&E.over())return;
 for(const z of F)if(z.zom){if(z.hp<z.php){zDealt+=z.php-Math.max(0,z.hp);z.php=Math.max(0,z.hp);}if(z.dead&&z.php>0){zDealt+=z.php;z.php=0;}}   /* damage dealt, counted even on the killing blow */
 for(let i=F.length-1;i>=0;i--)if(F[i].zom&&F[i].dead){if(F[i].zgone===undefined)F[i].zgone=t;else if(t-F[i].zgone>1)F.splice(i,1);}
 if(t>=zNext&&!F.some(z=>z.zom&&!z.dead)){E.zw++;zWave(E.zw);zNext=t+zS().zInt;}   /* the next wave waits until every zombie is cleared */
 const pl0=F.filter(f=>!f.dead&&!f.minion&&!f.dying),al0=F.filter(f=>f.minion&&!f.zom&&!f.dead&&!f.dying&&!f.hid&&f.tm!==9),pl=pl0.concat(al0),Z=F.filter(f=>f.zom&&!f.dead),n=Math.max(1,E.zw),S=zS();
 for(const p of pl0){if(p.php===undefined)p.php=p.hp;if(p.hp<p.php)zTaken+=p.php-p.hp;p.php=p.hp;}
 for(const z of Z){
  if(z.dying)continue;
  if(z.kb){z.in=1;continue;}   /* launched by the Stick: the engine flies it */
  z.x+=z.vx*dt;z.y+=z.vy*dt;const dk=Math.exp(-dt*3);z.vx*=dk;z.vy*=dk;
  if(z.frz<=t){let tg=null,bd=1e9;for(const p of pl){const d=Math.hypot(p.x-z.x,p.y-z.y);if(d<bd){bd=d;tg=p;}}
   if(!z.in){z.x+=Math.cos(z.ea)*S.zGlide*dt;z.y+=Math.sin(z.ea)*S.zGlide*dt;if(z.x<AR.x+z.r||z.x>AR.x+AR.w-z.r)z.ea=Math.PI-z.ea;if(z.y>=AR.y+z.r)z.in=1;}   /* they enter at a random angle */   /* no gravity: they glide slowly through the top barrier */
   else if(tg){const sp=z.zb?S.zBossSp:S.mv;z.x+=(tg.x-z.x)/bd*sp*dt;z.y+=(tg.y-z.y)/bd*sp*dt;}}
  for(const o of Z){if(o===z||o.id!==z.id||o.dead)continue;const dx=z.x-o.x,dy=z.y-o.y,d=Math.hypot(dx,dy),m=z.r+o.r;if(d<m&&d>.01){const k=(m-d)*.5*(z.zb?.2:o.zb?1.8:1);z.x+=dx/d*k;z.y+=dy/d*k;}}
  z.x=Math.min(AR.x+AR.w-z.r,Math.max(AR.x+z.r,z.x));if(z.in){z.y=Math.min(AR.y+AR.h-z.r,Math.max(AR.y+z.r,z.y));}
  if(z.in&&t>=z.cd)for(const p of pl){if(Math.hypot(p.x-z.x,p.y-z.y)<z.r+p.r){z.cd=t+.5;E.dmg(z,p,zDmg(n),{snd:1});const a=Math.atan2(z.y-p.y,z.x-p.x);z.vx+=Math.cos(a)*140;z.vy+=Math.sin(a)*140;break;}}}
 E.zDealt=zDealt;E.zTaken=zTaken;};
L.zombie=f=>{const sz=Math.max(7,Math.min(13,f.r*.55)),fl=T()<f.flash;g.save();g.beginPath();g.arc(f.x,f.y,Math.max(2,f.r),0,7);g.fillStyle=fl?'#fff':f.zb?'#124a1b':'#1f6b2a';g.fill();g.lineWidth=f.zb?6:3;g.strokeStyle='#05200a';g.stroke();g.restore();if(f.r>=9)txt(zNum(Math.max(0,Math.ceil(f.hp))),f.x,f.y+1,f.zb?18:sz,'#fff','center');};
IMPL.zombie={};
}
/* ===================== TIMER & EGGS (V30) ===================== */
const tNum=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');
const tMix=(c,k)=>{const n=parseInt(c.slice(1),16),r=n>>16,gg=(n>>8)&255,b=n&255,m=v=>Math.round(v+(255-v)*k);return'rgb('+m(r)+','+m(gg)+','+m(b)+')';};
const tTime=(t)=>t.toFixed(1)+' seconds';
const tLog=(kind,t)=>{try{const sec=CHARS.find(c=>c.id===(E.OR[0]||{}).id);if(!E.TTQ&&loadCfg().roster.length===1&&E.OR[0]&&sec&&!sec.special)lbAdd(E.OR[0].id,Math.round(t*100)/100,0,ST,kind);}catch(e){}};
L.tball=f=>{const r=f.r,fl=T()<f.flash;g.save();g.beginPath();g.arc(f.x,f.y,r,0,7);g.fillStyle=fl?'#fff':(E.TTQ?tMix(TEAMS[+new URLSearchParams(location.search).get('tt')===1?3:+new URLSearchParams(location.search).get('tt')].c,.8):'#ffffff');g.fill();g.lineWidth=5;g.strokeStyle='#000';g.stroke();g.restore();const s=tNum(Math.max(0,Math.ceil(f.hp)));txt(s,f.x,f.y+2,Math.round(Math.min(r*.5,r*1.75/s.length)),'#000','center');};
L.egg=f=>{const r=f.r,fl=T()<f.flash;g.save();g.translate(f.x,f.y);g.rotate(f.rot||0);g.beginPath();g.moveTo(0,-r*1.25);g.bezierCurveTo(r*1.05,-r*1.0,r*1.0,r*1.15,0,r*1.15);g.bezierCurveTo(-r*1.0,r*1.15,-r*1.05,-r*1.0,0,-r*1.25);g.closePath();g.fillStyle=fl?'#fff':'#DED8C2';g.fill();g.lineWidth=2.5;g.strokeStyle='#000';g.stroke();g.fillStyle='#000';g.font='bold '+Math.round(r*.9)+'px '+E.FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('1',0,r*.1);g.restore();};
if(E.TMR){
 let bl=null,tLast=1e9;const TS=()=>ST.tball;E.tball=()=>bl;   /* the ball is kept by reference: the engine removes dead minions from the field */
 E.noDie=f=>{if(!f.orig||f.minion||f.clone||f.id==='tball')return false;f.hp=Math.min(f.mx,Math.max(1,f.mx*(bl&&!bl.dead?bl.hp/bl.mx:1)+1));f.dying=0;return true;};   /* the tested character cannot die */
 const _tkT=E.tick;E.tick=dt=>{_tkT(dt);const t=T(),cx=AR.x+AR.w/2,cy=AR.y+AR.h/2;
  if(t<tLast-.3)bl=null;tLast=t;if(!bl){bl=mkF('tball',9,'#ffffff',cx,cy,0);bl.r=Math.round(TS().rad);bl.minion=1;bl.noai=1;bl.sp=TS().tsp;{const a0=rnd()*6.2832;bl.vx=Math.cos(a0)*TS().tsp;bl.vy=Math.sin(a0)*TS().tsp;}bl.name='Timer Ball';F.push(bl);}
  if(!bl.dead&&!bl.kb&&!bl.tw){const S=TS(),sp=Math.hypot(bl.vx,bl.vy);   /* antigravity: it drifts slowly with no gravity, and only flies fast when something knocks or bumps it */
   if(sp<1){const a0=rnd()*6.2832;bl.vx=Math.cos(a0)*S.tsp;bl.vy=Math.sin(a0)*S.tsp;}
   else if(sp>S.tsp){const ns=Math.max(S.tsp,sp*Math.exp(-dt*S.tdamp));bl.vx*=ns/sp;bl.vy*=ns/sp;}else{const ns=sp+(S.tsp-sp)*Math.min(1,dt*2);bl.vx*=ns/sp;bl.vy*=ns/sp;}
   bl.x+=bl.vx*dt;bl.y+=bl.vy*dt;const r=bl.r;if(bl.x<AR.x+r){bl.x=AR.x+r;bl.vx=Math.abs(bl.vx);}if(bl.x>AR.x+AR.w-r){bl.x=AR.x+AR.w-r;bl.vx=-Math.abs(bl.vx);}if(bl.y<AR.y+r){bl.y=AR.y+r;bl.vy=Math.abs(bl.vy);}if(bl.y>AR.y+AR.h-r){bl.y=AR.y+AR.h-r;bl.vy=-Math.abs(bl.vy);}bl.frz=0;}
  if(!bl.dead)bl.untg=F.some(q=>q.orig&&!q.minion&&!q.clone&&q.dying)?1:0;   /* the ball cannot be finished while the tested character is changing phase */
  const ratio=bl.dead?0:bl.hp/bl.mx;
  const POOLS={undyne:f=>({b:ST.undyne.hp,x:ST.undyne.hp*ST.undyne.udHeal,p2:!!f.last,go:()=>E.undyneLS(f)}),zmart:f=>({b:ST.zmart.hp,x:ST.zmart.hp*ST.zmart.brHeal,p2:!!f.brk,go:()=>E.zmBreak(f)}),opm:f=>({b:ST.opm.hp,x:ST.opm.hp*ST.opm.lsHeal,p2:!!f.last,go:()=>E.opmLS(f)}),asriel:f=>({b:ST.asriel.hp,x:ST.asriel.p2hp,p2:!!f.as2,go:()=>{f.hp=0;E.die(f);}})};   /* characters with a second life: the ball must hold their whole health pool, phase after death included */
  if(TS().link)for(const f of F){if(!f.orig||f.minion||f.clone||f.dead||f.dying||f.domActive||f.id==='tball')continue;const pf=POOLS[f.id]&&E.mv(f.id,({opm:'laststand',undyne:'undying',zmart:'armor'})[f.id]||'goner')?POOLS[f.id](f):null;
   if(!pf){f.hp=Math.min(f.mx,Math.max(1,f.mx*ratio+1));continue;}
   const rem=ratio*(pf.b+pf.x);if(pf.p2)f.hp=Math.min(f.mx,Math.max(1,rem));else if(rem>pf.x)f.hp=Math.min(f.mx,rem-pf.x+1);else{f.hp=1;pf.go();}}   /* 2500/5000 ball = 251/500 health, so phases can be reached */
 };
 E.tmEnd=t=>tLog('t',t);
 E.mHud=g=>{const cx=AR.x+AR.w/2,t=E.over&&E.over()?E.tdone:T();txt(tTime(t),cx,AR.y-48,20,'#fff','center','#000');};
}
if(E.EGG){
 let eNext=0,eLast=1e9,egDone=0;E.egKilled=0;const POOLS_E={undyne:f=>({b:ST.undyne.hp,x:ST.undyne.hp*ST.undyne.udHeal,p2:!!f.last,go:()=>E.undyneLS(f)}),zmart:f=>({b:ST.zmart.hp,x:ST.zmart.hp*ST.zmart.brHeal,p2:!!f.brk,go:()=>E.zmBreak(f)}),opm:f=>({b:ST.opm.hp,x:ST.opm.hp*ST.opm.lsHeal,p2:!!f.last,go:()=>E.opmLS(f)}),asriel:f=>({b:ST.asriel.hp,x:ST.asriel.p2hp,p2:!!f.as2,go:()=>{f.hp=0;E.die(f);}})};const ES=()=>ST.egg;
 E.egEnd=t=>tLog('e',t);
 E.noDie=f=>{if(!f.orig||f.minion||f.clone||f.egg||f.id==='tball')return false;f.hp=Math.max(1,f.hp);f.dying=0;return true;};   /* nothing kills a fighter in Eggs */
 const _tkE=E.tick;E.tick=dt=>{_tkE(dt);const t=T(),S=ES();if(t<eLast-.3){eNext=0;E.egKilled=0;egDone=0;}eLast=t;
  if(E.egKilled>=S.egGoal)for(const f of F){if(!f.orig||f.minion||f.clone||f.egg||f.dead||f.id==='tball')continue;f.hp=1;f.dying=0;}   /* all eggs broken: everyone sits on exactly 1 health */
  if(E.over&&E.over())return;
  for(let i=F.length-1;i>=0;i--){const e=F[i];if(!e.egg)continue;if(e.dead){if(e.gone===undefined)e.gone=t;if(!e.cnt){e.cnt=1;E.egKilled++;}if(t-e.gone>.4)F.splice(i,1);}}
  if(E.egKilled>egDone){const k=E.egKilled-egDone;egDone=E.egKilled;for(const f of F.slice()){if(!f.orig||f.minion||f.clone||f.egg||f.dead||f.dying||f.id==='tball')continue;const pf=POOLS_E[f.id]&&E.mv(f.id,({opm:'laststand',undyne:'undying',zmart:'armor'})[f.id]||'goner')?POOLS_E[f.id](f):null,amt=S.egDrain/100*k*(pf?pf.b+pf.x:f.mx);   /* V34.11: every egg kill takes a share of each fighter's whole health pool */
   if(f.hp-amt>0){f.hp-=amt;f.flash=t+.1;}else if(pf&&!pf.p2){f.hp=1;pf.go();}else{f.hp=1;f.flash=t+.1;}}}   /* eggs can never kill: they leave a fighter on 1 health */
  
  let n=0;for(const e of F)if(e.egg&&!e.dead)n++;
  if(t>=eNext&&n<S.egMax){eNext=Math.max(eNext+S.egInt,t-S.egInt);for(let bi=0;bi<Math.max(1,S.egBurst|0)&&n+bi<S.egMax;bi++){const r=S.egR,x=AR.x+r+rnd()*(AR.w-2*r),y=AR.y-r-8-rnd()*30,z=mkF('egg',9,'#DED8C2',x,y,0);z.r=r;z.hp=z.mx=S.hp;z.minion=1;z.zom=1;z.egg=1;z.in=0;z.rot=rnd()*6.28;z.ea=Math.PI/2+(rnd()-.5)*1;z.vx=z.vy=0;z.name='Egg';F.push(z);}}
  for(const z of F){if(!z.egg||z.dead||z.dying)continue;if(z.kb)continue;
   if(!z.in){z.x+=Math.cos(z.ea)*S.egGlide*dt;z.y+=Math.sin(z.ea)*S.egGlide*dt;if(z.x<AR.x+z.r||z.x>AR.x+AR.w-z.r)z.ea=Math.PI-z.ea;if(z.y>=AR.y+z.r){z.in=1;const a=rnd()*6.283;z.vx=Math.cos(a)*S.egSp;z.vy=Math.abs(Math.sin(a))*S.egSp;}continue;}
   const sp=Math.hypot(z.vx,z.vy)||1;z.vx=z.vx/sp*S.egSp;z.vy=z.vy/sp*S.egSp;   /* eggs only bounce: constant speed */
   z.x+=z.vx*dt;z.y+=z.vy*dt;z.rot+=dt*(z.vx>0?1:-1)*1.5;
   if(z.x<AR.x+z.r){z.x=AR.x+z.r;z.vx=Math.abs(z.vx);}if(z.x>AR.x+AR.w-z.r){z.x=AR.x+AR.w-z.r;z.vx=-Math.abs(z.vx);}
   if(z.y<AR.y+z.r){z.y=AR.y+z.r;z.vy=Math.abs(z.vy);}if(z.y>AR.y+AR.h-z.r){z.y=AR.y+AR.h-z.r;z.vy=-Math.abs(z.vy);}}
 };
 E.mHud=g=>{const cx=AR.x+AR.w/2,t=E.over&&E.over()?E.tdone:T();txt(tTime(t),cx,34,22,'#DED8C2','center','#000');txt('Eggs: '+E.egKilled+' / '+ES().egGoal,cx,70,12,'#DED8C2','center','#000');
  g.save();g.strokeStyle='#8a8a8a';g.lineWidth=5;g.beginPath();g.moveTo(AR.x,AR.y);g.lineTo(AR.x+AR.w,AR.y);g.stroke();g.restore();};
}
/* ===================== FUSION (V31) ===================== */
const isF=E.isF,FZ=f=>ST[f&&(f.id==='orbislam'||f.id==='speedy')?f.id:'fusion'],FFAMx=()=>E.ffam();
function fInit(f,mods){const l=fusMods(mods&&mods.length!==undefined?mods:['speedy']);f.fus=1;f.ml=l.map(q=>q.k);f.has=new Set(f.ml);f.name=fusName(f.ml);f.cols=fusCols(f.ml);f.fill=f.cols[0];f.line='#ffffff';f.bn=0;f.sl=0;f.r0=f.r;f.sp0=f.sp;f.lzA=rnd()*6.283;f.spT=.8;f.drT=.6;f.orA=rnd()*6.283;f.lzT=0;f.stkCd=0;f.stk=null;f.oc=[];f.stT=0;f.orb=[];
 f.dpN=FZ(f).dpInt||0;fApply(f);}
function fApply(f){const S=FZ(f);f.sl=f.has.has('slammy')?S.slInc*f.bn:0;if(f.has.has('speedy'))f.sp=Math.min(S.spMax,f.sp0+S.spInc*f.bn);if(f.has.has('grower'))f.r=Math.round(f.r0*Math.min(S.grMax,1+S.grInc*f.bn));}
E.fInit=fInit;
const FD=(f,base)=>base+f.sl,FDEAL=f=>((f.root||f).dealt||0);
function fStick(f,e){const S=FZ(f),d=S.st0+S.stInc*f.bn;f.stk={to:e||null,u:T()+d,off:e?Math.atan2(f.y-e.y,f.x-e.x):0};f.frz=Math.max(f.frz,f.stk.u);f.stT=0;ring(f.x,f.y,f.r+14,'#00feff',.3);}
E.onBounce=(f,hitE)=>{if(!f.fus)return;f.bn++;if(f.id==='speedy'&&!hitE)f.sIg=1;   /* V34.10: after a wall bounce his next hit ignores immunity frames */fApply(f);if(!hitE&&f.has.has('sticky')&&!f.stk&&T()>=f.stkCd)fStick(f,null);
 if(f.has.has('orbital')){const n=Math.floor(FZ(f).or0+FZ(f).orInc*f.bn);if(n>(f.orn||0)){f.orn=n;ring(f.x,f.y,f.r+10,'#00b3b3',.25);}}};
E.fHit=(a,b)=>{if(!a.fus||a.dead)return;const t=T(),S=FZ(a),h=a.has;if(t>=(a.cbN||0)){a.cbN=t+.25;E.onBounce(a,1);}   /* hitting an enemy counts as a bounce (at most one per 0.25s) */
 
 if(h.has('speedy')||h.has('grower')||h.has('duplicator')||h.has('gravitron')||h.has('slammy')){const ig=a.id==='speedy'&&a.sIg;if(ig)a.sIg=0;const ok=E.dmg(a,b,FD(a,S.contact),ig?{noifr:1}:a.id==='orbislam'||a.id==='speedy'?{snd:1}:undefined);if(ok&&h.has('grower')&&!b.dead)b.ifr=t+b.ifrd*S.grIfr;}
 if(h.has('sticky')&&!a.stk&&t>=a.stkCd&&!b.untg&&!b.dead)fStick(a,b);};
function rayEnd(f,L){const dx=Math.cos(f.lzA),dy=Math.sin(f.lzA);let k=L;if(dx>0)k=Math.min(k,(AR.x+AR.w-f.x)/dx);else if(dx<0)k=Math.min(k,(AR.x-f.x)/dx);if(dy>0)k=Math.min(k,(AR.y+AR.h-f.y)/dy);else if(dy<0)k=Math.min(k,(AR.y-f.y)/dy);k=Math.max(k,0);return[f.x+dx*k,f.y+dy*k];}
function fBomb(f){const S=FZ(f),a=1.5708+(rnd()-.5)*1.9,v=60+rnd()*240;
 addH({k:'fbomb',src:f,x:f.x,y:f.y+f.r*.4,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:0,dmg:0,life:6,
  upd:(h,dt)=>{h.vy+=640*dt;h.x+=h.vx*dt;h.y+=h.vy*dt;if(h.x<AR.x+4||h.x>AR.x+AR.w-4){h.x=cl(h.x,AR.x+4,AR.x+AR.w-4);h.vx*=-.5;}let boom=h.y>=AR.y+AR.h-5,ht=null;if(!boom)for(const e of foes(h.src)){if(Math.hypot(e.x-h.x,e.y-h.y)<e.r+4){boom=1;ht=e;break;}}
   if(boom){h.life=0;E.blast(h.src,h.x,Math.min(h.y,AR.y+AR.h-5),S.spR,FD(h.src,S.spDmg),{noifr:1,snd:1});if(ht&&!ht.dead&&Math.hypot(ht.x-h.x,ht.y-h.y)>=S.spR*E.bk+ht.r*.5)E.dmg(h.src,ht,FD(h.src,S.spDmg),{noifr:1,snd:1});   /* big targets (the Timer ball) are hit directly, since the blast only reaches half-way into them */burst(h.x,h.y,6,['#9a9aa8','#ffad00','#fff'],160,3,100,.3);ring(h.x,h.y,S.spR*.7,'#9a9aa8',.18);}},
  draw:(g2,h)=>{g2.beginPath();g2.arc(h.x,h.y,4,0,7);g2.fillStyle='#9a9aa8';g2.fill();g2.lineWidth=1.5;g2.strokeStyle='#333';g2.stroke();}});}
function fDrill(f){const S=FZ(f);
 addH({k:'fdrill',src:f,x:f.x,y:f.y+f.r*.6,vx:0,vy:0,r:0,dmg:0,life:40,tk:0,rest:0,
  upd:(h,dt)=>{const sz=S.drSz,fl=AR.y+AR.h-sz;if(h.y<fl)h.y=Math.min(fl,h.y+S.drFall*dt);else{h.rest+=dt;if(h.rest>.7)h.life=0;}
   h.tk-=dt;if(h.tk<=0){h.tk=.1;const s=h.src,dps=S.dr0+S.drInc*s.bn;for(const e of foes(s))if(Math.abs(e.x-h.x)<e.r+sz*.8&&Math.abs(e.y-h.y)<e.r+sz*.9&&Math.hypot(e.x-h.x,e.y-h.y)<e.r+sz)E.dmg(s,e,FD(s,dps*.1),{noifr:1,snd:1});}},
  draw:(g2,h)=>{const sz=S.drSz;g2.beginPath();g2.moveTo(h.x-sz,h.y-sz);g2.lineTo(h.x+sz,h.y-sz);g2.lineTo(h.x,h.y+sz);g2.closePath();g2.fillStyle='#768000';g2.fill();g2.lineWidth=2;g2.strokeStyle='#3d4200';g2.stroke();}});}
function fSplit(o){const S=FZ(o);let cnt=0;for(const q of F)if(isF(q)&&!q.dead&&(q===o||q.root===o))cnt++;
 for(const p of F.slice()){if(!isF(p)||p.dead||!(p===o||p.root===o)||cnt>=S.dpCap)continue;cnt++;
  const c=mkF(p.id,p.tm,p.ring,p.x,p.y,0),a=Math.atan2(p.vy,p.vx);c.mods=p.mods;c.fus=1;c.ml=p.ml;c.has=p.has;c.name=p.name;c.cols=p.cols;c.fill=p.fill;c.line=p.line;c.bn=p.bn;c.sl=p.sl;c.r0=p.r0;c.r=p.r;c.sp0=p.sp0;c.sp=p.sp;c.hp=p.hp;c.mx=p.mx;c.clone=1;c.root=p.orig?p:p.root;
  c.lzA=rnd()*6.283;c.spT=rnd()*S.spInt;c.drT=rnd()*S.drInt;c.orA=rnd()*6.283;c.orn=p.orn;c.oc=[];c.orb=[];c.stkCd=0;c.stk=null;c.lzT=0;c.stT=0;
  p.vx=Math.cos(a+.9)*p.sp;p.vy=Math.sin(a+.9)*p.sp;c.vx=Math.cos(a-.9)*c.sp;c.vy=Math.sin(a-.9)*c.sp;p.born=c.born=T();F.push(c);ring(p.x,p.y,40,'#ff00de',.35);}}
const _tkFu=E.tick;E.tick=dt=>{_tkFu(dt);const t=T();
 for(const f of F.slice()){if(!isF(f)||f.dead||f.dying)continue;if(!f.fus)fInit(f,f.id==='orbislam'?['slammy','orbital']:['speedy']);if(f.hid)continue;const h=f.has,S=FZ(f);
  if(f.stk){const k=f.stk;if(t>=k.u||(k.to&&(k.to.dead||k.to.hid))){f.stk=null;f.stkCd=t+S.stCd;if(f.frz>=k.u-.01)f.frz=t;}
   else{if(k.to){const d=f.r+k.to.r-1;f.x=k.to.x+Math.cos(k.off)*d;f.y=k.to.y+Math.sin(k.off)*d;const q=E.fit(f.x,f.y,f.r);f.x=q[0];f.y=q[1];f.vx=f.vy=0;}f.stT-=dt;
    if(f.stT<=0){f.stT=S.stTick;const d=FD(f,S.stDmg);if(k.to)E.dmg(f,k.to,d,{noifr:1,snd:1});else for(const e of foes(f))if(Math.hypot(e.x-f.x,e.y-f.y)<e.r+f.r+14)E.dmg(f,e,d,{noifr:1,snd:1});}}}
  if(h.has('speedy')){const tr=f.tr||(f.tr=[]);while(tr.length&&t-tr[0].t>.28)tr.shift();if(Math.hypot(f.vx,f.vy)>1000){const l=tr[tr.length-1];if(!l||Math.hypot(l.x-f.x,l.y-f.y)>f.r*.35)tr.push({x:f.x,y:f.y,r:f.r,t});}}
  if(h.has('gravitron')){const R=S.gvR+f.r,P=S.gv0+S.gvInc*f.bn;for(const e of foes(f)){if(e.kb||e.domHold||e.hid||e.untg||e.noai)continue;const dx=f.x-e.x,dy=f.y-e.y,d=Math.hypot(dx,dy)||1;if(d>R||d<f.r+e.r)continue;const m=Math.min(d-f.r-e.r,P*(1-d/R)*dt);e.x=cl(e.x+dx/d*m,AR.x+e.r,AR.x+AR.w-e.r);e.y=cl(e.y+dy/d*m,AR.y+e.r,AR.y+AR.h-e.r);}}
  if(h.has('lazer')){f.lzA+=S.lzRot*dt;f.lzT-=dt;if(f.lzT<=0){f.lzT=S.lzTick;const [ex,ey]=rayEnd(f,S.lzLen),d=S.lz0+S.lzGain*FDEAL(f)+f.sl,lx=ex-f.x,ly=ey-f.y,L2=lx*lx+ly*ly||1;
    for(const e of foes(f)){const u=cl(((e.x-f.x)*lx+(e.y-f.y)*ly)/L2,0,1);if(Math.hypot(e.x-(f.x+lx*u),e.y-(f.y+ly*u))<e.r+3)E.dmg(f,e,d,{noifr:1,snd:1});}}}
  if(h.has('splodey')){f.spT-=dt;if(f.spT<=0){f.spT=S.spInt;const n=Math.floor(S.sp0+S.spN*f.bn);for(let i=0;i<n;i++)fBomb(f);}}
  if(h.has('drilly')){f.drT-=dt;if(f.drT<=0){f.drT=S.drInt;fDrill(f);}}
  if(h.has('orbital')){const n=Math.floor(S.or0+S.orInc*f.bn);f.orn=n;f.orA+=S.orSpd*dt;f.orb.length=n;const D=f.r+S.orGap+S.orR;
   for(let i=0;i<n;i++){const a=f.orA+i*6.2832/n,x=f.x+Math.cos(a)*D,y=f.y+Math.sin(a)*D;f.orb[i]=[x,y];const wm=f.oc[i]||(f.oc[i]=new WeakMap);
    for(const e of foes(f)){if(Math.hypot(e.x-x,e.y-y)<e.r+S.orR&&t>=(wm.get(e)||0)){wm.set(e,t+.35);if(E.dmg(f,e,FD(f,S.orDmg),{noifr:1,snd:1})&&f.id==='orbislam'&&t>=(f.okT||0)){f.okT=t+.05;E.so=f.id;play('obKatana',1,1);}}}}}}
 for(const o of F.slice()){if(!isF(o)||!o.orig||o.dead||!o.has||!o.has.has('duplicator'))continue;const S=FZ(o);if(o.dpN===undefined)o.dpN=S.dpInt;if(t>=o.dpN){o.dpN+=S.dpInt;fSplit(o);}}};
function fGhost(f){const t=T();if(!f.tr)return;const c=f.cols;g.save();for(let i=0;i<f.tr.length;i++){const q=f.tr[i],a=.45*(1-(t-q.t)/.28);if(a<=0)continue;g.globalAlpha=a;const n=c.length;if(n===1){g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fillStyle=c[0];g.fill();}else for(let k=0;k<n;k++){g.beginPath();g.moveTo(q.x,q.y);g.arc(q.x,q.y,q.r,-1.5708+k*6.2832/n,-1.5708+(k+1)*6.2832/n);g.closePath();g.fillStyle=c[k];g.fill();}}g.restore();}
function fDraw(f){const S=FZ(f);if(!f.has)return;const h=f.has;fGhost(f);g.save();
 if(h.has('gravitron')){g.globalAlpha=.16;g.strokeStyle='#fff800';g.lineWidth=2;g.setLineDash([6,8]);g.beginPath();g.arc(f.x,f.y,S.gvR+f.r,0,7);g.stroke();g.setLineDash([]);g.globalAlpha=1;}
 if(h.has('lazer')){const [ex,ey]=rayEnd(f,S.lzLen);g.lineCap='round';g.strokeStyle='#ff1a1a';g.lineWidth=7;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(ex,ey);g.stroke();g.strokeStyle='#ff9a9a';g.lineWidth=2;g.stroke();}
 if(!FFAMx()){g.beginPath();g.arc(f.x,f.y,f.r+6,0,7);g.lineWidth=4;g.strokeStyle=f.ring;g.stroke();}
 const c=f.cols,n=c.length;if(T()<f.flash){g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fillStyle='#fff';g.fill();}
 else if(n===1){g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fillStyle=c[0];g.fill();}
 else for(let i=0;i<n;i++){g.beginPath();g.moveTo(f.x,f.y);g.arc(f.x,f.y,f.r,-1.5708+i*6.2832/n,-1.5708+(i+1)*6.2832/n);g.closePath();g.fillStyle=c[i];g.fill();}
 g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.lineWidth=3;g.strokeStyle=f.id==='speedy'?'#000':'#fff';g.stroke();
 if(f.stk){g.beginPath();g.arc(f.x,f.y,f.r+10,0,7);g.lineWidth=3;g.strokeStyle='#00feff';g.setLineDash([4,5]);g.stroke();g.setLineDash([]);}
 if(h.has('orbital')&&f.orb)for(const o of f.orb){if(!o)continue;g.beginPath();g.arc(o[0],o[1],S.orR,0,7);g.fillStyle='#00b3b3';g.fill();g.lineWidth=2;g.strokeStyle='#004d4d';g.stroke();}
 g.restore();hpt(f,'#fff','#000');}
L.fusion=f=>{fDraw(f);for(const c of F)if(isF(c)&&c.clone&&!c.dead&&c.root===f)fDraw(c);};
const _nnFu=E.nextName;E.nextName=f=>f.id==='speedy'?'HP '+Math.ceil(f.hp)+' / '+f.mx:isF(f)?'BOUNCES '+(f.bn||0)+(f.has&&f.has.has('duplicator')&&f.orig?'  COPIES x'+F.filter(o=>isF(o)&&!o.dead&&(o===f||o.root===f)).length:''):_nnFu(f);
IMPL.fusion={};IMPL.orbislam={};IMPL.speedy={};L.orbislam=L.fusion;L.speedy=L.fusion;
/* ===================== GERSON (V32) ===================== */
const GFL='#64A926',GLN='#CFC3D4',GAR='#ff2a2a',GSC=['#3fae4a','#3f7fff','#ff3b3b','#ffd23f','#b05fff'];
const gOk=f=>!f.dead&&!f.dying,gSw=f=>{f.sw0=T();(E.so='gerson',whoosh());};
const gHide=(f,d)=>{f.hid=1;f.hidU=T()+d;},gShow=(f,x,y)=>{if(x!==undefined){const q=E.fit(x,y,f.r);f.x=q[0];f.y=q[1];}f.hid=0;f.vx=f.vy=0;ring(f.x,f.y,f.r+20,'#ff58d6',.25);};
const gHa=f=>{const k=T()-(f.sw0||-9);return k<0?0:k<.12?-1.3+2.3*(k/.12):k<.62?1-(k-.12)/.5:0;};
/* the hammer: hand at the origin, head on the side the mirror flag points to */
function gHam(x,y,ang,sc,fl,col){g.save();g.translate(x,y);g.rotate(ang);g.scale(fl*sc,sc);g.strokeStyle='#8a6a4a';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(0,16);g.lineTo(0,-78);g.stroke();
 g.beginPath();g.moveTo(3,-70);g.lineTo(-30,-72);g.quadraticCurveTo(-60,-76,-58,-104);g.quadraticCurveTo(-32,-126,8,-100);g.closePath();g.fillStyle=col||'#3b3b45';g.fill();g.lineWidth=2.5;g.strokeStyle='#c9c9d6';g.stroke();
 g.strokeStyle='#8a8a98';g.lineWidth=2;g.beginPath();g.moveTo(-26,-84);g.quadraticCurveTo(-40,-100,-30,-112);g.stroke();g.restore();}
/* Gerson's body: green ball, pale outline, flowing pink hair and the big hammer on the far side */
function gBody(x,y,r,s,al,ha,flash){g.save();g.globalAlpha=al;g.strokeStyle='#ff58d6';g.lineWidth=Math.max(4,r*.17);g.lineCap='round';g.beginPath();g.moveTo(x+s*r*.3,y-r*.75);g.quadraticCurveTo(x+s*r*1.3,y-r*1.5,x+s*r*2.1,y-r*.05);g.stroke();
 gHam(x-s*r*.9,y+r*.5,ha*s,r/38,s);g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=flash?'#fff':GFL;g.fill();g.lineWidth=4;g.strokeStyle=GLN;g.stroke();g.restore();}
L.gerson=f=>{const e=eN(f);if(e&&Math.abs(e.x-f.x)>8)f.fs=e.x>f.x?1:-1;gBody(f.x,f.y,f.r,f.fs||1,1,gHa(f),T()<f.flash);hpt(f,'#fff','#000');};
IMPL.gerson={};
const _tkGe=E.tick;E.tick=dt=>{_tkGe(dt);const t=T();for(const f of F)if(f.id==='gerson'){if(f.hid&&t>(f.hidU||0)+.3)f.hid=0;const d=f.dsh;if(d){const k=Math.min(1,(t-d.t0)/d.d);f.x=d.x0+(d.x1-d.x0)*k;f.y=d.y0+(d.y1-d.y0)*k;f.vx=f.vy=0;if(((t*60)|0)%2===0)burst(f.x,f.y,2,[GFL,'#ff58d6'],60,4,0,.25);if(k>=1)f.dsh=null;}}};
const gDash=(f,x,y,d)=>{const q=E.fit(x,y,f.r);f.dsh={x0:f.x,y0:f.y,x1:q[0],y1:q[1],t0:T(),d};(E.so='gerson',whoosh());};
/* thin red arrow */
function gArrow(f,x,y,ang,sp,dm){if(H.length>800)return;const ux=Math.cos(ang),uy=Math.sin(ang);
 addH({k:'garrow',src:f,x,y,r:11,dmg:dm,life:8,die:1,o:{snd:1},upd:(h,dt)=>{h.x+=ux*sp*dt;h.y+=uy*sp*dt;if(outAR(h,140))h.life=0;},hit:h=>burst(h.x,h.y,6,[GAR,'#fff'],240,4,0,.3),
  draw:(g2,h)=>{g2.save();g2.translate(h.x,h.y);g2.rotate(ang);g2.fillStyle=GAR;g2.beginPath();g2.moveTo(-19,-4.5);g2.lineTo(2,-4.5);g2.lineTo(2,-12);g2.lineTo(19,0);g2.lineTo(2,12);g2.lineTo(2,4.5);g2.lineTo(-19,4.5);g2.closePath();g2.fill();g2.restore();}});}
const gDirs4=[0,1.5708,3.1416,-1.5708],gDirs8=[0,.7854,1.5708,2.3562,3.1416,-2.3562,-1.5708,-.7854];
/* rains: arrows enter the arena from the edges travelling in one of the given directions, half of them lined up with the nearest enemy */
function gRain(f,dirs,n,dur,spL,spH,dm,aimed){const cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,W=Math.max(AR.w,AR.h)*.55;gSw(f);
 const one=()=>{if(!gOk(f))return;const a=dirs[(rnd()*dirs.length)|0],ux=Math.cos(a),uy=Math.sin(a),px=-uy,py=ux;let off=(rnd()*2-1)*W;if(rnd()<aimed){const e=eN(f);if(e)off=(e.x-cx)*px+(e.y-cy)*py+(rnd()-.5)*50;}
  let x=cx+px*off,y=cy+py*off,k=0;while(x>AR.x-30&&x<AR.x+AR.w+30&&y>AR.y-30&&y<AR.y+AR.h+30&&k++<300){x-=ux*20;y-=uy*20;}
  gArrow(f,x,y,a+(rnd()-.5)*.16,spL+rnd()*(spH-spL),dm);};
 for(let i=0;i<n;i++)schedF(f,.35+i*dur/n,one);}
function gArrowRain(f){const S=ST.gerson;gRain(f,gDirs4,S.arN,S.arDur,S.arSpL,S.arSpH,S.arDmg,.5);}
function gEightRain(f){const S=ST.gerson;gRain(f,gDirs8,S.erN,S.erDur,S.erSp*.8,S.erSp*1.2,S.erDmg,.5);}
function gCreepRain(f){const S=ST.gerson;gRain(f,gDirs8,S.crN,S.crDur,S.crSp,S.crSp,S.crDmg,.4);}
function gSpiralRain(f){const S=ST.gerson,cx=AR.x+AR.w/2,cy=AR.y+AR.h/2;gSw(f);
 for(let i=0;i<S.srSteps;i++)schedF(f,.35+i*S.srInt,()=>{if(!gOk(f))return;const th=i*.5;for(let k=0;k<8;k++){const a=th+k*.7854,ux=Math.cos(a),uy=Math.sin(a);let x=cx,y=cy,n=0;while(x>AR.x-30&&x<AR.x+AR.w+30&&y>AR.y-30&&y<AR.y+AR.h+30&&n++<400){x+=ux*20;y+=uy*20;}gArrow(f,x,y,a+3.1416,S.srSp,S.srDmg);}});}
/* shells */
function gShellDraw(g2,x,y,r,col,rot){g2.save();g2.translate(x,y);g2.rotate(rot);g2.beginPath();g2.ellipse(0,0,r*1.15,r,0,0,7);g2.fillStyle=col;g2.fill();g2.lineWidth=3;g2.strokeStyle='#f6f1d9';g2.stroke();
 g2.strokeStyle='rgba(255,255,255,.55)';g2.lineWidth=1.6;g2.beginPath();g2.moveTo(-r*.6,-r*.55);g2.lineTo(r*.6,-r*.55);g2.moveTo(-r*.6,r*.55);g2.lineTo(r*.6,r*.55);g2.moveTo(0,-r);g2.lineTo(0,r);g2.moveTo(-r*.6,-r*.55);g2.lineTo(-r*1.05,0);g2.lineTo(-r*.6,r*.55);g2.moveTo(r*.6,-r*.55);g2.lineTo(r*1.05,0);g2.lineTo(r*.6,r*.55);g2.stroke();g2.restore();}
function gStar(g2,x,y,r,col,rot){g2.save();g2.translate(x,y);g2.rotate(rot);g2.beginPath();for(let i=0;i<10;i++){const a=i*.6283-1.5708,q=i%2?r*.45:r;g2.lineTo(Math.cos(a)*q,Math.sin(a)*q);}g2.closePath();g2.fillStyle=col;g2.fill();g2.restore();}
function gTrail(f,x,y){const S=ST.gerson,t0=T();addH({k:'gstar',src:f,x,y,r:15,dmg:S.sbTrDmg,life:.8,die:1,o:{snd:1},draw:(g2,h)=>{const a=(T()-t0)/.8;g2.globalAlpha=Math.max(0,1-a);gStar(g2,h.x,h.y,16,'#ffe566',a*4);g2.globalAlpha=1;}});}
function gStarFall(f,x,y,n){const S=ST.gerson;for(let i=0;i<n;i++){const tx=AR.x+rnd()*AR.w;let vy=-(380+rnd()*620),vx=(tx-x)/(2*-vy/950+.25),rot=rnd()*6,pc=0;
 addH({k:'gstarf',src:f,x,y,r:16,dmg:S.sbStDmg,life:4,o:{snd:1},hit:h=>{if(++pc>1)h.life=0;},upd:(h,dt)=>{vy+=950*dt;h.x+=vx*dt;h.y+=vy*dt;rot+=dt*6;if(h.y>AR.y+AR.h+40||outAR(h,200))h.life=0;},draw:(g2,h)=>gStar(g2,h.x,h.y,19,'#ffe566',rot)});}}
function gShell(f){const S=ST.gerson;let en=eN(f);if(!en)return;const getE=()=>{if(en&&!en.dead&&!en.hid)return en;en=eN(f);return en;};
 const shl={vx:0,vy:0,go:0,tr:0,rot:0};
 const sh0=addH({k:'gshell',src:f,x:f.x,y:f.y,r:25,dmg:S.sbDmg,life:60,o:{snd:1},upd:(h,dt)=>{if(!shl.go)return;h.x+=shl.vx*dt;h.y+=shl.vy*dt;shl.rot+=dt*14;shl.tr-=dt;if(shl.tr<=0){shl.tr=.04;gTrail(f,h.x,h.y);}},
  hit:h=>{burst(h.x,h.y,8,['#3fae4a','#fff'],300,4,0,.4);},draw:(g2,h)=>{if(h.life>0)gShellDraw(g2,h.x,h.y,25,'#3fae4a',shl.rot);}});
 const R2=260;let k=0;
 const fly=(tx,ty,tt)=>{shl.vx=(tx-sh0.x)/tt;shl.vy=(ty-sh0.y)/tt;shl.go=1;sh0.grp=new Set();};
 const leg=()=>{if(!gOk(f)){sh0.life=0;return;}const e=getE();if(!e){sh0.life=0;gShow(f);return;}
  if(k<S.sbN){const dx=e.x-sh0.x,dy=e.y-sh0.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,j=(rnd()-.5)*.5,c=Math.cos(j),s2=Math.sin(j),vx=ux*c-uy*s2,vy=ux*s2+uy*c;
   let ex=cl(e.x+vx*R2,AR.x+40,AR.x+AR.w-40),ey=cl(e.y+vy*R2,AR.y+40,AR.y+AR.h-40);const tt=Math.max(.3,Math.hypot(ex-sh0.x,ey-sh0.y)/S.sbSp);
   gSw(f);fly(ex,ey,tt);gHide(f,tt+.4);k++;
   schedF(f,tt-.15,()=>{if(!gOk(f))return;const dd=Math.hypot(ex-sh0.x,ey-sh0.y)||1;gShow(f,ex+vx*50,ey+vy*50);f.fs=-(vx>=0?1:-1)||1;});
   schedF(f,tt+.02,()=>{sh0.x=ex;sh0.y=ey;shl.go=0;leg();});}
  else{const ux=cl(e.x,AR.x+40,AR.x+AR.w-40),uy=Math.max(AR.y+70,e.y-330),tt=Math.max(.3,Math.hypot(ux-sh0.x,uy-sh0.y)/S.sbSp);gSw(f);fly(ux,uy,tt);gHide(f,tt+.8);
   schedF(f,tt-.12,()=>{if(!gOk(f))return;gShow(f,ux-60,uy-35);f.fs=1;});
   schedF(f,tt+.02,()=>{sh0.x=ux;sh0.y=uy;shl.go=0;if(!gOk(f)){sh0.life=0;return;}gSw(f);const e2=getE();const gx=e2?e2.x:ux,gy=e2?e2.y:uy+300,tt2=Math.max(.2,Math.hypot(gx-sh0.x,gy-sh0.y)/1250);fly(gx,gy,tt2);
    schedF(f,tt2,()=>{sh0.life=0;shl.go=0;ring(gx,gy,130,'#fff',.4);ring(gx,gy,80,'#3fae4a',.35);sh(14);E.thud&&(E.so='gerson',E.thud(1));burst(gx,gy,24,['#3fae4a','#fff','#ffe566'],520,5,0,.6);
     blast(f,gx,gy,95,S.sbSlDmg,{noifr:1,snd:1});gStarFall(f,gx,gy,S.sbStars);});});}};
 schedF(f,.35,()=>{gSw(f);sh0.x=f.x+(f.fs||1)*f.r;sh0.y=f.y;leg();});}
/* hammers and the axe */
function gHamProj(f,x,y,vx,vy,big,dm){const sc=big?.62:.34;let rot=0;addH({k:'ghamp',src:f,x,y,r:big?20:11,dmg:dm,life:6,die:1,o:{snd:1},upd:(h,dt)=>{vy+=780*dt;h.x+=vx*dt;h.y+=vy*dt;rot+=dt*(vx>=0?9:-9);if(h.y>AR.y+AR.h+80||outAR(h,200))h.life=0;},hit:h=>burst(h.x,h.y,8,['#c9c9d6','#fff'],260,4,0,.4),
 draw:(g2,h)=>{g.save();g.translate(h.x,h.y);g.rotate(rot);gHam(0,40*sc,0,sc,1);g.restore();}});}
function gAxe(f){const S=ST.gerson,e=eN(f),hx=e?cl(e.x,AR.x+90,AR.x+AR.w-90):AR.x+AR.w/2,hy=AR.y+AR.h*.27,t0=T(),fx=f.x,fy=f.y;let rot=0;gSw(f);flt('GIANT AXE','#ffe566',{x:f.x,y:f.y,r:f.r});
 const TT=.45,HG=S.axHang,bot=AR.y+AR.h-30;let landed=0;
 addH({k:'gaxe',src:f,x:fx,y:fy,r:0,dmg:S.axDmg,life:TT+HG+3,o:{snd:1},upd:(h,dt)=>{const a=T()-t0;if(a<TT){const k=a/TT;h.x=fx+(hx-fx)*k;h.y=fy+(hy-fy)*k-Math.sin(k*3.14)*60;rot+=dt*14;}
   else if(a<TT+HG){h.x=hx;h.y=hy;rot+=dt*2.2;}
   else if(!landed){h.r=48;h.y+=1500*dt;rot+=dt*5;if(h.y>=bot){h.y=bot;landed=1;h.r=0;ring(h.x,bot,360,'#fff',.55);ring(h.x,bot,200,'#ffe566',.45);sh(16);E.thud&&(E.so='gerson',E.thud(1));burst(h.x,bot,26,['#fff','#c9c9d6'],600,5,0,.6);h.t2=T();h.life=.5;}}},
  draw:(g2,h)=>{g.save();g.translate(h.x,h.y);g.rotate(rot);gHam(0,50,0,1.15,1,'#34343e');g.restore();}});}
function gBro(f){const S=ST.gerson,W=AR.w,Hh=AR.h,gr=780;
 const cx=AR.x+AR.w/2,e0=eN(f),left=e0?e0.x>cx:f.x<cx;   /* dash to the bottom corner on the side away from the enemy */
 const bx=left?AR.x+f.r+14:AR.x+AR.w-f.r-14,by=AR.y+AR.h-f.r-10,sg=bx<cx?1:-1;gDash(f,bx,by,.25);f.fs=sg;
 const toss=(big,dm)=>{if(!gOk(f))return;gSw(f);const e=eN(f);const apex=Hh*(.4+rnd()*.55),vy=-Math.sqrt(2*gr*apex),T2=2*Math.abs(vy)/gr,reach=W*(.25+rnd()*.75);let dir=sg;if(e&&rnd()<.3)dir=e.x>=f.x?1:-1;
  gHamProj(f,f.x,f.y-f.r,dir*reach/T2,vy,big,dm);};
 const t0=.45,t1=t0+S.hbN*S.hbInt+.1,t2=t1+S.hbBigN*S.hbBigInt+.3;
 for(let i=0;i<S.hbN;i++)schedF(f,t0+i*S.hbInt,()=>toss(0,S.hbDmg));for(let i=0;i<S.hbBigN;i++)schedF(f,t1+i*S.hbBigInt,()=>toss(1,S.hbBigDmg));schedF(f,t2,()=>{if(gOk(f))gAxe(f);});}
function gScatter(f){const S=ST.gerson;gSw(f);
 for(let i=0;i<S.ssN;i++)schedF(f,.2+i*.09,()=>{if(!gOk(f))return;const e=eN(f);let a=rnd()*6.283;if(e&&rnd()<.6)a=Math.atan2(e.y-f.y,e.x-f.x)+(rnd()-.5)*1.3;const col=GSC[i%GSC.length];let vx=Math.cos(a)*S.ssSp,vy=Math.sin(a)*S.ssSp,b=0,pc=1,rot=0;gSw(f);
  addH({k:'gscat',src:f,x:f.x+Math.cos(a)*f.r,y:f.y+Math.sin(a)*f.r,r:21,dmg:S.ssDmg,life:9,o:{snd:1},upd:(h,dt)=>{h.x+=vx*dt;h.y+=vy*dt;rot+=dt*12;let w=0;const m=21;if(h.x<AR.x+m){h.x=AR.x+m;vx=Math.abs(vx);w=1;}else if(h.x>AR.x+AR.w-m){h.x=AR.x+AR.w-m;vx=-Math.abs(vx);w=1;}if(h.y<AR.y+m){h.y=AR.y+m;vy=Math.abs(vy);w=1;}else if(h.y>AR.y+AR.h-m){h.y=AR.y+AR.h-m;vy=-Math.abs(vy);w=1;}
   if(w){h.grp=new Set();if(++b>S.ssB){h.life=0;burst(h.x,h.y,10,[col,'#fff'],300,4,0,.4);}}},
   hit:(h,e2)=>{burst(h.x,h.y,8,[col,'#fff'],280,4,0,.35);if(pc--<=0)h.life=0;},draw:(g2,h)=>gShellDraw(g2,h.x,h.y,21,col,rot)});});}
/* afterimage blitz */
function gGhost(f,gx,gy,tx,ty,tel,dm,R){const s=gx<tx?1:-1,t0=T();gx=cl(gx,AR.x+f.r,AR.x+AR.w-f.r);gy=cl(gy,AR.y+f.r,AR.y+AR.h-f.r);
 const dd=Math.hypot(tx-gx,ty-gy)||1,ux=(tx-gx)/dd,uy=(ty-gy)/dd,ex=tx+ux*30,ey=ty+uy*30,dx1=tx-ux*(f.r+34),dy1=ty-uy*(f.r+34);let fired=0,hit=0;
 const segD=(px,py)=>{const lx=ex-gx,ly=ey-gy,u=cl(((px-gx)*lx+(py-gy)*ly)/(lx*lx+ly*ly||1),0,1);return Math.hypot(px-(gx+lx*u),py-(gy+ly*u));};
 addH({k:'gghost',src:f,x:gx,y:gy,r:0,life:tel+.55,o:{},upd:(h,dt)=>{const a=T()-t0;if(a>=tel&&a<tel+.14){const k=(a-tel)/.14;h.x=gx+(dx1-gx)*k;h.y=gy+(dy1-gy)*k;}else if(a>=tel+.14){h.x=dx1;h.y=dy1;}
   if(!fired&&a>=tel+.14){fired=1;(E.so='gerson',whoosh());sh(5);E.thud&&(E.so='gerson',E.thud(0));burst(tx,ty,10,['#fff','#c9c9d6','#ff58d6'],360,4,0,.4);ring(tx,ty,46,'#fff',.25);
    for(const e of foes(f))if(!e.dead&&!e.hid&&segD(e.x,e.y)<R+e.r*.6)dmg(f,e,dm,{noifr:1,snd:1});}},
  draw:(g2,h)=>{const a=T()-t0;if(a<tel+.14){g.save();g.globalAlpha=.16+.3*Math.min(1,a/tel);g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=R*2;g.beginPath();g.moveTo(gx,gy);g.lineTo(ex,ey);g.stroke();g.restore();}
   const al=a<tel?Math.min(.75,a/.1*.75):Math.max(0,.75*(1-(a-tel-.14)/.4)),ha=a<tel?-1.3:(a<tel+.14?-1.3+2.3*((a-tel)/.14):1);gBody(h.x,h.y,f.r,s,al,ha,0);}});}
function gBlitz(f){const S=ST.gerson,tot=.25+S.hzN*S.hzInt+S.hzTel+.3;gHide(f,tot+.3);let lx=f.x,ly=f.y;
 for(let i=0;i<S.hzN;i++)schedF(f,.25+i*S.hzInt,()=>{const e=eN(f);if(!e)return;const sd=(rnd()*4)|0,gx=e.x+[0,1,0,-1][sd]*140,gy=e.y+[-1,0,1,0][sd]*140;lx=gx;ly=gy;gGhost(f,gx,gy,e.x,e.y,S.hzTel,S.hzDmg,S.hzR);});
 schedF(f,tot,()=>{if(gOk(f)){gShow(f,lx,ly);}});}
function gSBlitz(f){const S=ST.gerson,tot=.25+S.sxN*S.sxInt+S.sxTel+.3;gHide(f,tot+.3);let lx=f.x,ly=f.y;
 for(let i=0;i<S.sxN;i++)schedF(f,.25+i*S.sxInt,()=>{const e=eN(f);if(!e)return;const a=i*.62,rd=300-i*(170/S.sxN),gx=e.x+Math.cos(a)*rd,gy=e.y+Math.sin(a)*rd;lx=gx;ly=gy;gGhost(f,gx,gy,e.x,e.y,S.sxTel,S.sxDmg,S.hzR*.9);});
 schedF(f,tot,()=>{if(gOk(f)){gShow(f,lx,ly);}});}
Object.assign(IMPL.gerson,{arrow:[gArrowRain,s=>s.arDur+1.2],shell:[gShell,s=>s.sbN*1.05+3.8],eight:[gEightRain,s=>s.erDur+1.2],bro:[gBro,s=>.45+s.hbN*s.hbInt+.1+s.hbBigN*s.hbBigInt+.3+s.axHang+1.6],scatter:[gScatter,s=>s.ssN*.09+1.8],spiral:[gSpiralRain,s=>s.srSteps*s.srInt+1.6],blitz:[gBlitz,s=>.25+s.hzN*s.hzInt+s.hzTel+.7],creep:[gCreepRain,s=>s.crDur+1.2],sblitz:[gSBlitz,s=>.25+s.sxN*s.sxInt+s.sxTel+.7]});
/* ---------- Undyne (V35): spears of justice; rises as Undyne the Undying when her health runs out ---------- */
const UC='#7be3ff',UW='#e6fbff';
E.undyneLS=tg=>{tg.hp=Math.max(1,tg.mx*ST.undyne.udHeal);tg.last=1;tg.flash=0;ring(tg.x,tg.y,140,'#ffd84a',.5);burst(tg.x,tg.y,20,['#ffd84a','#fff'],300,5,0,.7);E.sh=Math.max(E.sh,8);E.parryStar(tg,'#ffd84a',true);};   /* phase change: the parry star, yellow and silent */
function uSpDraw(g2,x,y,ang,len,col,al){g2.save();g2.translate(x,y);g2.rotate(ang);g2.globalAlpha=al===undefined?1:al;g2.lineCap='round';g2.strokeStyle=col;g2.lineWidth=Math.max(3,len*.045);g2.beginPath();g2.moveTo(-len,0);g2.lineTo(-len*.12,0);g2.stroke();
 g2.fillStyle=UW;g2.strokeStyle=col;g2.lineWidth=2;g2.beginPath();g2.moveTo(len*.1,0);g2.lineTo(-len*.16,-len*.085);g2.lineTo(-len*.08,0);g2.lineTo(-len*.16,len*.085);g2.closePath();g2.fill();g2.stroke();g2.restore();}
function uSpear(f,x,y,ang,sp,dm,o){o=o||{};if(H.length>800)return;const ux=Math.cos(ang),uy=Math.sin(ang),len=o.len||58,t0=T(),R=o.r||13;
 addH({k:'uspear',src:f,x,y,r:R,dmg:dm,life:o.life||7,die:o.pierce?0:1,o:{snd:1},upd:(h,dt)=>{h.x+=ux*sp*dt;h.y+=uy*sp*dt;if(outAR(h,200))h.life=0;if(o.trail&&T()>(h.nr||0)){h.nr=T()+.055;ring(h.x,h.y,o.trail,UC,.35);}},hit:h=>burst(h.x,h.y,6,[UC,'#fff'],240,4,0,.3),
  draw:(g2,h)=>uSpDraw(g2,h.x,h.y,ang,len,UC,Math.min(1,(T()-t0)/.12))});}
L.undyne=f=>{const lp=.5+.5*Math.sin(T()*12),a=aim(f);
 g.save();g.strokeStyle='#c53030';g.lineWidth=Math.max(4,f.r*.2);g.lineCap='round';g.beginPath();g.moveTo(f.x-Math.cos(a)*f.r*.7,f.y-Math.sin(a)*f.r*.7-f.r*.2);g.quadraticCurveTo(f.x-Math.cos(a)*f.r*1.5,f.y-f.r*1.1,f.x-Math.cos(a)*f.r*2.1+Math.sin(T()*5)*5,f.y+f.r*.3);g.stroke();g.restore();   /* ponytail */
 if(T()<f.soul)heart(f);else{g.save();g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fillStyle=T()<f.flash?'#fff':(f.last?'#3f4245':'#3182ce');g.fill();g.lineWidth=f.last?5+3*lp:4;g.strokeStyle=f.last?'rgb('+(170+85*lp|0)+','+(20+30*lp|0)+',20)':'#c53030';g.stroke();g.restore();}
 const k=f.sw&&T()-f.sw.t0<.25?1-(T()-f.sw.t0)/.25:0;{const sd=a+1.5708,fw=f.r*.55-k*14;uSpDraw(g,f.x+Math.cos(sd)*f.r*.98+Math.cos(a)*fw,f.y+Math.sin(sd)*f.r*.98+Math.sin(a)*fw,a,76*f.r/38,UC);}   /* held at her side, like Frieren's staff */
 hpt(f,'#fff','#000');};
IMPL.undyne={};
const uThrow=(f,a)=>{f.sw={a,t0:T()};(E.so='gerson',whoosh());};
function uRain(f){const S=ST.undyne,cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,W=Math.max(AR.w,AR.h)*.55;(E.so='gerson',whoosh());
 for(let i=0;i<S.spN;i++)schedF(f,.35+i*S.spDur/S.spN,()=>{if(!gOk(f))return;const a=gDirs4[(rnd()*4)|0],ux=Math.cos(a),uy=Math.sin(a),px=-uy,py=ux;let off=(rnd()*2-1)*W;if(rnd()<.5){const e=eN(f);if(e)off=(e.x-cx)*px+(e.y-cy)*py+(rnd()-.5)*50;}
  let x=cx+px*off,y=cy+py*off,k=0;while(x>AR.x-30&&x<AR.x+AR.w+30&&y>AR.y-30&&y<AR.y+AR.h+30&&k++<300){x-=ux*20;y-=uy*20;}
  uSpear(f,x,y,a+(rnd()-.5)*.14,S.spSpL+rnd()*(S.spSpH-S.spSpL),S.spDmg);});}
function uVolley(f){const S=ST.undyne;for(let i=0;i<S.vlN;i++)schedF(f,.3+i*S.vlInt,()=>{if(!gOk(f))return;const e=eN(f);if(!e)return;const a=Math.atan2(e.y-f.y,e.x-f.x)+(rnd()-.5)*2*S.vlSpread;uThrow(f,a);uSpear(f,f.x+Math.cos(a)*f.r,f.y+Math.sin(a)*f.r,a,S.vlSp,S.vlDmg);});}
function uColumns(f){const S=ST.undyne,n=Math.round(f.last?S.clN2:S.clN);
 for(let w=0;w<S.clWaves;w++)schedF(f,.2+w*(S.clTel+S.clGap),()=>{if(!gOk(f))return;const e=eN(f);if(!e)return;const xs=[];for(let i=0;i<n;i++)xs.push(cl(e.x+(i-(n-1)/2)*S.clSpace+(rnd()-.5)*30,AR.x+20,AR.x+AR.w-20));const t0=T();(E.so='gerson',whoosh());
  addH({k:'ucoltel',src:f,x:AR.x,y:AR.y,r:0,life:S.clTel+.05,o:{},draw:()=>{const k=Math.min(1,(T()-t0)/S.clTel);g.save();g.globalAlpha=.12+.28*k*(.6+.4*Math.sin(T()*40));g.fillStyle=UC;for(const x of xs)g.fillRect(x-17,AR.y,34,AR.h);g.restore();}});
  schedF(f,S.clTel,()=>{if(!gOk(f))return;E.sh=Math.max(E.sh||0,3);for(const x of xs)uSpear(f,x,AR.y+AR.h+50,-1.5708,S.clSp,S.clDmg,{len:110,r:15});});});}
function uThrowBig(f){const S=ST.undyne,t0=T();let a=0;const e0=eN(f);if(!e0)return;a=Math.atan2(e0.y-f.y,e0.x-f.x);
 addH({k:'uthtel',src:f,x:f.x,y:f.y,r:0,life:S.thTel+.1,o:{},upd:()=>{const e=eN(f);if(e&&T()-t0<S.thTel*.7)a=Math.atan2(e.y-f.y,e.x-f.x);f.sw={a,t0:T()-.2};},draw:()=>{const k=Math.min(1,(T()-t0)/S.thTel);g.save();g.globalAlpha=.2+.4*k;g.strokeStyle=UC;g.lineWidth=4+8*k;g.lineCap='round';g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x+Math.cos(a)*1800,f.y+Math.sin(a)*1800);g.stroke();g.restore();}});
 schedF(f,S.thTel,()=>{if(!gOk(f))return;uThrow(f,a);sh(5);const bx=f.x+Math.cos(a)*f.r,by=f.y+Math.sin(a)*f.r;ring(bx,by,90,UC,.4);ring(bx,by,150,'#fff',.3);burst(bx,by,14,[UC,'#fff'],380,4,0,.4);uSpear(f,bx,by,a,S.thSp,S.thDmg,{pierce:1,len:190,r:22,life:3,trail:70});});}
function uRings(f){const S=ST.undyne;let t=.35,gap=S.rgInt;for(let r=0;r<S.rgRings;r++){schedF(f,t,()=>{const e=eN(f);if(!e||!gOk(f))return;(E.so='gerson',whoosh());const off=rnd()*6.283;for(let k=0;k<6;k++){const a=off+k*1.0472,x=e.x+Math.cos(a)*S.rgR,y=e.y+Math.sin(a)*S.rgR;uSpear(f,x,y,a+3.1416,S.rgSp,S.rgDmg,{life:4});}});t+=gap;gap*=S.rgShrink;}}
function uSpin(f){const S=ST.undyne;for(let r=0;r<2;r++)schedF(f,.35+r*.5,()=>{const e=eN(f);if(!e||!gOk(f))return;(E.so='gerson',whoosh());const cx=e.x,cy=e.y,dir=r?-1:1,off=rnd()*6.283,t0=T();
  for(let k=0;k<S.rtN;k++){const ph=off+k*6.2832/S.rtN;let ang=ph;
   addH({k:'uspin',src:f,x:cx+Math.cos(ph)*S.rtR0,y:cy+Math.sin(ph)*S.rtR0,r:13,dmg:S.rtDmg,life:S.rtDur+.1,die:1,o:{snd:1},upd:(h)=>{const a=T()-t0,q=Math.min(1,a/S.rtDur);ang=ph+dir*S.rtW*a;const rd=S.rtR0*(1-q);h.x=cx+Math.cos(ang)*rd;h.y=cy+Math.sin(ang)*rd;if(q>=1)h.life=0;},hit:h=>burst(h.x,h.y,6,[UC,'#fff'],240,4,0,.3),
    draw:(g2,h)=>uSpDraw(g2,h.x,h.y,Math.atan2(cy-h.y,cx-h.x),58,UC,Math.min(1,(T()-t0)/.2))});}});}
function uBarrage(f){const S=ST.undyne;for(let i=0;i<S.bgN;i++)schedF(f,.3+i*S.bgInt,()=>{const e=eN(f);if(!e||!gOk(f))return;const sd=(rnd()*4)|0,x=sd===0?AR.x-30:sd===1?AR.x+AR.w+30:AR.x+rnd()*AR.w,y=sd===2?AR.y-30:sd===3?AR.y+AR.h+30:AR.y+rnd()*AR.h,a=Math.atan2(e.y-y,e.x-x)+(rnd()-.5)*.1;uSpear(f,x,y,a,S.bgSp,S.bgDmg);});}
Object.assign(IMPL.undyne,{rain:[uRain,s=>s.spDur+1.4],volley:[uVolley,s=>.3+s.vlN*s.vlInt+1],columns:[uColumns,s=>.2+s.clWaves*(s.clTel+s.clGap)+1.1],throw:[uThrowBig,s=>s.thTel+1.5],rings:[uRings,s=>{let t=.35,g=s.rgInt;for(let i=0;i<s.rgRings;i++){t+=g;g*=s.rgShrink;}return t+2.2;}],rrings:[uSpin,s=>.85+s.rtDur+1],barrage:[uBarrage,s=>.3+s.bgN*s.bgInt+1.6]});
/* ---------- Zenith Martlet (V36): armoured bird; the plating shatters when her health runs out ---------- */
const ZB='#41BBFF',ZD='#060F34',ZD2='#001154',ZW='#e8f6ff',ZY='#ffd84a';
E.zmBreak=tg=>{tg.hp=Math.max(1,tg.mx*ST.zmart.brHeal);tg.brk=1;tg.rage=1;tg.flash=0;tg.qi=0;tg.gen++;tg.frz=Math.max(tg.frz||0,T()+1);tg.next=T()+1.2;tg.brT=T();
 ring(tg.x,tg.y,170,ZB,.55);ring(tg.x,tg.y,100,'#fff',.35);burst(tg.x,tg.y,34,['#9aa9bd','#cfd8e6',ZB,'#fff'],460,6,0,.9);sh(10);(E.so='gerson',whoosh());
 for(let i=0;i<10;i++){const a=i*.6283+rnd()*.3;fx({k:'zplate',dur:1.1,x:tg.x,y:tg.y,draw:(g2,k,al)=>{g2.save();g2.globalAlpha=al;g2.translate(tg.x+Math.cos(a)*(30+k*230),tg.y+Math.sin(a)*(30+k*230)+k*k*140);g2.rotate(a+k*9);g2.fillStyle='#aab6c8';g2.strokeStyle='#5a6678';g2.lineWidth=2;g2.fillRect(-9,-5,18,10);g2.strokeRect(-9,-5,18,10);g2.restore();}});}};
function zFeather(g2,x,y,ang,len,col,al){g2.save();g2.translate(x,y);g2.rotate(ang);g2.globalAlpha=al===undefined?1:al;g2.fillStyle=col;g2.strokeStyle=ZB;g2.lineWidth=1.5;g2.beginPath();g2.moveTo(len*.6,0);g2.quadraticCurveTo(len*.1,-len*.2,-len*.5,-len*.05);g2.lineTo(-len*.7,0);g2.lineTo(-len*.5,len*.05);g2.quadraticCurveTo(len*.1,len*.2,len*.6,0);g2.fill();g2.stroke();g2.strokeStyle='#7fa6d8';g2.beginPath();g2.moveTo(-len*.7,0);g2.lineTo(len*.5,0);g2.stroke();g2.restore();}
function zWing(g2,x,y,s,flap,col,dir){g2.save();g2.translate(x,y);g2.scale(s*(dir||1),s);g2.fillStyle=col;g2.strokeStyle=ZB;g2.lineWidth=2;for(let i=0;i<5;i++){g2.save();g2.rotate(-.2-i*.28+flap*.18*(i+1)/5);g2.beginPath();g2.moveTo(0,0);g2.quadraticCurveTo(26,-9,64-i*5,-3);g2.quadraticCurveTo(26,8,0,5);g2.fill();g2.stroke();g2.restore();}g2.restore();}
L.zmart=f=>{const brk=!!f.brk,lp=.5+.5*Math.sin(T()*10),r=f.r;
 if(T()<f.soul)heart(f);else{g.save();const gr=g.createRadialGradient(f.x-r*.25,f.y-r*.25,r*.1,f.x,f.y,r);gr.addColorStop(0,ZD);gr.addColorStop(.6,ZD);gr.addColorStop(1,ZD2);g.beginPath();g.arc(f.x,f.y,r,0,7);g.fillStyle=T()<f.flash?'#fff':gr;g.fill();g.lineWidth=brk?4+2*lp:4;g.strokeStyle=ZB;if(brk){g.shadowColor=ZB;g.shadowBlur=10+8*lp;}g.stroke();g.restore();
  if(!brk){g.save();g.lineCap='round';g.strokeStyle='#9aa9bd';g.lineWidth=Math.max(4,r*.2);for(const[s0,s1]of[[-2.6,-1.7],[-1.45,-.55],[-.3,.6],[.85,1.75],[2.0,2.9]]){g.beginPath();g.arc(f.x,f.y,r*.92,s0,s1);g.stroke();}g.strokeStyle='#e3eaf5';g.lineWidth=Math.max(1.5,r*.05);for(const[s0,s1]of[[-2.6,-1.7],[-1.45,-.55],[-.3,.6],[.85,1.75],[2.0,2.9]]){g.beginPath();g.arc(f.x,f.y,r*.96,s0,s1);g.stroke();}g.fillStyle='#e3eaf5';for(let i=0;i<10;i++){const q=i*.6283;g.beginPath();g.arc(f.x+Math.cos(q)*r*.92,f.y+Math.sin(q)*r*.92,1.8,0,7);g.fill();}g.restore();}}
 hpt(f,'#fff','#000');};
IMPL.zmart={};
const zFe=(f,x,y,ang,sp,dm,o)=>{o=o||{};if(H.length>900)return;const ux=Math.cos(ang),uy=Math.sin(ang),t0=T(),len=o.len||34;
 return addH({k:'zfe',src:f,x,y,r:o.r||10,dmg:dm,life:o.life||5,die:1,o:{snd:1},upd:(h,dt)=>{h.x+=ux*sp*dt;h.y+=uy*sp*dt;if(outAR(h,160))h.life=0;if(o.upd)o.upd(h,dt);},hit:h=>{burst(h.x,h.y,5,[ZB,'#fff'],200,3,0,.3);if(o.pop)o.pop(h);},draw:(g2,h)=>zFeather(g2,h.x,h.y,ang,len,o.col||ZW,Math.min(1,(T()-t0)/.1))});};
const zCone=(f,x,y,ang,n,spread,sp,dm,col)=>{for(let i=0;i<n;i++){const a=ang+(n>1?(i/(n-1)-.5)*spread:0);zFe(f,x,y,a,sp,dm,{col});}};
const zRingF=(f,x,y,n,off,sp,dm,col)=>{for(let i=0;i<n;i++)zFe(f,x,y,off+i*6.2832/n,sp,dm,{col});};
const zSeg=(f,x1,y1,x2,y2,w,dm,dur)=>{const grp=new Set(),t0=T();return addH({k:'zseg',src:f,x:x1,y:y1,r:0,life:dur,o:{},upd:()=>{for(const o of foes(f))if(!grp.has(o)&&segd(o.x,o.y,x1,y1,x2,y2)<w+o.r*.6){grp.add(o);dmg(f,o,dm,{snd:1});burst(o.x,o.y,8,[ZB,'#fff'],260,4,0,.4);}},
 draw:g2=>{const k=(T()-t0)/dur;g2.save();g2.globalAlpha=Math.max(0,1-k);g2.lineCap='round';g2.strokeStyle=ZB;g2.lineWidth=w*2*(1-k*.5);g2.beginPath();g2.moveTo(x1,y1);g2.lineTo(x2,y2);g2.stroke();g2.strokeStyle='#fff';g2.lineWidth=w*.6;g2.stroke();g2.restore();}});};
/* talon: three parallel claw marks across (cx,cy) at angle a; warning then slash */
function zTalon(f,cx,cy,a,tel,dm,len){len=len||330;const t0=T(),ux=Math.cos(a),uy=Math.sin(a),px=-uy,py=ux;
 addH({k:'ztel',src:f,x:cx,y:cy,r:0,life:tel+.05,o:{},draw:g2=>{const k=Math.min(1,(T()-t0)/tel);g2.save();g2.globalAlpha=.15+.4*k*(.6+.4*Math.sin(T()*38));g2.strokeStyle=ZB;g2.lineWidth=5;g2.lineCap='round';for(let i=-1;i<=1;i++){g2.beginPath();g2.moveTo(cx+px*i*34-ux*len/2,cy+py*i*34-uy*len/2);g2.lineTo(cx+px*i*34+ux*len/2,cy+py*i*34+uy*len/2);g2.stroke();}
  g2.fillStyle=ZB;g2.globalAlpha=.7;for(let i=-1;i<=1;i++){g2.beginPath();g2.moveTo(cx+px*i*34-ux*(len/2+26),cy+py*i*34-uy*(len/2+26));g2.lineTo(cx+px*i*34-ux*len/2+px*9,cy+py*i*34-uy*len/2+py*9);g2.lineTo(cx+px*i*34-ux*len/2-px*9,cy+py*i*34-uy*len/2-py*9);g2.fill();}g2.restore();}});
 schedF(f,tel,()=>{if(!gOk(f))return;(E.so='gerson',whoosh());sh(3);for(let i=-1;i<=1;i++)zSeg(f,cx+px*i*34-ux*len/2,cy+py*i*34-uy*len/2,cx+px*i*34+ux*len/2,cy+py*i*34+uy*len/2,12,dm,.3);});}
function zSplit(f){const S=ST.zmart;(E.so='gerson',whoosh());for(let i=0;i<S.sN;i++)schedF(f,.3+i*.5,()=>{const e=eN(f);if(!e||!gOk(f))return;const pa=rnd()*6.2832,px=cl(e.x+Math.cos(pa)*150,AR.x+30,AR.x+AR.w-30),py=cl(e.y+Math.sin(pa)*150,AR.y+30,AR.y+AR.h-30),sx=f.x,sy=f.y,d=Math.hypot(px-f.x,py-f.y),sp=560,tm=d/sp,circ=i%2===1,a0=Math.atan2(py-f.y,px-f.x),t0=T();
  addH({k:'zseed',src:f,x:f.x,y:f.y,r:10,dmg:S.sDmg,life:tm+.2,die:1,o:{snd:1},upd:h=>{const k=Math.min(1,(T()-t0)/tm);h.x=sx+(px-sx)*k;h.y=sy+(py-sy)*k;if(k>=1&&!h.pp){h.pp=1;h.life=0;const e2=eN(f)||e;const aa=Math.atan2(e2.y-h.y,e2.x-h.x);ring(h.x,h.y,60,ZB,.3);if(circ)zRingF(f,h.x,h.y,S.sK+4,aa,S.sSp*.8,S.sDmg,ZW);else zCone(f,h.x,h.y,aa,S.sK,S.sSpread,S.sSp,S.sDmg,ZW);}},draw:(g2,h)=>zFeather(g2,h.x,h.y,a0,44,ZY)});
  });}
function zTalons(f){const S=ST.zmart;for(let i=0;i<S.tN;i++)schedF(f,.3+i*.55,()=>{const e=eN(f);if(!e||!gOk(f))return;const side=i%2?1:-1,cx=e.x+side*70,cy=e.y,a=-1.1*side+(rnd()-.5)*.3+(side>0?3.14:0);zTalon(f,cx,cy,a,S.tTel,S.tDmg);});}
function zCircle(f){const S=ST.zmart,cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,R=Math.min(AR.w,AR.h)*.32;(E.so='gerson',whoosh());let n=0;
 for(let ring_=0;ring_<2;ring_++)for(let i=0;i<S.cN;i++){const ph=i*6.2832/S.cN+ring_*.31,rr=R*(ring_?1.35:.85),dir=ring_?-1:1,t0=T(),idx=n++;let go=0,vx=0,vy=0,ang=0,tx=0,ty=0;
  addH({k:'zcirc',src:f,x:cx+Math.cos(ph)*rr,y:cy+Math.sin(ph)*rr,r:0,dmg:0,life:S.cOrb+idx*.08+4,die:0,o:{snd:1},upd:(h,dt)=>{const q=T()-t0;if(!go){const a=ph+dir*q*1.6;h.x=cx+Math.cos(a)*rr;h.y=cy+Math.sin(a)*rr;ang=a+dir*1.5708;if(q>S.cOrb+idx*.08&&gOk(f)){const e=eN(f);if(!e){h.life=0;return;}go=1;h.r=13;h.dmg=S.cDmg;tx=e.x;ty=e.y;ang=Math.atan2(ty-h.y,tx-h.x);vx=Math.cos(ang)*S.cSp;vy=Math.sin(ang)*S.cSp;(E.so='gerson',whoosh());}}else{h.x+=vx*dt;h.y+=vy*dt;if(Math.hypot(tx-h.x,ty-h.y)<18||outAR(h,60))h.pop();}},
   hit:h=>h.pop(),draw:(g2,h)=>zFeather(g2,h.x,h.y,ang,40,ZY)});
  const hh=H[H.length-1];hh.pop=()=>{if(hh.pp)return;hh.pp=1;hh.life=0;const e=eN(f);const aa=e?Math.atan2(e.y-hh.y,e.x-hh.x):ang;ring(hh.x,hh.y,50,ZY,.25);zCone(f,hh.x,hh.y,aa,S.cK,.7,S.sSp,S.sDmg,ZW);};}}
function zBand(f,x0,x1,tel,dm){const t0=T(),y0=AR.y,y1=AR.y+AR.h;
 addH({k:'zband',src:f,x:x0,y:y0,r:0,life:tel+.05,o:{},draw:g2=>{const k=Math.min(1,(T()-t0)/tel);g2.save();g2.globalAlpha=.1+.25*k*(.6+.4*Math.sin(T()*36));g2.fillStyle=ZB;g2.fillRect(x0,y0,x1-x0,y1-y0);g2.restore();}});
 schedF(f,tel,()=>{if(!gOk(f))return;sh(7);(E.so='gerson',whoosh());const grp=new Set(),t1=T();for(let i=0;i<3;i++){const xx=x0+(x1-x0)*(i+.5)/3;fx({k:'zrake',dur:.35,x:xx,y:y0,draw:(g2,k,al)=>{g2.save();g2.globalAlpha=al;g2.strokeStyle='#fff';g2.lineWidth=14*al;g2.lineCap='round';g2.beginPath();g2.moveTo(xx-30,y0);g2.lineTo(xx+30,y1);g2.stroke();g2.strokeStyle=ZB;g2.lineWidth=6;g2.stroke();g2.restore();}});}
  addH({k:'zbhit',src:f,x:x0,y:y0,r:0,life:.3,o:{},upd:()=>{for(const o of foes(f))if(!grp.has(o)&&o.x>x0-o.r&&o.x<x1+o.r){grp.add(o);dmg(f,o,dm,{snd:1});}}});});}
function zBlast(f){const S=ST.zmart;let t=.3;for(let i=0;i<4;i++){schedF(f,t,()=>{const e=eN(f);if(!e||!gOk(f))return;const a=Math.atan2(e.y-f.y,e.x-f.x);(E.so='gerson',whoosh());if(i%2)zRingF(f,f.x,f.y,12,rnd()*6,S.sSp*.8,S.sDmg,ZW);else zCone(f,f.x,f.y,a,S.sK+2,S.sSpread*.8,S.sSp*1.1,S.sDmg,ZW);});t+=.45;}
 const mid=AR.x+AR.w/2;schedF(f,t+.3,()=>zBand(f,AR.x,mid,S.bTel,S.bDmg));schedF(f,t+.3+S.bTel+.55,()=>zBand(f,mid,AR.x+AR.w,S.bTel,S.bDmg));}
function zBoom(f,x,y,rd,dm){const grp=new Set(),R=rd*3.2;ring(x,y,R,ZB,.35);ring(x,y,R*.6,'#fff',.25);burst(x,y,14,[ZB,'#fff','#7fb4ff'],340,4,0,.5);sh(4);(E.so='gerson',thud());
 addH({k:'zboom',src:f,x,y,r:R,dmg:dm,life:.18,grp,die:0,o:{snd:1},draw:(g2,h)=>{const k=Math.min(1,(T()-h.t0)/.18);g2.save();g2.globalAlpha=.5*(1-k);g2.fillStyle=ZB;g2.beginPath();g2.arc(x,y,R*(.5+.5*k),0,7);g2.fill();g2.restore();}});}
function zMeteor(f,x,y,ang,sp,dm,rd,split){const ux=Math.cos(ang),uy=Math.sin(ang),t0=T();let sp2=0;
 addH({k:'zmet',src:f,x,y,r:rd,dmg:dm*.3,life:6,die:1,o:{snd:1},upd:(h,dt)=>{h.x+=ux*sp*dt;h.y+=uy*sp*dt;if(T()-t0>.5&&outAR(h,0)){h.life=0;if(h.x>AR.x-80&&h.x<AR.x+AR.w+80&&h.y>AR.y-80&&h.y<AR.y+AR.h+80)zBoom(f,cl(h.x,AR.x,AR.x+AR.w),cl(h.y,AR.y,AR.y+AR.h),rd,dm);return;}if(outAR(h,200))h.life=0;if(split&&!sp2&&h.y>AR.y+AR.h*.4){sp2=1;h.life=0;ring(h.x,h.y,60,ZB,.3);for(const s of[-1,1])zMeteor(f,h.x,h.y,ang+s*.45,sp*.9,dm*.7,rd*.65,0);}},hit:h=>{zBoom(f,h.x,h.y,rd,dm);},
  draw:(g2,h)=>{g2.save();g2.translate(h.x,h.y);const tl=rd*4;const gr=g2.createLinearGradient(0,0,-ux*tl,-uy*tl);gr.addColorStop(0,'rgba(65,187,255,.7)');gr.addColorStop(1,'rgba(65,187,255,0)');g2.strokeStyle=gr;g2.lineWidth=rd*1.6;g2.lineCap='round';g2.beginPath();g2.moveTo(0,0);g2.lineTo(-ux*tl,-uy*tl);g2.stroke();g2.fillStyle='#1a2c6e';g2.strokeStyle=ZB;g2.lineWidth=3;g2.beginPath();g2.arc(0,0,rd,0,7);g2.fill();g2.stroke();g2.fillStyle='#7fb4ff';g2.beginPath();g2.arc(-rd*.25,-rd*.25,rd*.3,0,7);g2.fill();g2.restore();}});}
function zMeteors(f){const S=ST.zmart;(E.so='gerson',whoosh());for(let i=0;i<S.mN;i++)schedF(f,.3+i*.5,()=>{if(!gOk(f))return;const e=eN(f),side=i%2?1:-1,sp=S.mSpL+(S.mSpH-S.mSpL)*((i*.37+rnd()*.3)%1),tx=e?e.x+(rnd()-.5)*160:AR.x+AR.w/2,x0=side<0?AR.x-60:AR.x+AR.w+60,y0=AR.y-60,a=Math.atan2(AR.y+AR.h*.7-y0,tx-x0);zMeteor(f,x0,y0,a,sp,S.mDmg,24,!!f.brk);});}
function zTornado(f){const S=ST.zmart;(E.so='gerson',whoosh());const t0=T();let dir=1;
 addH({k:'zwind',src:f,x:AR.x,y:AR.y,r:0,life:S.tpDur+.2,o:{},upd:(h,dt)=>{const q=T()-t0;dir=Math.sin(q*2.4)>=0?1:-1;for(const o of foes(f)){o.vx=(o.vx||0)+dir*S.tpWind*dt;}},
  draw:g2=>{const q=T()-t0;g2.save();g2.globalAlpha=.25;g2.strokeStyle=ZB;g2.lineWidth=3;g2.lineCap='round';for(let i=0;i<9;i++){const y=AR.y+((i*97+q*320)%AR.h),x=AR.x+((i*181+dir*q*600)%AR.w+AR.w)%AR.w;g2.beginPath();g2.moveTo(x,y);g2.quadraticCurveTo(x+dir*30,y-10,x+dir*70,y);g2.stroke();}g2.restore();}});
 for(let i=0;i<S.tpN;i++)schedF(f,.3+i*S.tpDur/S.tpN,()=>{if(!gOk(f))return;const x=AR.x+rnd()*AR.w,a=1.5708+(rnd()-.5)*.25;zFe(f,x,AR.y-30,a,S.tpSp*(.8+rnd()*.4),S.tpDmg,{col:rnd()<.5?ZW:ZY,len:rnd()<.3?60:34,r:rnd()<.3?14:10});});}
function zDive(f){const S=ST.zmart,e0=eN(f);if(!e0)return;const t0=T();let a=Math.atan2(e0.y-f.y,e0.x-f.x);f.frz=Math.max(f.frz,T()+S.dTel+1.2);
 addH({k:'zdtel',src:f,x:f.x,y:f.y,r:0,life:S.dTel+.1,o:{},upd:()=>{const e=eN(f);if(e&&T()-t0<S.dTel*.7)a=Math.atan2(e.y-f.y,e.x-f.x);f.sw={a,t0:T()};f.vx=f.vy=0;},draw:()=>{const k=Math.min(1,(T()-t0)/S.dTel);g.save();g.globalAlpha=.15+.35*k;g.strokeStyle=ZB;g.lineWidth=f.r*2*(.4+.6*k);g.lineCap='round';g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x+Math.cos(a)*1800,f.y+Math.sin(a)*1800);g.stroke();g.restore();}});
 schedF(f,S.dTel,()=>{if(!gOk(f))return;sh(5);(E.so='gerson',whoosh());const x0=f.x,y0=f.y,L1=1200,grp=new Set();let s3=0,tr=0;
  addH({k:'zdash',src:f,x:x0,y:y0,r:0,life:L1/S.dSp+.5,o:{},upd:(h,dt)=>{f.frz=Math.max(f.frz,T()+.15);s3=Math.min(L1,s3+S.dSp*dt);const nx=x0+Math.cos(a)*s3,ny=y0+Math.sin(a)*s3,q=E.fit(nx,ny,f.r);f.x=q[0];f.y=q[1];f.vx=f.vy=0;if(q[0]!==nx||q[1]!==ny)s3=L1;
    for(const o of foes(f))if(!grp.has(o)&&Math.hypot(o.x-f.x,o.y-f.y)<f.r*1.3+o.r){grp.add(o);dmg(f,o,S.dDmg,{snd:1});}
    if(T()>tr){tr=T()+.04;ring(f.x,f.y,f.r*1.2,ZB,.3);}if(s3>=L1)h.life=0;}});});}
function zSpiral(f){const S=ST.zmart;let t=.3;for(let r=0;r<S.spRings;r++){schedF(f,t,()=>{const e=eN(f);if(!e||!gOk(f))return;(E.so='gerson',whoosh());const off=rnd()*6.283,R=330,cx=e.x,cy=e.y;for(let k=0;k<3;k++){const a0=off+k*2.0944,t1=T();
    zFe(f,cx+Math.cos(a0)*R,cy+Math.sin(a0)*R,a0+3.14,0,S.spDmg,{life:3.2,upd:h=>{const q=(T()-t1)*1.4,rd=R*(1-q/1.7),ang=a0+q*1.6;h.x=cx+Math.cos(ang)*Math.max(0,rd);h.y=cy+Math.sin(ang)*Math.max(0,rd);if(q>1.7)h.life=0;}});}});t+=S.spInt;
  if(r%2===1)schedF(f,t-.1,()=>{const e=eN(f);if(!e||!gOk(f))return;zTalon(f,e.x+(rnd()-.5)*80,e.y,rnd()*3.14,.6,S.tDmg);});}
 schedF(f,t+.4,()=>{const e=eN(f);if(!e||!gOk(f))return;(E.so='gerson',whoosh());zCone(f,e.x,AR.y-20,Math.atan2(e.y-AR.y,0)+0,7,.8,S.sSp,S.sDmg,ZW);zCone(f,e.x,AR.y+AR.h+20,-1.5708,7,.8,S.sSp,S.sDmg,ZW);});}
function zMFeather(f){const S=ST.zmart;let t=.3;for(let i=0;i<6;i++){schedF(f,t,()=>{const e=eN(f);if(!e||!gOk(f))return;const a=Math.atan2(e.y-f.y,e.x-f.x);(E.so='gerson',whoosh());if(i%2===1)zMeteor(f,f.x,f.y,a,S.mSpH*.9,S.mDmg,24,0);else zCone(f,f.x,f.y,a,S.sK,S.sSpread*.7,S.sSp*1.15,S.sDmg,ZW);});t+=.5;}}
Object.assign(IMPL.zmart,{split:[zSplit,s=>.3+s.sN*.5+1.6],talons:[zTalons,s=>.3+s.tN*.55+s.tTel+.7],circle:[zCircle,s=>s.cOrb+.8+2.8],blast:[zBlast,s=>.3+4*.45+.3+s.bTel*2+.55+1],meteors:[zMeteors,s=>.3+s.mN*.5+2.2],tornado:[zTornado,s=>s.tpDur+1.4],dive:[zDive,s=>s.dTel+1.5],spiral:[zSpiral,s=>.3+s.spRings*s.spInt+.4+2.6],mfeather:[zMFeather,s=>.3+6*.5+1.5]});
/* ---------- Dealer Guy (V37): five random playing cards, damage set by the poker hand ---------- */
const DR_=['2','3','4','5','6','7','8','9','10','J','Q','K','A'],DS_=['♠','♥','♦','♣'];
function dHand(cs,S){const rk=cs.map(c=>c.r).sort((a,b)=>a-b),cnt={};for(const r of rk)cnt[r]=(cnt[r]||0)+1;const v=Object.values(cnt).sort((a,b)=>b-a),fl=cs.every(c=>c.s===cs[0].s),all=cs.map((c,i)=>i);
 const st=new Set(rk).size===5&&(rk[4]-rk[0]===4||rk.join()==='0,1,2,3,12'),inR=m=>all.filter(i=>cnt[cs[i].r]>=m);
 if(v[0]===3&&v[1]===2)return['Full House!',S.xFH,5,all];if(fl)return['Flush!',S.xFl,4,all];if(st)return['Straight!',S.xStr,3,all];if(v[0]>=3)return['Three Of A Kind!',S.xTrips,2.5,inR(3)];if(v[0]===2&&v[1]===2)return['Double Pair!',S.xTwo,2,inR(2)];if(v[0]===2)return['Pair!',S.xPair,1.5,inR(2)];return['High Card!',1,1,[Math.floor(cs.length/2)]];}   /* only the cards that make the hand are thrown (High Card: the middle one) */
function dCard(g2,x,y,ang,c,al,sc){g2.save();g2.translate(x,y);g2.rotate(ang);g2.scale(sc||1,sc||1);g2.globalAlpha=al===undefined?1:al;g2.fillStyle='#fff';g2.strokeStyle='#EED9D5';g2.lineWidth=2;g2.beginPath();g2.rect(-12,-17,24,34);g2.fill();g2.strokeStyle='#932838';g2.stroke();
 const red=c.s===1||c.s===2;g2.fillStyle=red?'#c8102e':'#111';g2.textAlign='center';g2.textBaseline='middle';g2.font='bold 12px monospace';g2.fillText(DR_[c.r],0,-8);g2.font='16px sans-serif';g2.fillText(DS_[c.s],0,7);g2.restore();}
L.dealer=f=>{if(T()<f.soul)heart(f);else{body(f,'#932838','#EED9D5');}
 g.save();const bx=f.x,by=f.y+f.r*.78,s=f.r/38;g.fillStyle='#000';g.strokeStyle='#000';g.beginPath();g.moveTo(bx,by);g.lineTo(bx-14*s,by-8*s);g.lineTo(bx-14*s,by+8*s);g.closePath();g.fill();g.beginPath();g.moveTo(bx,by);g.lineTo(bx+14*s,by-8*s);g.lineTo(bx+14*s,by+8*s);g.closePath();g.fill();g.beginPath();g.arc(bx,by,3.5*s,0,7);g.fill();g.restore();
 hpt(f,'#fff','#000');};
IMPL.dealer={};
function dDeal(f){const S=ST.dealer,deck=[];for(let s=0;s<4;s++)for(let r=0;r<13;r++)deck.push({r,s});for(let i=51;i>0;i--){const j=(rnd()*(i+1))|0;[deck[i],deck[j]]=[deck[j],deck[i]];}
 const cs=deck.slice(0,S.cN),[nm,mul,gl,use]=dHand(cs,S),t0=T(),n=cs.length;let gone=0,tL=0;
 const pos=i=>[f.x+(i-(n-1)/2)*30,f.y+f.r+34];
 for(let i=0;i<n;i++)schedF(f,i*S.cDraw/n,()=>{if(!gOk(f))return;E.so='dealer';play('dlDraw',1,1+(rnd()-.5)*.05);});   /* V49.4: card draw sound per card */
 addH({k:'dcards',src:f,x:f.x,y:f.y,r:0,life:S.cDraw+S.cWait+.5,o:{},draw:g2=>{for(let i=0;i<n;i++){const k=(T()-t0)/S.cDraw*n-i;if(k<=0)continue;if(gone&&use.includes(i))continue;let al=Math.min(1,k);if(gone)al*=Math.max(0,1-(T()-tL)/.22);if(al<=0)continue;const[x,y]=pos(i);dCard(g2,x,y-(1-Math.min(1,k))*14+(gone?(T()-tL)*40:0),0,cs[i],al);}}});
 schedF(f,S.cDraw+S.cWait,()=>{gone=1;tL=T();if(!gOk(f))return;f.lab=nm.replace('!','');   /* the kill timeline names the hand */const e=eN(f);if(!e)return;(E.so='gerson',whoosh());
  fx({k:'dtxt',dur:1.3,x:f.x,y:f.y,draw:(g2,k,al)=>{const col=gl>=5?'#ffd700':gl>=4?'#ffd84a':gl>=3?'#ffe27a':gl>=2?'#f3e3b0':'#ffffff';g2.save();g2.globalAlpha=al;txt(nm,f.x,f.y-f.r-26-k*22,Math.round((15+gl*5)/2),col,'center','#000');g2.restore();}});
  if(gl>=4){ring(f.x,f.y,110,'#ffd700',.4);burst(f.x,f.y+f.r,16,['#ffd700','#fff'],300,4,0,.6);}
  for(const i of use){const[x,y]=pos(i),a=Math.atan2(e.y-y,e.x-x),c=cs[i],t1=T();
   addH({k:'dcard',src:f,x,y,r:13,dmg:S.cDmg*mul,life:3,die:1,o:{snd:1,noifr:1},upd:(h,dt)=>{h.x+=Math.cos(a)*S.cSp*dt;h.y+=Math.sin(a)*S.cSp*dt;if(outAR(h,120))h.life=0;},hit:h=>burst(h.x,h.y,5,['#fff','#932838'],200,3,0,.3),draw:(g2,h)=>dCard(g2,h.x,h.y,(T()-t1)*14+a,c,1,.85)});}});}
IMPL.dealer.deal={};
Object.assign(IMPL.dealer,{deal:[dDeal,s=>s.cDraw+s.cWait+.3]});
/* ---------- Plasmidia (V33): teleports between everything, plasmium needles, a healing bubble and Unlife Redeath ---------- */
const PC='#33B6E9',PD='#4F5B63',PBL='#bff0ff',PA=(a,b)=>{let d=(b-a)%6.2832;if(d>3.1416)d-=6.2832;if(d<-3.1416)d+=6.2832;return d;};
function pBody(x,y,r,al,fs,fl){g.save();g.globalAlpha=al;g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=fl?'#fff':PD;g.fill();g.lineWidth=3;g.strokeStyle=PC;g.stroke();g.restore();}
L.plasmidia=f=>{if(f.abl>0){const A=f.abl,r=f.r;g.save();const gt=g.createLinearGradient(f.x,f.y-r*7,f.x,f.y);gt.addColorStop(0,'rgba(51,182,233,0)');gt.addColorStop(.6,'rgba(120,225,255,'+(.45*A)+')');gt.addColorStop(1,'rgba(255,255,255,'+(.85*A)+')');g.fillStyle=gt;g.beginPath();g.moveTo(f.x-r*1.25,f.y);g.lineTo(f.x-r*.5,f.y-r*7);g.lineTo(f.x+r*.5,f.y-r*7);g.lineTo(f.x+r*1.25,f.y);g.closePath();g.fill();g.globalAlpha=.9*A;g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(f.x,f.y,r*1.45,.15*Math.PI,.85*Math.PI);g.stroke();g.strokeStyle=PC;g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,r*1.9,.2*Math.PI,.8*Math.PI);g.stroke();g.restore();}
 if(f.bub){const k=f.bub.hp/f.bub.max;g.save();g.globalAlpha=.35+.15*Math.sin(T()*8);g.fillStyle='#7fe3ff';g.beginPath();g.arc(f.x,f.y,f.r*1.75,0,7);g.fill();g.globalAlpha=.9;g.strokeStyle=PBL;g.lineWidth=3;g.stroke();
  if(k<.66){g.beginPath();g.moveTo(f.x-f.r*.9,f.y-f.r*.9);g.lineTo(f.x-f.r*.2,f.y-f.r*.2);g.lineTo(f.x-f.r*.5,f.y+f.r*.3);if(k<.33){g.moveTo(f.x+f.r*.8,f.y-f.r*.6);g.lineTo(f.x+f.r*.1,f.y+f.r*.1);g.lineTo(f.x+f.r*.7,f.y+f.r*.9);}g.stroke();}g.restore();}
 pBody(f.x,f.y,f.r,1,0,T()<f.flash);hpt(f,'#fff','#000');};
IMPL.plasmidia={};
const pHide=(f,d)=>{f.hid=1;f.hidU=T()+d;};
function pTele(f,x,y,after){const S=ST.plasmidia;f.tv=[f.vx,f.vy];burst(f.x,f.y,10,[PC,'#fff'],220,4,0,.4);ring(f.x,f.y,f.r+14,PC,.25);pHide(f,S.tlGap+.3);
 schedF(f,S.tlGap,()=>{const q=E.fit(x,y,f.r);f.x=q[0];f.y=q[1];f.hid=0;f.vx=f.tv[0];f.vy=f.tv[1];pSplash(f.x,f.y,f.r);if(after)after();});}
function pSplash(x,y,r){ring(x,y,r+18,PC,.3);ring(x,y,r*2.4,PBL,.5);burst(x,y,26,[PC,'#fff',PBL],420,4,520,.8);sh(2);   /* Plasmidia: a splash of plasma droplets and rising bubbles */
 const bs=[];for(let i=0;i<7;i++)bs.push([(rnd()-.5)*r*2.4,rnd()*.4,6+rnd()*8,.6+rnd()*.5]);
 fx({k:'pspl',dur:1,draw:(g,k)=>{g.save();g.lineWidth=2;g.strokeStyle=PBL;for(const b of bs){const q=Math.max(0,k-b[1]);if(q<=0)continue;g.globalAlpha=(1-q)*.8;g.beginPath();g.arc(x+b[0]+Math.sin(q*9+b[2])*6,y-q*b[3]*r*3.2,b[2]*(.6+q*.6),0,7);g.stroke();}g.restore();}});}
function pNeedle(f,x,y,a,sp,dm,turn,st){if(H.length>700)return;let tg=eN(f);
 addH({k:'pneedle',src:f,x,y,r:9,dmg:dm,life:7,die:1,o:{snd:1,noifr:1},upd:(h,dt)=>{if(tg&&(tg.dead||tg.hid))tg=eN(f);if(tg&&turn)a+=cl(PA(a,Math.atan2(tg.y-h.y,tg.x-h.x)),-turn*dt,turn*dt);h.x+=Math.cos(a)*sp*dt;h.y+=Math.sin(a)*sp*dt;if(outAR(h,160))h.life=0;},
  hit:h=>{if(st)st.stop=1;burst(h.x,h.y,6,[PC,'#fff'],240,4,0,.3);},
  draw:(g2,h)=>{g2.save();g2.translate(h.x,h.y);g2.rotate(a);if(st){const gt=g2.createLinearGradient(-90,0,0,0);gt.addColorStop(0,'rgba(51,182,233,0)');gt.addColorStop(1,'rgba(150,235,255,.7)');g2.fillStyle=gt;g2.fillRect(-90,-5,90,10);g2.fillStyle='rgba(191,240,255,.35)';g2.beginPath();g2.arc(0,0,15,0,7);g2.fill();}g2.shadowColor=PC;g2.shadowBlur=st?0:8;g2.fillStyle=PC;g2.beginPath();g2.moveTo(-18,-3.5);g2.lineTo(8,-3.5);g2.lineTo(24,0);g2.lineTo(8,3.5);g2.lineTo(-18,3.5);g2.closePath();g2.fill();g2.shadowBlur=0;g2.fillStyle='#fff';g2.fillRect(-14,-1,28,2);g2.restore();}});}
/* a cluster of bubbles that turns into n needles; each bubble first shows a white beam to the enemy */
function pCluster(f,x,y,n,tel,dm,sp){const S=ST.plasmidia,t0=T(),bs=[];for(let i=0;i<n;i++)bs.push({a:rnd()*6.283,d:n>1?10+rnd()*14:0});
 const pos=(b,a)=>[x+Math.cos(b.a+a*3)*b.d,y+Math.sin(b.a+a*3)*b.d];
 addH({k:'pcl',src:f,x,y,r:0,life:tel+.12,o:{},draw:(g2,h)=>{const a=T()-t0,e=eN(f),k=Math.min(1,a/.2);for(const b of bs){const[bx,by]=pos(b,a);g2.save();g2.globalAlpha=.8*k;g2.fillStyle='rgba(120,225,255,.6)';g2.strokeStyle='#fff';g2.lineWidth=1.5;g2.beginPath();g2.arc(bx,by,7,0,7);g2.fill();g2.stroke();
   if(e&&a>.15&&a<tel){g2.globalAlpha=.15+.35*(a/tel);g2.strokeStyle='#fff';g2.lineWidth=2;g2.beginPath();g2.moveTo(bx,by);g2.lineTo(e.x,e.y);g2.stroke();}g2.restore();}}});
 schedF(f,tel,()=>{if(!pOkP(f))return;for(let i=0;i<n;i++)schedF(f,i*.05,()=>{const e=eN(f);if(!e)return;const[bx,by]=pos(bs[i],T()-t0);pNeedle(f,bx,by,Math.atan2(e.y-by,e.x-bx),sp||S.ndSp,dm,S.ndTurn);});});}
const pOkP=f=>!f.dead&&!f.dying;
/* passive needles + pin for trapped enemies */
const _tkPl=E.tick;E.tick=dt=>{_tkPl(dt);const t=T();for(const f of F){if(f.id!=='plasmidia'||!pOkP(f))continue;const S=ST.plasmidia;if(f.hid&&t>(f.hidU||0))f.hid=0;
 if(f.urOn&&f.urRingEnd&&t>f.urRingEnd&&!(E.dom&&E.dom.f===f))f.urOn=0;
 if(f.urV){for(const r of f.urV){const v=r.v;if(v.dead||v.dying)continue;v.x=r.x;v.y=r.y;v.vx=v.vy=0;v.frz=Math.max(v.frz,t+.1);v.noAtk=t+.25;}   /* V47.1: trapped fighters cannot hurt anyone (their weapons and passives are disabled) */if(t>f.urEnd)f.urV=null;}
 if(f.pnT===undefined)f.pnT=t+.6;const ph=f.hp<=f.mx*S.p3?3:f.hp<=f.mx*S.p2?2:1;if(f.phN===undefined)f.phN=ph;else if(ph>f.phN){f.phN=ph;if(ph===2)pP2Redeath(f);sh(8);ring(f.x,f.y,f.r*2,PC,.3);ring(f.x,f.y,f.r*5,PBL,.5);ring(f.x,f.y,f.r*9,PC,.7);burst(f.x,f.y,30,[PC,'#fff',PBL],480,4,0,.6);(E.so='gerson',whoosh());}
 if(t>=f.pnT){f.pnT=t+S.ndGap*(.8+rnd()*.4);const busy=(f.frz>t&&!f.bub)||f.urOn||(E.dom&&E.dom.f===f);if(!busy&&!f.hid&&!f.dsh&&E.mv('plasmidia','needles')&&eN(f)){
  const spot=()=>[AR.x+40+rnd()*(AR.w-80),AR.y+40+rnd()*(AR.h-80)],[x,y]=spot();pCluster(f,x,y,S.ndN,S.ndTel,S.ndDmg);
  if(!f.bub&&f.hp<=f.mx*S.p2&&rnd()<S.ndDbl){const[x2,y2]=spot();schedF(f,.3,()=>pCluster(f,x2,y2,S.ndN,S.ndTel,S.ndDmg));}}}}};
/* Needle Cloud */
function pCloud(f){const S=ST.plasmidia,e=eN(f);if(!e)return;const hx=cl(e.x,AR.x+120,AR.x+AR.w-120),hy=AR.y+AR.h*.2;
 pTele(f,hx,hy,()=>{sh(3);ring(f.x,f.y,f.r*3,PC,.4);(E.so='gerson',whoosh());for(let i=0;i<S.ncN;i++){const bx=cl(hx+(rnd()-.5)*AR.w*.5,AR.x+30,AR.x+AR.w-30),by=AR.y+30+rnd()*AR.h*.22;schedF(f,i*.045,()=>pCluster(f,bx,by,1,S.ndTel+.2,S.ncDmg));}});}
/* Needle Streams */
function pStream(f){const S=ST.plasmidia;pTele(f,AR.x+AR.w/2,AR.y+AR.h*.16,()=>{sh(5);ring(f.x,f.y,f.r*3,PC,.4);ring(f.x,f.y,f.r*6,PBL,.6);burst(f.x,f.y,24,[PC,PBL,'#fff'],420,4,0,.6);(E.so='gerson',whoosh());const n=S.nsC,tel=.9,t0=T();
 for(let i=0;i<n;i++){const x=AR.x+AR.w*(i+.5)/n,y=AR.y+28,c={a:1.5708,stop:0};
  addH({k:'pstr',src:f,x,y,r:0,life:tel+S.nsN*S.nsInt+.5,o:{},upd:(h,dt)=>{if(T()-t0<tel){const e=eN(f);if(e)c.a+=cl(PA(c.a,Math.atan2(e.y-y,e.x-x)),-1.3*dt,1.3*dt);}},
   draw:(g2,h)=>{const a=T()-t0;g2.save();g2.fillStyle='rgba(120,225,255,.65)';g2.strokeStyle='#fff';g2.lineWidth=1.5;for(let k=0;k<4;k++){g2.beginPath();g2.arc(x+Math.cos(k*1.57+a*3)*14,y+Math.sin(k*1.57+a*3)*14,9,0,7);g2.fill();g2.stroke();}
    if(a<tel){g2.globalAlpha=.15+.3*a/tel;g2.strokeStyle='#fff';g2.lineWidth=3+a/tel*6;g2.beginPath();g2.moveTo(x,y);g2.lineTo(x+Math.cos(c.a)*1400,y+Math.sin(c.a)*1400);g2.stroke();}else{g2.globalAlpha=.5;g2.fillStyle=PBL;g2.beginPath();g2.arc(x,y,16+Math.sin(a*30)*3,0,7);g2.fill();}g2.restore();}});
  schedF(f,tel,()=>{ring(x,y,60,PC,.35);burst(x,y,16,[PC,PBL],360,4,0,.5);sh(3);});
  for(let k=0;k<S.nsN;k++)schedF(f,tel+k*S.nsInt,()=>{if(c.stop||!pOkP(f))return;pNeedle(f,x,y,c.a,S.ndSp*.9,S.nsDmg,S.ndTurn*.8,c);});}});}
/* Deep Dive: she falls from the sky like a meteor (blue bow shock), bounces back up above the boulder band, then the boulders fall after her */
function pDive(f){const S=ST.plasmidia,e=eN(f);if(!e)return;const t0=T(),FD=.42,BD=.5,rs=S.ddTel+FD+BD;f.invT=t0+rs+1.4;ring(f.x,f.y,f.r*2.4,PC,.4);burst(f.x,f.y,16,[PC,'#fff'],260,4,0,.5);pHide(f,S.ddTel+.05);f.vx=f.vy=0;
 const cw=AR.w*S.ddCov,n=Math.max(3,Math.round(cw/(S.ddR*1.7))),gap=cw/n,x0=cl(e.x-cw/2,AR.x,AR.x+AR.w-cw),ly=AR.y+AR.h-S.ddR*.8,cx0=x0+cw/2,yG=AR.y+AR.h-f.r-6,hy=AR.y+AR.h*.16,yS=AR.y-100;
 schedF(f,S.ddTel,()=>{if(!pOkP(f))return;const tf=T();let lnd=0;f.hid=0;f.x=cx0;f.y=yS;f.vx=f.vy=0;(E.so='gerson',whoosh());
  addH({k:'pdivef',src:f,x:cx0,y:yS,r:0,life:rs-S.ddTel+.9,o:{},upd:(h,dt)=>{const a=T()-tf;if(f.dead||f.dying){f.abl=0;h.life=0;return;}let y;
    if(a<FD){const k=a/FD;y=yS+(yG-yS)*k*k;f.abl=1;if(!h.fh)h.fh=new Set();for(const o of foes(f)){if(o.hid||o.dead||h.fh.has(o))continue;if(Math.hypot(o.x-cx0,o.y-y)<f.r+o.r){h.fh.add(o);if(dmg(f,o,S.ddFall,{noifr:1,snd:1})!==false){sh(8);burst(o.x,o.y,14,[PC,'#fff'],380,4,0,.5);}}}if(((h.sp2=(h.sp2||0)-dt)<=0)){h.sp2=.03;burst(f.x,f.y-f.r,2,[PC,PBL,'#fff'],160,3,0,.3);}}
    else{if(!lnd){lnd=1;sh(7);(E.so='gerson',thud());ring(cx0,yG,S.ddR*1.2,PC,.35);ring(cx0,yG,S.ddR*.6,'#fff',.25);burst(cx0,yG,22,[PC,'#fff','#8a8f96'],420,4,0,.6);}
      const k=Math.min(1,(a-FD)/BD);y=yG+(hy-yG)*(1-(1-k)*(1-k));f.abl=Math.max(0,.45*(1-k));}
    f.x=cx0;f.y=y;f.vx=f.vy=0;f.hid=0;f.hidU=0;f.frz=Math.max(f.frz,T()+.1);f.invT=Math.max(f.invT,T()+.2);}});});
 for(let i=0;i<n;i++){const bx=x0+gap*(i+.5)+(rnd()-.5)*gap*.3,t1=T(),dl=rnd()*.35;
  addH({k:'pdrub',src:f,x:bx,y:ly,r:0,life:rs+.05,o:{},draw:(g2,h)=>{const a=T()-t1,k=Math.min(1,a/S.ddTel);g2.save();g2.globalAlpha=.25+.3*k;g2.fillStyle='#000';g2.beginPath();g2.ellipse(bx,ly+S.ddR*.7,S.ddR*k,S.ddR*k*.35,0,0,7);g2.fill();g2.fillStyle='#8a8f96';g2.globalAlpha=.9;for(let j=0;j<5;j++){const yy=AR.y+((a*600+j*97+i*41)%(AR.h));g2.fillRect(bx+Math.sin(j*5.1+i)*S.ddR*.8,yy,4,4);}g2.restore();}});
  schedF(f,rs+dl,()=>{const t2=T();addH({k:'pboul',src:f,x:bx,y:AR.y-S.ddR,r:S.ddR,dmg:S.ddDmg,life:.8,o:{snd:1},upd:(h,dt)=>{const k=Math.min(1,(T()-t2)/.35);h.y=AR.y-S.ddR+(ly-AR.y+S.ddR)*k*k;if(k>=1&&!h.lnd){h.lnd=1;sh(4);(E.so='gerson',thud());ring(bx,ly,S.ddR*1.4,'#8a8f96',.3);burst(bx,ly,8,['#8a8f96','#ccc'],300,4,0,.5);}if(h.lnd&&T()-t2>.6)h.r=0;},
   draw:(g2,h)=>{g2.save();g2.fillStyle='#6c727a';g2.strokeStyle='#2a2e33';g2.lineWidth=4;g2.beginPath();for(let j=0;j<9;j++){const a=j*.698,rr=S.ddR*(j%2?.86:1);g2.lineTo(h.x+Math.cos(a)*rr,h.y+Math.sin(a)*rr);}g2.closePath();g2.fill();g2.stroke();g2.restore();}});});}
 schedF(f,rs+.8,()=>{f.abl=0;let bx=cx0,by=ly,bd=-1;for(let k=0;k<8;k++){const px=AR.x+60+rnd()*(AR.w-120),py=AR.y+60+rnd()*(AR.h-120),d=Math.hypot(px-e.x,py-e.y);if(d>bd){bd=d;bx=px;by=py;}}
  const q=E.fit(bx,by,f.r);f.x=q[0];f.y=q[1];f.hid=0;f.invT=0;f.vx=f.vy=0;pSplash(f.x,f.y,f.r);(E.so='gerson',whoosh());blast(f,f.x,f.y,80,S.ddSp,{snd:1});});}
/* Expelling Burst */
function pBurst(f){const S=ST.plasmidia,e=eN(f);if(!e)return;const q=E.fit(e.x,e.y,f.r),bx=q[0],by=q[1],t0=T()+S.tlGap,tot=S.tlGap+S.ebTel;f.tv=[0,0];burst(f.x,f.y,10,[PC,'#fff'],220,4,0,.4);ring(f.x,f.y,f.r+14,PC,.25);f.x=bx;f.y=by;f.vx=f.vy=0;pHide(f,tot+.3);
 addH({k:'pbst',src:f,x:bx,y:by,r:0,life:tot+.3,o:{},draw:(g2,h)=>{const a=T()-t0;if(a<0)return;const k=Math.min(1,a/S.ebTel);if(a<S.ebTel){g2.save();g2.globalAlpha=.3;pBody(bx,by-30,f.r*.8,.35,0,0);g2.globalAlpha=.1+.3*k;g2.fillStyle=PC;g2.beginPath();g2.arc(bx,by,S.ebR*k,0,7);g2.fill();g2.globalAlpha=.7;g2.strokeStyle='#fff';g2.lineWidth=2;g2.beginPath();g2.arc(bx,by,S.ebR,0,7);g2.stroke();g2.restore();}}});
 schedF(f,tot,()=>{sh(10);(E.so='gerson',whoosh());(E.so='gerson',thud());ring(bx,by,S.ebR,PC,.5);ring(bx,by,S.ebR*.6,'#fff',.4);burst(bx,by,40,[PC,'#fff',PBL],560,5,0,.7);blast(f,bx,by,S.ebR,S.ebDmg,{snd:1});const q2=E.fit(bx,by,f.r);f.x=q2[0];f.y=q2[1];f.hid=0;f.vx=f.vy=0;});}
/* Plasmium Bubble */
E.pBub=(tg,n)=>{const b=tg.bub;b.hp-=n;flt('-'+Math.round(n),'#fff',tg,1);burst(tg.x,tg.y,5,[PC,'#fff'],200,3,0,.3);tg.flash=T()+.05;if(b.hp<=0)pEndBub(tg,1);};
function pEndBub(f,br){if(!f.bub)return;const S=ST.plasmidia;f.bub=null;ring(f.x,f.y,f.r*3,PBL,.4);burst(f.x,f.y,24,[PC,'#fff',PBL],380,4,0,.5);if(br){f.gen++;f.vx=f.vy=0;f.frz=T()+S.pbStun;f.noAtk=T()+S.pbStun;f.next=T()+Math.max(S[f.id==='plasmidia'?'gap':'gap'],S.pbStun+.4);flt('STUNNED',PC,f);bigBoom(f.x,f.y,f.r,'explosions/arcane-burst',[PC,PBL,'#fff'],1.7);}}
function pBubble(f){const S=ST.plasmidia;pTele(f,AR.x+AR.w/2,AR.y+AR.h*.3,()=>{f.bub={hp:S.pbHp,max:S.pbHp};ring(f.x,f.y,f.r*3,PBL,.4);(E.so='gerson',whoosh());
 for(let k=0;k<S.pbN;k++)schedF(f,.3+k*S.pbInt,()=>{if(!f.bub)return;const h=Math.min(S.pbHeal,f.mx-f.hp);if(h>0){f.hp+=h;flt('+'+Math.round(h),PBL,f);}ring(f.x,f.y,f.r*1.8,PBL,.25);});
 schedF(f,.3+S.pbN*S.pbInt,()=>pEndBub(f,0));});}
/* V52.5: reaching phase 2 she vanishes and goes straight into Unlife Redeath; if it misses she teleports back */
function pBack(f){const q=E.fit(AR.x+f.r+rnd()*(AR.w-2*f.r),AR.y+f.r+rnd()*(AR.h-2*f.r),f.r);f.x=q[0];f.y=q[1];f.hid=0;f.hidU=0;f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+.25);f.next=T()+.9;ring(f.x,f.y,f.r*3,PC,.4);burst(f.x,f.y,24,[PC,'#fff',PBL],380,4,0,.5);(E.so='gerson',whoosh());}
function pP2Redeath(f){const S=ST.plasmidia,t=T();if(E.dom||!eN(f))return;E.cancelAtk&&E.cancelAtk(f);f.gen++;f.bub=null;f.vx=f.vy=0;f.p2fr=1;f.hid=1;f.hidU=t+S.urT+.5;f.frz=t+S.urT+.6;f.next=t+S.urT+1.6;burst(f.x,f.y,30,[PC,'#fff',PBL],480,4,0,.6);ring(f.x,f.y,f.r*4,PC,.5);pRedeath(f,1);
 schedF(f,S.urT+.55,()=>{if(f.p2fr&&f.hid&&!(E.dom&&E.dom.f===f)){f.p2fr=0;pBack(f);}});}
/* Unlife Redeath */
function pRedeath(f,force){const S=ST.plasmidia;if(!force&&(f.hp>f.mx*S.p3||E.dom))return pStream(f);const e=eN(f);if(!e)return;f.urOn=1;f.urRingEnd=T()+S.urT+.4;sh(6);ring(f.x,f.y,f.r*3,PC,.5);(E.so='gerson',whoosh());
 const t0=T(),T1=S.urT,UN=3,ba=rnd()*6.283;let lx=e.x,ly=e.y,lt=t0;
 addH({k:'prings',src:f,x:lx,y:ly,r:0,life:T1+.7,o:{},upd:()=>{const now=T(),dt=Math.min(.1,now-lt);lt=now;if(now-t0<T1*.7){const e2=eN(f);if(e2){const k=Math.min(1,dt*2.6);lx+=(e2.x-lx)*k;ly+=(e2.y-ly)*k;}}},
  draw:(g2,h)=>{const a=T()-t0,k=Math.min(1,a/T1),ez=1-(1-k)*(1-k),fade=k<1?1:Math.max(0,1-(a-T1)/.4),rr=S.urR*.62;g2.save();g2.translate(lx,ly);g2.strokeStyle=PC;g2.fillStyle='rgba(51,182,233,.12)';g2.shadowColor=PC;g2.shadowBlur=10;g2.lineWidth=4;g2.globalAlpha=.9*fade;
   for(let i=0;i<UN;i++){const d=700*(1-ez)+S.urR*.3*ez,ang=ba+i*2.0944+a*1.8,cx=Math.cos(ang)*d,cy=Math.sin(ang)*d,rot=a*5+i*2.1;g2.beginPath();g2.arc(cx,cy,rr,0,7);g2.fill();g2.beginPath();g2.arc(cx,cy,rr,rot,rot+4.2);g2.stroke();g2.beginPath();g2.arc(cx,cy,rr*.6,-rot,-rot+3);g2.stroke();}
   g2.restore();}});
 schedF(f,T1,()=>{if(!pOkP(f)){return;}sh(6);const vic=foes(f).filter(v=>Math.hypot(v.x-lx,v.y-ly)<S.urR+v.r*.3);if(!vic.length||E.dom){f.urOn=0;if(f.p2fr){f.p2fr=0;pBack(f);}return;}f.p2fr=0;
  const cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,RM=LONG?S.urDomR:Math.hypot(AR.w,AR.h)*.6;f.vx=f.vy=0;f.invT=T()+S.domExp+S.urFade+S.urDomT+2;startDomain(f);const D=E.dom;D.kind='plasma';D.cx=LONG?cl(lx,AR.x+RM*.5,AR.x+AR.w-RM*.5):cx;D.cy=LONG?cl(ly,AR.y+RM*.5,AR.y+AR.h-RM*.5):cy;D.Rmax=RM;f.lab='UNLIFE REDEATH';f.urOn=1;f.urRingEnd=1e9;{const q=E.fit(D.cx,D.cy-RM*.22,f.r);f.x=q[0];f.y=q[1];ring(f.x,f.y,f.r*3,PC,.4);}
  for(const h of H)if(h.src===f&&h.k==='pneedle')h.life=0;});}
/* Unlife Redeath as a real domain: black at first, the plasmium fades in, the trapped enemy takes the blow */
E.plGo=(f,D)=>{const S=ST.plasmidia,t0=T(),R=D.Rmax;f.gen++;f.urOn=1;f.invT=t0+S.urFade+S.urDomT+1;f.frz=t0+S.urFade+S.urDomT+1;D.end=t0+S.urFade+S.urDomT+.6;D.pfT=t0;
 const q=E.fit(D.cx,D.cy-R*.22,f.r);f.x=q[0];f.y=q[1];f.vx=f.vy=0;f.hid=0;f.lab='UNLIFE REDEATH';
 const vic=[...D.inside].filter(v=>!v.dead&&!v.dying);f.urV=vic.map((v,i)=>{E.cancelAtk(v);const n=vic.length;return{v,x:D.cx+(n>1?Math.cos(i*6.283/n)*55:0),y:D.cy+R*.12+(n>1?Math.sin(i*6.283/n)*55:0)};});f.urEnd=D.end+1;
 for(const h of H)if(h.src===f&&h.k==='pneedle')h.life=0;
 sched(S.urFade,()=>{if(!pOkP(f))return;sh(5);ring(D.cx,D.cy,R*.5,PC,.5);});
 sched(S.urFade+S.urDomT,()=>{if(f.dead||f.dying)return;sh(16);(E.so='gerson',thud());(E.so='gerson',whoosh());ring(D.cx,D.cy,R*.7,'#fff',.5);ring(D.cx,D.cy,R*.4,PC,.4);burst(D.cx,D.cy,60,[PC,'#fff',PBL],700,5,0,.8);E.pfl=T();
  for(const v of vic){if(v.dead||v.dying)continue;const th=v.mx*S.urPct,amt=v.hp<=th?Math.max(v.hp*2+50,S.urMin):Math.max(th,S.urMin);dmg(f,v,amt,{sure:1,tru:1,noifr:1,snd:1});}
  f.urV=null;D.end=T()+.5;f.urRingEnd=T()+.2;f.urOn=0;});};
/* domain backdrop: black, then dark blue, rays and glowing plasmium blobs fade in; trapped enemies sit in bubbles */
function bgPlasma(g,D){const f=D.f,S=ST.plasmidia,R=D.Rmax,cx=D.cx,cy=D.cy,a=T()-(D.pfT||T()),k=cl(a/S.urFade,0,1),ek=k*k*(3-2*k);g.fillStyle='#000';g.fillRect(cx-R,cy-R,R*2,R*2);if(ek<=0)return;
 g.save();g.globalAlpha=ek;const gr=g.createRadialGradient(cx,cy,5,cx,cy,R);gr.addColorStop(0,'#bff0ff');gr.addColorStop(.3,'#1e8cf0');gr.addColorStop(1,'#020a2a');g.fillStyle=gr;g.fillRect(cx-R,cy-R,R*2,R*2);
 g.strokeStyle='rgba(200,245,255,.5)';g.lineWidth=2;for(let i=0;i<36;i++){const an=i*.1745+a*.12;g.beginPath();g.moveTo(cx+Math.cos(an)*40,cy+Math.sin(an)*40);g.lineTo(cx+Math.cos(an)*R,cy+Math.sin(an)*R);g.stroke();}
 g.fillStyle='rgba(60,200,255,.5)';for(let i=0;i<16;i++){const an=i*.3927+(i%2)*.1,rr=R*(.72+(i%3)*.1),w=R*(.07+(i%4)*.02),h2=R*(.12+(i%3)*.04);g.save();g.translate(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr);g.rotate(an+1.57);g.beginPath();g.ellipse(0,0,w,h2,0,0,7);g.fill();g.restore();}
 for(const r of (f.urV||[])){g.globalAlpha=ek*.55;g.fillStyle='#7fe3ff';g.beginPath();g.arc(r.v.x,r.v.y,r.v.r+16,0,7);g.fill();g.globalAlpha=ek*.95;g.strokeStyle='#fff';g.lineWidth=3;g.stroke();}
 g.restore();}
Object.assign(IMPL.plasmidia,{cloud:[pCloud,s=>s.tlGap+S_t(s.ncN*.045+s.ndTel+.2)+1.2],stream:[pStream,s=>s.tlGap+.9+s.nsN*s.nsInt+1.3],burst:[pBurst,s=>s.tlGap*2+s.ebTel+.8],dive:[pDive,s=>s.ddTel+2.4],bubble:[pBubble,s=>s.tlGap+.3+s.pbN*s.pbInt+.6],redeath:[pRedeath,s=>s.urT+s.domExp+s.urFade+s.urDomT+1.8]});
function S_t(x){return x;}
/* ===================== GHOST (V50) ===================== */
const GHC='#424A62';
const gOK=f=>!f.dead&&!f.dying&&!f.hid;
const gBlack=f=>T()<(f.gBlk||0);
const gRR=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();};
L.ghost=f=>{const S=ST.ghost,r=f.r,t=T();if(f.soulN===undefined)f.soulN=0;
 const e=nearest(f,tgts(f));let fa=f.fa===undefined?0:f.fa;if(e&&!f.dying&&!f.gLock)fa+=rotD(fa,Math.atan2(e.y-f.y,e.x-f.x))*.25;f.fa=fa;
 const blk=gBlack(f),sw=t-(f.swT||-9);
 /* dive bow shock (ahead of him, below) */
 if(f.gDive){const big=f.gDive===2,R=r*(big?3.4:2.2);g.save();g.translate(f.x,f.y+r*.4);g.lineCap='round';g.strokeStyle=big?'#000':'#fff';g.shadowColor=big?'#e6ecff':'#fff';g.shadowBlur=big?10:14;for(let i=0;i<3;i++){const ex=R*(1-i*.18),ey=R*.55*(1-i*.15);if(big){g.globalAlpha=.8-i*.2;g.strokeStyle='#e6ecff';g.lineWidth=(big?13:5)-i*1.8+3;g.beginPath();g.ellipse(0,i*r*.45,ex,ey,0,.12*Math.PI,.88*Math.PI);g.stroke();g.strokeStyle='#000';}g.globalAlpha=.85-i*.22;g.lineWidth=(big?11:5)-i*1.6;g.beginPath();g.ellipse(0,i*r*.45,ex,ey,0,.12*Math.PI,.88*Math.PI);g.stroke();}g.restore();}
 {const sd=f.swD||1,a=sw<.16?fa+sd*(1.35-2.7*sw/.16):fa,hx=f.x+Math.cos(fa+1.5708*(f.gSide||1))*r*.85,hy=f.y+Math.sin(fa+1.5708*(f.gSide||1))*r*.85,sc=S.nlen/(110-r*.7),pf={x:hx-Math.cos(a)*r*.7,y:hy-Math.sin(a)*r*.7,r};
  g.save();g.translate(hx,hy);g.scale(sc,sc);g.translate(-hx,-hy);hkNail(pf,a,0);g.restore();}   /* held at his side like Hornet's needle */
 body(f,blk?'#000000':'#ffffff',blk?'#000000':GHC,Math.max(3,r*.13));
 if(f.foc&&t<f.foc){const k=1-(f.foc-t)/S.hlT;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const ph=(t*1.1+i*.37)%1,xx=f.x+Math.sin(i*2.3+t*2)*r*.9,yy=f.y+r*.8-ph*r*3.4;g.globalAlpha=(1-ph)*.8;g.fillStyle='#e8f1ff';g.beginPath();g.arc(xx,yy,2+(i%3),0,7);g.fill();}
  const gr=g.createLinearGradient(0,f.y+r,0,f.y-r*3);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.globalAlpha=.35+.35*k;g.fillStyle=gr;g.fillRect(f.x-r*.9,f.y-r*3,r*1.8,r*4);g.restore();}
 hpt(f,blk?'#fff':'#1b2030');
 {const n=S.soulMax,pw=Math.max(5,r*.2),w=n*pw,h=9,x=f.x-w/2-3,y=f.y+r+22;g.save();gRR(x,y,w+6,h,h/2);g.fillStyle='#000';g.fill();g.clip();const fw=(w)*Math.min(1,(f.soulN||0)/n);g.fillStyle='#eef4ff';g.fillRect(x+3,y+2,fw,h-4);g.fillStyle='#000';for(let i=1;i<n;i++)g.fillRect(x+3+i*pw-.5,y,1.2,h);g.restore();g.save();gRR(x,y,w+6,h,h/2);g.strokeStyle='#8a93ad';g.lineWidth=1.6;g.stroke();g.restore();}};
/* procedural soul fireballs: white comet (Vengeful Spirit) and black void blob with tendrils (Shade Soul), travelling toward dirx */
function gFireball(g2,x,y,R,dirx,black,ph,tl){tl=tl||1;g2.save();g2.translate(x,y);if(dirx<0)g2.scale(-1,1);
 const L=R*3.6*tl;   /* trail length (varies per cast) */
 if(!black){g2.shadowColor='#fff';g2.shadowBlur=R*.9;g2.fillStyle='#fff';
  for(let i=0;i<11;i++){const c=Math.abs(i-5),yy=(i-5)*R*.17,len=L*(.35+.65*Math.abs(Math.sin(i*1.7+ph*.3+tl*3)))*(1-c*.07),w=Math.max(1.2,R*.09*(1-c*.09));g2.globalAlpha=.5+.35*(1-c/6);g2.fillRect(-len,yy-w/2,len,w);}
  g2.globalAlpha=1;g2.beginPath();g2.moveTo(-L*.45,-R*.45);g2.quadraticCurveTo(-R*.2,-R*1.02,R*.55,-R*.85);g2.quadraticCurveTo(R*1.25,-R*.55,R*1.25,0);g2.quadraticCurveTo(R*1.25,R*.55,R*.55,R*.85);g2.quadraticCurveTo(-R*.2,R*1.02,-L*.45,R*.45);g2.closePath();g2.fill();
  g2.shadowBlur=0;g2.fillStyle='rgba(120,130,150,.75)';g2.beginPath();g2.ellipse(R*.78,-R*.08,R*.13,R*.22,.5,0,7);g2.fill();g2.beginPath();g2.ellipse(R*1.06,-R*.05,R*.06,R*.18,.2,0,7);g2.fill();
  g2.fillStyle='#fff';for(let i=0;i<9;i++){const q=(ph*.6+i*.43)%1;g2.globalAlpha=1-q;g2.beginPath();g2.ellipse(-L*.45-q*R*1.4,((i*37)%9-4)*R*.2,R*.1,R*.05,0,0,7);g2.fill();}}
 else{
  /* one black form: head + tendrils drawn twice (pale glow underneath, then solid black on top) so there is no seam */
  const shapes=()=>{g2.beginPath();
   g2.moveTo(-R*.1,-R*1.0);g2.bezierCurveTo(R*.7,-R*1.2,R*1.55,-R*.6,R*1.55,0);g2.bezierCurveTo(R*1.55,R*.6,R*.7,R*1.2,-R*.1,R*1.0);g2.bezierCurveTo(-R*.7,R*.8,-R*.8,-R*.8,-R*.1,-R*1.0);g2.closePath();
   for(let i=0;i<9;i++){const yy=(i-4)*R*.23,wob=Math.sin(ph*.8+i*1.3),len=L*(.45+.55*Math.abs(Math.sin(i*2.1+ph*.25+tl*5)));g2.moveTo(R*.2,yy-R*.14);g2.bezierCurveTo(-len*.3,yy-R*.34+wob*R*.3,-len*.6,yy+R*.35-wob*R*.3,-len,yy+wob*R*.4);g2.bezierCurveTo(-len*.6,yy+R*.5-wob*R*.2,-len*.3,yy+R*.12,R*.2,yy+R*.14);g2.closePath();}};
  g2.shadowColor='#c9d4f5';g2.shadowBlur=R*.55;g2.fillStyle='#000';shapes();g2.fill();g2.shadowBlur=R*.25;shapes();g2.fill();
  g2.shadowBlur=0;shapes();g2.fill();
  /* soft black blend over the join of head and tendrils */
  const bg=g2.createRadialGradient(-R*.3,0,R*.2,-R*.3,0,R*1.25);bg.addColorStop(0,'rgba(0,0,0,1)');bg.addColorStop(.7,'rgba(0,0,0,.9)');bg.addColorStop(1,'rgba(0,0,0,0)');g2.fillStyle=bg;g2.beginPath();g2.arc(-R*.3,0,R*1.25,0,7);g2.fill();
  /* white gradient outline: bright at the front, fading toward the tail */
  const og=g2.createLinearGradient(R*1.55,0,-L,0);og.addColorStop(0,'rgba(255,255,255,.95)');og.addColorStop(.35,'rgba(215,225,255,.5)');og.addColorStop(1,'rgba(255,255,255,0)');g2.strokeStyle=og;g2.lineWidth=Math.max(1.6,R*.05);g2.lineJoin='round';
  g2.beginPath();g2.moveTo(-R*.1,-R*1.0);g2.bezierCurveTo(R*.7,-R*1.2,R*1.55,-R*.6,R*1.55,0);g2.bezierCurveTo(R*1.55,R*.6,R*.7,R*1.2,-R*.1,R*1.0);g2.stroke();
  g2.shadowBlur=R*.4;g2.shadowColor='#fff';g2.fillStyle='#fff';g2.beginPath();g2.ellipse(R*.7,-R*.05,R*.14,R*.36,.15,0,7);g2.fill();g2.beginPath();g2.ellipse(R*1.1,-R*.03,R*.09,R*.32,0,0,7);g2.fill();}
 g2.restore();}
/* casting build-up: soul motes rush into him, a glowing orb swells, then a flash on release */
function gCharge(f,black,dur){const x=f.x,y=f.y,r=f.r,rim=black?'#dfe6ff':'#ffffff';if(E.vfx){E.vfx(black?'shadow/shadow-cast':'holy/holy-cast',x,y,{w:r*7});E.vfx(black?'shadow/void-implosion':'holy/radiant-burst',x,y,{w:r*6});}
 fx({k:'ghch',low:1,dur:dur+.12,draw:(g2,k)=>{const q=Math.min(1,k*(dur+.12)/dur);g2.save();
  const og=g2.createRadialGradient(x,y,r*.4,x,y,r*(1.3+q*2.4));og.addColorStop(0,black?'rgba(0,0,0,.95)':'rgba(255,255,255,.85)');og.addColorStop(.6,black?'rgba(0,0,0,.6)':'rgba(190,210,255,.35)');og.addColorStop(1,'rgba(255,255,255,0)');g2.fillStyle=og;g2.beginPath();g2.arc(x,y,r*(1.3+q*2.4),0,7);g2.fill();
  g2.strokeStyle=rim;g2.lineWidth=2;g2.globalAlpha=.5+.4*q;g2.beginPath();g2.arc(x,y,r*(1.1+q*1.6),0,7);g2.stroke();g2.globalAlpha=1;g2.fillStyle=rim;g2.shadowColor=rim;g2.shadowBlur=10;
  for(let i=0;i<26;i++){const ph=(q*1.5+i/26)%1,a=i*2.399+i*.3,d=r*(5.4*(1-ph)+1.0);g2.globalAlpha=.25+.7*ph;g2.beginPath();g2.arc(x+Math.cos(a)*d,y+Math.sin(a)*d*.85,1.6+2.4*ph,0,7);g2.fill();}
  g2.restore();}});}
function gRelease(x,y,R,black,vfxKey){sh(black?8:5);const c=black?'#000':'#fff';ring(x,y,R*.9,c,.35);ring(x,y,R*1.5,black?'#c9d4f5':'#cfe0ff',.45);ring(x,y,R*2.1,c,.55);
 burst(x,y,black?30:24,black?['#000','#2a2f45','#fff']:['#fff','#cfe0ff','#9fb4ff'],black?560:480,5,0,.6);if(E.vfx)E.vfx(vfxKey||(black?'explosions/shadow-explosion':'explosions/holy-explosion'),x,y,{w:R*2.6});
 fx({k:'ghfl',low:1,dur:.22,draw:(g2,k)=>{g2.save();g2.globalAlpha=(1-k)*.55;g2.fillStyle=black?'#000':'#fff';g2.shadowColor=black?'#fff':'#fff';g2.shadowBlur=30;g2.beginPath();g2.arc(x,y,R*(.5+k*1.2),0,7);g2.fill();g2.restore();}});}
/* soul */
const gGain=(f,n)=>{f.soulN=Math.min(ST.ghost.soulMax,(f.soulN||0)+n);};
const gDmg=(f,o,n,kb)=>dmg(f,o,Math.round(n),{noifr:1,snd:1,kb:kb||0});
const gFoes=f=>foes(f).filter(o=>!o.dead&&!o.dying&&!o.hid);
const gAfter=(f,col,n)=>{const x=f.x,y=f.y,r=f.r;fx({k:'gaft',low:1,dur:.3,draw:(g2,k)=>{g2.save();g2.globalAlpha=(1-k)*.55;g2.fillStyle=col;g2.strokeStyle=col==='#000'?'#000':GHC;g2.lineWidth=3;g2.beginPath();g2.arc(x,y,r*(1-k*.1),0,7);g2.fill();g2.stroke();g2.restore();}});};
const gSoulBurst=(x,y,R,col,dur)=>{fx({k:'gsb',low:1,dur:dur||.5,draw:(g2,k)=>{g2.save();g2.globalAlpha=(1-k)*.9;g2.shadowColor=col;g2.shadowBlur=18;g2.fillStyle=col;g2.beginPath();g2.arc(x,y,R*(.35+.65*Math.min(1,k*1.8)),0,7);g2.fill();if(col==='#000'){const rr=R*(.35+.65*Math.min(1,k*1.8)),rg=g2.createRadialGradient(x,y,rr*.55,x,y,rr);rg.addColorStop(0,'rgba(255,255,255,0)');rg.addColorStop(1,'rgba(255,255,255,.9)');g2.shadowBlur=0;g2.lineWidth=Math.max(2,R*.05);g2.strokeStyle=rg;g2.stroke();g2.shadowColor=col;g2.shadowBlur=18;}g2.globalAlpha=(1-k);g2.strokeStyle=col==='#000'?'#d6def8':col;g2.lineWidth=5*(1-k)+1;for(let i=0;i<14;i++){const a=i*.4488+k*.4,r1=R*(.5+k*.6),r2=r1+R*.35*(1-k);g2.beginPath();g2.moveTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1*.8);g2.lineTo(x+Math.cos(a)*r2,y+Math.sin(a)*r2*.8);g2.stroke();}g2.restore();}});};
/* the black dash itself (used to dodge and to line up spells) */
function gGo(f,x1,y1,dur,cb){const t=T(),d=Math.hypot(x1-f.x,y1-f.y)||1,ang=Math.atan2(y1-f.y,x1-f.x),sx=f.x,sy=f.y;f.gDash={x0:f.x,y0:f.y,x1,y1,t0:t,dur,cb};f.gBlk=t+dur+.15;f.ifr=Math.max(f.ifr||0,t+dur+.12);f.vx=f.vy=0;f.gAct=t+dur+.05;(E.so='hornet',whoosh());
 const r0=f.r;fx({k:'ghbow',low:1,dur:.35,draw:(g2,k)=>{g2.save();g2.translate(sx+Math.cos(ang)*d*Math.min(1,k*3)*.6,sy+Math.sin(ang)*d*Math.min(1,k*3)*.6);g2.rotate(ang);g2.globalAlpha=(1-k)*.9;g2.fillStyle='#000';g2.beginPath();g2.moveTo(r0*1.6,0);g2.quadraticCurveTo(-r0*.4,-r0*2.6*(.6+k),-r0*2.8,-r0*1.1);g2.quadraticCurveTo(-r0*1.2,0,-r0*2.8,r0*1.1);g2.quadraticCurveTo(-r0*.4,r0*2.6*(.6+k),r0*1.6,0);g2.shadowColor='#e6ecff';g2.shadowBlur=r0*.6;g2.fill();g2.shadowBlur=0;g2.fill();const og=g2.createLinearGradient(r0*1.6,0,-r0*2.8,0);og.addColorStop(0,'rgba(255,255,255,.98)');og.addColorStop(.45,'rgba(215,225,255,.55)');og.addColorStop(1,'rgba(255,255,255,0)');g2.strokeStyle=og;g2.lineWidth=Math.max(2,r0*.1);g2.lineJoin='round';g2.stroke();g2.restore();}});}
/* idle black dash: the dodge. Returns true when the hit is avoided */
E.ghDef=(f,src,n,o)=>{const S=ST.ghost,t=T();if(!(n>0))return false;
 if(f.foc&&t<f.foc){f.foc=0;f.gLock=0;f.frz=t+S.hlStun;f.skip=0;f.gAct=0;f.gStunT=t+S.hlStun;flt('INTERRUPTED','#fff',f);sh(4);(E.so='hornet',thud());bigBoom(f.x,f.y,f.r,'explosions/holy-explosion',['#fff','#cfe0ff','#8aa4ff'],1.7);
  burst(f.x,f.y,22,['#fff','#e9f0ff'],460,4,0,.5);for(let i=0;i<3;i++)schedF(f,i*.09,()=>ring(f.x,f.y,f.r*(2.4+i*1.4),i?'#c9d6ff':'#fff',.4));return false;}
 if(o.sure||o.tru||t<f.dashT||f.gAct>t||f.frz>t||f.tw||f.kb||f.gDash||!E.mv('ghost','dash'))return false;
 const a=src&&src.x!==undefined?Math.atan2(f.y-src.y,f.x-src.x):rnd()*6.28,side=rnd()<.5?1:-1;let dx=Math.cos(a+side*1.2),dy=Math.sin(a+side*1.2);
 const d=S.dsDist;let x1=f.x+dx*d,y1=f.y+dy*d;if(x1<AR.x+f.r||x1>AR.x+AR.w-f.r||y1<AR.y+f.r||y1>AR.y+AR.h-f.r){dx=-dx;dy=-dy;x1=f.x+dx*d;y1=f.y+dy*d;}
 x1=cl(x1,AR.x+f.r,AR.x+AR.w-f.r);y1=cl(y1,AR.y+f.r,AR.y+AR.h-f.r);
 f.dashT=t+S.dsCd;gGo(f,x1,y1,S.dsT);f.lab='DASH';
 return true;};
/* spells */
function gSpellFx(f,black){f.gBlk=T()+(black?1.3:.5);}
function gVS(f,dirx,black){const S=ST.ghost,R=(black?S.ssR:S.vsR)*f.r/30,sp=black?S.ssSp:S.vsSp,seen=new Map(),sx=f.x+dirx*f.r*1.4,tl=.55+rnd()*1.1;gCharge(f,black,S.csT*.5);f.gAct=T()+S.csT+.1;f.frz=T()+S.csT;f.gLock=1;f.fa=dirx>0?0:Math.PI;f.vx=f.vy=0;if(black)f.gBlk=T()+S.csT+.8;
 (E.so='hornet',whoosh());ring(f.x,f.y,f.r*2.2,black?'#000':'#fff',.3);
 schedF(f,S.csT*.5,()=>{if(!gOK(f)){return;}f.gLock=0;(E.so='gerson',whoosh());sh(black?6:3);gRelease(sx,f.y,R*1.1,black,black?'shadow/shadow-burst':'holy/holy-nova');
  addH({k:'ghvs',src:f,x:sx,y:f.y,r:0,life:3,o:{},
   upd:(h,dt)=>{if(!gOK(f)){h.life=0;return;}h.x+=dirx*sp*dt;if(rnd()<dt*60)burst(h.x-dirx*R,h.y+(rnd()-.5)*R*1.4,1,black?['#000','#c9d4f5']:['#fff','#cfe0ff'],90,3,0,.4);if(h.x<AR.x-200||h.x>AR.x+AR.w+200)h.life=0;
    for(const o of gFoes(f)){if(Math.hypot(o.x-h.x,o.y-h.y)>R+o.r)continue;const nt=seen.get(o)||0;if(T()<nt)continue;seen.set(o,black?T()+S.ssTick:1e9);if(gDmg(f,o,black?S.ssDmg:S.vsDmg,120)){spr('spark',o.x,o.y,1.2);burst(o.x,o.y,8,black?['#000','#fff']:['#fff','#cfe0ff'],300,4,0,.4);if(!black)gSoulBurst(o.x,o.y,R*.8,'#fff',.35);}}},
   draw:(g2,h)=>{gFireball(g2,h.x,h.y,R,dirx,black,T()*9,tl);}});});
 schedF(f,S.csT,()=>{f.gLock=0;});}
function ghDive(f,black){const S=ST.ghost,t0=T(),sc=black?S.ddScale:1,hitR=f.r*(black?1.9:1.2),dst=AR.y+AR.h-f.r-3,seen=new Set();if(f.y>=dst-4){f.y=Math.max(AR.y+f.r+10,dst-60);}
 f.gAct=T()+3;f.frz=T()+3;f.gLock=1;f.gPass=1;f.vx=f.vy=0;f.gDive=black?2:1;gCharge(f,black,.28);if(black)f.gBlk=T()+3;f.fa=Math.PI/2;(E.so='hornet',whoosh());ring(f.x,f.y,f.r*2.4,black?'#000':'#fff',.3);
 f.gFall=T()+.28;   /* short wind-up, then the fall (handled in the tick) */f.gDiveCfg={black,sc,hitR,dst,seen};}
function gDiveLand(f){const S=ST.ghost,c=f.gDiveCfg,R=(c.black?S.ddExp:S.dvExp)*f.r/30;f.gDive=0;f.gFall=0;f.gLock=0;f.gPass=0;f.gDiveCfg=null;f.y=Math.min(f.y,AR.y+AR.h-f.r);sh(c.black?12:8);(E.so='gerson',thud());
 gRelease(f.x,f.y,R*.8,c.black);for(let i=0;i<10;i++){const sd=i<5?-1:1,hh=R*(.5+rnd()*.9);fx({k:'ghsp',low:1,dur:.5,draw:(g2,k)=>{g2.save();g2.globalAlpha=1-k;g2.fillStyle=c.black?'#000':'#fff';g2.shadowColor=c.black?'#fff':'#fff';g2.shadowBlur=c.black?8:16;const px=f.x+sd*(.2+(i%5)*.17)*R*(.4+k),h2=hh*Math.min(1,k*5)*(1-k*.4);g2.beginPath();g2.moveTo(px-6,f.y+f.r);g2.lineTo(px,f.y+f.r-h2);g2.lineTo(px+6,f.y+f.r);g2.fill();g2.restore();}});}
 gSoulBurst(f.x,f.y,R,c.black?'#000':'#fff',.6);ring(f.x,f.y,R,c.black?'#000':'#fff',.45);ring(f.x,f.y,R*.6,c.black?'#2a2f45':'#cfe0ff',.35);burst(f.x,f.y,c.black?34:24,c.black?['#000','#2a2f45','#fff']:['#fff','#cfe0ff','#9fb4ff'],c.black?620:520,5,0,.6);
 if(E.vfx)E.vfx(c.black?'explosions/shadow-explosion':'explosions/holy-explosion',f.x,f.y,{w:R*2.4,tint:c.black?'#101018':'#e8f0ff'});
 for(const o of gFoes(f))if(Math.hypot(o.x-f.x,o.y-f.y)<R+o.r)gDmg(f,o,c.black?S.ddExpDmg:S.dvExpDmg,200);
 f.frz=T()+.35;f.gAct=T()+.4;}
function gWraith(f,black){const S=ST.ghost,n=S.hwN+(black?1:0),R=(black?S.swR:S.hwR)*f.r/30,cx=f.x,cy=f.y-f.r*1.1-R*.55,col=black?'#000':'#fff';
 f.gAct=T()+.5+n*S.hwInt+.3;f.frz=f.gAct;f.gLock=1;f.vx=f.vy=0;if(black)f.gBlk=f.gAct+.2;f.fa=-Math.PI/2;(E.so='hornet',whoosh());ring(f.x,f.y,f.r*2.2,col,.3);gCharge(f,black,.4);
 schedF(f,.4,()=>{if(!gOK(f))return;(E.so='gerson',thud());
  const cxx=f.x,cyy=f.y-f.r*1.1-R*.55;
  gRelease(cxx,cyy,R*.3,black,black?'shadow/shadow-burst':'holy/holy-nova');
  const NR=black?17:15,dur2=.5+n*S.hwInt;
  /* one blended burst: a crown of curved, tapering soul-flames fused at a bright core, drawn as a single union so nothing looks stamped */
  fx({k:'ghhw',low:1,dur:dur2,draw:(g2,k)=>{g2.save();const tt=k*dur2,fa=Math.min(1,(1-k)*2.2),pu=1-Math.pow(1-Math.min(1,tt/.22),3),cy2=cyy+R*.45,
    pulse=1+.07*Math.sin(tt*S.hwInt>0?tt/S.hwInt*Math.PI*2:0)*(1-k),sc=pu*pulse;
   const shape=(grow)=>{g2.beginPath();g2.moveTo(cxx+R*.2*sc,cy2);g2.arc(cxx,cy2,R*.2*sc*grow,0,7);
    for(let i=0;i<NR;i++){const u=(i+.5)/NR,th=-Math.PI*(-.06+1.12*u)-.0,lenK=(i%2?.8:1)*(.5+.5*Math.pow(Math.sin(Math.PI*u),.7))*(.9+.1*Math.sin(i*2.3)),Lr=R*lenK*sc*grow,hw=R*(black?.1:.095)*(1+.4*(i%2?0:1))*Math.min(1,pu*1.5),curl=R*.62*lenK*sc*(i%2?.85:1)+Math.sin(tt*5+i)*R*.02;
     const ca=Math.cos(th),sa=Math.sin(th),px=-sa,py=ca,bx=cxx+ca*R*.12,by=cy2+sa*R*.12,tx=cxx+ca*Lr+px*curl*1.0,ty=cy2+sa*Lr*.94+py*curl*1.0;
     const O=(s,w)=>[cxx+ca*Lr*s+px*(curl*Math.pow(s,1.6)+w),cy2+sa*Lr*s*.94+py*(curl*Math.pow(s,1.6)+w)];
     const A1=O(.3,hw*1.1),A2=O(.72,hw*.7),B1=O(.74,-hw*.5),B2=O(.32,-hw*.9);
     g2.moveTo(bx+px*hw,by+py*hw);g2.bezierCurveTo(A1[0],A1[1],A2[0],A2[1],tx,ty);g2.bezierCurveTo(B1[0],B1[1],B2[0],B2[1],bx-px*hw,by-py*hw);g2.closePath();}};
   g2.globalAlpha=fa;
   /* wide soft aura */
   const au=g2.createRadialGradient(cxx,cy2,R*.1,cxx,cy2,R*1.2);au.addColorStop(0,black?'rgba(0,0,0,.8)':'rgba(255,255,255,.65)');au.addColorStop(.55,black?'rgba(0,0,0,.35)':'rgba(205,220,255,.25)');au.addColorStop(1,'rgba(255,255,255,0)');g2.fillStyle=au;g2.beginPath();g2.arc(cxx,cy2,R*1.2,0,7);g2.fill();
   if(!black){g2.shadowColor='#fff';g2.shadowBlur=R*.22;const gr=g2.createRadialGradient(cxx,cy2,0,cxx,cy2,R*sc);gr.addColorStop(0,'#fff');gr.addColorStop(.55,'rgba(255,255,255,.95)');gr.addColorStop(1,'rgba(185,205,255,.55)');g2.fillStyle=gr;shape(1);g2.fill();g2.shadowBlur=0;
    g2.fillStyle='rgba(255,255,255,.95)';shape(.55);g2.fill();}
   else{const og=g2.createRadialGradient(cxx,cy2,R*.1,cxx,cy2,R*sc*1.04);og.addColorStop(0,'rgba(255,255,255,.2)');og.addColorStop(.55,'rgba(225,232,255,.7)');og.addColorStop(1,'rgba(255,255,255,1)');
    g2.shadowColor='#c9d4f5';g2.shadowBlur=R*.3;g2.strokeStyle=og;g2.lineWidth=Math.max(3,R*.03);g2.lineJoin='round';shape(1);g2.stroke();g2.shadowBlur=0;
    g2.fillStyle='#000';shape(1);g2.fill();
    const bl=g2.createRadialGradient(cxx,cy2,R*.05,cxx,cy2,R*.5*sc);bl.addColorStop(0,'rgba(0,0,0,1)');bl.addColorStop(.7,'rgba(0,0,0,.95)');bl.addColorStop(1,'rgba(0,0,0,0)');g2.fillStyle=bl;g2.beginPath();g2.arc(cxx,cy2,R*.5*sc,0,7);g2.fill();}
   /* bright core + drifting souls */
   g2.shadowBlur=R*.2;g2.shadowColor='#fff';g2.fillStyle=black?'rgba(255,255,255,.9)':'#fff';g2.beginPath();g2.ellipse(cxx,cy2,R*.07*sc,R*.12*sc,0,0,7);g2.fill();g2.shadowBlur=0;
   g2.fillStyle=black?'#e6ecff':'#fff';for(let i=0;i<16;i++){const q=(tt*1.4+i*.173)%1,th=-Math.PI*(.05+.9*((i*.618)%1)),d=R*(.35+.75*q);g2.globalAlpha=fa*(1-q)*.8;g2.beginPath();g2.arc(cxx+Math.cos(th)*d,cy2+Math.sin(th)*d*.94,1.6+(i%3)*.9,0,7);g2.fill();}
   g2.restore();}});
  for(let i=0;i<n;i++)schedF(f,i*S.hwInt,()=>{if(!gOK(f))return;for(const o of gFoes(f))if(Math.hypot(o.x-cxx,o.y-cyy)<R+o.r)gDmg(f,o,black?S.swDmg:S.hwDmg,160);burst(cxx,cyy,8,black?['#000','#fff']:['#fff','#cfe0ff'],360,4,0,.4);if(i%2===0)(E.so='gerson',thud());});});
 schedF(f,.4+n*S.hwInt+.3,()=>{f.gLock=0;});}
function gFocus(f){const S=ST.ghost,t=T();f.spN=0;f.foc=t+S.hlT;f.frz=t+S.hlT+.05;f.gAct=t+S.hlT+.1;f.gLock=1;f.vx=f.vy=0;f.lab='FOCUS';(E.so='hornet',whoosh());
 schedF(f,S.hlT,()=>{if(!f.foc||T()<f.foc-.02)return;f.foc=0;f.gLock=0;if(!gOK(f))return;const n=Math.min(f.mx-f.hp,S.hlAmt);f.hp+=n;flt('+'+Math.round(n),'#fff',f);burst(f.x,f.y,20,['#fff','#e8f1ff'],360,4,0,.6);ring(f.x,f.y,f.r*3,'#fff',.4);if(E.vfx)E.vfx('holy/holy-heal',f.x,f.y,{w:f.r*5});});}
function gCast(f,kind,en){const S=ST.ghost;f.spN=(f.spN||0)+1;
 if(kind==='side'){const dirx=en&&en.x<f.x?-1:1;f.vsN=(f.vsN||0)+1;const dk=f.vsN%2===0;f.lab=dk?'SHADE SOUL':'VENGEFUL SPIRIT';gVS(f,dirx,dk);}
 else if(kind==='down'){f.dvN=(f.dvN||0)+1;const dk=f.dvN%2===0;f.lab=dk?'DESCENDING DARK':'DESOLATE DIVE';ghDive(f,dk);}
 else{f.hwN2=(f.hwN2||0)+1;const dk=f.hwN2%2===0;f.lab=dk?'ABYSS SHRIEK':'HOWLING WRAITHS';gWraith(f,dk);}}
const _tkGh=E.tick;E.tick=dt=>{_tkGh(dt);const S=ST.ghost,t=T();for(const f of F){if(f.id!=='ghost'||f.dead||f.dying||f.domHold)continue;
 if(!f.gDive)f.gPass=0;f.next=1e9;if(f.soulN===undefined){f.soulN=0;f.spN=0;f.dashT=0;f.gAct=0;f.slN=t+.3;}
 if(f.hid)continue;
 /* dash movement */
 if(f.gDash){const d=f.gDash,k=Math.min(1,(t-d.t0)/d.dur),e=1-(1-k)*(1-k);f.x=d.x0+(d.x1-d.x0)*e;f.y=d.y0+(d.y1-d.y0)*e;f.vx=f.vy=0;gAfter(f,'#000');if(k>=1){f.gDash=0;const a=Math.atan2(d.y1-d.y0,d.x1-d.x0);f.vx=Math.cos(a)*f.sp;f.vy=Math.sin(a)*f.sp;if(d.cb)d.cb();}continue;}
 /* dive fall */
 if(f.gDive&&f.gFall&&t>=f.gFall){const c=f.gDiveCfg;if(!c){f.gDive=0;continue;}const y0=f.y;f.y+=S.dvSp*dt;f.vx=f.vy=0;{const q=E.fit(f.x,f.y,f.r);f.x=q[0];c.blk=(q[1]<f.y-.01)||(t>f.gFall+2.5);f.y=q[1];}gAfter(f,c.black?'#000':'#fff');for(let q=0;q<3;q++)burst(f.x+(rnd()-.5)*f.r*2,f.y-f.r*(.5+rnd()),1,c.black?['#000','#c9d4f5']:['#fff','#cfe0ff'],160,3,0,.4);
  for(const o of gFoes(f)){if(c.seen.has(o))continue;if(Math.hypot(o.x-f.x,o.y-f.y)<c.hitR+o.r){c.seen.add(o);gDmg(f,o,c.black?S.ddDmg:S.dvDmg,150);spr('spark',o.x,o.y,1.4);}}
  if(f.y>=c.dst||c.blk)gDiveLand(f);continue;}   /* also lands when the arena edge (plus notches, angled bottoms) stops the fall */
 if(f.gAct>t||f.frz>t||f.tw||f.kb||f.jst)continue;
 if(f.gLock&&!f.foc&&!f.gDive)f.gLock=0;
 const preview=/[?&]preview=/.test(location.search);
 const en=gFoes(f);if(!en.length)continue;
 /* heal every 2 spells */
 if(!preview&&(f.spN||0)>=S.hlEvery&&f.soulN>=S.hlCost&&f.hp<f.mx*.9&&E.mv('ghost','focus')){f.soulN-=S.hlCost;gFocus(f);continue;}
 if(f.soulN>=S.cost){if(!f.sRdy)f.sRdy=t;}else f.sRdy=0;
 if(!preview&&f.soulN>=S.cost&&t-f.sRdy>=S.spDelay&&E.mv('ghost','soul')){f.sRdy=0;let b=null,bd=1e9;for(const o of en){const d=Math.hypot(o.x-f.x,o.y-f.y);if(d<bd){bd=d;b=o;}}
  if(b){f.soulN-=S.cost;const dx=b.x-f.x,dy=b.y-f.y,kind=dy>Math.abs(dx)*.6?'down':-dy>Math.abs(dx)*.6?'up':'side',gap=b.r+f.r+2*E.R0;   /* gap of one normal character width between the two balls */
   let x1=b.x,y1=b.y;if(kind==='side'){const sd=dx>=0?-1:1;x1=b.x+sd*gap;if(x1<AR.x+f.r||x1>AR.x+AR.w-f.r)x1=b.x-sd*gap;y1=b.y;}else if(kind==='down')y1=b.y-gap;else y1=b.y+gap;
   x1=cl(x1,AR.x+f.r,AR.x+AR.w-f.r);y1=cl(y1,AR.y+f.r,AR.y+AR.h-f.r);
   const dd=Math.hypot(x1-f.x,y1-f.y);if(dd<24){gCast(f,kind,b);continue;}
   f.gAct=t+9;gGo(f,x1,y1,cl(dd/1450,.1,.4),()=>{f.gAct=0;if(gOK(f)){const bb=gFoes(f).includes(b)?b:nearest(f,gFoes(f))||b;gCast(f,kind,bb);}});continue;}}
 /* nail */
 if(t<f.slN||!E.mv('ghost','nail'))continue;
 const reach=S.nlen+f.r*.3;let b=null,bd=1e9;for(const o of en){const d=Math.hypot(o.x-f.x,o.y-f.y);if(d<reach+o.r*.8&&d<bd){bd=d;b=o;}}
 if(!b)continue;
 const a=Math.atan2(b.y-f.y,b.x-f.x);f.slN=t+S.slCd;f.swT=t;f.swD=-(f.swD||1);f.fa=a;f.lab='NAIL';hoSlashFx(f,a,reach,f.swD);(E.so='hornet',E.sfx('hoSwing',1,jit(1,.04)));let n=0;
 for(const o of en){const d=Math.hypot(o.x-f.x,o.y-f.y);if(d>reach+o.r)continue;const ad=Math.abs(rotD(a,Math.atan2(o.y-f.y,o.x-f.x)));if(ad>S.slArc+Math.asin(Math.min(1,o.r/Math.max(d,1))))continue;
  if(dmg(f,o,S.nd,{snd:1,kb:70})){n++;spr('spark',o.x,o.y,.9);}}
 if(n){gGain(f,1);burst(f.x+Math.cos(a)*reach*.8,f.y+Math.sin(a)*reach*.8,6,['#fff','#cfd8ee'],220,3,0,.3);}}};
const gPrev=k=>(f,tg)=>{const en=tg||eN(f);f.soulN=0;if(k==='focus'){f.hp=Math.min(f.hp,f.mx*.6);gFocus(f);return;}
 const dk=k==='ss'||k==='dark'||k==='shriek';if(k==='vs'||k==='ss')gVS(f,en&&en.x<f.x?-1:1,dk);else if(k==='dive'||k==='dark')ghDive(f,dk);else gWraith(f,dk);};
/* ===== GUY WITH NO NAME (V52) ===== */
{const gnHat=(x,y,r,rot,col,dk)=>{g.save();g.translate(x,y-r*.03);g.rotate(rot);g.scale(1.22,1.15);g.lineJoin='round';g.lineWidth=2.5;g.strokeStyle=dk;g.fillStyle=col;
  g.beginPath();g.moveTo(-r*.46,-r*.04);g.lineTo(-r*.42,-r*.52);g.quadraticCurveTo(-r*.3,-r*.66,-r*.1,-r*.6);g.quadraticCurveTo(0,-r*.42,r*.1,-r*.6);g.quadraticCurveTo(r*.3,-r*.66,r*.42,-r*.52);g.lineTo(r*.46,-r*.04);g.closePath();g.fill();g.stroke();
  g.fillStyle=dk;g.fillRect(-r*.45,-r*.2,r*.9,r*.11);   /* hat band */
  g.fillStyle=col;g.beginPath();g.moveTo(-r*1.12,r*.02);g.quadraticCurveTo(-r*.5,-r*.16,0,-r*.1);g.quadraticCurveTo(r*.5,-r*.16,r*1.12,r*.02);g.quadraticCurveTo(r*.6,r*.2,0,r*.22);g.quadraticCurveTo(-r*.6,r*.2,-r*1.12,r*.02);g.closePath();g.fill();g.stroke();g.restore();};
const gnHand=(x,y,r,rot)=>{g.beginPath();g.ellipse(x,y,r*.22,r*.31,rot||0,0,7);g.fillStyle='#919CB7';g.fill();g.lineWidth=3;g.strokeStyle='#7B543B';g.stroke();};
L.nameless=f=>{const r=f.r,t=T(),q=f.gnF,d=q?q.d:1;
 if(!q){gnHand(f.x-r*1.0,f.y+r*.22,r,.25);gnHand(f.x+r*1.0,f.y+r*.22,r,-.25);body(f,'#919CB7','#7B543B');gnHat(f.x,f.y-r*.66,r,0,'#8B5A2B','#4a2d12');}
 else{const rc=Math.max(0,1-(t-(f.gnLs||0))/.09),kick=r*.16*rc;
  body(f,'#919CB7','#7B543B');gnHat(f.x+d*r*.04,f.y-r*.56,r,d*.2,'#8B5A2B','#4a2d12');
  g.save();g.translate(f.x+d*(r*1.0-kick),f.y+r*.14-rc*r*.07);g.scale(d*1.3,1.3);g.rotate(-rc*.14);g.lineJoin='round';g.lineWidth=2;g.strokeStyle='#0c0c10';
  g.fillStyle='#5a3a22';g.beginPath();g.moveTo(-r*.12,-r*.02);g.lineTo(r*.12,-r*.04);g.lineTo(r*.02,r*.46);g.lineTo(-r*.2,r*.4);g.closePath();g.fill();g.stroke();   /* grip */
  g.fillStyle='#8a8f9c';g.fillRect(r*.08,-r*.2,r*.98,r*.13);g.strokeRect(r*.08,-r*.2,r*.98,r*.13);   /* barrel */
  g.fillStyle='#5f636d';g.fillRect(-r*.2,-r*.24,r*.46,r*.26);g.strokeRect(-r*.2,-r*.24,r*.46,r*.26);   /* frame */
  g.beginPath();g.arc(r*.14,-r*.12,r*.17,0,7);g.fillStyle='#7a7f8a';g.fill();g.stroke();   /* cylinder */
  g.fillStyle='#1a1a1e';g.beginPath();g.moveTo(-r*.2,-r*.24);g.lineTo(-r*.3,-r*.36);g.lineTo(-r*.12,-r*.24);g.closePath();g.fill();   /* hammer */
  gnHand(-r*.02,r*.12,r,0);g.restore();}
 hpt(f,'#fff','#000');};
const _nnGn=E.nextName;E.nextName=f=>f.id==='nameless'?(f.gnF?'FIRING':T()<(f.gnR||0)?'RELOADING':'READY'):_nnGn(f);
const gnShoot=(f,q)=>{const S=ST.nameless,t=T(),d=q.d,y=f.y+f.r*.02,x0=f.x+d*f.r*2.3,xe=d>0?AR.x+AR.w:AR.x;f.gnLs=t;
 E.so='nameless';play('gnShot',1,1);sh(2);
 fx({k:'line',low:1,x1:x0,y1:y,x2:xe,y2:y,w:9,c:'rgba(255,214,40,.8)',dur:.16});fx({k:'line',low:1,x1:x0,y1:y,x2:xe,y2:y,w:4,c:'#fff8c0',dur:.12});
 E.vfx('scifi/muzzle-flash',x0+d*f.r*.15,y,{w:f.r*2.6,rot:d>0?0:Math.PI,tint:'#ffd84a'});
 if(q.n%2===0)E.vfx('smoke/gunpowder-smoke',x0,y,{w:f.r*1.8,tint:'#e8e2d0'});
 burst(x0,y,5,['#ffd84a','#fff3a0','#ff9d2e'],220,2.5,0,.25,d>0?0:Math.PI);
 for(const e of gFoes(f)){if((e.x-f.x)*d<=0||Math.abs(e.y-y)>=e.r)continue;
  if(dmg(f,e,S.sDmg,{noifr:1,snd:1})!==false){const hx=e.x-d*e.r;E.vfx('scifi/bullet-impact',hx,y,{w:e.r*1.1,rot:d>0?Math.PI:0,tint:'#ffd84a'});burst(hx,y,4,['#ffd84a','#fff'],180,2.5,0,.25,d>0?Math.PI:0);}}};
const _tkGn=E.tick;E.tick=dt=>{_tkGn(dt);const S=ST.nameless,t=T();for(const f of F){if(f.id!=='nameless'||f.dead||f.dying||f.domHold)continue;
 f.next=1e9;if(f.gnR===undefined){f.gnR=t+.4;f.gnF=null;f.gnP=1;}
 if(f.gnF){const q=f.gnF;
  if(f.kb||f.tw||f.hid||f.jst){f.gnF=null;f.gnR=t+S.reload;f.gnT0=t;continue;}   /* knocked out of it */
  f.frz=Math.max(f.frz,t+.08);f.vx=f.vy=0;
    if(q.n<S.shots&&t>=q.nt){gnShoot(f,q);q.n++;q.nt=t+S.sInt;}
  f.gnP=1-q.n/S.shots;
  if(q.n>=S.shots&&t>=q.nt-S.sInt+.12){f.gnF=null;f.frz=0;f.gnR=t+S.reload;f.gnT0=t;E.so='nameless';play('gnReload',1,1);const a=Math.atan2(q.vy0,q.vx0);f.vx=Math.cos(a)*f.sp;f.vy=Math.sin(a)*f.sp;}
  continue;}
 if(t<f.gnR){f.gnP=cl((t-f.gnT0)/S.reload,0,1);if(f.gnT0===undefined)f.gnP=1;continue;}
 f.gnP=1;
 if(f.frz>t||f.tw||f.kb||f.jst||f.hid||E.ctl&&E.ctl.ended&&E.ctl.ended())continue;
 let best=null,bd=1e9;for(const e of gFoes(f)){const dx=e.x-f.x;if(Math.abs(e.y-f.y)<=S.tol&&Math.abs(dx)>f.r&&Math.abs(dx)<bd){bd=Math.abs(dx);best=e;}}
 if(best){f.gnF={d:best.x>f.x?1:-1,n:0,nt:t+S.wind,vx0:f.vx||1,vy0:f.vy||0};f.vx=f.vy=0;f.frz=t+.08;f.gnP=1;}
}};}
IMPL.nameless={};
/* ===== V52.5: big cosmetic explosions (self stuns + phase changes) ===== */
function bigBoom(x,y,r,key,cols,k){k=k||1;E.vfx(key,x,y,{w:r*9*k,tint:cols[0]});E.vfx(key,x,y,{w:r*5.5*k,tint:cols[1]||cols[0]});
 for(let i=0;i<3;i++)schedF({gen:0,dead:0},i*.07,()=>{ring(x,y,r*(3+i*2.2)*k,cols[i%cols.length],.4+.08*i);});
 burst(x,y,Math.round(30*k+14),cols,520*Math.min(k,2),5,0,.7);sh(Math.min(18,6+4*k));}
E.bigBoom=bigBoom;
const FEWPH={minos:1,sisyphus:1,asriel:1,warden:1,edragon:1,undyne:1,zmart:1,flowery:1,trobbio:1,ttrob:1,mah:1,hornet:1,plasmidia:1,ghost:1};
const PHKEYS=['ph','ph2','p2','sub','as2','half','rage','last','brk','tfing','phN','fwSt','om','sup'];
const _tkPb=E.tick;E.tick=dt=>{_tkPb(dt);for(const f of F){if(f.dead||f.minion||f.clone||f.dummy)continue;
 if(!f.phMax){f.phMax={};for(const k of PHKEYS)f.phMax[k]=+f[k]||0;f.phT=T()+1;continue;}
 let up=0;for(const k of PHKEYS){const v=+f[k]||0;if(v>f.phMax[k]){f.phMax[k]=v;up=1;}}
 if(up&&T()>f.phT){f.phT=T()+.8;const sec=SECTIONS.find(q=>q.id===f.id)||{},c1=sec.line||'#fff',c2=sec.fill||'#fff',k=FEWPH[f.id]?2.1:1.4;
  bigBoom(f.x,f.y,f.r,'explosions/big-explosion',[c2,c1,'#fff'],k);sFlash(c1,.22*Math.min(k,1.5));}}};
/* ===== VICIOUS BEE (V53) ===== */
{const BC='#2F4E66',BL='#BCE6EA';
const bTri=(g,x,y,w,h,al,dk)=>{const ry=w*.45;g.save();g.globalAlpha=al;g.lineJoin='round';g.fillStyle=BL;g.beginPath();g.moveTo(x-w,y);g.lineTo(x,y-h);g.lineTo(x+w,y);g.ellipse(x,y,w,ry,0,0,Math.PI);g.closePath();g.fill();
 g.fillStyle=dk;g.beginPath();g.moveTo(x,y-h);g.lineTo(x+w,y);g.ellipse(x,y,w,ry,0,0,Math.PI/2);g.lineTo(x,y);g.closePath();g.fill();
 g.strokeStyle=BC;g.lineWidth=2.5;g.beginPath();g.moveTo(x-w,y);g.lineTo(x,y-h);g.lineTo(x+w,y);g.ellipse(x,y,w,ry,0,0,Math.PI);g.closePath();g.stroke();g.restore();};
const bSp=[];const bHH=(s,age)=>age<s.up?s.H*(1-Math.pow(1-age/s.up,2)):age<s.up+s.stay?s.H:s.H*Math.max(0,1-(age-s.up-s.stay)/s.rt);
const bSpike=(f,x0,y0)=>{const S=ST.bee,rx=S.spR,ry=rx*.45,x=cl(x0,AR.x+rx*.4,AR.x+AR.w-rx*.4),y=cl(y0,AR.y+ry*.4,AR.y+AR.h-ry*.4),tel=S.tel,stay=S.stay,H=rx*3.8;
 fx({k:'bsi',low:1,dur:tel,draw:(g,k)=>{g.save();g.fillStyle='rgba(255,30,30,'+(.06+.5*k)+')';g.strokeStyle='rgba(255,70,70,'+(.25+.6*k)+')';g.lineWidth=2.5;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.stroke();g.restore();}});
 schedF(f,tel,()=>{if(f.dead)return;(E.so='bee',play('beeSpike',1,1));sh(2);burst(x,y,8,[BL,'#fff','#8fb8c4'],260,3,120,.4);
  const up=.07,rt=.28,tot=up+stay+rt;bSp.push({f,x,y,rx,ry,H,up,stay,rt,tot,t0:T(),hit:new Set()});   /* V53.1: the spike hurts anything on it (indicator and the lower half of the spike) the whole time it is out, but each target only once per spike */

  fx({k:'bsp',dur:tot,draw:(g,k)=>{const el=k*tot,hh=el<up?H*(1-Math.pow(1-el/up,2)):el<up+stay?H:H*(1-(el-up-stay)/rt),al=el<up+stay?1:1-(el-up-stay)/rt;g.save();g.globalAlpha=al;g.lineJoin='round';
   g.fillStyle='rgba(20,30,40,.55)';g.beginPath();g.ellipse(x,y,rx*.5,ry*.5,0,0,7);g.fill();bTri(g,x,y,rx*.42,hh,al,'#7fb0bd');g.restore();}});});};
const bFoes=f=>foes(f).filter(e=>!e.hid&&!e.dead&&Math.hypot(e.x-f.x,e.y-f.y)<=ST.bee.rad);
function bTrack(f){const S=ST.bee;for(let w=0;w<S.stN;w++)schedF(f,w*S.stInt,()=>{for(const e of bFoes(f))bSpike(f,e.x,e.y);});}
function bStorm(f){const S=ST.bee,n=Math.round(S.sgDur/S.sgInt);for(let i=0;i<n;i++)schedF(f,i*S.sgInt,()=>{const a=rnd()*6.2832,d=Math.sqrt(rnd())*S.rad;bSpike(f,f.x+Math.cos(a)*d,f.y+Math.sin(a)*d);});}
const bDur=s=>(s.stN-1)*s.stInt+s.tel+s.stay+.4,sDur=s=>s.sgDur+s.tel+s.stay+.4;
IMPL.bee={track:[(f)=>bTrack(f),bDur],storm:[(f)=>bStorm(f),sDur]};
L.bee=f=>{const r=f.r,t=T();
 if(f.bDorm){bTri(g,f.x,f.y+r*.9,r*.4,r*2.2,1,'#7fb0bd');return;}
 const k=f.bRise0?Math.min(1,(t-f.bRise0)/.7):1,e=1-Math.pow(1-k,2),oy=f.y;
 if(k<1){bTri(g,f.x,f.y+r*.9,r*.4,r*2.2,1-e,'#7fb0bd');
  g.save();g.beginPath();g.rect(f.x-r*3,f.y-r*4,r*6,r*5+r*.9);g.clip();f.y+=(1-e)*r*2.4;}
  body(f,BC,BL);
 hpt(f,'#fff','#000');f.y=oy;if(k<1)g.restore();};
const _nhB=E.noHp;E.noHp=f=>(f.id==='bee'&&f.bDorm)||(_nhB&&_nhB(f));
const _nnB=E.nextName;E.nextName=f=>(f.id==='bee'||f.id==='wbee')&&(f.bDorm||f.bPh==='move')?(f.bDorm?'BURIED':'MOVING'):_nnB(f);
const bPick=f=>{const S=ST.bee;const [x,y]=E.fit(AR.x+f.r+rnd()*(AR.w-2*f.r),AR.y+f.r+rnd()*(AR.h-2*f.r),f.r);f.bDx=x;f.bDy=y;f.bD0=Math.max(40,Math.hypot(x-f.x,y-f.y));f.bPh='move';f.bMt=T();f.next=1e9;f.lab='MOVING';f.n0=T();};
E.bPick=bPick;const _tkBe=E.tick;E.tick=dt=>{_tkBe(dt);const t=T();for(let i=bSp.length-1;i>=0;i--){const s=bSp[i],age=t-s.t0;if(age>s.tot||s.f.dead){bSp.splice(i,1);continue;}const hh=bHH(s,age),S=ST.bee;
  for(const e of foes(s.f)){if(e.hid||e.dead||s.hit.has(e))continue;const ax=(e.x-s.x)/(s.rx+e.r*.45),ay=(e.y-s.y)/(s.ry+e.r*.45);let hit=ax*ax+ay*ay<1;
   if(!hit&&hh>4){const up=s.y-e.y;if(up>-e.r*.3&&up<hh*.5+e.r*.4&&Math.abs(e.x-s.x)<=s.rx*.42*(1-Math.max(0,up)/s.H)+e.r*.8)hit=true;}
   if(hit&&dmg(s.f,e,S.sDmg,{noifr:1,snd:1})!==false)s.hit.add(e);else if(hit)s.hit.add(e);}}
 for(const f of F){if(f.id!=='bee')continue;if(f.dead){if(!f.bDeadSnd){f.bDeadSnd=1;E.so=null;play('beeDie',1,1);}continue;}if(f.dying)continue;
 if(f.bPh===undefined){f.bDorm=1;f.bPh='dorm';f.untg=1;f.gPass=1;f.next=1e9;f.vx=f.vy=0;f.invT=1e9;f.bP=0;if(E.D1V1){f.bDorm=0;(E.so='bee',play('beeWake',1,1));f.bPh='rise';f.bRise0=t;f.untg=1;f.gPass=1;f.invT=t+.75;f.frz=t+.75;}}
 if(f.kb&&f.bPh!=='dorm'&&f.bPh!=='rise')continue;   /* V54.1: knockback (Flying) moves them for real */
 if(f.bPh==='dorm'){f.frz=Math.max(f.frz,t+.1);f.vx=f.vy=0;f.next=1e9;f.bP=0;
  for(const e of F){if(e.dead||e.hid||e.tm===f.tm||e.minion||e.clone||e.untg||e.gPass)continue;if(Math.hypot(e.x-f.x,e.y-f.y)<e.r+f.r*.5){f.bDorm=0;(E.so='bee',play('beeWake',1,1));f.bPh='rise';f.bRise0=t;f.untg=1;f.invT=t+.75;f.frz=t+.75;f.bP=0;burst(f.x,f.y+f.r*.8,16,[BL,'#fff',BC],300,4,120,.5);ring(f.x,f.y+f.r,f.r*3,BL,.4);sh(4);break;}}
  continue;}
 if(f.bPh==='rise'){f.bP=cl((t-f.bRise0)/.75,0,1);if(t>=f.bRise0+.75){f.untg=0;f.gPass=0;f.invT=0;bPick(f);}continue;}
 f.next=f.bPh==='move'?1e9:f.next;
 if(f.bPh==='move'){const dx=f.bDx-f.x,dy=f.bDy-f.y,d=Math.hypot(dx,dy);f.bP=cl(1-d/f.bD0,0,1);
  if(d<14||t-f.bMt>3.2){f.bPh='stay';f.vx=f.vy=0;f.bAtk0=f.atkN;f.next=t+.25;f.frz=Math.max(f.frz,0);}
  else if(f.frz<=t){f.vx=dx/d*f.sp;f.vy=dy/d*f.sp;}continue;}
 if(f.bPh==='stay'){f.vx=f.vy=0;if(f.atkN>f.bAtk0){f.bP=cl((t-f.n0)/Math.max(.1,f.frz-f.n0),0,1);if(t>=f.frz+.05)bPick(f);}else f.bP=0;}
}};
}
/* ===== WINDY BEE (V54) ===== */
{const WC='#CFDBDB',WL='#90A6BA',tors=[];
const wRnd=(a,b)=>a+rnd()*(b-a);
function wTornado(f){const S=ST.wbee;const x=f.x,y=f.y;
 const tor={f,x,y,a:rnd()*6.283,tA:wRnd(.4,.9),born:f.atkN,t0:T(),nx:T()+S.tnInt+.5,gone:0,fade:0};tors.push(tor);E.so='wbee';tor.snd=window.Sfx&&Sfx.live()&&Sfx.loop?Sfx.loop('wbTor',0,'wbee'):null;ring(x,y,f.r*3,WC,.4);burst(x,y,16,[WC,'#fff',WL],260,4,0,.5);
 fx({k:'wtor',dur:60,draw:(g,k)=>{if(tor.gone)return;const t=T(),gr=cl((t-tor.t0)/S.tnGrow,0,1),R=S.tnR*gr,H=R*2.3,al=(tor.fade?Math.max(0,1-(t-tor.fade)/.5):1);if(al<=0||R<2)return;g.save();g.globalAlpha=al;
  const sw=Math.sin(t*3+tor.x)*R*.12;
  g.fillStyle='rgba(30,40,50,.35)';g.beginPath();g.ellipse(tor.x,tor.y+4,R*.55,R*.2,0,0,7);g.fill();
  const N=16;for(let i=0;i<N;i++){const q=i/(N-1),w=R*(.32+.68*q*q),yy=tor.y-H*q,xx=tor.x+sw*q+Math.sin(t*5+q*7)*R*.05*q;
   g.beginPath();g.ellipse(xx,yy,w,w*.27,0,0,7);g.fillStyle='rgba('+Math.round(150+60*q)+','+Math.round(160+55*q)+','+Math.round(170+45*q)+','+(.2+.05*(i%2))+')';g.fill();
   g.strokeStyle='rgba(235,242,246,'+(.35+.3*((i+Math.floor(t*14))%3===0))+')';g.lineWidth=2;g.beginPath();const a0=t*(5+q*3)+i*1.7;g.ellipse(xx,yy,w,w*.27,0,a0,a0+3.4);g.stroke();}
  g.restore();}});
 fx({k:'wtl',low:1,dur:60,draw:(g,k)=>{if(tor.gone||f.dead)return;const t=T(),al=(tor.fade?Math.max(0,1-(t-tor.fade)/.5):1);if(al<=0)return;const mx=(f.x+tor.x)/2,my=Math.min(f.y,tor.y)-70+Math.sin(t*2)*18,ph=-t*90;g.save();g.lineCap='round';
  for(const [w,c,d] of [[16,'rgba(207,219,219,.16)',[]],[8,'rgba(207,219,219,.26)',[26,22]],[3,'rgba(255,255,255,.55)',[10,34]]]){g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=w;g.setLineDash(d);g.lineDashOffset=ph;g.beginPath();g.moveTo(f.x,f.y);g.quadraticCurveTo(mx,my,tor.x,tor.y);g.stroke();}g.restore();}});}
function wGust(f,tg){const S=ST.wbee,t0=T(),st={a:Math.atan2(tg.y-f.y,tg.x-f.x)};
 fx({k:'wgi',low:1,dur:S.gTel,draw:(g,k)=>{if(f.dead)return;if(tg&&!tg.dead)st.a=Math.atan2(tg.y-f.y,tg.x-f.x);g.save();g.translate(f.x,f.y);g.rotate(st.a);g.fillStyle='rgba(255,30,30,'+(.05+.2*k)+')';g.strokeStyle='rgba(255,60,60,'+(.45+.5*Math.abs(Math.sin(k*14)))+')';g.lineWidth=4;g.fillRect(0,-S.gW/2,S.gL,S.gW);g.strokeRect(0,-S.gW/2,S.gL,S.gW);g.restore();}});
 schedF(f,S.gTel,()=>{if(f.dead)return;const a=st.a,c=Math.cos(a),s=Math.sin(a);(E.so='wbee',play('wbGust',1,1));sh(6);
  fx({k:'wgb',low:1,dur:.55,draw:(g,k)=>{g.save();g.translate(f.x,f.y);g.rotate(a);g.globalAlpha=1-k;g.lineCap='round';for(let i=0;i<16;i++){const py=((i*53)%100/100-.5)*S.gW*.92,sp=.6+((i*37)%10)/12,x0=(k*sp*S.gL*1.4+i*70)%S.gL,len=S.gL*.22;g.strokeStyle=i%3?'rgba(235,242,246,.75)':'rgba(144,166,186,.7)';g.lineWidth=3+i%3*2;g.beginPath();g.moveTo(x0,py);g.quadraticCurveTo(x0+len*.5,py+Math.sin(i+k*9)*14,x0+len,py);g.stroke();}g.restore();}});
  for(const e of foes(f)){if(e.dead||e.hid||e.untg)continue;const dx=e.x-f.x,dy=e.y-f.y,al=dx*c+dy*s,pe=-dx*s+dy*c;if(al<0||al>S.gL||Math.abs(pe)>S.gW/2+e.r*.5)continue;
   const ok=dmg(f,e,S.gDmg,{noifr:1,snd:1});if(ok!==false&&!e.dead){e.kb={n:S.gN,v:S.gKb,src:f,wd:S.gWd};e.tw=null;e.vx=c*S.gKb;e.vy=s*S.gKb;burst(e.x,e.y,10,[WC,'#fff'],300,3,0,.4);}}});}
const wTD=s=>s.tnSum+.4,wGD=s=>s.gTel+.5;
const wAtkS=f=>{if(f.atkN%2===0)return;E.so='wbee';play('wbAtk'+(1+Math.floor(rnd()*3)),1,1);};   /* every 2 attacks */   /* one of the first three sounds at the start of every attack */
IMPL.wbee={tornado:[(f)=>{wAtkS(f);wTornado(f);},wTD],gust:[(f,tg)=>{wAtkS(f);wGust(f,tg);},wGD]};
L.wbee=f=>{const al=f.wbA===undefined?1:f.wbA;if(al<=0)return;g.save();g.globalAlpha=al;body(f,WC,WL);if(!f.dying)hpt(f,'#1d2b38');g.restore();};
const _tkWb=E.tick;E.tick=dt=>{_tkWb(dt);const t=T(),S=ST.wbee;
 for(let i=tors.length-1;i>=0;i--){const o=tors[i],f=o.f;
  if(!o.fade&&(f.dead||f.dying||f.atkN>=o.born+S.tnLife))o.fade=t;
  if(o.snd)o.snd.set(Math.min(1,cl((t-o.t0)/S.tnGrow,0,1)*(o.fade?Math.max(0,1-(t-o.fade)/.5):1)),.08);   /* fades in as it grows, out as it disappears */
  if(o.fade&&t-o.fade>.5){if(o.snd)o.snd.stop(.1);o.gone=1;tors.splice(i,1);continue;}
  o.tA-=dt;if(o.tA<=0){o.a+=wRnd(-2,2);o.tA=wRnd(.35,.9);}
  {let bt=null,bd=1e9;for(const e of foes(f)){if(e.dead||e.hid||e.untg)continue;const d=Math.hypot(e.x-o.x,e.y-o.y);if(d<bd){bd=d;bt=e;}}
   if(bt){let da=Math.atan2(bt.y-o.y,bt.x-o.x)-o.a;da=Math.atan2(Math.sin(da),Math.cos(da));o.a+=cl(da,-1,1)*S.tnHome*dt;}   /* very slight homing */
   for(const o2 of tors){if(o2===o||o2.fade)continue;const dx=o.x-o2.x,dy=o.y-o2.y,d=Math.hypot(dx,dy)||1;if(d<S.tnSep){const push=(S.tnSep-d)*.5;o.x+=dx/d*push;o.y+=dy/d*push;o2.x-=dx/d*push;o2.y-=dy/d*push;}}}
  o.x+=Math.cos(o.a)*S.tnSp*dt;o.y+=Math.sin(o.a)*S.tnSp*dt;const mx=AR.x+S.tnR*.6,Mx=AR.x+AR.w-S.tnR*.6,my=AR.y+S.tnR*.3,My=AR.y+AR.h-S.tnR*.3;
  if(o.x<mx){o.x=mx;o.a=Math.PI-o.a;}if(o.x>Mx){o.x=Mx;o.a=Math.PI-o.a;}if(o.y<my){o.y=my;o.a=-o.a;}if(o.y>My){o.y=My;o.a=-o.a;}
  if(!o.fade&&t>=o.nx){o.nx=t+S.tnInt;for(const e of foes(f)){if(e.dead||e.hid||e.untg)continue;if(Math.hypot(e.x-o.x,(e.y-o.y)*1.6)<S.tnR*cl((t-o.t0)/S.tnGrow,0,1)+e.r*.5)dmg(f,e,Math.round(wRnd(S.tnMin,S.tnMax)),{noifr:1,snd:1});}}}
 for(const f of F){if(f.id!=='wbee')continue;if(f.dead||f.dying)continue;
  if(f.bPh===undefined){f.bPh='stay';f.bAtk0=f.atkN;f.next=t+.6;f.bP=0;}
  if(f.kb)continue;
  f.next=f.bPh==='move'?1e9:f.next;
  if(f.bPh==='move'){const dx=f.bDx-f.x,dy=f.bDy-f.y,d=Math.hypot(dx,dy);f.bP=cl(1-d/f.bD0,0,1);
   if(d<14||t-f.bMt>3.2){f.bPh='stay';f.vx=f.vy=0;f.bAtk0=f.atkN;f.next=t+.25;}else if(f.frz<=t){f.vx=dx/d*f.sp;f.vy=dy/d*f.sp;}continue;}
  if(f.bPh==='stay'){f.vx=f.vy=0;if(f.atkN>f.bAtk0){f.bP=cl((t-f.n0)/Math.max(.1,f.frz-f.n0),0,1);if(t>=f.frz+.05)E.bPick(f);}else f.bP=0;}}};
/* death: drifts to the middle, a cloud forms over whoever landed the final blow and heals them, then Windy fades away */
E.wbDeath=f=>{const S=ST.wbee,t0=T(),k=f.lk&&!f.lk.dead&&f.lk!==f&&t0-f.lkT<12?f.lk:null;f.dying=1;f.hp=0;f.gen++;f.vx=f.vy=0;f.frz=t0+1e6;f.invT=t0+1e6;f.next=1e9;f.wbA=1;f.bPh='dead';
 const cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,x0=f.x,y0=f.y,mv=.8,cd=S.cdDur;ring(f.x,f.y,f.r*3,WC,.4);burst(f.x,f.y,24,[WC,'#fff',WL],360,4,0,.6);
 fx({k:'wbd',dur:mv+cd+.2,draw:(g2,kk)=>{const el=kk*(mv+cd+.2);if(el<mv){const q=1-Math.pow(1-el/mv,2);f.x=x0+(cx-x0)*q;f.y=y0+(cy-y0)*q;}else{f.wbA=Math.max(0,1-(el-mv)/cd);}}});
 sched(mv,()=>{if(f.dead)return;if(!k||k.dead){return;}const cl0=T(),n=Math.round(cd/.25),each=k.mx*.1/n;(E.so='wbee',whoosh());
  fx({k:'wbc',dur:cd,draw:(g2,q)=>{if(k.dead)return;const t=T(),al=q<.15?q/.15:q>.8?(1-q)/.2:1,cx2=k.x,cy2=k.y-k.r-34-Math.sin(t*3)*4;g2.save();g2.globalAlpha=al;
   for(const [dx,dy,rr,c] of [[-34,6,26,'#e4ecee'],[-12,-8,32,'#f4f8f8'],[16,-4,34,'#f4f8f8'],[40,8,24,'#e4ecee'],[2,10,30,'#dfe8ea']]){g2.beginPath();g2.arc(cx2+dx,cy2+dy,rr,0,7);g2.fillStyle=c;g2.fill();}
   g2.strokeStyle='rgba(144,166,186,.8)';g2.lineWidth=3;g2.beginPath();g2.arc(cx2-12,cy2-8,32,3.4,5.4);g2.arc(cx2+16,cy2-4,34,4.2,6.2);g2.stroke();
   for(let i=0;i<5;i++){const ph=(t*1.4+i*.37)%1;g2.fillStyle='rgba(120,230,150,'+(1-ph)*.9+')';g2.fillRect(cx2-30+i*15,cy2+26+ph*(k.r+28)-2,4,10);g2.fillRect(cx2-32+i*15,cy2+29+ph*(k.r+28),10,4);}g2.restore();}});
  for(let i=1;i<=n;i++)schedF({gen:0,dead:0},i*.25,()=>{if(k.dead)return;const h0=k.hp;k.hp=Math.min(k.mx,k.hp+each);if(k.hp>h0)burst(k.x,k.y,3,['#7dffa0','#fff'],120,3,-60,.5);});});
 sched(mv+cd+.2,()=>{f.dying=0;f.deathDone=1;f.wbA=0;E.die(f);});return true;};
}
/* ===== STICK BUG (V55) ===== */
{const SC='#5B3B31',SL='#8a5a46',TT='#b3735f',spins=[],storms=[];
const sbR=o=>{let k=o,i=0;while(k&&(k.owner||k.root)&&(k.owner||k.root)!==k&&i++<4)k=k.owner||k.root;return k;};
const live=(e)=>e&&!e.dead&&!e.hid&&!e.untg;
function stk(g,x1,y1,x2,y2,w,al){const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;g.save();if(al!==undefined)g.globalAlpha*=al;g.lineCap='round';
 const seg=(c,lw,o)=>{g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(x1+(o?-uy*o:0),y1+(o?ux*o:0));g.lineTo(x2+(o?-uy*o:0),y2+(o?ux*o:0));g.stroke();};
 seg('#24150f',w+4);seg(SC,w);seg(SL,w*.32,-w*.18);
 for(const [q,sd,ln] of [[.38,1,1.9],[.7,-1,1.5]]){const bx=x1+dx*q,by=y1+dy*q,ca=Math.cos(.8*sd),sa=Math.sin(.8*sd),tx=ux*ca-uy*sa,ty=ux*sa+uy*ca;g.strokeStyle='#24150f';g.lineWidth=w*.55+3;g.beginPath();g.moveTo(bx,by);g.lineTo(bx+tx*w*ln,by+ty*w*ln);g.stroke();g.strokeStyle=SC;g.lineWidth=w*.55;g.beginPath();g.moveTo(bx,by);g.lineTo(bx+tx*w*ln,by+ty*w*ln);g.stroke();}
 g.restore();}
const segD=(px,py,x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1,q=cl(((px-x1)*dx+(py-y1)*dy)/l2,0,1);return Math.hypot(px-x1-dx*q,py-y1-dy*q);};
const ind=(g,x,y,R,k)=>{g.save();g.fillStyle='rgba(255,30,30,.28)';g.strokeStyle='rgba(255,60,60,'+(.45+.5*Math.abs(Math.sin(k*14)))+')';g.lineWidth=4;g.beginPath();g.arc(x,y,R*k,0,7);g.fill();g.stroke();g.restore();};
function sbStorm(f){const S=ST.stickbug,t0=T(),R=S.ssR;(E.so='stickbug',whoosh());
 const o={f,t0,act:t0+S.ssTel,end:t0+S.ssTel+S.ssDur,a:[rnd()*6.28,rnd()*6.28,rnd()*6.28],L:[S.ssL1,S.ssL2,S.ssL3],V:[S.ssV1,S.ssV2,S.ssV3],nx:[new Map,new Map,new Map]};storms.push(o);
 fx({k:'sbsi',low:1,dur:S.ssTel,draw:(g,k)=>{if(f.dead)return;ind(g,f.x,f.y,R,k);}});
 schedF(f,S.ssTel,()=>{(E.so='stickbug',whoosh());sh(5);ring(f.x,f.y,R*.8,SL,.4);});
 fx({k:'sbst',dur:S.ssTel+S.ssDur+.1,draw:(g,k)=>{const t=T();if(t<o.act||t>o.end+.05||f.dead)return;const el=t-o.act,c0=Math.max(0,Math.min(1,el/.2,(o.end-t)/.3));g.save();g.globalAlpha=c0;
  g.fillStyle='rgba(60,35,25,.12)';g.beginPath();g.arc(f.x,f.y,R*.95,0,7);g.fill();
  for(let s=0;s<3;s++){const L=o.L[s],v=o.V[s],a=o.a[s]+v*el;
   for(let tr=1;tr<=5;tr++){const aa=a-v*.035*tr;g.globalAlpha=c0*(.28-.05*tr);for(const h of [0,Math.PI])stk(g,f.x,f.y,f.x+Math.cos(aa+h)*L,f.y+Math.sin(aa+h)*L,9);}
   g.globalAlpha=c0*.55;g.strokeStyle='rgba(200,150,120,.7)';g.lineWidth=3;g.lineCap='round';for(const h of [0,Math.PI]){g.beginPath();g.arc(f.x,f.y,L*.97,a+h-Math.sign(v)*1.1,a+h);g.stroke();g.beginPath();g.arc(f.x,f.y,L*.62,a+h-Math.sign(v)*.7,a+h-.1*Math.sign(v));g.stroke();}
   g.globalAlpha=c0;for(const h of [0,Math.PI])stk(g,f.x,f.y,f.x+Math.cos(a+h)*L,f.y+Math.sin(a+h)*L,12);}
  g.restore();}});}
function sbSpin(f){const S=ST.stickbug,R=S.spR,t0=T();(E.so='stickbug',whoosh());
 for(let i=0;i<S.spN;i++){const [x,y]=E.fit(AR.x+R+rnd()*(AR.w-2*R),AR.y+R+rnd()*(AR.h-2*R),14);
  const o={f,x,y,t0,act:t0+S.spTel,born:f.atkN,a:rnd()*6.28,dir:rnd()<.5?1:-1,nx:new Map,fade:0,gone:0};spins.push(o);
  fx({k:'sbpi',low:1,dur:S.spTel,draw:(g,k)=>{if(f.dead)return;ind(g,x,y,R,k);}});
  fx({k:'sbsp',dur:90,draw:(g,k)=>{const t=T();if(o.gone||t<o.act)return;const al=o.fade?Math.max(0,1-(t-o.fade)/.5):Math.min(1,(t-o.act)/.15);if(al<=0)return;const a=o.a+o.dir*S.spV*(t-o.act);g.save();g.globalAlpha=al;
   g.fillStyle='rgba(60,35,25,.1)';g.beginPath();g.arc(x,y,R,0,7);g.fill();g.strokeStyle='rgba(200,150,120,.35)';g.lineWidth=2;g.setLineDash([8,10]);g.lineDashOffset=-t*30;g.beginPath();g.arc(x,y,R,0,7);g.stroke();g.setLineDash([]);
   stk(g,x,y,x+Math.cos(a)*R,y+Math.sin(a)*R,13);g.fillStyle=SL;g.beginPath();g.arc(x,y,6,0,7);g.fill();g.restore();}});}}
function sbApply(src,e){if(!live(e))return;const S=ST.stickbug,t=T(),was=e.sptE>t;e.sptE=t+S.sptDur;e.sptF=src;
 if(!was){e.sptNx=t+.5;e.sptA=e.atkN;if(!e.sptS){e.sptS=1;e.sptB=e.sp;e.sp=e.sptB*S.sptMv;}
  if(!(e.sptFxE>t)){e.sptFxE=t+40;fx({k:'sbtr',low:1,dur:40,draw:(g,k)=>{const t2=T();if(e.dead||!(e.sptE>t2))return;const ph=t2*.9,n=14,r1=e.r*1.55,r2=e.r*1.1;g.save();g.globalAlpha=Math.min(1,(e.sptE-t2)/.3);
    for(let i=0;i<n;i++){const a0=ph+i*6.2832/n,a1=ph+(i+1)*6.2832/n,rA=i%2?r1:r2,rB=i%2?r2:r1;stk(g,e.x+Math.cos(a0)*rA,e.y+Math.sin(a0)*rA,e.x+Math.cos(a1)*rB,e.y+Math.sin(a1)*rB,4);}g.restore();}});}}
 burst(e.x,e.y,8,[SC,SL],240,3,0,.4);}
function sbNymph(f){const S=ST.stickbug,al=()=>F.filter(q=>q.id==='snymph'&&q.owner===f&&!q.dead&&!q.dying).length;(E.so='stickbug',whoosh());
 fx({k:'sbny',low:1,dur:S.nySum,draw:(g,k)=>{if(f.dead)return;g.save();g.strokeStyle='rgba(138,90,70,'+(.8-.5*k)+')';g.lineWidth=4;g.setLineDash([10,8]);g.lineDashOffset=-k*80;g.beginPath();g.arc(f.x,f.y,f.r*(1.2+k*2.2),0,7);g.stroke();g.restore();}});
 schedF(f,S.nySum,()=>{const n=Math.min(S.nyN,S.nyMax-al()),off=rnd()*6.28;for(let i=0;i<n;i++){const a=off+i*6.2832/Math.max(1,S.nyN),[x,y]=E.fit(f.x+Math.cos(a)*f.r*3.2,f.y+Math.sin(a)*f.r*3.2,12),k=mkF('snymph',f.tm,f.ring,x,y,0);k.minion=1;k.owner=f;k.vx=k.vy=0;k.at=T()+.8;k.cdN=T()+1;F.push(k);spr('poof',x,y,1);burst(x,y,10,[SC,SL,'#000'],220,3,0,.5);}});}
const sbD=s=>s.ssTel+s.ssDur+.4,spD=s=>s.spTel+.6,nyD=s=>s.nySum+.6;
IMPL.stickbug={storm:[(f)=>sbStorm(f),sbD],spinners:[(f)=>sbSpin(f),spD],nymphs:[(f)=>sbNymph(f),nyD]};
L.stickbug=f=>{const S=ST.stickbug,t=T(),el=t-(f.n0||-9),k=f.lab&&el<S.shk&&f.atkN>0?1-el/S.shk:0,sx=k?Math.sin(t*90)*3.5*k:0,sy=k?Math.cos(t*77)*3*k:0;g.save();g.translate(sx,sy);
 g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fillStyle=t<f.flash?'#fff':'rgba(0,0,0,.5)';g.fill();g.lineWidth=4;g.strokeStyle=SC;g.stroke();if(!f.dying)hpt(f,'#fff');g.restore();};
L.snymph=f=>{g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fillStyle=T()<f.flash?'#fff':'rgba(0,0,0,.5)';g.fill();g.lineWidth=3;g.strokeStyle=SC;g.stroke();hpt(f,'#fff');};
L.stotem=f=>{const t=T();g.save();g.beginPath();g.arc(f.x,f.y,f.r*1.5,0,7);g.fillStyle='rgba(179,115,95,'+(.12+.06*Math.sin(t*4))+')';g.fill();g.restore();body(f,TT,SC,4);g.save();g.strokeStyle=SC;g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(f.x,f.y-f.r*.6);g.lineTo(f.x,f.y+f.r*.6);g.moveTo(f.x-f.r*.45,f.y-f.r*.2);g.lineTo(f.x+f.r*.45,f.y-f.r*.2);g.stroke();g.restore();hpt(f,'#fff');};
const _nnS=E.nextName;E.nextName=f=>f.id==='stickbug'&&f.bPh==='move'?'MOVING':_nnS(f);
E.sbHit=(tg,src)=>{const k=sbR(src);if(k&&k.id&&k!==tg&&k.tm!==tg.tm&&!k.dead){(tg.sbAtk=tg.sbAtk||new Set).add(k);}};
const _tkSb=E.tick;E.tick=dt=>{_tkSb(dt);const t=T(),S=ST.stickbug,N=ST.snymph;
 for(let i=storms.length-1;i>=0;i--){const o=storms[i],f=o.f;if(f.dead||f.dying||t>o.end+.1){storms.splice(i,1);continue;}if(t<o.act||t>o.end)continue;const el=t-o.act;
  for(let s=0;s<3;s++){const a=o.a[s]+o.V[s]*el,L=o.L[s];for(const e of foes(f)){if(!live(e))continue;for(const h of [0,Math.PI]){if(segD(e.x,e.y,f.x,f.y,f.x+Math.cos(a+h)*L,f.y+Math.sin(a+h)*L)<=7+e.r*.8){if(t>=(o.nx[s].get(e)||0)){o.nx[s].set(e,t+S.ssInt);dmg(f,e,S.ssDmg,{noifr:1,snd:1});burst(e.x,e.y,5,[SC,SL],200,3,0,.35);}break;}}}}}
 for(let i=spins.length-1;i>=0;i--){const o=spins[i],f=o.f;if(!o.fade&&(f.dead||f.dying||f.atkN>=o.born+S.spLife))o.fade=t;if(o.fade&&t-o.fade>.5){o.gone=1;spins.splice(i,1);continue;}if(o.fade||t<o.act)continue;
  const a=o.a+o.dir*S.spV*(t-o.act),R=S.spR;for(const e of foes(f)){if(!live(e))continue;if(segD(e.x,e.y,o.x,o.y,o.x+Math.cos(a)*R,o.y+Math.sin(a)*R)<=7+e.r*.8&&t>=(o.nx.get(e)||0)){o.nx.set(e,t+S.spInt);if(dmg(f,e,S.spDmg,{noifr:1,snd:1})!==false){sbApply(f,e);if(f.sbAtk)for(const q of foes(f))if(q!==e&&f.sbAtk.has(q))sbApply(f,q);}}}}
 for(const e of F){if(e.sptS){if(!(e.sptE>t)||e.dead){e.sptS=0;if(e.sptB)e.sp=e.sptB;}else{
   if(t>=e.sptNx){e.sptNx+=.5;dmg(e.sptF||null,e,Math.round(S.sptDps*.5),{noifr:1});}
   if(e.atkN>e.sptA){e.sptA=e.atkN;if(e.next<1e8)e.next=t+(e.next-t)/S.sptAs;}}}}
 for(const f of F){if(f.id==='snymph'&&f.minion&&!f.dead){if(!f.owner||f.owner.dead||f.owner.dying){E.die(f);continue;}if(f.dying||f.kb)continue;if(t<f.at){f.vx=f.vy=0;continue;}
   const e=nearest(f,E.tgts(f).filter(q=>!q.untg));if(!e){f.vx=f.vy=0;continue;}const dx=e.x-f.x,dy=e.y-f.y,d=Math.hypot(dx,dy)||1;
   if(d>f.r+e.r-2){f.x+=dx/d*N.mv*dt;f.y+=dy/d*N.mv*dt;f.x=cl(f.x,AR.x+f.r,AR.x+AR.w-f.r);f.y=cl(f.y,AR.y+f.r,AR.y+AR.h-f.r);const z=E.fit(f.x,f.y,f.r);f.x=z[0];f.y=z[1];}
   if(d<=f.r+e.r+6&&t>=f.cdN){f.cdN=t+N.cd;dmg(f,e,N.dmg,{snd:1});}}
  if(f.id==='stotem'&&!f.dead){if(f.hx===undefined){f.hx=f.x;f.hy2=f.y;}f.x=f.hx;f.y=f.hy2;f.vx=f.vy=0;if(!f.owner||f.owner.dead)E.die(f);}}
 for(const f of F){if(f.id!=='stickbug'||f.minion)continue;
  if(f.dead||f.dying){if(f.sbTot&&!f.sbTot.dead)E.die(f.sbTot);continue;}
  if(f.sbTot&&f.sbTot.dead){f.sbTot=null;f.untg=0;f.sbDR=0;ring(f.x,f.y,f.r*4,TT,.5);burst(f.x,f.y,24,[TT,SC,'#fff'],380,4,0,.6);sh(8);}
  if(!f.dtDone&&f.hp<=f.mx*S.dtFrac&&f.hp>0){f.dtDone=1;f.untg=1;f.sbDR=1;
   let bx=f.x,by=f.y;for(let i=0;i<20;i++){const [x,y]=E.fit(AR.x+60+rnd()*(AR.w-120),AR.y+60+rnd()*(AR.h-120),24);if(Math.hypot(x-f.x,y-f.y)>170){bx=x;by=y;break;}}
   const k=mkF('stotem',f.tm,f.ring,bx,by,0);k.minion=1;k.owner=f;k.vx=k.vy=0;k.hx=bx;k.hy2=by;F.push(k);f.sbTot=k;(E.so='stickbug',thud());sh(14);sFlash(TT,.3);ring(f.x,f.y,f.r*5,TT,.6);ring(bx,by,k.r*4,TT,.6);burst(bx,by,36,[TT,SC,'#fff'],520,5,0,.8);burst(f.x,f.y,28,[TT,SC],420,4,0,.7);
   fx({k:'sblk',low:1,dur:600,draw:(g,q)=>{if(f.dead||k.dead)return;const t2=T();g.save();g.lineCap='round';g.globalAlpha=.3;g.strokeStyle=TT;g.lineWidth=10;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(k.x,k.y);g.stroke();g.globalAlpha=.45;g.lineWidth=3;g.setLineDash([14,10]);g.lineDashOffset=-t2*50;g.stroke();g.restore();}});}
  if(f.bPh===undefined){f.bPh='stay';f.bAtk0=f.atkN;f.next=t+.6;f.bP=0;}
  if(f.kb)continue;f.next=f.bPh==='move'?1e9:f.next;
  if(f.bPh==='move'){const dx=f.bDx-f.x,dy=f.bDy-f.y,d=Math.hypot(dx,dy);f.bP=cl(1-d/f.bD0,0,1);
   if(d<14||t-f.bMt>3.2){f.bPh='stay';f.vx=f.vy=0;f.bAtk0=f.atkN;f.next=t+.25;}else if(f.frz<=t){f.vx=dx/d*f.sp;f.vy=dy/d*f.sp;}continue;}
  if(f.bPh==='stay'){f.vx=f.vy=0;if(f.atkN>f.bAtk0){f.bP=cl((t-f.n0)/Math.max(.1,f.frz-f.n0),0,1);if(t>=f.frz+.05){if(!f.bHold)f.bHold=t+1.5+rnd()*.5;if(t>=f.bHold){f.bHold=0;E.bPick(f);}}}else f.bP=0;}}};
}
/* ===== GRAND MOTHER SILK (V57) ===== */
{const shl=n=>sh(Math.max(1,Math.round(n*.4)));const GB='#A88E6A',GD='#5d4a33',GL='#efe6d2';FEWPH.gms=1;
const gSeg=(px,py,x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1,q=cl(((px-x1)*dx+(py-y1)*dy)/l2,0,1);return Math.hypot(px-x1-dx*q,py-y1-dy*q);};
const gLive=e=>e&&!e.dead&&!e.dying&&!e.hid;   /* minions (skeletons, nymphs, ...) are hit too */
const gOk=f=>f&&!f.dead&&!f.dying;
const CX=()=>AR.x+AR.w/2,CY=()=>AR.y+AR.h/2;
const angD=(a,b)=>((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
/* ---- the six blades ---- */
const gSlot=(f,i)=>{const s=i<3?-1:1,k=i%3,t=T();return{x:f.x+s*(f.r*1.2+24+(k===1?12:0)),y:f.y+(k-1)*f.r*.85+Math.sin(t*2.2+i*1.3)*3,a:-Math.PI/2+s*.22};};
function gBl(f){if(!f.bl){f.bl=[];for(let i=0;i<6;i++){const s=gSlot(f,i);f.bl.push({x:s.x,y:s.y,a:s.a,sc:.75,m:'rest',hit:new Set(),act:0,vx:0,vy:0});}}return f.bl;}
const bGo=(b,x,y,a,d,next)=>{b.m='tw';b.tw={x0:b.x,y0:b.y,a0:b.a,da:angD(b.a,a),x1:x,y1:y,t0:T(),d,next:next||'hold'};b.act=0;b.hit=new Set();};
const bFire=(b,vx,vy)=>{b.m='vel';b.vx=vx;b.vy=vy;b.act=1;b.hit=new Set();};
const bRest=f=>{if(f.bl)for(const b of f.bl){b.m='rest';b.act=0;}};
function bDraw(g,b,al){const L=b.L||90,w=7;g.save();g.translate(b.x,b.y);g.rotate(b.a);g.scale(b.sc,b.sc);g.globalAlpha*=al===undefined?1:al;
 if(b.act){const gr=g.createLinearGradient(-L*.5-80,0,-L*.5,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(255,255,255,.85)');g.strokeStyle=gr;g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-L*.5-80,0);g.lineTo(-L*.5,0);g.stroke();}   /* small white trail */
 g.lineJoin='round';g.fillStyle=GB;g.strokeStyle=GD;g.lineWidth=2.4;
 g.beginPath();g.moveTo(L*.5,0);g.lineTo(-L*.38,-w*.55);g.lineTo(-L*.38,w*.55);g.closePath();g.fill();g.stroke();   /* tapering shaft */
 g.fillStyle=GL;g.beginPath();g.moveTo(L*.44,0);g.lineTo(-L*.34,-w*.22);g.lineTo(-L*.34,0);g.closePath();g.fill();
 g.strokeStyle=GB;g.lineWidth=4;g.beginPath();g.ellipse(-L*.5,0,L*.12,w*.95,0,0,7);g.stroke();g.strokeStyle=GD;g.lineWidth=1.6;g.stroke();   /* eye of the needle */
 g.restore();}
function gmTickBl(f,dt,t){const bl=gBl(f),hr=ST.gms.bHr;
 bl.forEach((b,i)=>{const sc=b.m==='rest'?.75:1;b.sc+=(sc-b.sc)*Math.min(1,dt*12);b.L=ST.gms.bLen;
  if(f.fk&&b.m==='rest'){b.x=f.x;b.y=f.y;return;}
  if(b.m==='rest'){const s=gSlot(f,i),k=Math.min(1,dt*10);b.x+=(s.x-b.x)*k;b.y+=(s.y-b.y)*k;b.a+=angD(b.a,s.a)*k;b.act=0;}
  else if(b.m==='tw'){const w=b.tw,u=cl((t-w.t0)/w.d,0,1),e=u*u*(3-2*u);b.x=w.x0+(w.x1-w.x0)*e;b.y=w.y0+(w.y1-w.y0)*e;b.a=b.a*0+ (w.a0+w.da*e);if(u>=1)b.m=w.next;}
  else if(b.m==='hov'){const tg=b.tg;if(gLive(tg))b.x+=(tg.x+b.off-b.x)*Math.min(1,dt*9);if(t>=b.rel)bFire(b,0,b.spd);}
  else if(b.m==='stuck'){if(t>=b.until){const s=gSlot(f,i);bGo(b,s.x,s.y,s.a,.3,'rest');}}
  else if(b.m==='vel'){b.x+=b.vx*dt;b.y+=b.vy*dt;const M=150;
   for(const e of foes(f)){if(!gLive(e)||b.hit.has(e))continue;const c=Math.cos(b.a),s=Math.sin(b.a),h=b.L*b.sc*.5;if(gSeg(e.x,e.y,b.x-c*h,b.y-s*h,b.x+c*h,b.y+s*h)<=hr+e.r*.7){b.hit.add(e);dmg(f,e,ST.gms.bDmg,{snd:1});burst(e.x,e.y,6,['#fff',GB],220,3,0,.35);}}
   {const c=Math.cos(b.a),s=Math.sin(b.a),h=b.L*b.sc*.5,tx=b.x+c*h,ty=b.y+s*h;   /* the tip digs into the wall or floor */
    if(tx<AR.x||tx>AR.x+AR.w||ty<AR.y||ty>AR.y+AR.h){b.m='stuck';b.act=0;b.vx=b.vy=0;b.until=t+.45;b.x+=c*10;b.y+=s*10;burst(cl(tx,AR.x,AR.x+AR.w),cl(ty,AR.y,AR.y+AR.h),6,['#fff',GB],200,3,0,.3);shl(2);return;}}
   if(b.x<AR.x-M||b.x>AR.x+AR.w+M||b.y<AR.y-M||b.y>AR.y+AR.h+M){const s=gSlot(f,i);bGo(b,s.x,s.y,s.a,.22,'rest');}}});}
/* ---- helpers ---- */
const gmFar=(f,away)=>{const S=ST.gms,mn=S.mvMin;let best=null,bs=-1;for(let i=0;i<40;i++){const x=AR.x+f.r+10+rnd()*(AR.w-2*f.r-20),y=AR.y+f.r+10+rnd()*(AR.h-2*f.r-20),d=Math.hypot(x-f.x,y-f.y);if(d<mn)continue;let sc=rnd();if(away){const e=eN(f);if(e)sc=Math.hypot(x-e.x,y-e.y)+rnd()*60;}if(sc>bs){bs=sc;best=[x,y];}}
 if(!best){let bd=0;for(const c of [[AR.x+f.r+10,AR.y+f.r+10],[AR.x+AR.w-f.r-10,AR.y+f.r+10],[AR.x+f.r+10,AR.y+AR.h-f.r-10],[AR.x+AR.w-f.r-10,AR.y+AR.h-f.r-10]]){const d=Math.hypot(c[0]-f.x,c[1]-f.y);if(d>bd){bd=d;best=c;}}}return best;};
const gmTo=(f,x,y,d)=>{f.gmv={x0:f.x,y0:f.y,x1:x,y1:y,t0:T(),d};};
const eT=(f,tg)=>(tg&&gLive(tg))?tg:(eN(f)||tg);
const lanes=(n=4)=>{const a=[];for(let i=0;i<n;i++)a.push(AR.y+AR.h*(.5+i)/n);return a;};
const pick3=()=>{const l=lanes(4),gp=(rnd()*4)|0;return l.filter((_,i)=>i!==gp);};
/* ---- Blade Flurry / Walls / Rain ---- */
function gmV(f,e){const S=ST.gms,bl=gBl(f);for(let j=0;j<3;j++){const b=bl[j];if(b.m!=='rest'&&b.m!=='hold')continue;bGo(b,e.x+(j-1)*64,AR.y+24,Math.PI/2,.18,'hov');b.tg=e;b.off=(j-1)*64;b.rel=T()+.18+S.flHover;b.spd=S.flSp;}(E.so='gms',whoosh());}
function gmH(f,dir){const S=ST.gms,bl=gBl(f),ys=pick3();for(let j=0;j<3;j++){const b=bl[3+j];if(b.m!=='rest'&&b.m!=='hold')continue;const y=ys[j];bGo(b,dir>0?AR.x+16:AR.x+AR.w-16,y,dir>0?0:Math.PI,.2,'hold');schedF(f,.2+S.flHover,()=>bFire(b,dir*S.flSp,0));}(E.so='gms',whoosh());}
function gmFlurry(f,tg){const S=ST.gms,ph=f.gph||1,seq=['v','h'];if(ph>=3&&rnd()>.22)seq.push('v');let d=0;const dir=rnd()<.5?1:-1;
 seq.forEach(w=>{schedF(f,d,()=>{if(!gOk(f))return;if(w==='v')gmV(f,eT(f,tg));else gmH(f,dir);});d+=S.flWave*(.75+rnd()*.6);});}
function gmWalls(f,tg){const S=ST.gms,bl=gBl(f);for(const side of [0,1]){const ys=pick3();for(let j=0;j<3;j++){const b=bl[side*3+j];if(b.m!=='rest'&&b.m!=='hold')continue;bGo(b,side?AR.x+AR.w-14:AR.x+14,ys[j],side?Math.PI:0,.24,'hold');schedF(f,.24+S.wlHover,()=>bFire(b,(side?-1:1)*S.wlSp,0));}}(E.so='gms',whoosh());}
function gmRain(f){const S=ST.gms,bl=gBl(f),xs=[];for(let tries=0;xs.length<6&&tries<200;tries++){const x=AR.x+20+rnd()*(AR.w-40);if(xs.every(q=>Math.abs(q-x)>46))xs.push(x);}while(xs.length<6)xs.push(AR.x+20+rnd()*(AR.w-40));
 bl.forEach((b,i)=>{if(b.m!=='rest'&&b.m!=='hold')return;bGo(b,xs[i],AR.y+20,Math.PI/2,.26,'hold');schedF(f,.26+S.rnHover,()=>bFire(b,0,S.rnSp));});(E.so='gms',whoosh());}
/* ---- Claw Swipe (dash + slash, then Blade Rain) and Glide ---- */
function gmSwipe(f,tg){const S=ST.gms,[x1,y1]=gmFar(f,0),a=Math.atan2(y1-f.y,x1-f.x),BR=S.swR;(E.so='gms',whoosh());
 f.gpull={a,t0:T(),d:S.swWind};   /* no indicator: she draws back, dashes, then a white claw arc (like Grimm's dash uppercut, smaller) */
 schedF(f,S.swWind,()=>{f.gpull=null;if(!gOk(f))return;(E.so='gms',whoosh());gmTo(f,x1,y1,S.swDash);gmRain(f);
  schedF(f,S.swDash,()=>{if(!gOk(f))return;const x=f.x,y=f.y;(E.so='gms',E.slash&&E.slash(.5));shl(8);
   fx({k:'gbig',dur:.3,draw:(g,k,al)=>{g.save();g.translate(x,y);g.rotate(a);g.lineCap='round';g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=30*al;g.beginPath();g.arc(-30+k*90,0,BR*.8,-1.15+k*.35,1.15-k*.35);g.stroke();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=14*al;g.stroke();g.strokeStyle='#fff';g.lineWidth=5*al;g.stroke();g.restore();}});
   burst(x+Math.cos(a)*BR*.6,y+Math.sin(a)*BR*.6,14,['#fff','#e8e6e8'],380,4,0,.4);
   for(const o of foes(f))if(gLive(o)&&Math.hypot(o.x-x,o.y-y)<BR+o.r*.4&&Math.abs(angD(Math.atan2(o.y-y,o.x-x),a))<1.25)dmg(f,o,S.swDmg,{snd:1});});});}
function gmGlide(f){const S=ST.gms,[x1,y1]=gmFar(f,1),d=S.glN*S.glInt;(E.so='gms',whoosh());gmTo(f,x1,y1,d);   /* one continuous motion */
 for(let i=0;i<Math.round(d/.04);i++)schedF(f,i*.04,()=>{fx({k:'ghost',x:f.x,y:f.y,r:f.r,c:'#ffffff',dur:.22});});}
/* ---- Silk Web and its domain ---- */
function gmPerim(){const s=(rnd()*4)|0,u=rnd();return s===0?[AR.x+u*AR.w,AR.y]:s===1?[AR.x+AR.w,AR.y+u*AR.h]:s===2?[AR.x+u*AR.w,AR.y+AR.h]:[AR.x,AR.y+u*AR.h];}
function gmLines(f,e0){const S=ST.gms,big=AR.w>700||AR.h>700,cx=big?f.x:CX(),cy=big?f.y:CY(),rho=big?240:Math.min(AR.w,AR.h)*.22,L=Math.hypot(AR.w,AR.h),ln=[];
 if(e0){const an=rnd()*3.14159;ln.push([e0.x-Math.cos(an)*L,e0.y-Math.sin(an)*L,e0.x+Math.cos(an)*L,e0.y+Math.sin(an)*L]);}   /* one strand always crosses where the enemy stands */
 const NL=LONG?S.wbN:Math.round(S.wbN/2);while(ln.length<NL){if(rnd()<.8){const px=cx+(rnd()*2-1)*rho,py=cy+(rnd()*2-1)*rho,an=rnd()*3.14159;ln.push([px-Math.cos(an)*L,py-Math.sin(an)*L,px+Math.cos(an)*L,py+Math.sin(an)*L]);}else{let a=gmPerim(),b=gmPerim();while(Math.hypot(a[0]-b[0],a[1]-b[1])<200)b=gmPerim();ln.push([a[0],a[1],b[0],b[1]]);}}
 return ln;}
function webRun(f,tg,rep){const S=ST.gms;(E.so='gms',thud());shl(6);ring(f.x,f.y,f.r*3.5,'#fff',.6);ring(f.x,f.y,f.r*5.5,GB,.7);
 const ln=gmLines(f,eT(f,tg)),tel=S.wbTel;
 fx({k:'gwb',dur:S.wbShr+tel+.5,draw:(g,k)=>{const el=k*(S.wbShr+tel+.5)-S.wbShr;if(el<0)return;g.save();g.lineCap='round';
   for(const l of ln){if(el<tel){const p=el/tel;g.globalAlpha=.25+.55*p;g.strokeStyle='#fff';g.shadowColor='#ffe0b8';g.shadowBlur=8+10*Math.abs(Math.sin(el*12));g.lineWidth=2+1.5*Math.sin(el*16)**2;g.beginPath();g.moveTo(l[0],l[1]);g.lineTo(l[2],l[3]);g.stroke();}
    else{const q=Math.max(0,1-(el-tel)/.5);g.globalAlpha=q;g.strokeStyle='#fff';g.shadowColor='#ffe0b8';g.shadowBlur=22;g.lineWidth=4+10*q;g.beginPath();g.moveTo(l[0],l[1]);g.lineTo(l[2],l[3]);g.stroke();}}g.restore();}});
 schedF(f,S.wbShr+tel,()=>{if(!gOk(f))return;(E.so='gms',whoosh());shl(7);const caught=foes(f).filter(e=>gLive(e)&&!e.minion&&ln.some(l=>gSeg(e.x,e.y,l[0],l[1],l[2],l[3])<=S.wbW+e.r*.6));
  if(caught.length&&!E.dom){f.webRep=rep?1:0;gmDomain(f,caught);}else if(rep)schedF(f,.45,()=>{if(gOk(f))webRun(f,tg,0);});});}
function gmWeb(f,tg){const S=ST.gms,ph=f.gph||1;f.frz=Math.max(f.frz,T()+(S.wbShr+S.wbTel+.7)*(ph>=3?2:1));webRun(f,tg,ph>=3);}
function gmDomain(f,caught){const S=ST.gms,n=caught.length;f.vx=f.vy=0;bRest(f);
 caught.forEach((v,i)=>{const q=E.fit(f.x+(i-(n-1)/2)*v.r*2.5,f.y+f.r+v.r+28,v.r);ring(v.x,v.y,v.r*2.6,'#fff',.5);v.x=q[0];v.y=q[1];v.vx=v.vy=0;v.kb=null;v.frz=T()+S.domDur;E.cancelAtk(v);burst(v.x,v.y,16,['#fff',GB],380,4,0,.5);});   /* caught enemies are pulled beneath her and freeze in place */
 startDomain(f);const D=E.dom;D.kind='gms';D.caught=new Set(caught);f.lab='SILK WEB';}
/* a claw rake: three curved tapering slashes */
function clawFx(x,y,a,L,W,dur){fx({k:'gcl',top:1,dur,draw:(g,k)=>{const p=Math.min(1,k/.25),al=k<.25?1:1-(k-.25)/.75;g.save();g.translate(x,y);g.rotate(a);g.globalAlpha=al;g.fillStyle='#fff';g.shadowColor='#fff';g.shadowBlur=18;
  for(let c=-1;c<=1;c++){const off=c*W*.7,N=18,M=Math.max(2,Math.round(N*p));g.beginPath();for(let i=0;i<=M;i++){const u=i/N,xx=-L/2+L*u,yy=off+W*.5*(u-.5)*(u-.5)*-2+W*.25*(u-.5),w=W*.16*Math.sin(Math.PI*u)**.7+.6;if(i===0)g.moveTo(xx,yy-w);else g.lineTo(xx,yy-w);}for(let i=M;i>=0;i--){const u=i/N,xx=-L/2+L*u,yy=off+W*.5*(u-.5)*(u-.5)*-2+W*.25*(u-.5),w=W*.16*Math.sin(Math.PI*u)**.7+.6;g.lineTo(xx,yy+w);}g.closePath();g.fill();}
  g.restore();}});}
E.gmsDom=()=>!!(E.dom&&E.dom.kind==='gms'&&E.dom.ph!=='done');
E.gmsGo=(f,D)=>{const S=ST.gms,vic=[...D.inside].filter(v=>!v.dead&&!v.dying),N=S.gmN,t0=T();f.gen++;f.frz=t0+N*S.gmInt+2;D.end=t0+N*S.gmInt+1.1;f.lab='SILK WEB';f.invT=Math.max(f.invT||0,D.end);
 for(const v of vic){E.cancelAtk(v);v.domHold=1;v.vx=v.vy=0;}
 for(let i=0;i<N;i++)sched(.3+i*S.gmInt,()=>{if(D.ph!=='active'||f.dead)return;const alive=vic.filter(v=>!v.dead&&!v.dying);
  for(const v of alive){const a=(i%2?-.7:.7)+(rnd()-.5)*.7+(rnd()<.5?Math.PI:0),tot=Math.round(v.mx*S.gmPct),per=Math.floor(tot/N),amt=i===N-1?tot-per*(N-1):per;
   clawFx(v.x+(rnd()-.5)*v.r,v.y+(rnd()-.5)*v.r,a,v.r*7.5,v.r*1.5,.42);
   dmg(f,v,amt,{sure:1,tru:1,noifr:1,snd:1});burst(v.x,v.y,8,['#fff','#888'],420,3,0,.4);}
  shl(5);(E.so='gms',E.slash?E.slash(1):0);
  if(i%2===0){const R=D.Rmax,an=(rnd()-.5)*2;clawFx(D.cx+(rnd()-.5)*R*.6,D.cy+(rnd()-.5)*R*.6,an,R*1.5,R*.07,.5);}});};
/* everyone caught in the domain is drawn as a white silhouette with black health text */
E.silh=f=>{const D=E.dom;return !!(D&&D.kind==='gms'&&D.ph==='active'&&(D.inside.has(f)||f===D.f));};
E.silTxt=f=>{if(E.noHp&&E.noHp(f))return;const str=E.fmt(f.hp);txt(str,f.x,f.y+2,Math.round(Math.min(f.r*.47,f.r*1.7/str.length)),'#000000','center');};
/* ---- Debris Rain: thick random columns (a third of the arena in total, a column's width between them) that hurt over time ---- */
function gmCols(){const A=AR.w,n=1+((rnd()*2)|0),w=A/(3*n),extra=A-n*w-(n-1)*w,q=[];let sum=0;for(let i=0;i<=n;i++){q.push(rnd()+.05);sum+=q[i-0];}
 const gaps=q.map(v=>v/sum*extra);let x=AR.x+gaps[0];const cols=[];for(let i=0;i<n;i++){cols.push([x,x+w]);x+=w+w+gaps[i+1]-(i===n-1?w:0);}return cols;}
function gmDebris(f,tel,dur){const S=ST.gms,cols=gmCols(),tot=tel+dur+.5,rocks=[],nr=Math.round(dur*7*cols.length);
 for(let i=0;i<nr;i++){const c=cols[(rnd()*cols.length)|0];rocks.push({x:c[0]+rnd()*(c[1]-c[0]),ts:tel+rnd()*dur,sz:4+rnd()*rnd()*26,sp:650+rnd()*600,ly:AR.y+30+rnd()*(AR.h-50),rt:rnd()*6,sh:rnd()*6});}
 fx({k:'gdl',low:1,dur:tot,draw:(g,k)=>{const el=k*tot,al=Math.min(1,el/tel)*(el>tel+dur?Math.max(0,1-(el-tel-dur)/.5):1);g.save();
  for(const c of cols){const gr=g.createLinearGradient(c[0],0,c[1],0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,'+(.16*al)+')');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(c[0],AR.y,c[1]-c[0],AR.h);
   g.lineCap='round';g.shadowColor='#fff';g.shadowBlur=8;const ns=Math.max(5,Math.round((c[1]-c[0])/14));
   for(let i=0;i<ns;i++){const bx=c[0]+(c[1]-c[0])*(i+.5)/ns,ph=i*1.9,am=5+(i%3)*3;g.globalAlpha=al*(.2+.12*(i%3));g.strokeStyle='#fff';g.lineWidth=2+(i%3);g.beginPath();for(let y=AR.y-8;y<=AR.y+AR.h+8;y+=12){const xx=bx+Math.sin(y*.028+ph+el*2.6)*am+Math.sin(y*.011-el*1.7+ph)*am*.8;if(y===AR.y-8)g.moveTo(xx,y);else g.lineTo(xx,y);}g.stroke();}}
  g.shadowBlur=0;for(const r of rocks){const a=el-r.ts;if(a<0)continue;const fd=(r.ly-AR.y+r.sz)/r.sp;if(a<fd){const yy=AR.y-r.sz+a*r.sp;g.globalAlpha=.85*al;g.save();g.translate(r.x,yy);g.rotate(r.rt+a*4);g.fillStyle='#5a565e';g.strokeStyle='#26232b';g.lineWidth=2;g.beginPath();for(let j=0;j<6;j++){const an=j*1.0472,rr=r.sz*(.7+.3*Math.sin(j*2.7+r.sh));g.lineTo(Math.cos(an)*rr,Math.sin(an)*rr);}g.closePath();g.fill();g.stroke();g.restore();}
   else if(a<fd+.35){const u=(a-fd)/.35;g.globalAlpha=(1-u)*.4*al;g.strokeStyle='#cfcbd2';g.lineWidth=2;g.beginPath();g.ellipse(r.x,r.ly,r.sz*(.8+u*1.6),r.sz*(.3+u*.5),0,0,7);g.stroke();}}
  g.restore();}});
 const nt=Math.floor(dur/.25);for(let i=0;i<nt;i++)sched(tel+i*.25,()=>{if(f.dead)return;for(const e of foes(f)){if(!gLive(e))continue;if(cols.some(c=>e.x>c[0]-e.r*.3&&e.x<c[1]+e.r*.3))dmg(f,e,Math.round(S.dbDps*.25),{noifr:1,snd:0});}});}
function gmDebrisAtk(f,tg){const S=ST.gms;gmDebris(f,S.dbTel,S.dbDur);schedF(f,S.dbTel+S.dbDur+.3,()=>{if(gOk(f))gmRain(f);});}   /* followed at once by a needle attack */
/* ---- Spike Pull ---- */
function gmSpike(f,tg){const S=ST.gms,e=eT(f,tg),n=S.spN;(E.so='gms',whoosh());
 for(let i=0;i<n;i++){const hor=(i+((rnd()*2)|0))%2===0,off=(i-(n-1)/2)*S.spGap,p=hor?(e?e.y:CY())+off:(e?e.x:CX())+off,c=hor?cl(p,AR.y+20,AR.y+AR.h-20):cl(p,AR.x+20,AR.x+AR.w-20),rev=rnd()<.5;
  fx({k:'gsp',low:1,dur:S.spTel,draw:(g,k)=>{g.save();g.fillStyle='rgba(255,30,30,'+(.08+.22*k)+')';g.strokeStyle='rgba(255,255,255,'+(.3+.5*k)+')';g.lineWidth=2.5;if(hor){g.fillRect(AR.x,c-S.spW,AR.w,S.spW*2);g.beginPath();g.moveTo(AR.x,c);g.lineTo(AR.x+AR.w,c);}else{g.fillRect(c-S.spW,AR.y,S.spW*2,AR.h);g.beginPath();g.moveTo(c,AR.y);g.lineTo(c,AR.y+AR.h);}g.stroke();g.restore();}});
  const m=hor?AR.w:AR.h,st=36,cnt=Math.floor(m/st);for(let j=0;j<cnt;j++)schedF(f,S.spTel+j*.028,()=>{const q=(rev?cnt-1-j:j)*st+st/2,x=hor?AR.x+q:c,y=hor?c:AR.y+q;
   fx({k:'gsk',dur:.55,draw:(g,k)=>{const h=k<.2?k/.2:k<.6?1:1-(k-.6)/.4;g.save();g.translate(x,y);g.fillStyle=GB;g.strokeStyle=GD;g.lineWidth=2;g.beginPath();g.moveTo(-8,6);g.lineTo(0,-46*h);g.lineTo(8,6);g.closePath();g.fill();g.stroke();g.restore();}});
   for(const o of foes(f))if(gLive(o)&&Math.hypot(o.x-x,o.y-y)<=st*.7+o.r*.5&&!(o['sk'+i]>T()-.5)){o['sk'+i]=T();dmg(f,o,S.spDmg,{snd:1});}});}}
/* ---- phases: shriek (3, 5) and the faked death (4) ---- */
function gmShriek(f){const S=ST.gms;f.gen++;bRest(f);f.gmv=null;f.gNx=null;f.frz=T()+S.shkT;f.next=T()+S.shkT+.5;f.lab='SHRIEK';f.shr=T()+S.shkT;(E.so='gms',thud());for(let i=0;i<3;i++)schedF(f,i*.22,()=>{ring(f.x,f.y,f.r*(4+i*3),i%2?GB:'#fff',.7);shl(8);});sFlash('#fff',.3);}
function gmFake(f){const S=ST.gms;f.gen++;bRest(f);f.gmv=null;f.gNx=null;f.fk=1;f.untg=1;const tot=S.fkSink+S.fkHold+S.dbTel+S.fkDur+.6+S.fkRise+1;f.invT=T()+tot+1;f.frz=T()+1e6;f.next=1e9;f.lab='';f.sk0=T();f.skD=S.fkSink;f.skTo=1;(E.so='gms',thud());shl(10);
 const z=S.fkSink+S.fkHold;
 sched(z,()=>{if(f.dead)return;gmDebris(f,S.dbTel,S.fkDur);});
 const z2=z+S.dbTel+S.fkDur+.5;   /* she only comes back once Debris Rain is over */
 sched(z2,()=>{if(f.dead)return;const q=E.fit(CX(),CY(),f.r);f.x=q[0];f.y=q[1];f.sk0=T();f.skD=S.fkRise;f.skTo=0;ring(f.x,f.y,f.r*3,'#fff',.5);burst(f.x,f.y,24,['#fff',GB,'#444'],500,4,0,.6);shl(10);});
 sched(z2+S.fkRise,()=>{if(f.dead)return;f.fk=0;f.untg=0;f.invT=0;f.frz=T();f.next=T()+.8;f.gTurn='atk';});}
/* ---- choice of the next step: attack, then Claw Swipe / Glide alternately ---- */
const GN={flurry:'BLADE FLURRY',walls:'BLADE WALLS',rain:'BLADE RAIN',web:'SILK WEB',debris:'DEBRIS RAIN',spike:'SPIKE PULL',swipe:'CLAW SWIPE',glide:'GLIDE'};
const gGap=f=>{const S=ST.gms,ph=f.gph||1;return S.gap*(ph>=5?S.gm5:ph>=4?S.gm4:ph>=3?S.gm3:ph>=2?S.gm2:1);};
const gDur={flurry:s=>s.flWave*3+1.5,walls:s=>s.wlHover+.5+AR.w/s.wlSp+.7,rain:s=>s.rnHover+.45+AR.h/s.rnSp+.8,swipe:s=>s.swWind+s.swDash+s.rnHover+.45+AR.h/s.rnSp+.8,glide:s=>s.glN*(s.glInt+.1)+.3,web:s=>s.wbShr+s.wbTel+.7,debris:s=>s.dbTel+s.dbDur+.3+s.rnHover+.45+AR.h/s.rnSp+.8,spike:s=>s.spTel+.028*20+1};
const gFn={flurry:gmFlurry,walls:gmWalls,rain:(f)=>gmRain(f),swipe:gmSwipe,glide:(f)=>gmGlide(f),web:gmWeb,debris:gmDebrisAtk};
function gmPick(f){const S=ST.gms,ph=f.gph||1;let k;
 if(f.gTurn==='mv'){k=(f.gAlt=!f.gAlt)?'swipe':'glide';f.gTurn='atk';}
 else{const pool=['flurry','walls','rain'];if(ph>=4)pool.push('debris');
  if(ph>=2&&(f.gBc||0)>=S.wbEvery){k='web';f.gBc=0;}
  else{const p=pool.filter(x=>x!==f.gLast);k=(p.length?p:pool)[(rnd()*(p.length||pool.length))|0];if(k==='flurry'||k==='walls'||k==='rain')f.gBc=(f.gBc||0)+1;}
  f.gLast=k;f.gTurn='mv';}
 const dur=gDur[k](S),mv=k==='swipe'||k==='glide';
 return[GN[k],(f2,tg)=>{f2.gNx=null;f2.next=T()+Math.max(mv?.25:gGap(f2),dur+.15);gFn[k](f2,tg);},dur];}
const _sqG=E.seq;E.seq=f=>{if(f.id!=='gms'||f.minion)return _sqG(f);if(!f.gNx)f.gNx=gmPick(f);return[f.gNx];};
IMPL.gms={flurry:[gmFlurry,gDur.flurry],walls:[gmWalls,gDur.walls],rain:[(f)=>gmRain(f),gDur.rain],swipe:[gmSwipe,gDur.swipe],glide:[(f)=>gmGlide(f),gDur.glide],web:[gmWeb,gDur.web],debris:[gmDebrisAtk,gDur.debris]};
/* ---- look ---- */
L.gms=f=>{const r=f.r,t=T(),sk=f.sink||0;
 if(sk>=1)return;
 g.save();if(sk>0){g.translate(0,r*2.2*sk*sk);g.globalAlpha=1-sk;}   /* drops through the floor, fading out */
 if(f.gpull){const u=cl((t-f.gpull.t0)/f.gpull.d,0,1);g.translate(-Math.cos(f.gpull.a)*10*u,-Math.sin(f.gpull.a)*10*u);}
 const gr=g.createRadialGradient(f.x,f.y,0,f.x,f.y,r);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#D4D3D4');g.beginPath();g.arc(f.x,f.y,r,0,7);g.fillStyle=t<f.flash?'#fff':gr;g.fill();g.lineWidth=Math.max(3,r*.09);g.strokeStyle=GB;g.stroke();
 if(!f.dying)hpt(f,'#4a4540');g.restore();
 if(sk<.6&&f.bl){const al=1-sk/.6;for(const b of f.bl)bDraw(g,b,al);}};
/* ---- per-frame: blades, movement, phases ---- */
const _tkGm=E.tick;E.tick=dt=>{_tkGm(dt);const t=T(),S=ST.gms;
 for(const f of F){if(f.id!=='gms'||f.minion||f.dead)continue;
  gmTickBl(f,dt,t);
  if(!f.gInit){f.gInit=1;f.frz=Math.max(f.frz||0,(f.next||t+1)-.05);f.vx=f.vy=0;}   /* starts perfectly still, like the Ender Dragon */
  if(f.skD)f.sink=f.skTo?cl((t-f.sk0)/f.skD,0,1):1-cl((t-f.sk0)/f.skD,0,1);
  if(f.gmv){const m=f.gmv,u=cl((t-m.t0)/m.d,0,1),e=u*u*(3-2*u);f.x=m.x0+(m.x1-m.x0)*e;f.y=m.y0+(m.y1-m.y0)*e;f.vx=f.vy=0;if(u>=1){const q=E.fit(f.x,f.y,f.r);f.x=q[0];f.y=q[1];f.gmv=null;}}
  if(!f.kb&&!E.dom)f.vx=f.vy=0;
  if(f.dying||f.fk)continue;
  if(f.webRep&&!f.domActive&&!E.dom){f.webRep=0;f.frz=T()+S.wbShr+S.wbTel+.7;f.next=f.frz+.4;webRun(f,eN(f),0);}
  const fr=f.hp/f.mx,ph=f.gph||1;
  if(ph<2&&fr<=S.ph2){f.gph=2;f.ph=2;}
  else if(ph<3&&fr<=S.ph3){f.gph=3;f.ph=3;gmShriek(f);}
  else if(ph<4&&fr<=S.ph4&&!f.domActive){f.gph=4;f.ph=4;gmFake(f);}
  else if(ph<5&&fr<=S.ph5&&ph>=4&&!f.domActive){f.gph=5;f.ph=5;gmShriek(f);}}};
}
/* ===== JEVIL (V58) ===== */
{const CX=()=>AR.x+AR.w/2,CY=()=>AR.y+AR.h/2;
const JC={spade:'#8f7cff',heart:'#ff4d6d',club:'#4ecb71',club3:'#4ecb71',clubt:'#4ecb71',dia:'#4fc3ff'};
const jS=f=>f.jph>=5?1+Math.min(ST.jevil.atkMax,(f.j5||0)*ST.jevil.atkUp):1;
const jLive=e=>e&&!e.dead&&!e.dying&&!e.hid&&!e.untg;
const jOk=f=>!f.dead&&!f.dying;
const HP=Math.PI/2;
function jb(f,o){(f.jb=f.jb||[]).push(Object.assign({x:0,y:0,vx:0,vy:0,r:14,k:'spade',dmg:10,rot:0,t0:T(),life:7},o));}
function jTp(f,x,y){const q=E.fit(x,y,f.r);ring(f.x,f.y,f.r*2.2,'#B5E61D',.25);f.x=q[0];f.y=q[1];f.vx=f.vy=0;f.jmv=null;ring(f.x,f.y,f.r*2.2,'#6D6DC0',.25);(E.so='jevil',whoosh());}
function jHop(f){const S=ST.jevil,x=AR.x+f.r+30+rnd()*(AR.w-2*f.r-60),y=AR.y+f.r+30+rnd()*(AR.h-2*f.r-60);f.jmv={x0:f.x,y0:f.y,x1:x,y1:y,t0:T(),d:S.hopT};}
const jAim=(f,x,y)=>{const e=eN(f);return e?Math.atan2(e.y-y,e.x-x):rnd()*6.283;};
function jFlash(f,x,y,R){const t0=T();jb(f,{k:'flash',x,y,r:R,ghost:1,life:.4,upd:(b,dt,t)=>{const u=(t-t0)/.28;if(u>1)return false;b.u=u;}});}
/* a bomb falls slowly and bursts midway, without ever stopping */
function jBomb(f,suit,x,yL,cb){const S=ST.jevil;jb(f,{k:'bomb',suit,x,y:AR.y-50,r:34,ghost:1,life:9,upd:(b,dt)=>{b.y+=S.bmSp*dt;if(b.y>=yL){jFlash(f,b.x,b.y,suit==='spade'?120:88);(E.so='jevil',thud());cb(b.x,b.y);return false;}}});}
const jBY=()=>AR.y+60+rnd()*(AR.h-150),jBX=()=>AR.x+40+rnd()*(AR.w-80);
function jHearts(f,x,y){const S=ST.jevil,e=eN(f);if(!e)return;const a=Math.atan2(e.y-y,e.x-x),grp={x,y,vx:Math.cos(a)*S.hbSp,vy:Math.sin(a)*S.hbSp,t0:T(),tt:-1};
 for(let k=0;k<4;k++)jb(f,{k:'heart',x,y,r:14,dmg:S.dHt,life:6,a0:k*HP,upd:(b,dt,t)=>{if(grp.tt!==t){grp.tt=t;grp.x+=grp.vx*dt;grp.y+=grp.vy*dt;}const an=b.a0+3.2*(t-grp.t0);b.x=grp.x+Math.cos(an)*S.hbRad;b.y=grp.y+Math.sin(an)*S.hbRad;}});}
function jFan(f,x,y,k,n,spread,sp,dmg,a,rr){for(let i=0;i<n;i++){const an=a+(i-(n-1)/2)*spread;jb(f,{k,x,y,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,r:rr||(k==='club3'?11:15),dmg,rot:an+HP});}}   /* suits point the way they travel and never spin */
/* ---- phase 1 ---- */
function jFive(f){const S=ST.jevil;for(let i=0;i<S.fsN;i++)schedF(f,.2+i*S.fsInt,()=>{if(!jOk(f))return;const x=rnd()<.5?AR.x+28:AR.x+AR.w-28,y=AR.y+40+rnd()*(AR.h-80);jTp(f,x,y);jFan(f,f.x,f.y,'spade',5,S.fsSpread,S.fsSp,S.dSp,jAim(f,f.x,f.y));});}
function jSpiral(f,two){const S=ST.jevil,cx=CX(),cy=CY(),R=Math.min(AR.w,AR.h)*.47,N=S.spN,int=S.spInt/(two?1.2:1),sp=S.spSp*(two?1.2:1);let dir=rnd()<.5?1:-1;
 for(let rd=0;rd<(two?2:1);rd++){const d=dir;schedF(f,rd*(N*int+.9),()=>{if(!jOk(f))return;const t0=T(),a0=rnd()*6.283;
  for(let i=0;i<N;i++){const a=a0+i*(6.2832/N)*d,px=cx+Math.cos(a)*R,py=cy+Math.sin(a)*R,go=t0+.4+i*int,fa=Math.atan2(cy-py,cx-px);
   jb(f,{k:'spade',x:px,y:py,r:S.spR,dmg:S.dSp,life:6,rot:fa+HP,al:0,upd:(b,dt,t)=>{if(t<go){b.al=Math.min(1,(t-t0)/.3);return;}b.al=1;if(!b.l){b.l=1;const ta=Math.atan2(cy-b.y+Math.sin(a+1.6*d)*40,cx-b.x+Math.cos(a+1.6*d)*40);b.vx=Math.cos(ta)*sp;b.vy=Math.sin(ta)*sp;}b.x+=b.vx*dt;b.y+=b.vy*dt;}});}});dir=-dir;}}
function jHeartB(f){const S=ST.jevil;for(let i=0;i<S.hbN;i++)schedF(f,.2+i*S.hbInt,()=>{if(!jOk(f))return;jBomb(f,'heart',jBX(),jBY(),(x,y)=>jHearts(f,x,y));});}
function jScythes(f,two){const S=ST.jevil,cx=CX(),cy=CY(),dir=rnd()<.5?1:-1,t0=T(),R=Math.min(AR.w,AR.h)/2-14,R0=S.scRad;
 for(let i=0;i<S.scN;i++)jb(f,{k:'scy',x:cx,y:cy,r:52,dmg:S.dSc,life:S.scDur+.8,pierce:1,upd:(b,dt,t)=>{const u=t-t0;if(u>S.scDur)return false;const fade=Math.min(1,u/.5,(S.scDur-u)/.4);const an=i*HP+dir*S.scRot*u,rd=R0+(R-R0)*(.5+.5*Math.sin(u*1.2-HP));b.x=cx+Math.cos(an)*rd;b.y=cy+Math.sin(an)*rd;b.rot=u*7*dir;b.al=Math.max(0,fade);b.off=b.al<.6;}});
 if(two){let top=rnd()<.5;for(let k=0;k<3;k++){const y=top?AR.y+AR.h*.2:AR.y+AR.h*.8,fromL=k%2===0;top=!top;
   schedF(f,1+k*(S.rsTel+.9),()=>{if(!jOk(f))return;fx({k:'jtel',low:1,dur:S.rsTel,draw:(g,kk)=>{g.save();g.globalAlpha=.25+.3*Math.sin(kk*20)**2;g.fillStyle='#ff2a2a';g.fillRect(AR.x,y-70,AR.w,140);g.restore();}});
    schedF(f,S.rsTel,()=>{if(!jOk(f))return;(E.so='jevil',whoosh());const sx=fromL?AR.x-80:AR.x+AR.w+80,vx=(fromL?1:-1)*S.rsSp;jb(f,{k:'big',x:sx,y,r:88,dmg:S.dRed,life:3,vx,pierce:1,upd:(b,dt)=>{b.x+=b.vx*dt;b.rot+=dt*14*(fromL?1:-1);}});});});}}}
/* ---- phase 2 / 3 ---- */
function jCarousel(f,two){const S=ST.jevil,cy=CY(),rows=S.caRows,cols=Math.floor(S.caDur/S.caColInt),trav=(AR.w+160)/S.caSp;
 for(let c=0;c<cols;c++)schedF(f,c*S.caColInt,()=>{if(!jOk(f))return;const tc=T(),x0=AR.x-70;
  for(let r=0;r<rows;r++){const duck=two&&((r+c)%2===1),rowY=cy+(r-(rows-1)/2)*AR.h*.27,ph=(two&&c%2)?Math.PI:0;
   jb(f,{k:duck?'duck':'horse',x:x0,y:rowY,r:17,dmg:S.dCa,life:trav+1,al:0,upd:(b,dt,t)=>{const u=t-tc;b.x=x0+S.caSp*u;const w=AR.w*.2,fa=cl((b.x-AR.x)/w,0,1)*cl((AR.x+AR.w-b.x)/w,0,1);b.al=fa;b.off=fa<.55;b.y=rowY+Math.sin(u*1.1+c*.7+ph)*S.caAmp;}});}});}
function jClubB(f){const S=ST.jevil;for(let i=0;i<S.cbN;i++)schedF(f,.2+i*S.cbInt,()=>{if(!jOk(f))return;jBomb(f,'club',jBX(),jBY(),(x,y)=>jFan(f,x,y,'club',3,.32,S.cbSp,S.dCl,jAim(f,x,y),30));});}
function jSpadeB(f){const S=ST.jevil;for(let i=0;i<S.sbN;i++)schedF(f,.2+i*S.sbInt,()=>{if(!jOk(f))return;jBomb(f,'spade',jBX(),jBY(),(x,y)=>jFan(f,x,y,'spade',10,6.2832/10,S.sbSp,S.dSp,rnd()*6.283,30));});}
function jDiam(f,slow){const S=ST.jevil,int=slow?S.dr2Int:S.drInt,sp=slow?S.dr2Sp:S.drSp,n=Math.floor(S.drDur/int);for(let i=0;i<n;i++)schedF(f,.2+i*int,()=>{if(!jOk(f))return;jb(f,{k:'dia',x:AR.x+14+rnd()*(AR.w-28),y:AR.y+AR.h+20,vy:-sp,r:13,dmg:S.dDi,life:5});});}
function jThreeClub(f){const S=ST.jevil;for(let c=0;c<S.tcN;c++)schedF(f,.1+c*S.tcSpawn,()=>{if(!jOk(f))return;const s=(rnd()*4)|0,u=.12+rnd()*.76,x=s===0||s===2?AR.x+AR.w*u:s===1?AR.x+AR.w-24:AR.x+24,y=s===0?AR.y+24:s===2?AR.y+AR.h-24:AR.y+AR.h*u,t0=T(),fi=.35,sh=fi+S.tcBursts*S.tcGap+.1,tot=sh+.45;
  jb(f,{k:'clubt',x,y,r:26,ghost:1,al:0,life:tot+.1,upd:(b,dt,t2)=>{const a=t2-t0;b.al=a<fi?a/fi:a>sh?Math.max(0,1-(a-sh)/.45):1;if(a<sh)b.rot=jAim(f,x,y)+HP;if(a>tot)return false;}});
  for(let k=0;k<S.tcBursts;k++)schedF(f,fi+k*S.tcGap,()=>{if(!jOk(f))return;(E.so='jevil',whoosh());jFan(f,x,y,'club3',3,.3,S.tcSp,S.dCl,jAim(f,x,y),S.tcR);});});}
/* ---- phase 4 ---- */
function jToss(f){const S=ST.jevil;for(let i=0;i<S.tsN;i++)schedF(f,.2+i*S.tsInt,()=>{if(!jOk(f))return;const x=rnd()<.5?AR.x+30+rnd()*80:AR.x+AR.w-30-rnd()*80,y=AR.y+40+rnd()*(AR.h-80);jTp(f,x,y);const a=jAim(f,f.x,f.y);jb(f,{k:'dia',x:f.x,y:f.y,r:14,dmg:S.dDi,vx:Math.cos(a)*S.tsSp,vy:Math.sin(a)*S.tsSp,rot:a+HP,life:4});});}
function jChaos(f){const S=ST.jevil,su=['heart','spade','club','dia'];for(let i=0;i<S.chN;i++)schedF(f,.2+i*S.chInt,()=>{if(!jOk(f))return;const s=i<4?su[i]:su[(rnd()*4)|0];jBomb(f,s,jBX(),jBY(),(x,y)=>{if(s==='heart')jHearts(f,x,y);else if(s==='spade')jFan(f,x,y,'spade',10,.6283,S.sbSp,S.dSp,rnd()*6.283,30);else if(s==='club')jFan(f,x,y,'club',3,.32,S.cbSp,S.dCl,jAim(f,x,y),30);else{const a=jAim(f,x,y);for(let k=0;k<3;k++)jb(f,{k:'dia',x,y,r:13,dmg:S.dDi,vx:Math.cos(a)*S.tsSp*(1-k*.16),vy:Math.sin(a)*S.tsSp*(1-k*.16),rot:a+HP,life:4});}});});}
/* ---- Final Chaos: a real domain ---- */
function jFinal(f){const S=ST.jevil;f.jfin=1;f.frz=T()+1e6;f.vx=f.vy=0;if(!LONG){const q=E.fit(CX(),CY(),f.r);f.x=q[0];f.y=q[1];}
 f.untg=1;f.jhd=1;f.invT=T()+1e6;f.lab='FINAL CHAOS';ring(f.x,f.y,f.r*4,'#B5E61D',.4);startDomain(f);E.dom.kind='jevil';}
E.jevGo=(f,D)=>{const S=ST.jevil,t0=T(),rr=LONG?S.domR*.75:1e5,x0=Math.max(AR.x,D.cx-rr),x1=Math.min(AR.x+AR.w,D.cx+rr),y0=Math.max(AR.y,D.cy-rr),y1=Math.min(AR.y+AR.h,D.cy+rr),W=S.fcW,cx=(x0+x1)/2;let tm=.6;
 const kn=(t,x)=>sched(t,()=>{if(D.ph!=='active'||f.dead)return;jFall(f,x,y0,y1);});
 for(let i=0;i<7;i++){kn(tm,x0+W/2+rnd()*(x1-x0-W));tm+=.42;}tm+=.7;   /* random */
 for(let j=0;j<4;j++){kn(tm,x0+W/2+j*W*1.15);kn(tm,x1-W/2-j*W*1.15);tm+=.36;}tm+=.6;   /* edges in */
 kn(tm,cx);tm+=1.2;   /* centre */
 for(let j=0;j<2;j++){kn(tm,x0+W/2+j*W*1.15);kn(tm,x1-W/2-j*W*1.15);tm+=.4;}tm+=.8;   /* edges again */
 sched(tm,()=>{if(D.ph!=='active'||f.dead)return;jGiant(f,x0,x1,y0,y1);});tm+=S.fgDur+.8;
 D.end=t0+tm;f.frz=D.end+1;};
function schedF2(d,fn){sched(d,()=>{if(!E.dom||E.dom.kind!=='jevil')return;fn();});}
function jFall(f,x,y0,y1){const S=ST.jevil,W=S.fcW,t0=T();(E.so='jevil',whoosh());
 jb(f,{k:'tele',x,y:y0,w:W,h:y1-y0,ghost:1,life:S.fcTel+.1,upd:(b,dt,t)=>{if(t-t0>S.fcTel)return false;}});
 schedF2(S.fcTel,()=>{jb(f,{k:'fall',rot:rnd()*6.283,x,y:y0-W*3,w:W,r:W*.5,life:4,ghost:1,hit:new Set(),upd:(b,dt,t)=>{b.y+=S.fcSp*dt;b.rot=(b.rot||0)+dt*11;for(const e of foes(f)){if(!jLive(e)||b.hit.has(e))continue;if(Math.abs(e.x-b.x)<W/2+e.r*.6&&e.y<b.y+20&&e.y>b.y-W*3){b.hit.add(e);dmg(f,e,Math.round(S.fcDmg*jS(f)),{snd:1,noifr:1});}}
   if(b.y>=y1-10){jFlash(f,b.x,y1-6,W*.8);(E.so='jevil',thud());const tl=T();
    jb(f,{k:'pillar',x:b.x,y:y0,w:W,h:y1-y0,ghost:1,life:S.plDur+.2,nx:0,upd:(p,dt2,t2)=>{const u=t2-tl;if(u>S.plDur)return false;p.al=Math.min(1,(S.plDur-u)/.5,u/.08+.01);if(t2>=p.nx){p.nx=t2+.2;for(const e of foes(f)){if(jLive(e)&&Math.abs(e.x-p.x)<W/2+e.r*.6)dmg(f,e,Math.round(S.plDps*.2*jS(f)),{snd:0,noifr:1});}}}});return false;}}});});}
/* the giant Devilsknife: falls slowly to almost the bottom, then bursts into a white ellipse that fills the domain and shatters */
function jGiant(f,x0,x1,y0,y1){const S=ST.jevil,cx=(x0+x1)/2,H=y1-y0,h=H*.55,tipEnd=y0+H*.5,tipStart=y0-2.4*h,t1=T();(E.so='jevil',whoosh());sFlash('#ffffff',.2);
 const hit=new Set(),Rx=Math.max(x1-x0,H)*.95,ex=cx,ey=(y0+y1)/2;
 jb(f,{k:'giant',nocull:1,x:cx,y:tipStart,h,ghost:1,life:S.fgDur+3,upd:(b,dt,t)=>{const u=t-t1;
   if(u<S.fgDur){b.y=tipStart+(tipEnd-tipStart)*(u/S.fgDur);for(const e of foes(f)){if(!jLive(e)||hit.has(e))continue;if(e.y<b.y+e.r&&e.x>cx-h*1.1&&e.x<cx+h*1.1){hit.add(e);dmg(f,e,Math.round(S.fgDmg*.5*jS(f)),{snd:1,noifr:1,sure:1});}}return;}
   if(!b.ex){b.ex=t;b.y=tipEnd;const D=E.dom;jb(f,{k:'expl',nocull:1,x:ex,y:ey,Rx,ghost:1,life:2,t1:t,hit2:new Set(),upd:(q,dt2,t2)=>{const uu=t2-q.t1;q.u=uu;const R=q.Rx*Math.min(1,uu/.45);q.R=R;
      if(uu<.5)for(const e of foes(f)){if(!jLive(e)||q.hit2.has(e))continue;const dx=(e.x-q.x)/1.15,dy=e.y-q.y;if(Math.hypot(dx,dy)<R+e.r*.5){q.hit2.add(e);dmg(f,e,Math.round(S.fgDmg*.5*jS(f)),{snd:1,noifr:1,sure:1});}}
      if(uu>=.45){if(D)D.jw=1;return false;}}});(E.so='jevil',thud());}
   if(t-b.ex>.12)return false;}});}
/* ---- choice of the next attack ---- */
const JN={five:'FIVE-SPADE',spiral:'SPADE SPIRAL',hearts:'HEART BOMBS',scythes:'SPINNING SCYTHES',carousel:'CAROUSEL',clubs:'CLUB BOMBS',diamonds:'DIAMOND RELEASE',spiral2:'SPADE SPIRAL II',carousel2:'CAROUSEL II',spades:'SPADE BOMBS',threeclub:'THREE-CLUB',scythes2:'SPINNING SCYTHES II',toss:'DIAMOND TOSSING',chaos:'CHAOS BOMB',diamonds2:'DIAMOND RELEASE II',final:'FINAL CHAOS'};
const JSEQ={1:['five','spiral','hearts','scythes'],2:['carousel','clubs','diamonds','spiral2'],3:['carousel2','spades','threeclub','scythes2'],4:['toss','chaos','diamonds2','final']};
const jFn={five:jFive,spiral:f=>jSpiral(f,0),hearts:jHeartB,scythes:f=>jScythes(f,0),carousel:f=>jCarousel(f,0),clubs:jClubB,diamonds:f=>jDiam(f,0),spiral2:f=>jSpiral(f,1),carousel2:f=>jCarousel(f,1),spades:jSpadeB,threeclub:jThreeClub,scythes2:f=>jScythes(f,1),toss:jToss,chaos:jChaos,diamonds2:f=>jDiam(f,1),final:jFinal};
const jFallT=s=>AR.h*.7/s.bmSp;
const jDur={five:s=>.2+s.fsN*s.fsInt+1.1,spiral:s=>.4+s.spN*s.spInt+1.8,hearts:s=>.2+s.hbN*s.hbInt+jFallT(s)+1.9,scythes:s=>s.scDur+.7,carousel:s=>s.caDur+(AR.w+160)/s.caSp+.5,clubs:s=>.2+s.cbN*s.cbInt+jFallT(s)+1.8,diamonds:s=>s.drDur+1.1,spiral2:s=>2*(.9+s.spN*s.spInt/1.2)+2,carousel2:s=>s.caDur+(AR.w+160)/s.caSp+.5,spades:s=>.2+s.sbN*s.sbInt+jFallT(s)+1.9,threeclub:s=>.1+s.tcN*s.tcSpawn+1.2+AR.w/s.tcSp*.6,scythes2:s=>s.scDur+.7,toss:s=>.2+s.tsN*s.tsInt+1.2,chaos:s=>.2+s.chN*s.chInt+jFallT(s)+1.9,diamonds2:s=>s.drDur+1.4,final:s=>.5};
const jGap=f=>{const S=ST.jevil,ph=f.jph||1;return S.gap*(ph>=5?S.gm5:ph>=4?S.gm4:ph>=3?S.gm3:ph>=2?S.gm2:1);};
function jPick(f){const S=ST.jevil,ph=f.jph||1;let k;
 if(f.jForce&&!f.jfin){k='final';f.jForce=0;}
 else if(ph>=5){const pool=[];for(const p of [1,2,3,4])for(const a of JSEQ[p])if(a!=='final'){const w=a==='chaos'?S.chW:1;for(let i=0;i<w;i++)pool.push(a);}const q=pool.filter(a=>a!==f.jLast);k=q[(rnd()*q.length)|0];f.j5=(f.j5||0)+1;}
 else{const L=JSEQ[ph];if((f.jq||0)<L.length){k=L[f.jq||0];f.jq=(f.jq||0)+1;}else{const q=L.filter(a=>a!=='final'&&a!==f.jLast);k=q[(rnd()*q.length)|0];}}
 f.jLast=k;const dur=jDur[k](S),tp=k==='five'||k==='toss'||k==='final';
 return[JN[k],(f2,tg)=>{f2.jNx=null;f2.next=T()+Math.max(k==='final'?1e6:jGap(f2),dur+.2);jFn[k](f2,tg);},dur];}
const _sqJ=E.seq;E.seq=f=>{if(f.id!=='jevil'||f.minion)return _sqJ(f);if(!f.jNx)f.jNx=jPick(f);return[f.jNx];};
IMPL.jevil={};for(const k in jFn)IMPL.jevil[k]=[jFn[k],jDur[k]];
/* ---- look: white bullets like the game ---- */
function jScy(g,h,col){g.lineJoin='round';g.lineCap='round';
 g.strokeStyle='#4a3f9a';g.lineWidth=Math.max(2,h*.09);g.beginPath();g.moveTo(0,-h*.95);g.lineTo(0,h);g.stroke();
 g.strokeStyle='#ffe14d';g.setLineDash([h*.12,h*.14]);g.lineWidth=Math.max(1.5,h*.05);g.stroke();g.setLineDash([]);
 g.fillStyle=col||'#dfe5f0';g.strokeStyle='#23233a';g.lineWidth=Math.max(1.5,h*.05);g.beginPath();g.moveTo(-h*.08,-h);g.quadraticCurveTo(h*.95,-h*1.25,h*1.1,-h*.2);g.quadraticCurveTo(h*.55,-h*.7,-h*.08,-h*.72);g.closePath();g.fill();g.stroke();
 g.fillStyle='#ffe14d';g.beginPath();g.arc(h*1.08,-h*.2,h*.08,0,7);g.fill();}
function jShape(g,k,r){g.beginPath();
 if(k==='heart'){g.moveTo(0,r*.9);g.bezierCurveTo(-r*1.5,-r*.1,-r*.6,-r*1.2,0,-r*.35);g.bezierCurveTo(r*.6,-r*1.2,r*1.5,-r*.1,0,r*.9);}
 else if(k==='spade'){g.moveTo(0,-r*.95);g.bezierCurveTo(r*1.5,r*.1,r*.6,r*1.1,0,r*.35);g.bezierCurveTo(-r*.6,r*1.1,-r*1.5,r*.1,0,-r*.95);g.moveTo(-r*.1,r*.4);g.lineTo(-r*.4,r*1.05);g.lineTo(r*.4,r*1.05);g.lineTo(r*.1,r*.4);}
 else if(k==='club'||k==='clubt'){g.arc(0,-r*.45,r*.5,0,7);g.moveTo(-r*.05,r*.2);g.arc(-r*.55,r*.2,r*.5,0,7);g.moveTo(r*1.05,r*.2);g.arc(r*.55,r*.2,r*.5,0,7);g.moveTo(-r*.15,r*.2);g.lineTo(-r*.4,r*1.05);g.lineTo(r*.4,r*1.05);g.lineTo(r*.15,r*.2);}
 else if(k==='dia'){g.moveTo(0,-r*1.4);g.lineTo(r*.75,0);g.lineTo(0,r*1.4);g.lineTo(-r*.75,0);g.closePath();}
 else if(k==='club3'){for(let i=-1;i<=1;i++){g.moveTo(r*.5,i*r*1.1);g.arc(0,i*r*1.1,r*.55,0,7);}}}
function jAnimal(g,k,r){g.lineJoin='round';g.fillStyle='#fff';g.strokeStyle='#8a8a9a';g.lineWidth=1.5;
 g.beginPath();g.ellipse(0,r*.6,r*1.5,r*.55,0,0,7);g.fill();g.stroke();   /* swim ring */
 g.beginPath();g.ellipse(-r*.1,0,r*.95,r*.6,0,0,7);g.fill();g.stroke();
 g.beginPath();g.ellipse(r*.75,-r*.7,r*.4,r*.85,.35,0,7);g.fill();g.stroke();   /* neck */
 g.beginPath();g.ellipse(r*1.05,-r*1.35,r*.5,r*.38,.3,0,7);g.fill();g.stroke();   /* head */
 if(k==='duck'){g.fillStyle='#ff9a2e';g.beginPath();g.moveTo(r*1.45,-r*1.45);g.lineTo(r*1.95,-r*1.3);g.lineTo(r*1.45,-r*1.2);g.closePath();g.fill();}
 else{g.fillStyle='#9a9aaa';g.beginPath();g.moveTo(r*.6,-r*1.5);g.quadraticCurveTo(r*.3,-r*.9,r*.5,-r*.1);g.lineTo(r*.75,-r*.3);g.quadraticCurveTo(r*.65,-r*.9,r*.85,-r*1.5);g.closePath();g.fill();g.beginPath();g.moveTo(r*.95,-r*1.7);g.lineTo(r*1.05,-r*2.05);g.lineTo(r*1.2,-r*1.7);g.closePath();g.fill();}
 g.fillStyle='#000';g.beginPath();g.arc(r*1.15,-r*1.4,r*.07,0,7);g.fill();}
function jDraw(g,f){const bl=f.jb;if(!bl)return;const t=T();
 for(const b of bl){const k=b.k;
  if(k==='tele'||k==='pillar'||k==='fall'||k==='giant'||k==='expl')continue;
  g.save();g.translate(b.x,b.y);g.globalAlpha=b.al===undefined?1:b.al;g.lineJoin='round';
  if(k==='flash'){g.globalAlpha=(1-b.u)*.85;g.fillStyle='#fff';g.beginPath();g.arc(0,0,b.r*(.4+.6*(b.u||0)),0,7);g.fill();}
  else if(k==='bomb'){g.fillStyle='#fff';g.strokeStyle='#888';g.lineWidth=2;g.beginPath();for(let i=0;i<8;i++){const a=i*.7854+.3927;g.lineTo(Math.cos(a)*b.r*1.1,Math.sin(a)*b.r*1.1);}g.closePath();g.fill();g.stroke();g.fillStyle=JC[b.suit];g.scale(.55,.55);jShape(g,b.suit,b.r);g.fill();}
  else if(k==='scy'||k==='big'){g.rotate(b.rot||0);jScy(g,b.r*1.15,k==='big'?'#ff3030':'#dfe5f0');}
  else if(k==='horse'||k==='duck'){jAnimal(g,k,b.r*1.1);}
  else if(k==='clubt'){g.rotate(b.rot||0);g.strokeStyle=JC.clubt;g.lineWidth=3;jShape(g,'clubt',b.r);g.stroke();}
  else{g.rotate(b.rot||0);g.fillStyle=JC[k]||'#fff';g.strokeStyle='#fff';g.lineWidth=2;jShape(g,k,b.r);g.fill();if(k!=='club3')g.stroke();}
  g.restore();}
 for(const b of bl){const k=b.k;
  if(k==='tele'){g.save();g.fillStyle='rgba(255,60,60,'+(.18+.18*Math.sin(t*30)**2)+')';g.fillRect(b.x-b.w/2,b.y,b.w,b.h);g.restore();}
  else if(k==='pillar'){const a=b.al===undefined?1:b.al,gr=g.createLinearGradient(b.x-b.w/2,0,b.x+b.w/2,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,'+(.85*a)+')');gr.addColorStop(1,'rgba(255,255,255,0)');g.save();g.fillStyle=gr;g.fillRect(b.x-b.w/2,b.y,b.w,b.h);g.restore();}
  else if(k==='fall'){const h=b.w*1.4;g.save();g.translate(b.x,b.y-h*1.05);g.rotate(Math.PI+(b.rot||0));jScy(g,h);g.restore();}
  else if(k==='giant'){g.save();g.translate(b.x+b.h*.5,b.y-b.h*1.1);g.rotate(Math.PI);g.globalAlpha=b.ex?Math.max(0,1-(t-b.ex)/.12):1;jScy(g,b.h);g.restore();}
  else if(k==='expl'){const R=b.R||1;g.save();g.translate(b.x,b.y);g.globalAlpha=.96;g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,R*1.15,R,0,0,7);g.fill();g.restore();}}}
L.jevil=f=>{const r=f.r,t=T();if(f.jb)jDraw(g,f);
 if(f.jhd)return;
 g.save();g.beginPath();g.arc(f.x,f.y,r,0,7);g.fillStyle=t<f.flash?'#fff':'#A6BDD0';g.fill();g.lineWidth=Math.max(3,r*.12);g.strokeStyle='#6D6DC0';g.stroke();
 g.setLineDash([r*.28,r*.22]);g.lineDashOffset=-t*8;g.lineWidth=Math.max(2,r*.07);g.strokeStyle='#B5E61D';g.beginPath();g.arc(f.x,f.y,r,0,7);g.stroke();g.setLineDash([]);
 if(!f.dying)hpt(f,'#23234a');g.restore();};
E.bgJev=(g,D)=>{const t=T(),R=D.Rmax;if(D.jw){g.fillStyle='#fff';g.fillRect(D.cx-R,D.cy-R,R*2,R*2);return;}const gr=g.createRadialGradient(D.cx,D.cy,0,D.cx,D.cy,R);gr.addColorStop(0,'#1c1040');gr.addColorStop(1,'#04020c');g.fillStyle=gr;g.fillRect(D.cx-R,D.cy-R,R*2,R*2);
 g.save();g.globalAlpha=.16;for(let i=0;i<16;i++){const x=D.cx+((i*97+t*30*(i%3+1))%(R*2))-R,y=D.cy+((i*61+t*20)%(R*2))-R;g.save();g.translate(x,y);g.rotate(t*.5+i);g.fillStyle=['#8f7cff','#ff4d6d','#4ecb71','#4fc3ff'][i%4];jShape(g,['spade','heart','club','dia'][i%4],18);g.fill();g.restore();}g.restore();};
/* ---- per-frame: bullets, hops, phases ---- */
const _tkJ=E.tick;E.tick=dt=>{_tkJ(dt);const t=T(),S=ST.jevil;
 for(const f of F){if(f.id!=='jevil'||f.minion)continue;
  if(f.dead){f.jb=null;continue;}
  const bl=f.jb;if(bl&&bl.length)for(let i=bl.length-1;i>=0;i--){const b=bl[i];
   if(b.upd){if(b.upd(b,dt,t)===false){bl.splice(i,1);continue;}}else{b.x+=b.vx*dt;b.y+=b.vy*dt;}
   if(t-b.t0>b.life||(!b.nocull&&(b.x<AR.x-160||b.x>AR.x+AR.w+160||b.y<AR.y-260||b.y>AR.y+AR.h+160))){bl.splice(i,1);continue;}
   if(b.ghost||b.off)continue;
   for(const e of foes(f)){if(!jLive(e))continue;if(Math.hypot(e.x-b.x,e.y-b.y)<b.r+e.r*.75){
     if(b.pierce){b.hm=b.hm||new Map();if(t-(b.hm.get(e)||-9)<.5)continue;b.hm.set(e,t);}
     dmg(f,e,Math.round(b.dmg*jS(f)),{snd:1});
     if(!b.pierce){bl.splice(i,1);break;}}}}
  if(f.jmv){const m=f.jmv,u=cl((t-m.t0)/m.d,0,1),e=u*u*(3-2*u);f.x=m.x0+(m.x1-m.x0)*e;f.y=m.y0+(m.y1-m.y0)*e;f.vx=f.vy=0;if(u>=1){const q=E.fit(f.x,f.y,f.r);f.x=q[0];f.y=q[1];f.jmv=null;}}
  if(f.jfin&&!f.domActive&&!E.dom&&f.jhd){f.jhd=0;f.untg=0;f.invT=0;}   /* visible and hittable again once the domain is over */
  if(f.dying)continue;
  const fr=f.hp/f.mx,ph=f.jph||1;
  if(ph<2&&fr<=S.ph2){f.jph=2;f.jq=0;}
  else if(ph<3&&fr<=S.ph3){f.jph=3;f.jq=0;}
  else if(ph<4&&fr<=S.ph4){f.jph=4;f.jq=0;}
  if(fr<=S.lastPh&&!f.jfin&&!f.domActive&&!f.jForce){f.jForce=1;f.jNx=null;}
  if((f.jph||1)<5&&f.jfin&&!f.domActive&&!E.dom){f.jph=5;f.frz=T();f.next=T()+1;f.jq=0;}}};
}
/* ===== FROSTMAW (V59) ===== */
{const FH='#2C7092',FD='#1b4a61',FI='#DDE3E6',FO='#787B71',HP=Math.PI/2;
const fOk=f=>!f.dead&&!f.dying;
const fLive=e=>e&&!e.dead&&!e.dying&&!e.hid&&!e.untg;
const fSoft=e=>fLive(e)&&!e.minion;
function frostAdd(f,e,n){const S=ST.frostmaw;if(!fSoft(e)||(e.frZ&&T()<e.frZ))return;e.fr=Math.min(S.frMax,(e.fr||0)+n);e.frT=T();
 if(e.fr>=S.frMax){e.frZ=T()+S.fzDur;E.cancelAtk(e);e.frz=Math.max(e.frz||0,e.frZ);e.vx=e.vy=0;e.kb=null;ring(e.x,e.y,e.r*2.2,'#bfe9ff',.4);burst(e.x,e.y,16,['#ffffff','#bfe9ff','#8fd3ff'],300,4,0,.5);(E.so='frostmaw',play('wdBeat'));}}
function fTg(f,e0){return e0&&fLive(e0)?e0:eN(f);}
const fAng=(f,t)=>Math.atan2(t.y-f.y,t.x-f.x);
const FBH=.5,hsh=(i,c)=>{const v=Math.sin(i*12.9898+c*78.233)*43758.5453;return v-Math.floor(v);};
function fbGeo(f){const R=ST.frostmaw.fbR;return{R,x0:f.r*.5,w0:f.r*.8,wE:R*Math.sin(FBH),xE:R*Math.cos(FBH)};}
const fbHW=(G,lx)=>G.w0+(G.wE-G.w0)*Math.max(0,Math.min(1,(lx-G.x0)/(G.xE-G.x0)));
function capPath(g,A,B,R){const ap=Math.atan2(B[1]-A[1],B[0]-A[0]);g.beginPath();g.arc(B[0],B[1],R,ap-HP,ap+HP);g.arc(A[0],A[1],R,ap+HP,ap+3*HP);g.closePath();}
function segD(px,py,A,B){const dx=B[0]-A[0],dy=B[1]-A[1],u=cl(((px-A[0])*dx+(py-A[1])*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(px-A[0]-dx*u,py-A[1]-dy*u);}
function iceShards(x,y,n,sc){const P=[];for(let i=0;i<n;i++){const an=rnd()*6.2832,sp=120+rnd()*280;P.push({vx:Math.cos(an)*sp,vy:Math.sin(an)*sp*.6-180-rnd()*120,s:(9+rnd()*14)*sc,rot:rnd()*6,vr:(rnd()-.5)*10,c:rnd()<.35?'#ffffff':rnd()<.5?'#bfe9ff':'#8fd3ff'});}
 fx({k:'fsh',dur:1.3,draw:(g,k)=>{const t=k*1.3;for(const q of P){const px=x+q.vx*t,py=y+q.vy*t+700*t*t;g.save();g.globalAlpha=Math.min(1,(1-k)*2);g.translate(px,py);g.rotate(q.rot+q.vr*t);g.fillStyle=q.c;g.strokeStyle='#ffffff';g.lineWidth=1.5;g.beginPath();g.moveTo(0,-q.s);g.lineTo(q.s*.45,q.s*.6);g.lineTo(-q.s*.45,q.s*.6);g.closePath();g.fill();g.stroke();g.restore();}}});}
/* ---- 1. one-handed swipe ---- */
function fSwipe(f,e0){const S=ST.frostmaw,t0=fTg(f,e0);if(!t0)return;
 const d=Math.hypot(t0.x-f.x,t0.y-f.y),a0=fAng(f,t0),step=Math.min(S.swLunge,Math.max(0,d-f.r-t0.r-S.swR*.35));f.fa=a0;if(step>8)gMove(f,f.x+Math.cos(a0)*step,f.y+Math.sin(a0)*step,.3);
 schedF(f,.32,()=>{const t1=fTg(f,t0),a=t1?fAng(f,t1):a0,x=f.x,y=f.y,half=S.swAng*Math.PI/360;f.fa=a;f.swD=T()+S.swTel;f.swA=a;f.frz=Math.max(f.frz,T()+S.swTel+.25);f.vx=f.vy=0;
  fx({k:'fsw',dur:S.swTel+.3,draw:(g,k)=>{const tt=S.swTel/(S.swTel+.3);g.save();g.translate(x,y);if(k<tt){g.globalAlpha=.1+.28*(k/tt);g.fillStyle=FH;g.beginPath();g.moveTo(0,0);g.arc(0,0,S.swR,a-half,a+half);g.closePath();g.fill();g.globalAlpha=.55*(k/tt);g.strokeStyle='#bfe9ff';g.lineWidth=2;g.stroke();}
   else{const q=(k-tt)/(1-tt);g.globalAlpha=.85*(1-q);g.strokeStyle='#fff';g.lineWidth=14*(1-q);g.beginPath();g.arc(0,0,S.swR*(.6+.4*q),a-half,a+half);g.stroke();g.strokeStyle='#8fd3ff';g.lineWidth=5;g.stroke();}g.restore();}});
  schedF(f,S.swTel,()=>{(E.so='frostmaw',play('wdSlam'));f.swD=0;f.swS=T();sh(8);burst(x+Math.cos(a)*S.swR*.7,y+Math.sin(a)*S.swR*.7,14,['#ffffff','#bfe9ff','#8fd3ff'],420,4,0,.5);
   for(const o of foes(f)){if(!fLive(o))continue;const dd=Math.hypot(o.x-x,o.y-y),ao=Math.atan2(o.y-y,o.x-x);let da=Math.abs(ao-a);da=Math.min(da,6.2832-da);if(dd<S.swR+o.r*.5&&da<half+.12){if(dmg(f,o,S.swDmg,{noifr:1,snd:1})!==false){o.vx=Math.cos(ao)*S.swPush;o.vy=Math.sin(ao)*S.swPush;}}}});});}
/* ---- 2. frost breath while creeping forward ---- */
function fBreath(f,e0){const S=ST.frostmaw,t0=fTg(f,e0);if(!t0)return;f.fa=fAng(f,t0);f.fbOn=T()+S.fbDur;f.fbT=eN(f)||t0;f.frz=Math.max(f.frz,T()+S.fbDur);f.vx=f.vy=0;(E.so='frostmaw',whoosh());
 fx({k:'fbr',low:1,dur:S.fbDur,draw:(g,k)=>{if(!fOk(f)||T()>f.fbOn+.05)return;const G=fbGeo(f),t=T(),fade=Math.min(1,k*12,(1-k)*8);g.save();g.translate(f.x,f.y);g.rotate(f.fa||0);
   g.globalAlpha=.1*fade;g.fillStyle='#bfe9ff';g.beginPath();g.moveTo(G.x0,-G.w0);g.lineTo(G.xE,-G.wE);g.arc(0,0,G.R,-FBH,FBH);g.lineTo(G.x0,G.w0);g.closePath();g.fill();
   for(let i=0;i<90;i++){const life=.8+hsh(i,1)*.5,q=t/life+hsh(i,2),c=Math.floor(q),u=q-c,d=G.x0+u*(G.xE-G.x0)*(.9+.1*hsh(i,c+3)),lat=(hsh(i,c+4)*2-1)*fbHW(G,d)*.95,s=1.5+hsh(i,c+5)*4.5*(.4+u);g.globalAlpha=Math.min(1,(1-u)*1.6)*(.45+.4*hsh(i,c+6))*fade;g.fillStyle=hsh(i,c+7)<.5?'#ffffff':hsh(i,c+7)<.8?'#dff3ff':'#9fd8ff';g.beginPath();g.arc(d,lat,s,0,7);g.fill();}
   g.strokeStyle='#ffffff';for(let j=0;j<3;j++){const ph=(t*.85+j/3)%1,d=G.x0+ph*(G.xE-G.x0),ry=fbHW(G,d),rx=6+ph*28;g.globalAlpha=Math.pow(1-ph,1.3)*.9*fade;g.lineWidth=8*(1-ph*.45);g.beginPath();g.ellipse(d,0,rx,ry,0,0,7);g.stroke();}
   g.restore();}});}
/* ---- 3. large cube of ice ---- */
function fCube(f,e0){const S=ST.frostmaw,t0=fTg(f,e0);if(!t0)return;f.fa=fAng(f,t0);f.cbD=T()+S.cbTel;f.frz=Math.max(f.frz,T()+S.cbTel+.3);f.vx=f.vy=0;
 schedF(f,S.cbTel,()=>{if(!fOk(f))return;const t1=fTg(f,t0),a=t1?fAng(f,t1):f.fa;f.fa=a;f.cbD=0;f.cbS=T();(E.so='frostmaw',whoosh());(f.fmc=f.fmc||[]).push({x:f.x+Math.cos(a)*f.r*1.2,y:f.y+Math.sin(a)*f.r*1.2,vx:Math.cos(a)*S.cbSp,vy:Math.sin(a)*S.cbSp,r:S.cbR,rot:rnd()*6,t0:T()});});}
/* ---- 4. below half health: double fist slam ---- */
function fSlam(f,e0){const S=ST.frostmaw,t0=fTg(f,e0);if(!t0)return;const a=fAng(f,t0);f.fa=a;f.frz=Math.max(f.frz,T()+S.smTel+S.smStill);f.vx=f.vy=0;f.smD=T()+S.smTel;
 const px=-Math.sin(a),py=Math.cos(a),dd=f.r+S.smR*.9,off=S.smR*1.05,zs=[-1,1].map(m=>[f.x+Math.cos(a)*dd+px*off*m,f.y+Math.sin(a)*dd+py*off*m]);
 fx({k:'fsm',dur:S.smTel+.3,draw:(g,k)=>{const tt=S.smTel/(S.smTel+.3);g.save();if(k<tt){capPath(g,zs[0],zs[1],S.smR);g.globalAlpha=.12+.3*(k/tt);g.fillStyle=FH;g.fill();g.globalAlpha=.6*(k/tt);g.strokeStyle='#bfe9ff';g.lineWidth=2;g.stroke();}else{const q=(k-tt)/(1-tt);capPath(g,zs[0],zs[1],S.smR*(.5+.6*q));g.globalAlpha=.85*(1-q);g.strokeStyle='#fff';g.lineWidth=12*(1-q);g.stroke();}g.restore();}});
 schedF(f,S.smTel,()=>{(E.so='frostmaw',play('wdSlam'));f.smD=0;f.smS=T();sh(16);
  for(const z of zs){ring(z[0],z[1],S.smR*1.1,'#bfe9ff',.4);burst(z[0],z[1],22,['#ffffff','#bfe9ff','#8fd3ff',FH],520,5,200,.7);}
  for(const o of foes(f)){if(!fLive(o))continue;if(segD(o.x,o.y,zs[0],zs[1])<S.smR+o.r*.5)dmg(f,o,S.smDmg,{noifr:1,snd:1});}
  f.frz=Math.max(f.frz,T()+S.smStill);f.vx=f.vy=0;});}   /* stays put for a moment after slamming */
/* ---- 5. roar: blasts every enemy back into a wall (Flying) ---- */
function fRoar(f){const S=ST.frostmaw;f.frz=Math.max(f.frz,T()+S.roTel+.5);f.vx=f.vy=0;f.roD=T()+S.roTel;(E.so='frostmaw',whoosh());
 for(let i=0;i<6;i++)schedF(f,i*.32,()=>{const R=f.r*(3+i*1.5);ring(f.x,f.y,R,i%2?'#bfe9ff':'#ffffff',.7);ring(f.x,f.y,R*.55,'#8fd3ff',.55);sh(8);});   /* like the Ender Dragon roar: stands still while shockwaves roll out */
 fx({k:'fro',low:1,dur:S.roTel+.6,draw:(g,k)=>{if(!fOk(f))return;const tt=S.roTel/(S.roTel+.6);g.save();g.translate(f.x,f.y);g.strokeStyle='#ffffff';
   if(k<tt){const q=k/tt;for(let j=0;j<3;j++){const u=(q*1.3+j/3)%1;g.globalAlpha=.6*u*(1-q*.3);g.lineWidth=3;g.beginPath();g.arc(0,0,f.r*(3.2-u*2.4),0,7);g.stroke();}}
   else{const q=(k-tt)/(1-tt);for(let j=0;j<3;j++){const u=Math.max(0,q*1.2-j*.12);g.globalAlpha=(1-Math.min(1,u))*.85;g.lineWidth=12*(1-Math.min(1,u));g.beginPath();g.arc(0,0,f.r+u*900,0,7);g.stroke();}}
   g.restore();}});
 schedF(f,S.roTel,()=>{if(!fOk(f))return;f.roD=0;f.roS=T();(E.so='frostmaw',play('wdSlam'));sh(18);ring(f.x,f.y,f.r*2.5,'#ffffff',.5);
  for(const o of foes(f)){if(!fLive(o)||Math.hypot(o.x-f.x,o.y-f.y)>S.roRad)continue;const an=Math.atan2(o.y-f.y,o.x-f.x);if(!o.minion)E.cancelAtk(o);o.fly={vx:Math.cos(an)*S.roSp,vy:Math.sin(an)*S.roSp,by:f,t0:T()};o.frz=Math.max(o.frz||0,T()+2);o.kb=null;}});}
/* ---- attack choice ---- */
const FN={swipe:'ICE SWIPE',breath:'FROST BREATH',cube:'ICE CUBE',slam:'DOUBLE SLAM',roar:'ROAR'};
const fFn={swipe:fSwipe,breath:fBreath,cube:fCube,slam:fSlam,roar:fRoar};
const fDur={swipe:s=>.32+s.swTel+.45,breath:s=>s.fbDur+.3,cube:s=>s.cbTel+.7,slam:s=>s.smTel+s.smStill+.2,roar:s=>s.roTel+.9};
function fPick(f){const S=ST.frostmaw,low=f.hp<=f.mx*.5,pool=['swipe','breath'],tg=eN(f),far=tg&&Math.hypot(tg.x-f.x,tg.y-f.y)>=S.cbMin;pool.push(far?'cube':'roar');if(low){pool.push('slam','slam');}
 let k;if(!f.fRo){f.fRo=1;k='roar';}else{const q=pool.filter(a=>a!==f.fLast);k=q[(rnd()*q.length)|0];}f.fLast=k;const dur=fDur[k](S);
 return[FN[k],(f2,tg)=>{f2.fNx=null;f2.next=T()+Math.max(S.gap,dur+.3);fFn[k](f2,tg);},dur];}
const _sqF=E.seq;E.seq=f=>{if(f.id!=='frostmaw'||f.minion)return _sqF(f);if(!f.fNx||(f.hp<=f.mx*.5&&!f.fLow)){f.fLow=f.hp<=f.mx*.5;f.fNx=fPick(f);}return[f.fNx];};
IMPL.frostmaw={};for(const k in fFn)IMPL.frostmaw[k]=[fFn[k],fDur[k]];
/* ---- look ---- */
L.frostmaw=f=>{const r=f.r,t=T(),fa=f.fa||0;g.save();body(f,FI,FO,3.5);g.translate(f.x,f.y);g.rotate(fa);g.lineCap='round';g.lineWidth=3;g.fillStyle=FH;g.strokeStyle=FD;
 const hand=(x,y,sc)=>{g.beginPath();g.ellipse(x,y,r*.4*sc,r*.26*sc,0,0,7);g.fill();g.stroke();};
 for(const m of [-1,1]){
  if(T()<f.roD||(f.roS&&t<f.roS+.3))hand(r*.35,m*r*1.3,1.25);
  else if(T()<f.smD)hand(-r*.25,m*r*1.15,1.2);
  else if(f.smS&&t<f.smS+.35)hand(r*1.3,m*r*.6,1.25);
  else if(m===1&&t<f.swD)hand(-r*.3,r*1.25,1.15);
  else if(m===1&&f.swS&&t<f.swS+.25){const u=(t-f.swS)/.25,half=ST.frostmaw.swAng*Math.PI/360,an=-half+2*half*u;hand(Math.cos(an)*r*1.5,Math.sin(an)*r*1.5,1.2);}
  else if(T()<f.cbD||(f.cbS&&t<f.cbS+.2))hand(r*1.1,m*r*.45,1.05);
  else hand(r*.15,m*r*.95,1);}
 g.restore();
 if(f.fmc)for(const c of f.fmc){g.save();g.translate(c.x,c.y);g.rotate(c.rot);const s=c.r;g.fillStyle='rgba(170,225,255,.82)';g.strokeStyle='#ffffff';g.lineWidth=3;g.beginPath();g.rect(-s,-s,s*2,s*2);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.moveTo(-s*.75,-s*.75);g.lineTo(-s*.15,-s*.75);g.lineTo(-s*.75,-s*.15);g.closePath();g.fill();g.strokeStyle='rgba(120,190,240,.8)';g.lineWidth=1.5;g.strokeRect(-s*.55,-s*.55,s*1.1,s*1.1);g.restore();}
 hpt(f,'#1d2b33');};
/* frost tint and ice block drawn over every frosted fighter */
E.frostDraw=e=>{if(e.fly){const sp=Math.hypot(e.fly.vx,e.fly.vy)||1;g.save();g.strokeStyle='#ffffff';g.lineCap='round';for(let i=-1;i<=1;i++){g.globalAlpha=.6;g.lineWidth=4;g.beginPath();g.moveTo(e.x-e.fly.vy/sp*e.r*.7*i,e.y+e.fly.vx/sp*e.r*.7*i);g.lineTo(e.x-e.fly.vx/sp*e.r*2.6-e.fly.vy/sp*e.r*.7*i,e.y-e.fly.vy/sp*e.r*2.6+e.fly.vx/sp*e.r*.7*i);g.stroke();}g.restore();}
 if(!e.fr&&!(e.frZ&&T()<e.frZ))return;const r=e.r,fz=e.frZ&&T()<e.frZ;g.save();
 if(fz){const s=r*1.18;g.fillStyle='rgba(165,222,255,.62)';g.strokeStyle='#ffffff';g.lineWidth=3;g.beginPath();g.roundRect?g.roundRect(e.x-s,e.y-s,s*2,s*2,r*.22):g.rect(e.x-s,e.y-s,s*2,s*2);g.fill();g.stroke();
  g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(e.x-s*.8,e.y-s*.8);g.lineTo(e.x-s*.1,e.y-s*.8);g.lineTo(e.x-s*.8,e.y-s*.1);g.closePath();g.fill();
  g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(e.x+s*.1,e.y-s*.7);g.lineTo(e.x+s*.35,e.y-s*.1);g.lineTo(e.x+s*.05,e.y+s*.3);g.moveTo(e.x+s*.35,e.y-s*.1);g.lineTo(e.x+s*.75,e.y+s*.05);g.stroke();}
 else{const n=e.fr,gr=g.createRadialGradient(e.x,e.y,r*.15,e.x,e.y,r);gr.addColorStop(0,'rgba(120,200,255,'+(.05*n)+')');gr.addColorStop(1,'rgba(70,150,255,'+Math.min(.7,.13*n)+')');g.fillStyle=gr;g.beginPath();g.arc(e.x,e.y,r,0,7);g.fill();}
 g.restore();};
/* ---- per frame ---- */
const _tkF=E.tick;E.tick=dt=>{_tkF(dt);const t=T(),S=ST.frostmaw;
 for(const f of F){if(f.id!=='frostmaw'||f.minion||f.dead)continue;
  if(!f.fI){f.fI=1;f.next=t;}
  if(f.fbOn&&t<f.fbOn){   /* breathing: creep forward and track the target, exposing everyone in the cone */
   const tg=f.fbT&&fLive(f.fbT)?f.fbT:eN(f);if(tg){let d=fAng(f,tg)-(f.fa||0);d=Math.atan2(Math.sin(d),Math.cos(d));f.fa=(f.fa||0)+cl(d,-dt*1.5,dt*1.5);}
   const nx=f.x+Math.cos(f.fa)*S.fbMv*dt,ny=f.y+Math.sin(f.fa)*S.fbMv*dt,q=E.fit(nx,ny,f.r);f.x=q[0];f.y=q[1];f.vx=f.vy=0;
   const G=fbGeo(f),ca=Math.cos(f.fa),sa=Math.sin(f.fa);for(const e of foes(f)){if(!fLive(e))continue;const ex=e.x-f.x,ey=e.y-f.y,dd=Math.hypot(ex,ey),lx=ex*ca+ey*sa,ly=-ex*sa+ey*ca;
    if(lx>G.x0*.5&&dd<G.R+e.r*.5&&Math.abs(ly)-e.r*.5<=fbHW(G,lx)){e.fbx=(e.fbx||0)+dt;e.fbg=t;if(e.fbx>=S.fbTick){e.fbx-=S.fbTick;if(S.fbDmg>0)dmg(f,e,S.fbDmg,{noifr:1,snd:0});frostAdd(f,e,1);}}else if(e.fbg!==t)e.fbx=Math.max(0,(e.fbx||0)-dt);}}
  else if(f.fbOn){f.fbOn=0;}
  if(f.fmc)for(let i=f.fmc.length-1;i>=0;i--){const c=f.fmc[i];c.x+=c.vx*dt;c.y+=c.vy*dt;c.rot+=dt*2;
   if(c.x<AR.x-60||c.x>AR.x+AR.w+60||c.y<AR.y-60||c.y>AR.y+AR.h+60||t-c.t0>6){burst(cl(c.x,AR.x,AR.x+AR.w),cl(c.y,AR.y,AR.y+AR.h),8,['#ffffff','#bfe9ff'],260,3,0,.4);iceShards(cl(c.x,AR.x,AR.x+AR.w),cl(c.y,AR.y,AR.y+AR.h),12,1.2);f.fmc.splice(i,1);continue;}
   let hit=0;for(const e of foes(f)){if(!fLive(e))continue;if(Math.hypot(e.x-c.x,e.y-c.y)<c.r+e.r*.8){if(dmg(f,e,S.cbDmg,{snd:1})!==false){frostAdd(f,e,S.cbStk);}hit=1;break;}}
   if(hit){burst(c.x,c.y,18,['#ffffff','#bfe9ff','#8fd3ff'],400,4,0,.5);ring(c.x,c.y,c.r*1.6,'#bfe9ff',.3);iceShards(c.x,c.y,16,1.4);f.fmc.splice(i,1);}}}
 for(const e of F){if(!e.fly)continue;if(e.dead){e.fly=null;continue;}const Y=e.fly,dt2=dt;e.vx=e.vy=0;e.frz=Math.max(e.frz||0,t+.2);let nx=e.x+Y.vx*dt2,ny=e.y+Y.vy*dt2,hit=0;
  if(nx<AR.x+e.r){nx=AR.x+e.r;hit=1;}if(nx>AR.x+AR.w-e.r){nx=AR.x+AR.w-e.r;hit=1;}if(ny<AR.y+e.r){ny=AR.y+e.r;hit=1;}if(ny>AR.y+AR.h-e.r){ny=AR.y+AR.h-e.r;hit=1;}e.x=nx;e.y=ny;
  if(Math.random()<.5)burst(e.x,e.y,1,['#ffffff','#bfe9ff'],60,3,0,.3);
  if(hit||t-Y.t0>2){e.fly=null;e.frz=t+ST.frostmaw.roStun;if(hit){ring(e.x,e.y,e.r*2,'#ffffff',.3);burst(e.x,e.y,16,['#ffffff','#bfe9ff'],380,4,0,.5);sh(8);(E.so='frostmaw',thud());if(Y.by&&!Y.by.dead)dmg(Y.by,e,ST.frostmaw.roDmg,{noifr:1,snd:1});}}}
 /* frost on every enemy: slower movement and cooldowns, frozen solid at the top stack, shattering after */
 for(const e of F){if(e.minion||e.dead||e.egg)continue;
  if(e.frZ){if(t<e.frZ){e.frz=Math.max(e.frz||0,e.frZ);e.vx=e.vy=0;if(e.next)e.next+=dt;if(e.frM&&e.frM!==1){e.sp=e.sp/e.frM;e.frM=1;}}
   else{e.frZ=0;e.fr=0;e.frz=0;ring(e.x,e.y,e.r*2.4,'#ffffff',.4);burst(e.x,e.y,26,['#ffffff','#bfe9ff','#8fd3ff'],520,5,250,.8);(E.so='frostmaw',thud());}}
  else if(e.fr>0){if(t-(e.frT||0)>S.frHold){e.frD=(e.frD||0)+dt;if(e.frD>=1){e.frD=0;e.fr--;}}else e.frD=0;
   const m=Math.max(.1,1-S.frStk*e.fr);if(e.sp&&Math.abs((e.frM||1)-m)>1e-3){e.sp=e.sp/(e.frM||1)*m;e.frM=m;}if(e.next)e.next+=dt*(1-m);}
  else if(e.frM&&e.frM!==1){e.sp=e.sp/e.frM;e.frM=1;}}};
}
/* ===== WROUGHTNAUT (V60) ===== */
{const WI='#939698',WI2='#777879',WO='#4A4A4C',HP=Math.PI/2;
const wOk=f=>!f.dead&&!f.dying;
const wLive=e=>e&&!e.dead&&!e.dying&&!e.hid&&!e.untg;
function wTg(f,e0){return e0&&wLive(e0)?e0:eN(f);}
const wAng=(f,t)=>Math.atan2(t.y-f.y,t.x-f.x);
function wBreakShield(o){if(o.blk>0){o.blk=0;o.bbrk=T();o.ring&&0;ring(o.x,o.y,o.r+26,'#cfe0ff',.3);}if(o.pry>T())o.pry=0;}
/* every hit is negated unless he is vulnerable: cyan -0 and the Kaizo Knight block sound */
E.wrBlock=(tg,src)=>{const t=T();if(t<(tg.wbT||0))return;tg.wbT=t+.06;flt('-0','#34e4ff',tg,1);E.sfx&&(E.so='kaizo',E.sfx('kzMetal',1,.92+Math.random()*.16));if(t>(tg.wbR||0)){tg.wbR=t+.25;ring(tg.x,tg.y,tg.r+10,'#34e4ff',.2);}};
/* ---- 1. axe swing (single / double / triple with a spin) ---- */
function wSwing1(f,e0,i,n){const S=ST.wrought,t0=wTg(f,e0);if(!t0)return;const spin=n===3&&i===2,sign=i%2?-1:1,half=S.swAng*Math.PI/360,a=wAng(f,t0),x=f.x,y=f.y;
 f.fa=a;f.wS={t0:T(),tel:S.swTel,sign,spin,half};f.frz=Math.max(f.frz,T()+S.swTel+.3);f.vx=f.vy=0;(E.so='wrought',whoosh());
 const R=spin?S.swR*S.spMul:S.swR;
 fx({k:'wsw',dur:S.swTel+.3,draw:(g,k)=>{const tt=S.swTel/(S.swTel+.3);g.save();g.translate(x,y);if(k<tt){g.globalAlpha=.1+.28*(k/tt);g.fillStyle='#e0502f';g.beginPath();if(spin){g.arc(0,0,R,0,7);}else{g.moveTo(0,0);g.arc(0,0,R,a-half,a+half);g.closePath();}g.fill();g.globalAlpha=.6*(k/tt);g.strokeStyle='#ffb09a';g.lineWidth=2;g.stroke();}
   else{const q=(k-tt)/(1-tt);g.globalAlpha=.85*(1-q);g.strokeStyle='#fff';g.lineWidth=14*(1-q);g.beginPath();g.arc(0,0,R*(.6+.4*q),spin?0:a-half,spin?7:a+half);g.stroke();g.strokeStyle='#cfd3d6';g.lineWidth=5;g.stroke();}g.restore();}});
 schedF(f,S.swTel,()=>{(E.so='wrought',play('wdSlam'));f.wS.sw=T();sh(8);
  for(const o of foes(f)){if(!wLive(o))continue;const dd=Math.hypot(o.x-x,o.y-y),ao=Math.atan2(o.y-y,o.x-x);let da=Math.abs(ao-a);da=Math.min(da,6.2832-da);
   if(dd<R+o.r*.5&&(spin||da<half+.12)){wBreakShield(o);if(dmg(f,o,S.swDmg,{noifr:1,snd:1})!==false){o.vx=Math.cos(ao)*S.swPush;o.vy=Math.sin(ao)*S.swPush;}}}
  burst(x+Math.cos(a)*R*.7,y+Math.sin(a)*R*.7,12,['#cfd3d6','#939698','#fff'],400,4,0,.5);});}
function wSwing(f,e0){const S=ST.wrought,n=f.hp<=f.mx*.25?3:f.hp<=f.mx*.5?2:1;for(let i=0;i<n;i++)schedF(f,i*(S.swTel+.35),()=>wSwing1(f,e0,i,n));}
/* ---- 2. axe slam: the axe sticks in the ground and he is vulnerable ---- */
function wSlam(f,e0){const S=ST.wrought,t0=wTg(f,e0);if(!t0)return;const a=wAng(f,t0);f.fa=a;f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+S.slTel+.3);f.wSl={t0:T(),tel:S.slTel};(E.so='wrought',whoosh());
 const d=Math.min(S.slD,Math.max(60,Math.hypot(t0.x-f.x,t0.y-f.y))),q0=E.fit(f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,S.slR*.3),cx=q0[0],cy=q0[1];
 fx({k:'wsl',dur:S.slTel+.3,draw:(g,k)=>{const tt=S.slTel/(S.slTel+.3);g.save();if(k<tt){g.globalAlpha=.1+.3*(k/tt);g.fillStyle='#e0502f';g.beginPath();g.arc(cx,cy,S.slR,0,7);g.fill();g.globalAlpha=.6*(k/tt);g.strokeStyle='#ffb09a';g.lineWidth=2;g.stroke();}
   else{const q=(k-tt)/(1-tt);g.globalAlpha=.85*(1-q);g.strokeStyle='#fff';g.lineWidth=16*(1-q);g.beginPath();g.arc(cx,cy,S.slR*(.5+.6*q),0,7);g.stroke();}g.restore();}});
 schedF(f,S.slTel,()=>{if(!wOk(f))return;(E.so='wrought',play('wdSlam'));(E.so='wrought',thud(1));sh(16);f.wSl.hit=T();f.wvul=T()+S.wStuck;f.wStuckUntil=f.wvul;f.frz=Math.max(f.frz,f.wvul);f.wax=[cx,cy];
  ring(cx,cy,S.slR,'#cfd3d6',.5);ring(cx,cy,S.slR*.6,'#fff',.35);burst(cx,cy,30,['#939698','#777879','#4A4A4C','#fff'],520,6,220,.8);
  fx({k:'wcr',low:1,dur:S.wStuck,draw:(g,k)=>{g.save();g.globalAlpha=Math.min(1,(1-k)*3)*.55;g.strokeStyle='#2b2b2d';g.lineWidth=3;for(let i=0;i<9;i++){const an=i*.7+.3,l=S.slR*(.5+.5*((i*37)%10)/10);g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(an)*l*.5,cy+Math.sin(an)*l*.5);g.lineTo(cx+Math.cos(an+.2)*l,cy+Math.sin(an+.2)*l);g.stroke();}g.restore();}});
  for(const o of foes(f)){if(!wLive(o))continue;if(Math.hypot(o.x-cx,o.y-cy)<S.slR+o.r*.5){wBreakShield(o);const ao=Math.atan2(o.y-cy,o.x-cx);if(dmg(f,o,S.slDmg,{noifr:1,snd:1})!==false){o.vx=Math.cos(ao)*S.swPush*.8;o.vy=Math.sin(ao)*S.swPush*.8;}}}});}
/* ---- 3. stomp: rubble thrown up, damage and knockback fall off with distance ---- */
function wStomp(f){const S=ST.wrought;f.vx=f.vy=0;f.frz=Math.max(f.frz,T()+S.stTel+.4);f.wSt={t0:T(),tel:S.stTel};const x=f.x,y=f.y;(E.so='wrought',whoosh());
 fx({k:'wst',low:1,dur:S.stTel+.3,draw:(g,k)=>{const tt=S.stTel/(S.stTel+.3);g.save();if(k<tt){g.globalAlpha=.08+.22*(k/tt);g.fillStyle='#e0502f';g.beginPath();g.arc(x,y,S.stR,0,7);g.fill();g.globalAlpha=.55*(k/tt);g.strokeStyle='#ffb09a';g.lineWidth=2;g.stroke();}g.restore();}});
 schedF(f,S.stTel,()=>{if(!wOk(f))return;(E.so='wrought',thud(1));(E.so='wrought',play('wdSlam'));sh(12);f.wSt.hit=T();
  for(let j=0;j<3;j++)ring(x,y,S.stR*(.4+.3*j),j?'#cfd3d6':'#fff',.4+j*.1);
  const P=[];for(let i=0;i<22;i++){const an=rnd()*6.2832,d=(.25+.75*rnd())*S.stR;P.push({x:x+Math.cos(an)*d,y:y+Math.sin(an)*d,h:50+rnd()*90,s:7+rnd()*9,r:rnd()*3,c:rnd()<.5?'#8d6b4a':rnd()<.5?'#6f6f70':'#5d8a45'});}
  fx({k:'wrb',dur:1,draw:(g,k)=>{for(const p of P){const lift=p.h*4*k*(1-k);g.save();g.globalAlpha=Math.min(1,(1-k)*2.5);g.translate(p.x,p.y-lift);g.rotate(p.r+k*3);g.fillStyle=p.c;g.strokeStyle='#2b2b2d';g.lineWidth=1.5;g.fillRect(-p.s/2,-p.s/2,p.s,p.s);g.strokeRect(-p.s/2,-p.s/2,p.s,p.s);g.restore();}}});
  for(const o of foes(f)){if(!wLive(o))continue;const d=Math.hypot(o.x-x,o.y-y);if(d<S.stR+o.r*.5){const u=1-cl(d/S.stR,0,1),ao=Math.atan2(o.y-y,o.x-x);if(dmg(f,o,Math.max(1,Math.round(S.stMin+(S.stDmg-S.stMin)*u)),{noifr:1,snd:1})!==false){const kb=S.stKb*(.3+.7*u);o.vx=Math.cos(ao)*kb;o.vy=Math.sin(ao)*kb;}}}});}
/* ---- attack choice ---- */
const WN={swing:'AXE SWING',slam:'AXE SLAM',stomp:'STOMP'};
const wFn={swing:wSwing,slam:wSlam,stomp:wStomp};
const wDur={swing:s=>(s.swTel+.35)*3+.3,slam:s=>s.slTel+.4,stomp:s=>s.stTel+.6};
function wPick(f){const S=ST.wrought,n=f.hp<=f.mx*.25?3:f.hp<=f.mx*.5?2:1,pool=['swing','swing','slam','stomp'],q=pool.filter(a=>a!==f.wLast),k=q[(rnd()*q.length)|0];f.wLast=k;
 const dur=k==='swing'?(S.swTel+.35)*n+.3:wDur[k](S);
 return[WN[k],(f2,tg)=>{f2.wNx=null;f2.next=T()+Math.max(S.gap,dur+.2);wFn[k](f2,tg);},dur];}
const _sqW=E.seq;E.seq=f=>{if(f.id!=='wrought'||f.minion)return _sqW(f);if(!f.wNx)f.wNx=wPick(f);return[f.wNx];};
/* V60.4: Wroughtnaut and Frostmaw face the way they are walking (attacks still aim at the target) */
{const _tkFace=E.tick;E.tick=function(dt){const r=_tkFace.apply(this,arguments),t=T();for(const f of F){if((f.id!=='wrought'&&f.id!=='frostmaw')||f.minion||f.dead||f.dying)continue;if(t<f.frz||(f.fbOn&&t<f.fbOn+.1))continue;const sp=Math.hypot(f.vx||0,f.vy||0);if(sp<20)continue;const d=(((Math.atan2(f.vy,f.vx)-(f.fa||0)+Math.PI)%6.2832)+6.2832)%6.2832-Math.PI;f.fa=(f.fa||0)+d*Math.min(1,(dt||1/60)*9);}return r;};}
IMPL.wrought={};for(const k in wFn)IMPL.wrought[k]=[wFn[k],s=>wDur[k](s)];
/* ---- look ---- */
function wAxe(L0){const s=L0/100;g.save();g.scale(s,s);g.lineJoin='round';g.lineWidth=2/s*.9;
 g.fillStyle='#39393c';g.strokeStyle='#1c1c1e';g.beginPath();g.rect(-4,-6,8,108);g.fill();g.stroke();
 for(const m of [-1,1]){g.save();g.scale(m,1);g.fillStyle='#8c8f91';g.strokeStyle='#4a4a4c';g.lineWidth=2.4;g.beginPath();g.moveTo(10,2);g.lineTo(28,-14);g.lineTo(58,-26);g.lineTo(58,46);g.lineTo(28,34);g.lineTo(10,20);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.moveTo(28,-14);g.lineTo(58,-26);g.lineTo(58,-12);g.lineTo(28,-3);g.closePath();g.fill();g.fillStyle='#4a4a4c';g.fillRect(24,4,7,7);g.fillRect(42,4,7,7);g.restore();}
 g.fillStyle='#6b6d70';g.strokeStyle='#3a3a3c';g.lineWidth=2;g.beginPath();g.rect(-19,4,38,14);g.fill();g.stroke();g.fillStyle='#2e2e30';g.fillRect(-12,8,5,6);g.fillRect(7,8,5,6);
 g.restore();}
function wAxeSide(L0){const s=L0/100;g.save();g.scale(s,s);g.lineJoin='round';
 g.fillStyle='#39393c';g.strokeStyle='#1c1c1e';g.lineWidth=2;g.beginPath();g.rect(-4,-6,8,108);g.fill();g.stroke();
 /* head seen from the side: a block across the pole, darker ends and a lighter middle */
 const hw=15;g.lineWidth=2.4;g.strokeStyle='#4a4a4c';
 g.fillStyle='#74777a';g.fillRect(-hw,-26,hw*2,20);g.fillStyle='#9a9da0';g.fillRect(-hw,-6,hw*2,38);g.fillStyle='#74777a';g.fillRect(-hw,32,hw*2,20);
 g.beginPath();g.rect(-hw,-26,hw*2,78);g.stroke();g.fillStyle='#4a4a4c';g.fillRect(-3,2,6,6);g.fillRect(-3,20,6,6);g.restore();}
L.wrought=f=>{const r=f.r,t=T(),fa=f.fa||0,L0=r*2.7,sw=f.wS,sl=f.wSl,hands=[];g.save();g.translate(f.x,f.y);g.rotate(fa);
 const place=(ang,dist,sc,side)=>{const px=r*.25;g.save();g.translate(px,0);g.rotate(ang);g.translate(dist,0);g.rotate(HP);g.scale(sc||1,sc||1);(side?wAxeSide:wAxe)(L0);g.restore();hands.push([px+Math.cos(ang)*r*.5,Math.sin(ang)*r*.5]);};
 /* the axe is drawn first, so it sits behind the body */
 if(sl&&t<sl.t0+sl.tel){const u=(t-sl.t0)/sl.tel;g.save();g.globalAlpha=.25*u;g.fillStyle='#000';g.beginPath();g.ellipse(r*.25+L0*.95,0,r*.9*u+r*.3,r*.7*u+r*.2,0,0,7);g.fill();g.restore();place(0,r*.3+u*L0*.65,1.7-.7*u*u,1);}
 else if(sl&&sl.hit&&(f.wvul>t||t<sl.hit+.4)){place(0,L0*.95,1,1);}   /* stays in the side position while stuck */
 else if(sw&&!sw.sw&&t<sw.t0+sw.tel){const u=(t-sw.t0)/sw.tel,off=sw.spin?-sw.sign*.7*u:-sw.sign*(sw.half+.3)*u;place(off,L0*.55,1);}
 else if(sw&&sw.sw&&t<sw.sw+.55){const u=Math.min(1,(t-sw.sw)/.16),off=sw.spin?sw.sign*(-.7+(6.2832+.7)*u):-sw.sign*(sw.half+.3)+sw.sign*(2*sw.half+.3)*u;place(off,L0*.55,1);}
 else{g.save();g.translate(r*.95,-L0*.5);wAxe(L0);g.restore();hands.push([r*.95,-r*.4],[r*.95,r*.45]);}
 g.rotate(-fa);g.beginPath();g.arc(0,0,r,0,7);const gr=g.createRadialGradient(-r*.25,-r*.3,r*.1,0,0,r);gr.addColorStop(0,WI);gr.addColorStop(1,WI2);g.fillStyle=t<f.flash?'#fff':gr;g.fill();g.lineWidth=4;g.strokeStyle=WO;g.stroke();g.rotate(fa);
 /* wound on the back while vulnerable */
 if(f.wvul>t){const p=.6+.4*Math.sin(t*12),gw=g.createRadialGradient(-r*.72,0,1,-r*.72,0,r*.55);gw.addColorStop(0,'rgba(255,240,170,'+p+')');gw.addColorStop(.5,'rgba(255,110,40,'+.8*p+')');gw.addColorStop(1,'rgba(255,60,20,0)');g.fillStyle=gw;g.beginPath();g.arc(-r*.72,0,r*.55,0,7);g.fill();g.strokeStyle='#ffb040';g.lineWidth=2.5;g.beginPath();g.moveTo(-r*.98,-r*.28);g.lineTo(-r*.7,-r*.05);g.lineTo(-r*.92,r*.12);g.lineTo(-r*.62,r*.3);g.stroke();}
 for(const h of hands){g.beginPath();g.arc(h[0],h[1],r*.2,0,7);g.fillStyle='#5a5c5e';g.fill();g.lineWidth=2.5;g.strokeStyle=WO;g.stroke();}
 g.restore();
 if(f.wSt&&t<f.wSt.t0+f.wSt.tel){const u=(t-f.wSt.t0)/f.wSt.tel;g.save();g.globalAlpha=.3*u;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,r*(1+.25*u),0,7);g.stroke();g.restore();}
 hpt(f,'#1a1a1c');};
}

IMPL.ghost={vs:[gPrev('vs'),s=>s.csT+1.5],ss:[gPrev('ss'),s=>s.csT+2],dive:[gPrev('dive'),s=>3.5],dark:[gPrev('dark'),s=>3.5],wraith:[gPrev('wraith'),s=>1.6+s.hwN*s.hwInt],shriek:[gPrev('shriek'),s=>1.8+(s.hwN+1)*s.hwInt],focus:[gPrev('focus'),s=>s.hlT+.8]};
/* ---------- hooks ---------- */
E.adapt=f=>adapt(f);
E.onHit=tg=>{if(tg.id==='mah'&&!tg.ad){tg.hits++;tg.wtg+=.7854;(E.so='gerson',E.ratchet());if(tg.hits===1)tg.wt=T();spr('spark',tg.x,tg.y,1.2);}
 if(tg.id==='wither'&&!tg.arm&&E.mv('wither','armor')&&tg.hp<=tg.mx*ST.wither.arFrac){E.bk=E.bsOf(tg);armor(tg);E.bk=1;}};
E.start();
})();
