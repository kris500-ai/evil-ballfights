/* V33.4: character inspect menu (the (i) next to each character in character select) */
(function(){
const MEDAL='<svg viewBox="0 0 24 24" fill="none" stroke="#e8b923" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M7 3h4l1 5H7zM17 3h-4l-1 5h5z" fill="#e8b923" fill-opacity=".25"/><circle cx="12" cy="15" r="6" fill="#e8b923" fill-opacity=".2"/><path d="M12 11.8l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3z" fill="#e8b923"/></svg>';
const ICO={z:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M7 11V6.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V10m0-.8a1.5 1.5 0 0 1 3 0V11m0-.3a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5A6 6 0 0 1 6 17l-2.6-4.4a1.4 1.4 0 0 1 2.3-1.5L7 12.5"/></svg>',
 t:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.6"/><path d="M12 1.5v5M12 17.5v5M1.5 12h5M17.5 12h5"/></svg>',
 e:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.6 1.6M9.5 2.5h5"/></svg>'};
const RETEST='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 3.5v5h-5" fill="currentColor"/></svg>';
const CHEV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5l-7 7 7 7"/></svg>';
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
/* red (bottom of the leaderboard) to green (top), by rank among every character that has scores */
function perf(id){const ST=loadStats(),out={};for(const k of ['z','t','e']){const lb=loadLb(k),vals=[];for(const c of CHARS){const e=lb[c.id];if(!e||!e.runs||!e.runs.length||(ST[c.id]&&lb[c.id].sig!==lbSig(c.id,ST,null,k)))continue;vals.push([c.id,avg(e.runs.map(r=>r.w))]);}
  const me=vals.find(v=>v[0]===id);if(!me){out[k]=null;continue;}
  const good=k==='z'?(a,b)=>a>b:(a,b)=>a<b,worse=vals.filter(v=>good(v[1],me[1])).length,eq=vals.filter(v=>v[1]===me[1]).length-1,q=vals.length>1?1-(worse+eq/2)/(vals.length-1):.5;
  out[k]={v:me[1],q};}
 return out;}
const col=q=>`hsl(${Math.round(Math.max(0,Math.min(1,q))*120)},85%,56%)`;
function open(id){const c=CHARS.find(q=>q.id===id);if(!c)return;close();
 const tr=TIERS[id]||['Special',''],tier=tr[0],sub=tr[1],tc=tierCol(tier,sub),txt=tier==='Special'?'Special':(sub?sub+' ':'')+tier+' Tier',P=perf(id),ST=loadStats(),hp=ST[id]&&ST[id].hp;
 const order=(window.InspectChar&&InspectChar.order&&InspectChar.order())||[],ix=order.indexOf(id),NAV=ix>=0&&order.length>1?[CHARS.find(q=>q.id===order[(ix+order.length-1)%order.length]),CHARS.find(q=>q.id===order[(ix+1)%order.length])]:null;
 const ov=document.createElement('div');ov.className='insov';ov.onclick=e=>{if(e.target===ov)close();};
 const pill=(k,txtv,color)=>`<div class="inspill" style="--c:${color}" title="${{z:'Zombies: average wave reached',t:'Timer: average time to destroy the timer ball',e:'Eggs: average time to break every egg'}[k]}">${ICO[k]}<b>${txtv}</b></div>`;
 const f=P.z?Math.round(P.z.v*10)/10:0;
 ov.innerHTML=`<div class="inswrap"><div class="inspanel" role="dialog" aria-label="${c.name}">
  <button class="insx" aria-label="Close">&#10005;</button>
  <div class="inshead"><div class="insball"><iframe title="${c.name}" src="fight.html?inspect=${id}" tabindex="-1"></iframe></div>
   <div class="insid"><h2>${c.name}</h2><div class="instier" style="color:${tc}">${MEDAL}<span>${txt}</span></div></div>
   <div class="insright"><div class="insstats">${pill('z',P.z?(f+(f===1?' wave':' waves')):'n/a',P.z?col(P.z.q):'#888')}${pill('t',P.t?(Math.round(P.t.v*10)/10).toFixed(1)+'s':'n/a',P.t?col(P.t.q):'#888')}${pill('e',P.e?(Math.round(P.e.v*10)/10).toFixed(1)+'s':'n/a',P.e?col(P.e.q):'#888')}</div><button class="insretest" title="Retest: 3 runs each of Zombies, Eggs and Timer, logged to the leaderboard" aria-label="Retest" type="button">${RETEST}</button></div></div>
  <iframe class="insbody" title="Details" src="moves.html?only=${id}"></iframe>
  <div class="instabs"><button data-p="editor">Stats</button><button data-p="moves" class="on">Moves</button></div></div>${NAV?`<button class="insnav prev" title="Previous character (${NAV[0].name})" aria-label="Previous character">${CHEV}</button><button class="insnav next" title="Next character (${NAV[1].name})" aria-label="Next character">${CHEV}</button>`:''}</div>`;
 document.body.append(ov);document.body.classList.add('insopen');
 const body=ov.querySelector('.insbody'),rt=ov.querySelector('.insretest');rt.onclick=()=>retest(id,rt);ov.querySelector('.insx').onclick=close;if(NAV){ov.querySelector('.insnav.prev').onclick=()=>open(NAV[0].id);ov.querySelector('.insnav.next').onclick=()=>open(NAV[1].id);ov._nav=NAV;}
 ov.querySelectorAll('.instabs button').forEach(b=>b.onclick=()=>{ov.querySelectorAll('.instabs button').forEach(x=>x.classList.toggle('on',x===b));body.src=(b.dataset.p==='editor'?'editor.html':'moves.html')+'?only='+id;});
 addEventListener('keydown',esc);}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
/* Retest: hidden runs of Zombies, Eggs and Timer; the engine logs each finished run to the leaderboard itself.
   runModes is shared with the leaderboard page's "Retest all Absent" button. alive() lets the caller stop it, tick() reports each finished run. */
async function runModes(id,modes,per,tick,alive){let old=null;try{old=localStorage.getItem(CFG);}catch(e){}let base={arena:'short'};try{base=JSON.parse(old)||base;}catch(e){}
 const fr=document.createElement('iframe');fr.style.cssText='position:fixed;left:0;top:0;width:480px;height:640px;border:0;opacity:0;pointer-events:none;z-index:-1';document.body.append(fr);let n=0;
 try{for(const m of modes)for(let i=0;i<per;i++){
   if(!alive())break;
   localStorage.setItem(CFG,JSON.stringify(Object.assign({},base,{mode:m,roster:[{id,team:0}]})));
   await new Promise(r=>{fr.onload=r;fr.src='fight.html?retest='+Date.now();});await wait(300);
   const w=fr.contentWindow;try{w.document.getElementById('newseed').click();w.E.skip();}catch(e){continue;}
   for(let k=0;k<1200;k++){await wait(200);let done=false;try{done=w.E.over();}catch(e){}if(done)break;}
   await wait(400);n++;if(tick)tick(n);}
 }finally{try{if(old===null)localStorage.removeItem(CFG);else localStorage.setItem(CFG,old);}catch(e){}fr.remove();}
 return n;}
async function retest(id,btn){if(btn.disabled)return;btn.disabled=true;btn.classList.add('run');
 const label=n=>{btn.innerHTML=RETEST+'<span>'+n+'/9</span>';};label(0);let n=0;
 try{n=await runModes(id,['zombies','eggs','timer'],3,label,()=>document.body.contains(btn));}
 finally{btn.classList.remove('run');btn.disabled=false;btn.innerHTML=RETEST;if(document.body.contains(btn)&&n>0)open(id);}}
function esc(e){if(e.key==='Escape')close();else if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&!e.target.closest('input,select,textarea')){const o=document.querySelector('.insov');if(o&&o._nav)open(o._nav[e.key==='ArrowLeft'?0:1].id);}}
function close(){const o=document.querySelector('.insov');if(o)o.remove();document.body.classList.remove('insopen');removeEventListener('keydown',esc);}
window.InspectChar={open,close,runModes};
})();
