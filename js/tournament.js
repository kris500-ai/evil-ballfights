/* ===== V51: Tournament mode =====
   Shared by three pages:
     index.html       the setup screen (Game mode > Tournament) shows the bracket editor (T.mountSetup)
     tournament.html  the bracket presentation (js/tournament-view.js uses T.render / T.geom)
     fight.html       the normal fight page; when a tournament match is queued it fades in, runs the match and reports the result
   State lives in localStorage 'ballfights.tour.v1' (see T.blank). Nothing here touches the normal lineup (cfg.roster) or other modes:
   the fight page gets its two fighters through window.__tourCfg, which data.js loadCfg() returns when set. */
(function(){
const KEY='ballfights.tour.v1',T=window.TOUR={};
T.SIZES=[[32,'Round of 32'],[16,'Round of 16'],[8,'Quarterfinals'],[4,'Semifinals'],[2,'Finals only']];
const NW=56,PITCH=66,COLW=132,CENTER=230,PAD=46,TOP=150,JOINT=22,CW=84;
const rounds=n=>Math.round(Math.log2(n)),mIn=(n,r)=>n>>(r+1);
T.rounds=rounds;T.matchesIn=mIn;
T.roundName=(n,r)=>['Finals','Semifinals','Quarterfinals','Round of 16','Round of 32'][rounds(n)-1-r]||('Round '+(r+1));
T.bestOf=(n,r)=>{const k=rounds(n)-1-r;if(n===32)return k===0?7:k===1?5:k===2?3:1;return k===0?5:k===1?3:1;};   /* finals best of 5, semifinals best of 3, earlier rounds a single match; the Round of 32 bracket is longer: quarterfinals Bo3, semifinals Bo5, final Bo7 (TODO: configurable) */
T.newSeedRound=(n,r)=>rounds(n)-1-r<=2;   /* quarterfinals, semifinals and finals reroll the seed for every game */
T.need=(n,r)=>(T.bestOf(n,r)+1)/2;
/* state: {v, size, arena, slots:[{id}|null]*size (bracket order: slots 2m and 2m+1 meet in round-0 match m), started, introDone,
   score[r][m]=[a,b] games won, adv[r][m]=slot index of the series winner or -1, run={r,m}|null (the match being played), anim (what tournament.html should animate next), champ=slot index or -1, sel=selected slot while editing} */
T.blank=(size,arena)=>T.reset({v:1,size,arena:arena||'short',slots:Array(size).fill(null),started:false,introDone:false,score:null,adv:null,run:null,anim:null,champ:-1,sel:-1});
T.reset=st=>{const R=rounds(st.size);st.score=[];st.adv=[];for(let r=0;r<R;r++){st.score.push([]);st.adv.push([]);for(let m=0;m<mIn(st.size,r);m++){st.score[r].push([0,0]);st.adv[r].push(-1);}}st.run=null;st.anim=null;st.champ=-1;st.introDone=false;return st;};
T.load=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));if(!s||!T.SIZES.some(z=>z[0]===s.size)||!Array.isArray(s.slots)||s.slots.length!==s.size)return null;if(!s.score||s.score.length!==rounds(s.size))T.reset(s);return s;}catch(e){return null;}};
T.save=st=>{try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}};
T.clear=()=>{try{localStorage.removeItem(KEY);}catch(e){}};
T.char=(st,i)=>{const e=i>=0&&st.slots[i];return e?CHARS.find(c=>c.id===e.id)||null:null;};
/* who stands in a node: round 0 is the slot itself, later rounds are the winners of the two feeder matches */
T.part=(st,r,m,s)=>r===0?2*m+s:st.adv[r-1][2*m+s];
T.missing=st=>st.slots.map((e,i)=>e?-1:i).filter(i=>i>=0);
T.games=(st,r,m)=>st.score[r][m][0]+st.score[r][m][1];
/* first match (round by round) that is not decided and has both fighters; TODO: seeding/ordering options */
T.nextMatch=st=>{const R=rounds(st.size);for(let r=0;r<R;r++)for(let m=0;m<mIn(st.size,r);m++)if(st.adv[r][m]<0&&T.part(st,r,m,0)>=0&&T.part(st,r,m,1)>=0)return{r,m};return null;};
/* record one game. side = 0/1 (which fighter of the match won). Returns true when the series is decided. */
T.result=(st,r,m,side)=>{const sc=st.score[r][m];sc[side]++;let done=false;
 if(sc[side]>=T.need(st.size,r)){st.adv[r][m]=T.part(st,r,m,side);done=true;if(r===rounds(st.size)-1)st.champ=st.adv[r][m];}
 st.anim={kind:done?'win':'game',r,m,side};st.run=done?null:{r,m};return done;};
/* ---- geometry: a symmetrical double-sided tree. Left half = first half of each round's matches, right half mirrored, final in the middle ---- */
T.geom=size=>{const R=rounds(size),nodes=[],W0=2*(R-1)*COLW+2*NW+CENTER;
 for(let r=0;r<R;r++){nodes.push([]);for(let m=0;m<mIn(size,r);m++)nodes[r].push([{},{}]);}
 let maxY=0;
 for(let r=0;r<R;r++){const Mr=mIn(size,r);for(let m=0;m<Mr;m++)for(let s=0;s<2;s++){const n=nodes[r][m][s];
  n.L=r===R-1?s===0:m<Mr/2;n.x=PAD+(n.L?r*COLW:W0-NW-r*COLW);
  if(R===1)n.y=TOP+PITCH/2;else if(r===0){const lm=n.L?m:m-Mr/2;n.y=TOP+(lm*2+s)*PITCH;}else{const a=nodes[r-1][2*m+s];n.y=(a[0].y+a[1].y)/2;}
  maxY=Math.max(maxY,n.y);}}
 const fy=nodes[R-1][0][0].y,W=W0+PAD*2,H=maxY+NW+PAD;
 return{R,W,H,nodes,champ:{x:PAD+(W0-CW)/2,y:Math.max(14,fy-CW-46),w:CW},cx:PAD+W0/2,fy};};
/* centre of a match in world px (for the camera and score pills) */
T.matchPos=(g,r,m)=>{const a=g.nodes[r][m][0],b=g.nodes[r][m][1];
 if(r===g.R-1)return{x:g.cx,y:a.y+NW/2,w:b.x+NW-a.x+80,h:CW+NW+120,cy:a.y-CW/2};
 const L=a.L;return{x:a.x+NW/2+(L?1:-1)*(NW/2+JOINT),y:(a.y+b.y)/2+NW/2,w:COLW*2.2,h:Math.abs(b.y-a.y)+NW+110};};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const inner=c=>c?`<span class="dot" style="background:${c.fill};border-color:${c.line}"></span><b>${esc(c.name)}</b>`:'';
/* Builds the bracket DOM into host. o: {edit, sel, onSlot(i), onClear(i), skip:{r,m} (draw that match as if it were not decided yet, for the update animation), cur:{r,m}}.
   Returns {el, g, node(r,m,s), champ, pill(r,m)} */
T.render=(host,st,o)=>{o=o||{};const g=T.geom(st.size),R=g.R;host.innerHTML='';
 const w=document.createElement('div');w.className='tw';w.style.width=g.W+'px';w.style.height=g.H+'px';
 const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('width',g.W);sv.setAttribute('height',g.H);sv.setAttribute('class','tl');
 const cyN=n=>n.y+NW/2,P=[];
 for(let r=0;r<R-1;r++)for(let m=0;m<mIn(st.size,r);m++){const a=g.nodes[r][m][0],b=g.nodes[r][m][1],nx=g.nodes[r+1][m>>1][m&1],L=a.L,xe=L?a.x+NW:a.x,xj=L?xe+JOINT:xe-JOINT,xn=L?nx.x:nx.x+NW;
  P.push(`M${xe} ${cyN(a)}H${xj}V${cyN(b)}H${xe}M${xj} ${(cyN(a)+cyN(b))/2}H${xn}`);}
 {const a=g.nodes[R-1][0][0],b=g.nodes[R-1][0][1];P.push(`M${a.x+NW} ${cyN(a)}H${b.x}M${g.cx} ${cyN(a)}V${g.champ.y+CW}`);}
 sv.innerHTML=`<path d="${P.join('')}"/>`;w.append(sv);
 const skip=o.skip,hidden=(r,m)=>skip&&skip.r===r&&skip.m===m;
 const ctl={el:w,g,nodes:[],pills:[]};
 for(let r=0;r<R;r++){ctl.nodes.push([]);for(let m=0;m<mIn(st.size,r);m++){ctl.nodes[r].push([]);
  const decided=st.adv[r][m]>=0&&!hidden(r,m);
  for(let s=0;s<2;s++){const n=g.nodes[r][m][s];let idx=r===0?2*m+s:((hidden(r-1,2*m+s)||(o.hideOcc&&o.hideOcc.r===r-1&&o.hideOcc.m===2*m+s))?-1:st.adv[r-1][2*m+s]);
   const c=T.char(st,idx),d=document.createElement('div');d.className='tn'+(c?' filled':'')+(r>0&&!c?' ghostn':'');d.style.left=n.x+'px';d.style.top=n.y+'px';d.innerHTML=inner(c);
   if(c)d.title=c.name;
   if(decided&&idx>=0&&idx!==st.adv[r][m])d.classList.add('lost');
   if(o.cur&&o.cur.r===r&&o.cur.m===m)d.classList.add('cur');
   if(o.edit&&r===0){d.classList.add('edit');if(!c)d.classList.add('missing');if(o.sel===idx)d.classList.add('sel');d.dataset.i=idx;d.onclick=()=>o.onSlot&&o.onSlot(idx);
    if(c){const x=document.createElement('i');x.className='tx';x.textContent='\u00d7';x.title='Clear this slot';x.onclick=e=>{e.stopPropagation();o.onClear&&o.onClear(idx);};d.append(x);}
    if(!c)d.innerHTML='<span class="plus">+</span>';}
   w.append(d);ctl.nodes[r][m][s]=d;}
  const bo=T.bestOf(st.size,r),mp=T.matchPos(g,r,m);
  if(bo>1||(!o.edit&&T.games(st,r,m)>0)){const p=document.createElement('div');p.className='tp';p.style.left=(r===R-1?g.cx:mp.x)+'px';p.style.top=(r===R-1?g.fy+NW/2:mp.y)+'px';
   const zp=o.zeroPill&&o.zeroPill.r===r&&o.zeroPill.m===m,sS=zp?[0,0]:st.score[r][m],wn=zp?-1:st.adv[r][m]>=0&&!hidden(r,m)?(st.adv[r][m]===T.part(st,r,m,0)?0:1):-1;   /* the series winner's number turns gold */
   p.innerHTML=o.edit?'<small>BO'+bo+'</small>':`<span><i class="${wn===0?'gw':''}">${sS[0]}</i>\u2013<i class="${wn===1?'gw':''}">${sS[1]}</i></span>${bo>1?'<small>BO'+bo+'</small>':''}`;w.append(p);ctl.pills[r*1000+m]=p;}}}
 {const ch=T.char(st,(hidden(R-1,0)||(o.hideOcc&&o.hideOcc.r===R-1))?-1:st.champ),d=document.createElement('div');d.className='tn champ'+(ch?' filled':'');d.style.left=g.champ.x+'px';d.style.top=g.champ.y+'px';d.style.width=d.style.height=CW+'px';
  d.innerHTML=ch?inner(ch)+'<em>CHAMPION</em>':'<span class="trophy">\u2605</span><em>CHAMPION</em>';w.append(d);ctl.champ=d;}
 host.append(w);ctl.node=(r,m,s)=>ctl.nodes[r][m][s];ctl.pill=(r,m)=>ctl.pills[r*1000+m];return ctl;};
/* Big brackets (round of 16 / 32) would overflow the page, so the setup screen hides the middle rounds: all chosen fighters of each half sit in one dashed block that connects to the finalists */
T.renderCompact=(host,st,o)=>{o=o||{};host.innerHTML='';const half=st.size/2,w=document.createElement('div');w.className='tw cmp';
 const slot=idx=>{const c=T.char(st,idx),d=document.createElement('div');d.className='tn st'+(c?' filled':'');d.innerHTML=inner(c);if(c)d.title=c.name;
  if(o.edit){d.classList.add('edit');if(!c)d.classList.add('missing');if(o.sel===idx)d.classList.add('sel');d.onclick=()=>o.onSlot&&o.onSlot(idx);
   if(c){const x=document.createElement('i');x.className='tx';x.textContent='\u00d7';x.title='Clear this slot';x.onclick=e=>{e.stopPropagation();o.onClear&&o.onClear(idx);};d.append(x);}else d.innerHTML='<span class="plus">+</span>';}
  return d;};
 const block=(from)=>{const b=document.createElement('div');b.className='cb';const h=document.createElement('small');h.textContent=T.SIZES.find(z=>z[0]===st.size)[1]+' \u00b7 rounds hidden';b.append(h);const g=document.createElement('div');g.className='cg';
  for(let m=0;m<half/2;m++){const p=document.createElement('div');p.className='pair';p.append(slot(from+2*m),slot(from+2*m+1));g.append(p);}b.append(g);return b;};
 const fin=(s)=>{const d=document.createElement('div');d.className='tn st ghostn';const c=T.char(st,st.adv&&st.adv[rounds(st.size)-2]?st.adv[rounds(st.size)-2][s]:-1);if(c){d.classList.remove('ghostn');d.classList.add('filled');d.innerHTML=inner(c);}return d;};
 const mid=document.createElement('div');mid.className='cm';const ch=T.char(st,st.champ),cd=document.createElement('div');cd.className='tn champ st'+(ch?' filled':'');cd.innerHTML=ch?inner(ch)+'<em>CHAMPION</em>':'<span class="trophy">\u2605</span><em>CHAMPION</em>';
 const row=document.createElement('div');row.className='cr';const dl=()=>{const e=document.createElement('div');e.className='dl';return e;};
 const bp=document.createElement('div');bp.className='tp st';bp.innerHTML='<small>BO'+T.bestOf(st.size,rounds(st.size)-1)+'</small>';
 row.append(fin(0),bp,fin(1));mid.append(cd,row);
 w.append(block(0),dl(),mid,dl(),block(half));w.style.width='980px';host.append(w);return{el:w,g:{W:980}};};
/* ---- setup screen (index.html, Game mode > Tournament) ---- */
const FLK=['s','t','f','u'];
/* random picks avoid characters already in the bracket; they only repeat when nothing else matches the filters */
const pickNew=(pool,used)=>{const fresh=pool.filter(c=>!used.has(c.id)),src=fresh.length?fresh:pool;return src[(Math.random()*src.length)|0].id;};
T.assignFromSetup=(id,fl)=>{const st=T.load();if(!st||st.started)return false;let cid=id;
 if(isRndId(id)){const pool=rndPool(id,fl,loadStats());if(!pool.length)return false;cid=pickNew(pool,new Set(st.slots.filter(Boolean).map(e=>e.id)));}   /* Random / Unbalanced / True Random obey the same filters; the pick is made when the slot is filled (TODO: re-roll option) */
 let i=st.sel>=0&&st.slots[st.sel]===null?st.sel:st.sel>=0?st.sel:st.slots.indexOf(null);if(i<0)return false;
 st.slots[i]={id:cid};const nx=st.slots.findIndex((e,j)=>!e&&j>i),any=st.slots.indexOf(null);st.sel=nx>=0?nx:any>=0?any:-1;T.save(st);return true;};
T.mountSetup=(host,cfg)=>{let st=T.load();if(!st){st=T.blank(8,cfg.arena);T.save(st);}
 if(!st.started)st.arena=cfg.arena;
 const re=()=>{T.save(st);T.mountSetup(host,cfg);};
 host.innerHTML='';
 const seg=document.createElement('div');seg.className='seg';
 for(const [n,l] of T.SIZES){const b=document.createElement('button');b.textContent=l;b.className=n===st.size?'on':'';b.onclick=()=>{if(n===st.size)return;const old=st.slots,a=st.arena;st=T.blank(n,a);for(let i=0;i<Math.min(n,old.length);i++)st.slots[i]=old[i];re();};seg.append(b);}
 const note=document.createElement('p');note.className='note';
 note.textContent=st.started?'A tournament is in progress. Resume it, restart it with the same bracket, or edit the bracket (this clears the results).':'Pick the size of the bracket, then click a slot and choose a character below (or Random: it obeys the filters). With no slot selected, characters fill the next empty slot. Finals are best of 5, semifinals best of 3, earlier rounds a single match (the Round of 32 bracket is longer: Bo3, Bo5, Bo7).';
 const box=document.createElement('div');box.className='tbox';
 const ctl=(st.size>=16?T.renderCompact:T.render)(box,st,{edit:!st.started,sel:st.sel,onSlot:i=>{st.sel=st.sel===i?-1:i;re();},onClear:i=>{st.slots[i]=null;st.sel=i;re();},cur:st.run});
 const bar=document.createElement('div');bar.className='row';const miss=T.missing(st);
 const mk=(t,cls,fn)=>{const b=document.createElement('button');b.textContent=t;if(cls)b.className=cls;b.onclick=fn;bar.append(b);return b;};
 const msg=document.createElement('p');msg.id='tmsg';
 if(!st.started){
  mk('Fill empty slots randomly','',()=>{const fl={};const F=window.__fl||{};for(const k of FLK)if(F[k])fl[k]=F[k];const pool=rndPool('random',fl,loadStats());if(!pool.length){msg.textContent='No character matches the current filters.';return;}const used=new Set(st.slots.filter(Boolean).map(e=>e.id));st.slots=st.slots.map(e=>{if(e)return e;const id=pickNew(pool,used);used.add(id);return{id};});st.sel=-1;re();});
  mk('Clear bracket','',()=>{st.slots.fill(null);st.sel=-1;re();});
  const go=mk('Start tournament','primary',()=>{st.arena=cfg.arena;T.reset(st);st.started=true;T.save(st);location.href='tournament.html';});go.disabled=miss.length>0;
  msg.textContent=miss.length?miss.length+' of '+st.size+' slots empty: fill every highlighted slot to start ('+miss.slice(0,12).map(i=>'#'+(i+1)).join(', ')+(miss.length>12?', ...':'')+').':'Bracket complete: '+st.size+' fighters.';
 }else{
  mk('Resume tournament','primary',()=>{location.href='tournament.html';});
  mk('Restart (same bracket)','',()=>{T.reset(st);st.started=true;T.save(st);location.href='tournament.html';});
  mk('Edit bracket (clears results)','',()=>{T.reset(st);st.started=false;re();});
  mk('Delete tournament','',()=>{T.clear();T.mountSetup(host,cfg);});
  msg.textContent=st.champ>=0?'Finished: '+(T.char(st,st.champ)||{name:'?'}).name+' won.':'In progress.';
 }
 host.append(seg,note,box,bar,msg);
 const fit=()=>{const w=box.clientWidth||900,W=ctl.el.offsetWidth,sc=Math.min(1,w/W);ctl.el.style.transformOrigin='0 0';ctl.el.style.transform='scale('+sc+')';box.style.height=ctl.el.offsetHeight*sc+'px';};
 fit();if(!T._rs){T._rs=1;window.addEventListener('resize',()=>{const b=document.querySelector('#tbox .tbox'),w=b&&b.firstChild;if(w){const sc=Math.min(1,(b.clientWidth||900)/w.offsetWidth);w.style.transform='scale('+sc+')';b.style.height=w.offsetHeight*sc+'px';}});}
};
/* ---- fight page: tournament match in progress ---- */
if(/fight\.html$/.test(location.pathname)&&!/[?&](preview|inspect)=/.test(location.search)){
 const st=T.load();
 if(st&&st.started&&st.run&&st.champ<0){const {r,m}=st.run,a=st.slots[T.part(st,r,m,0)],b=st.slots[T.part(st,r,m,1)];
  if(a&&b){
   window.__tourCfg={arena:st.arena||'short',mode:'ffa',roster:[{id:a.id,team:0},{id:b.id,team:1}]};   /* read by loadCfg(); the saved setup is left alone */
   const ca=CHARS.find(c=>c.id===a.id),cb=CHARS.find(c=>c.id===b.id),sc=st.score[r][m],bo=T.bestOf(st.size,r);
   const reseed=st.reseed||T.newSeedRound(st.size,r);   /* new seed for every game from the quarterfinals on, and after every draw */
   if(reseed){if(st.reseed){st.reseed=0;T.save(st);}const _ls=window.loadStats;window.loadStats=function(){const s=_ls.apply(this,arguments);if(s&&s.match)s.match.seed=(Math.random()*1e9)|0;return s;};}
   const fd=document.createElement('div');fd.style.cssText='position:fixed;inset:0;background:#000;z-index:999;opacity:1;transition:opacity .6s;pointer-events:none';document.body.append(fd);
   requestAnimationFrame(()=>requestAnimationFrame(()=>{fd.style.opacity='0';}));
   const bn=document.createElement('div');bn.style.cssText='position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:50;font:700 11px/1.4 "Courier New",monospace;color:#fff;background:#000;border:3px solid #fff;padding:6px 12px;text-align:center;pointer-events:none';
   bn.innerHTML=`<div style="font-weight:900;font-size:12px;letter-spacing:1px">${T.roundName(st.size,r).toUpperCase()}${bo>1?' &middot; GAME '+(T.games(st,r,m)+1)+' OF '+bo:''}</div><div>${esc(ca?ca.name:a.id)} vs ${esc(cb?cb.name:b.id)}</div>`;document.body.append(bn);
   const sc0=sc.slice(),setTS=(n,side)=>{window.__tourScore={n,side,t:performance.now()};};setTS(sc0,-1);   /* drawn above the big title by engine.js */
   const who=S=>{const live=S.F.filter(f=>!f.dead&&!f.minion),lab=S.win&&S.win.label||'';return(lab!=='DRAW'&&live.length)?live.reduce((x,y)=>y.hp>x.hp?y:x).tm:-1;};
   let shown=0;
   for(const id of ['rematch','newseed']){const e=document.getElementById(id);if(e)e.style.display='none';}
   let done=0;const iv=setInterval(()=>{const E_=window.E;if(done||!E_||!E_.ctl)return;
    if(!shown&&E_.state().win){shown=1;const sd=who(E_.state());if(sd===0||sd===1){const n=sc.slice();n[sd]++;setTS(n,sd);}}   /* the winner's number flashes gold the moment the point is won */
    if(!E_.ctl.ended())return;done=1;clearInterval(iv);
    const side=who(E_.state());
    const cur=T.load();if(cur&&cur.run&&cur.run.r===r&&cur.run.m===m){let more=0;if(side===0||side===1){more=!T.result(cur,r,m,side);}else{cur.reseed=1;more=1;}if(more)cur.anim=null;T.save(cur);if(more){fd.style.transition='opacity .45s';fd.style.opacity='1';setTimeout(()=>{location.href='fight.html';},480);return;}}   /* inside a series (or after a draw) go straight to the next game with a quick fade */   /* a draw does not count: the game is replayed */
    fd.style.transition='opacity .7s';fd.style.opacity='1';setTimeout(()=>{location.href='tournament.html';},750);},150);
  }}}
})();
