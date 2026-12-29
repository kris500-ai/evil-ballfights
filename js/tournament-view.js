/* V51: tournament.html. Wide bracket view, camera moves, result updates (red X, winner flies to the next round) and the champion screen.
   Flow per visit: play whatever result was just recorded (st.anim) -> champion screen, or intro (first visit) / wide view -> zoom to the next match
   -> fade to black -> fight.html (js/tournament.js reports the result and sends us back here). */
(async()=>{
const st=TOUR.load();if(!st||!st.started){location.replace('index.html');return;}
const $=s=>document.querySelector(s),sleepRaw=ms=>new Promise(r=>setTimeout(r,ms));
let skip=false;const sleep=ms=>skip?sleepRaw(0):sleepRaw(ms);
const stage=$('#tstage'),world=$('#tworld'),host=$('#tbr'),fade=$('#tfade'),cap=$('#tcap');
let ctl=TOUR.render(host,st,{cur:st.run}),g=ctl.g;world.style.width=g.W+'px';world.style.height=g.H+'px';
let cam={x:g.W/2,y:g.H/2,s:1};
const vw=()=>stage.clientWidth,vh=()=>stage.clientHeight;
const wideS=()=>Math.min(vw()/g.W,vh()/g.H)*.94;
const cm=(x,y,s,ms,ease)=>{cam={x,y,s};world.style.transition=ms?`transform ${ms}ms ${ease||'cubic-bezier(.45,0,.2,1)'}`:'none';world.style.transform=`translate(${vw()/2-x*s}px,${vh()/2-y*s}px) scale(${s})`;return ms?sleep(ms):Promise.resolve();};
const wide=ms=>cm(g.W/2,g.H/2,wideS(),ms);
const onMatch=(r,m,ms,pad)=>{const p=TOUR.matchPos(g,r,m),cy=p.cy!==undefined?p.cy:p.y,s=Math.min(vw()/p.w,vh()/(p.h*(pad||1)),3.2);return cm(p.x,r===g.R-1?p.y-40:p.y,s,ms);};
const fadeTo=(v,ms)=>{fade.style.transition=`opacity ${ms}ms`;fade.style.opacity=v;return sleep(ms);};
const caption=(t,film)=>{cap.textContent=t;cap.className=film?'film':'';sc.className=film?'film':'';};
const sc=$('#tscore');
const scoreOf=(r,m,sub)=>{const s=st.score[r][m].slice();if(sub)s[sub.side]--;return s[0]+' \u2013 '+s[1];};   /* gold series score shown above the title */
const setScore=(t,pop)=>{sc.textContent=t;if(pop){sc.classList.remove('pop');void sc.offsetWidth;sc.classList.add('pop');}};
const label=(r,m)=>{const bo=TOUR.bestOf(st.size,r);return TOUR.roundName(st.size,r)+(g.nodes[r].length>1?' \u00b7 Match '+(m+1):'')+(bo>1?' \u00b7 Best of '+bo:'');};
const names=(r,m)=>[0,1].map(s=>{const c=TOUR.char(st,TOUR.part(st,r,m,s));return c?c.name:'?';});
const rerender=(o)=>{const prev=ctl.el;ctl=TOUR.render(host,st,o||{cur:st.run});return ctl;};
$('#tskip').onclick=()=>{skip=true;};
window.addEventListener('resize',()=>cm(cam.x,cam.y,cam.s,0));
const gotoFight=async(r,m,quick)=>{st.run={r,m};TOUR.save(st);if(!quick)await onMatch(r,m,1100);setScore(scoreOf(r,m));caption(label(r,m)+' \u00b7 Game '+(TOUR.games(st,r,m)+1)+': '+names(r,m).join(' vs '));await sleep(quick?600:900);await fadeTo(1,quick?400:700);location.href='fight.html';};
const flyTo=async(from,to,ms)=>{const f=from.cloneNode(true);f.classList.add('fly');f.classList.remove('lost');f.style.transition='none';world.append(f);const dx=parseFloat(to.style.left)-parseFloat(from.style.left),dy=parseFloat(to.style.top)-parseFloat(from.style.top);
 f.getBoundingClientRect();f.style.transition='';f.style.transform=`translate(${dx}px,${dy}px)`;await sleepRaw(skip?0:ms);return f;};
/* ---- what just happened ---- */
const playUpdate=async a=>{const {r,m}=a;
 if(a.kind==='draw'){await onMatch(r,m,0);setScore(scoreOf(r,m));await fadeTo(0,700);caption('Draw: the game is replayed with a new seed');await sleep(1300);return;}
 const win=a.kind==='win';
 /* show the match as it was before the result, camera already on it */
 ctl=TOUR.render(host,st,{cur:{r,m},skip:win?{r,m}:null});await onMatch(r,m,0);
 setScore(scoreOf(r,m,a));caption(label(r,m));
 await fadeTo(0,800);await sleep(350);
 setScore(scoreOf(r,m),1);{const p=ctl.pill(r,m);if(p)p.classList.add('pop');}   /* the point lands */
 if(!win){await sleep(1500);return;}
 await sleep(1000);
 if(win){/* series decided: the winner's number turns gold on the pill, the loser is greyed out and crossed with a red X */
  ctl=TOUR.render(host,st,{cur:{r,m},hideOcc:{r,m}});ctl.node(r,m,1-a.side).classList.add('lost');const p2=ctl.pill(r,m);if(p2)p2.classList.add('pop');await sleep(1000);}
 const last=r===g.R-1;
 if(last)return;
 if(r>=g.R-2){/* semifinals and finals: no zoom out, just a quick fade out and in to the next round */
  await fadeTo(1,350);ctl=TOUR.render(host,st,{});const nx=r+1,nmi=m>>1;await onMatch(nx,nmi,0);setScore(scoreOf(nx,nmi));caption(label(nx,nmi));await fadeTo(0,350);a.quick=1;return;}
 /* earlier rounds: the winner moves down the tree into the next round */
 const src=ctl.node(r,m,a.side),dst=ctl.node(r+1,m>>1,m&1);
 const mp=TOUR.matchPos(g,r,m),dx=parseFloat(dst.style.left)+28,dy=parseFloat(dst.style.top)+28;
 cm((mp.x+dx)/2,(mp.y+dy)/2,Math.min(vw()/(Math.abs(dx-mp.x)+COLW_PAD),vh()/(Math.abs(dy-mp.y)+260),2.4),900);
 const fl=await flyTo(src,dst,950);
 ctl=TOUR.render(host,st,{});fl.remove();await sleep(500);
};
const COLW_PAD=420;
/* ---- translucent golden confetti: timed bursts plus a light shower, with gravity, drag, sway and tumbling ---- */
const confetti=()=>{const cv=$('#tconf'),x=cv.getContext('2d');cv.style.display='block';const dpr=Math.min(2,window.devicePixelRatio||1);
 const fit=()=>{cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;};fit();addEventListener('resize',fit);
 const P=[],cols=['255,216,74','255,196,40','255,232,140','240,180,50','255,244,200'];
 const burst=(bx,by,n,pw)=>{for(let i=0;i<n;i++){const an=-Math.PI/2+(Math.random()-.5)*2.3,sp=(.35+Math.random())*pw;P.push({x:bx,y:by,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,w:5+Math.random()*7,h:3+Math.random()*5,r:Math.random()*6.3,vr:(Math.random()-.5)*9,ph:Math.random()*6.3,fl:2+Math.random()*3,c:cols[(Math.random()*cols.length)|0],a:.45+Math.random()*.3,life:0});}};
 const W=()=>innerWidth,H=()=>innerHeight;
 const shots=[[.5,.62,1],[.22,.7,1.1],[.78,.7,1.1]];let k=0;
 const fire=()=>{const s=shots[k++%3];burst(W()*s[0],H()*s[1],90,s[2]*(H()*1.15));};fire();setTimeout(fire,300);setTimeout(fire,600);
 const rep=setInterval(fire,3200);
 let last=performance.now();const tick=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;
  if(Math.random()<dt*14)P.push({x:Math.random()*W(),y:-12,vx:(Math.random()-.5)*30,vy:20+Math.random()*40,w:5+Math.random()*6,h:3+Math.random()*4,r:Math.random()*6.3,vr:(Math.random()-.5)*6,ph:Math.random()*6.3,fl:2+Math.random()*3,c:cols[(Math.random()*cols.length)|0],a:.35+Math.random()*.25,life:0});
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);x.scale(dpr,dpr);
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.life+=dt;
   p.vy+=420*dt;p.vx*=Math.pow(.18,dt);p.vy*=Math.pow(p.vy>0?.35:.18,dt);   /* air drag: flutters down at a terminal speed */
   p.vx+=Math.sin(p.life*p.fl+p.ph)*70*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;
   if(p.y>H()+20){P.splice(i,1);continue;}
   const fade=Math.min(1,p.life*3)*(p.y>H()-60?Math.max(0,(H()+20-p.y)/80):1);
   x.save();x.translate(p.x,p.y);x.rotate(p.r);x.scale(1,Math.cos(p.life*p.fl*2+p.ph));x.globalAlpha=p.a*fade;x.fillStyle='rgb('+p.c+')';x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore();}
  requestAnimationFrame(tick);};requestAnimationFrame(tick);};
/* ---- champion ---- */
const champion=async()=>{$('#tskip').style.display='none';setScore('');await fadeTo(1,450);const c=TOUR.char(st,st.champ);ctl=TOUR.render(host,st,{});await wide(0);await fadeTo(0,800);caption('');await sleep(900);
 const cp=g.champ;await cm(cp.x+cp.w/2,cp.y+cp.w/2+70,Math.min(vw()/380,vh()/380,3),1800);
 const h=$('#tchn');h.style.color=c?c.fill:'#fff';h.textContent='CHAMPION: '+(c?c.name.toUpperCase():'?');$('#tchamp').style.display='flex';
confetti();$('#trest').onclick=()=>{TOUR.reset(st);st.started=true;TOUR.save(st);location.reload();};};
/* ---- intro: the first time, a slow tour of the whole bracket ---- */
const intro=async()=>{document.body.classList.add('film');const ti=$('#ttitle');caption('',1);
 await wide(0);await fadeTo(0,900);ti.style.opacity=1;await sleep(1300);ti.style.opacity=0;
 caption(TOUR.SIZES.find(z=>z[0]===st.size)[1]+' \u00b7 '+st.size+' fighters',1);await sleep(1800);
 st.introDone=true;TOUR.save(st);document.body.classList.remove('film');caption('');};   /* a wide shot of the whole bracket, then the zoom into the first matchup */
/* ---- main ---- */
let ak=null,aq=false;if(st.anim){const a=st.anim;ak=a.kind;st.anim=null;TOUR.save(st);await playUpdate(a);aq=!!a.quick;}
if(st.champ>=0){await champion();return;}
const nm=st.run&&st.adv[st.run.r][st.run.m]<0?st.run:TOUR.nextMatch(st);
if(!nm){location.replace('index.html');return;}
let quick=false;
if(!st.introDone){await wide(0);await intro();}
else if(ak==='win'&&!aq){await wide(1000);await sleep(1300);}   /* back to the bracket view, then zoom to the next matchup */
else if(!ak){await wide(0);await fadeTo(0,700);await sleep(900);}
await gotoFight(nm.r,nm.m,ak==='win'&&aq);
})();
