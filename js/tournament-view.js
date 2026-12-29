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
const caption=(t,film)=>{cap.textContent=t;cap.className=film?'film':'';};
const label=(r,m)=>{const bo=TOUR.bestOf(st.size,r);return TOUR.roundName(st.size,r)+(g.nodes[r].length>1?' \u00b7 Match '+(m+1):'')+(bo>1?' \u00b7 Best of '+bo:'');};
const names=(r,m)=>[0,1].map(s=>{const c=TOUR.char(st,TOUR.part(st,r,m,s));return c?c.name:'?';});
const rerender=(o)=>{const prev=ctl.el;ctl=TOUR.render(host,st,o||{cur:st.run});return ctl;};
$('#tskip').onclick=()=>{skip=true;};
window.addEventListener('resize',()=>cm(cam.x,cam.y,cam.s,0));
const gotoFight=async(r,m)=>{st.run={r,m};TOUR.save(st);await onMatch(r,m,1100);caption(label(r,m)+' \u00b7 Game '+(TOUR.games(st,r,m)+1)+': '+names(r,m).join(' vs '));await sleep(900);await fadeTo(1,700);location.href='fight.html';};
const flyTo=async(from,to,ms)=>{const f=from.cloneNode(true);f.classList.add('fly');f.classList.remove('lost');f.style.transition='none';world.append(f);const dx=parseFloat(to.style.left)-parseFloat(from.style.left),dy=parseFloat(to.style.top)-parseFloat(from.style.top);
 f.getBoundingClientRect();f.style.transition='';f.style.transform=`translate(${dx}px,${dy}px)`;await sleepRaw(skip?0:ms);return f;};
/* ---- what just happened ---- */
const playUpdate=async a=>{const {r,m}=a;
 if(a.kind==='draw'){await onMatch(r,m,0);await fadeTo(0,700);caption('Draw: the game is replayed');await sleep(1300);return;}
 const win=a.kind==='win';
 /* show the match as it was before the result, camera already on it */
 ctl=TOUR.render(host,st,{cur:{r,m},skip:win?{r,m}:null});await onMatch(r,m,0);
 if(a.kind==='game'){const p=ctl.pill(r,m);if(p){p.classList.add('pop');}}
 await fadeTo(0,800);caption(label(r,m));
 if(a.kind==='game'){await sleep(1500);return;}
 const pill=ctl.pill(r,m);if(pill)pill.classList.add('pop');await sleep(900);
 /* loser: greyed out and crossed with a red X */
 const loser=1-a.side;ctl.node(r,m,loser).classList.add('lost');await sleep(900);
 /* winner moves down the tree into the next round (or the champion box) */
 const last=r===g.R-1,src=ctl.node(r,m,a.side),dst=last?ctl.champ:ctl.node(r+1,m>>1,m&1);
 const mp=TOUR.matchPos(g,r,m),dx=parseFloat(dst.style.left)+28,dy=parseFloat(dst.style.top)+28;
 cm((mp.x+dx)/2,(mp.y+dy)/2,Math.min(vw()/(Math.abs(dx-mp.x)+COLW_PAD),vh()/(Math.abs(dy-mp.y)+260),2.4),900);
 const fl=await flyTo(src,dst,950);
 ctl=TOUR.render(host,st,{});fl.remove();await sleep(500);
};
const COLW_PAD=420;
/* ---- champion ---- */
const champion=async()=>{const c=TOUR.char(st,st.champ);ctl=TOUR.render(host,st,{});await wide(0);await fadeTo(0,800);caption('');await sleep(900);
 const cp=g.champ;await cm(cp.x+cp.w/2,cp.y+cp.w/2+70,Math.min(vw()/380,vh()/380,3),1800);
 const h=$('#tchn');h.style.color=c?c.fill:'#fff';h.textContent='CHAMPION: '+(c?c.name.toUpperCase():'?');$('#tchamp').style.display='flex';
 $('#trest').onclick=()=>{TOUR.reset(st);st.started=true;TOUR.save(st);location.reload();};};
/* ---- intro: the first time, a slow tour of the whole bracket ---- */
const intro=async()=>{document.body.classList.add('film');const ti=$('#ttitle');caption('',1);
 await cm(g.W*.22,g.H*.3,Math.min(vw()/(g.W*.45),2),0);await fadeTo(0,900);ti.style.opacity=1;await sleep(1300);ti.style.opacity=0;
 await cm(g.W*.2,g.H*.72,Math.min(vw()/(g.W*.45),2),2200,'linear');
 await cm(g.W*.8,g.H*.72,Math.min(vw()/(g.W*.45),2),2200,'linear');
 await cm(g.W*.8,g.H*.28,Math.min(vw()/(g.W*.45),2),1800,'linear');
 await wide(1500);caption(TOUR.SIZES.find(z=>z[0]===st.size)[1]+' \u00b7 '+st.size+' fighters',1);await sleep(1800);
 st.introDone=true;TOUR.save(st);document.body.classList.remove('film');caption('');};
/* ---- main ---- */
let ak=null;if(st.anim){const a=st.anim;ak=a.kind;st.anim=null;TOUR.save(st);await playUpdate(a);}
if(st.champ>=0){await champion();return;}
const nm=st.run&&st.adv[st.run.r][st.run.m]<0?st.run:TOUR.nextMatch(st);
if(!nm){location.replace('index.html');return;}
if(!st.introDone){await wide(0);await intro();}
else if(ak==='win'){await wide(1000);await sleep(1300);}   /* back to the bracket view, then zoom to the next matchup */
else if(!ak){await wide(0);await fadeTo(0,700);await sleep(900);}
await gotoFight(nm.r,nm.m);
})();
