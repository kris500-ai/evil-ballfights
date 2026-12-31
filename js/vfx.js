/* ===== V33.2: pixel VFX. Sprite effects from the PVFX Foundry pack (CC0, assets/vfx, built by tools/build_vfx.py) layered over the game's own effects.
   E.vfx(key,x,y,opts) plays one effect. Everything else here maps characters, hits, blasts, teleports, deaths and move starts onto effects. ===== */
(function(){
const BASE='assets/vfx/';let IDX=null,on=true,live=0;const IM={},TC={};
try{on=localStorage.getItem('ballfights.vfx')!=='0';}catch(e){}
E.vfxOn=()=>on;E.vfxSet=v=>{on=!!v;try{localStorage.setItem('ballfights.vfx',v?'1':'0');}catch(e){}};
if(location.protocol!=='file:')fetch(BASE+'index.json').then(r=>r.json()).then(j=>{IDX=j;}).catch(()=>{});
const load=k=>{let r=IM[k];if(!r){r=IM[k]={ok:0,im:new Image()};r.im.onload=()=>{r.ok=1;};r.im.src=BASE+k+'.png';}return r;};
E.vfxPre=ks=>{if(on)for(const k of ks)load(k);};
const rgb=c=>{c=String(c||'#fff');let m=/^#([0-9a-f]{3})$/i.exec(c);if(m)return[...m[1]].map(h=>parseInt(h+h,16));m=/^#([0-9a-f]{6})/i.exec(c);if(m)return[0,2,4].map(i=>parseInt(m[1].substr(i,2),16));m=/(\d+)\D+(\d+)\D+(\d+)/.exec(c);return m?[+m[1],+m[2],+m[3]]:[255,255,255];};
/* recolour: keep the brightness of every pixel, swap the hue for the given colour (highlights stay whitish) */
function recolor(k,col,im){const ck=k+col;if(TC[ck])return TC[ck];const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);let d;try{d=x.getImageData(0,0,c.width,c.height);}catch(e){return TC[ck]=im;}
 const p=d.data,[r,g,b]=rgb(col);for(let i=0;i<p.length;i+=4){if(!p[i+3])continue;const l=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)/255,q=.3+l*1.15,w=Math.max(0,l-.7)*3;let R=r*q,G=g*q,B=b*q;R+=(255-R)*w;G+=(255-G)*w;B+=(255-B)*w;p[i]=R>255?255:R;p[i+1]=G>255?255:G;p[i+2]=B>255?255:B;}
 x.putImageData(d,0,0);return TC[ck]=c;}
/* E.vfx(key,x,y,{w:display width of the effect's frame in px, s:scale, rot, flip, tint, alpha, speed, loop+dur, follow:fighter, top:false to sit under fighters, add:additive, anchor:'p' to use the effect's own pivot}) */
E.vfx=(key,x,y,o)=>{if(!on||E.rfx||!IDX||live>150)return;const d=IDX[key];if(!d)return;o=o||{};const R=load(key),bk=E.bk||1,sc=(o.w?o.w/d.s[0]:(o.s||1))*bk,sp=o.speed||1;let tot=0;for(const f of d.f)tot+=f[6];tot/=1000;
 const dur=o.loop?(o.dur||1):tot/sp;live++;const T0=E.t;
 E.fx({k:'vfx',low:1,dur,draw:(g,k)=>{const el=(E.t-T0)*1000*sp;if(k>=1){live=Math.max(0,live-1);return;}if(!R.ok)return;let ms=o.loop&&tot>0?el%(tot*1000):Math.min(el,tot*1000-1),i=0,a=0;while(i<d.f.length-1&&a+d.f[i][6]<=ms){a+=d.f[i][6];i++;}
  const f=d.f[i],px=o.anchor==='p'?d.p[0]:d.s[0]/2,py=o.anchor==='p'?d.p[1]:d.s[1]/2,fo=o.follow?o.follow:null,X=(fo?fo.x:x)+(o.dx||0),Y=(fo?fo.y:y)+(o.dy||0);
  let al=(o.alpha===undefined?1:o.alpha);if(o.loop){const fi=Math.min(1,el/150),fa=Math.min(1,(dur*1000-el)/200);al*=Math.max(0,Math.min(fi,fa));}
  g.save();g.globalAlpha=al;if(o.add)g.globalCompositeOperation='lighter';g.imageSmoothingEnabled=false;g.translate(X,Y);if(o.rot)g.rotate(o.rot);g.scale(o.flip?-sc:sc,sc);
  g.drawImage(o.tint?recolor(key,o.tint,R.im):R.im,f[0],f[1],f[2],f[3],f[4]-px,f[5]-py,f[2],f[3]);g.restore();}});};
/* ---- character styles: tint = the colour of their effects, cast = the move-start flash, hit = the second hit effect ---- */
const CAST={arcane:'arcane/arcane-cast',fire:'fire/fire-cast',lightning:'lightning/lightning-cast',shadow:'shadow/shadow-cast',holy:'holy/holy-cast',ice:'ice/ice-cast',water:'water/water-cast',nature:'nature/nature-cast',melee:'telegraphs/attack-glint'};
const HIT2={arcane:'projectiles/arcane-bolt-impact',fire:'projectiles/fireball-impact',lightning:'lightning/static-burst',shadow:'projectiles/shadow-bolt-impact',holy:'projectiles/holy-lance-impact',ice:'projectiles/ice-shard-impact',water:'projectiles/water-bolt-impact',nature:'projectiles/thorn-shot-impact',melee:'impacts/punch-hit'};
const BLAST={arcane:'explosions/arcane-burst',fire:'explosions/small-explosion',lightning:'explosions/lightning-explosion',shadow:'explosions/shadow-explosion',holy:'explosions/holy-explosion',ice:'explosions/frost-explosion',water:'explosions/frost-explosion',nature:'explosions/toxic-explosion',melee:'explosions/small-explosion'};
const VS={sisyphus:['arcane','#ffd24a'],minos:['arcane','#8fc4ff'],radiance:['arcane','#fff3c4'],wither:['shadow','#8a8fa0'],mutant:['nature','#3dff5a'],dup:['arcane','#ff44ff'],knight:['arcane','#cfd8ff'],kaizo:['arcane','#85a2fd'],mah:['holy','#e6e6e6'],sans:['arcane','#7fd0ff'],opm:['melee','#ffd84a'],sword:['melee','#ff6666'],ssword:['melee','#ff3040'],axe:['melee','#BE0101'],lance:['melee','#FEE896'],hornet:['melee','#e9d7de'],ghost:['holy','#e8f0ff'],nameless:['melee','#ffd84a'],bee:['melee','#BCE6EA'],wbee:['melee','#CFDBDB'],xbow:['melee','#9cc23a'],stick:['arcane','#a06be0'],
 grimm:['fire','#e85a5c'],ngrimm:['fire','#e85a5c'],hk:['fire','#e37d40'],pv:['holy','#f8f9fa'],warden:['water','#08d6c4'],edragon:['arcane','#a64dff'],frieren:['arcane','#e8c872'],lace:['melee','#f4efe6'],lostlace:['shadow','#c9c0ff'],asriel:['arcane','#ff9bf0'],flowery:['nature','#ffe14a'],gojo:['arcane','#4d7bff'],sukuna:['melee','#ff4d5e'],
 assbear:['shadow','#ff2a2a'],cybear:['lightning','#00e5ff'],sonic:['lightning','#3d7bff'],mario:['fire','#ff4a3a'],trobbio:['fire','#ff3366'],ttrob:['shadow','#974498'],yharon:['fire','#ff7a3a'],calamitas:['fire','#ff3b3b'],soul:['arcane','#ff3030'],psoul:['arcane','#bfbfd0'],gerson:['nature','#8fe03a'],plasmidia:['water','#33B6E9'],fusion:['arcane','#d0d0e0'],orbislam:['lightning','#00b3b3']};
const BIG=new Set(['domain','purple','purple200','maxRed','redeath','goner','final','omni','serious','hell','giga2','giga4','doom','plasma','zprime','death','raze','wcs','divine','blast','sburst','sdash','omega','desp','bh','blitz','sblitz','cols','wave','lmou','pound','mstomp','awaken','boom']);
const sty=f=>{const o=f&&(f.own||f.root||f.owner)||f,id=o&&o.id;const v=VS[id];return v?{c:v[0],t:v[1]}:{c:'melee',t:(o&&(o.line&&o.line!=='#000000'?o.line:o.fill))||'#ffffff'};};
const tm=(o,k,gap)=>{const t=E.t;if(o[k]!==undefined&&t-o[k]<gap)return false;o[k]=t;return true;};
const GEN=['impacts/hit-spark','impacts/crit-hit','impacts/death-poof','movement/air-dash-burst','arcane/blink-out','arcane/teleport-in','telegraphs/super-flash-ring','explosions/small-explosion','explosions/big-explosion','impacts/punch-hit','impacts/ground-slam'];
/* ---- hooks ---- */
const D0=E.dmg,B0=E.blast,J0=E.jump,Do0=E.dodge;
E.dmg=(src,tg,n,o)=>{const r=D0(src,tg,n,o);if(r&&on&&n>0&&tg&&!tg.dummy&&tg.x!==undefined&&!(tg.clone&&!tg.var)&&tm(tg,'_vh',.1)){const s=sty(src&&src.x!==undefined&&src.id?src:src),big=n>=Math.max(40,(tg.mx||500)*.06),ang=Math.random()*6.283;
  E.vfx(big?'impacts/crit-hit':'impacts/hit-spark',tg.x+Math.cos(ang)*tg.r*.4,tg.y+Math.sin(ang)*tg.r*.4,{w:big?tg.r*4.2:tg.r*2.8,tint:s.t,rot:ang});
  const h2=HIT2[s.c];if(h2&&(big||Math.random()<.35))E.vfx(h2,tg.x,tg.y,{w:tg.r*(big?4.5:3),tint:s.c==='fire'||s.c==='lightning'?null:s.t});}return r;};
E.blast=(src,x,y,r,n,o)=>{B0(src,x,y,r,n,o);if(on&&r>=45&&n>0&&src&&tm(E,'_vb'+((x/60)|0)+'_'+((y/60)|0),.25)){const s=sty(src);E.vfx(r>=150?'explosions/big-explosion':(BLAST[s.c]||'explosions/small-explosion'),x,y,{w:r*2.2,tint:s.c==='fire'||s.c==='melee'?null:s.t});}};
E.jump=(b,nx,ny,col,n)=>{const ox=b.x,oy=b.y;J0(b,nx,ny,col,n);if(on&&b&&b.r&&Math.hypot(b.x-ox,b.y-oy)>140&&tm(b,'_vj',.3)){const s=sty(b);E.vfx('arcane/blink-out',ox,oy,{w:b.r*4,tint:s.t});E.vfx('arcane/teleport-in',b.x,b.y,{w:b.r*4,tint:s.t});}};
E.dodge=(b,from,d)=>{const ox=b.x,oy=b.y;Do0(b,from,d);if(on&&b&&tm(b,'_vd',.25)){const s=sty(b),a=Math.atan2(b.y-oy,b.x-ox);E.vfx('movement/air-dash-burst',(ox+b.x)/2,(oy+b.y)/2,{w:b.r*3.6,tint:s.t,rot:a,add:1});}};
/* move starts + deaths + auras + domains, watched from the tick */
let wrapped=0;const T0=E.tick;
E.tick=dt=>{T0(dt);if(!on||!IDX)return;const t=E.t,F=E.state().F;
 if(!wrapped){wrapped=1;const ks=new Set(GEN);for(const f of F){const s=sty(f);ks.add(CAST[s.c]);ks.add(HIT2[s.c]);ks.add(BLAST[s.c]);}E.vfxPre([...ks].filter(Boolean));
  for(const c in E.IMPL)for(const m in E.IMPL[c]){const e=E.IMPL[c][m];if(!Array.isArray(e)||e._v)continue;const fn=e[0];e[0]=function(f,x){try{if(on&&f&&!f.hid&&tm(f,'_vc',.2)){const s=sty(f);E.vfx(CAST[s.c],f.x,f.y,{w:f.r*(BIG.has(m)?7:4.6),tint:s.t});if(BIG.has(m)){E.vfx('telegraphs/super-flash-ring',f.x,f.y,{w:f.r*(10),tint:s.t,add:1});}}}catch(e2){}return fn.apply(this,arguments);};e._v=1;}}
 for(const f of F){if(f.minion&&!f.zom)continue;
  if(f.dead&&!f._vd2){f._vd2=1;if(!f.clone||f.var){const s=sty(f);E.vfx('impacts/death-poof',f.x,f.y,{w:f.r*3.4,tint:s.t});E.vfx(BLAST[s.c]||'explosions/small-explosion',f.x,f.y,{w:f.r*5,tint:s.c==='fire'||s.c==='melee'?null:s.t});}continue;}
  if(f.dead||f.hid)continue;
  if(f.id==='opm'&&f.last&&tm(f,'_va',.9))E.vfx('status/power-up-aura',f.x,f.y+f.r*.4,{w:f.r*3.4,follow:f,dy:f.r*.4,loop:1,dur:1,tint:'#ffd84a'});
  else if(f.bub&&tm(f,'_va',.9))E.vfx('water/bubble-shield',f.x,f.y,{w:f.r*4.2,follow:f,loop:1,dur:1});
  else if(f.psn>t&&tm(f,'_va',.9))E.vfx('status/poisoned',f.x,f.y,{w:f.r*2.6,follow:f,loop:1,dur:1});
  else if((f.rage||f.arm)&&f.id!=='opm'&&tm(f,'_va',.9)){const s=sty(f);E.vfx('status/burning-aura',f.x,f.y+f.r*.3,{w:f.r*3,follow:f,dy:f.r*.3,loop:1,dur:1,tint:s.t,alpha:.7});}}
 const D=E.dom;if(D&&D.ph==='expand'&&!D._v){D._v=1;const s=sty(D.f);E.vfx('telegraphs/super-flash-ring',D.f.x,D.f.y,{w:D.f.r*18,tint:s.t,add:1,speed:.7});E.vfx('telegraphs/boss-roar-wave',D.f.x,D.f.y,{w:D.f.r*14,tint:s.t});}};
})();
