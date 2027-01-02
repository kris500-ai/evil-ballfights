let cfg=loadCfg()||{arena:'short',mode:'ffa',roster:[{id:'sans',team:0},{id:'mah',team:1}]};
if(cfg.arena==='boss'){cfg.arena='short';cfg.mode='boss';}   /* V24: Boss is a game mode now */
cfg.roster=cfg.roster.filter(e=>e.id==='random'||e.id==='trandom'||e.id==='urandom'||CHARS.some(c=>c.id===e.id));
const $=s=>document.querySelector(s),save=()=>saveCfg(cfg),byId=id=>CHARS.find(c=>c.id===id);
const ARENAS={short:['Small','The 480 x 480 arena from the shorts. Best for 2 to 6 fighters.'],long:['Medium','The wide arena with the diamond block, health pickups and a 10 minute clock. Built for 8 or more fighters.'],
 plus:['Large','The wide arena extended up and down into a plus sign, with no diamond block. Four health pickups appear at each end of the plus, and the clock runs 10 minutes. Built for 8 or more fighters.'],
 boss:['Boss','A huge arena: one Boss with 100x health against a whole party. Health packs appear in all four corners.']};
function fixBoss(){if(cfg.mode!=='boss')return;const b=cfg.roster.filter(e=>e.boss);if(b.length>1)b.slice(1).forEach(e=>e.boss=false);if(!b.length&&cfg.roster.length)cfg.roster[0].boss=true;}
function seg(el,opts,cur,fn){el.innerHTML='';for(const [k,l] of opts){const b=document.createElement('button');b.textContent=l;b.dataset.k=k;b.className=k===cur?'on':'';b.onclick=()=>{fn(k);fixBoss();save();render()};el.append(b);}}
const ball=c=>c==='tr'?'<span class="dot rnd"><svg viewBox="0 0 9 9" width="14" height="14" shape-rendering="crispEdges" fill="#000"><path d="M4 0h1v1h1v2h3v1H8v1H7v1h1v2H6V7H5V6H4v1H3v2H1V7h1V6H1V5h1V4H0V3h3V1h1z"/></svg></span>':c==='ur'?'<span class="dot rnd un">!</span>':c?`<span class="dot${c.id==='soul'?' heart':c.id==='psoul'?' heart grey':''}" style="background:${c.fill};border-color:${c.line}"></span>`:'<span class="dot rnd bg">?</span>';
function add(id,tm){if(cfg.mode==='tour'){const F=window.__fl||{},fl={};for(const k of ['s','t','f','u'])if(F[k])fl[k]=F[k];for(const k of ['ns','nt','nf','nu'])if(F[k]&&F[k].length)fl[k]=F[k].slice();TOUR.assignFromSetup(id,fl);return;}   /* V51 tournament: characters fill bracket slots instead of the lineup */
 if((id==='soul'||id==='psoul')&&cfg.roster.some(e=>e.id==='soul'||e.id==='psoul'))return;   /* only one Soul: there is only one player */
 const c=byId(id),boss=cfg.mode==='boss'&&(c&&c.bossOnly||!cfg.roster.some(e=>e.boss));
 if(boss)cfg.roster.forEach(e=>e.boss=false);const en={id,team:tm===undefined?cfg.roster.length%2:tm,boss:!!boss};if(id==='random'||id==='trandom'||id==='urandom'){const F=window.__fl||{},fl={};for(const k of ['s','t','f','u'])if(F[k])fl[k]=F[k];for(const k of ['ns','nt','nf','nu'])if(F[k]&&F[k].length)fl[k]=F[k].slice();if(Object.keys(fl).length)en.fl=fl;}if(id==='fusion')en.mods=['speedy'];cfg.roster.push(en);}
/* hold Random / True Random for 3 seconds: a white tint fills the button, it turns rainbow, and releasing adds every available character */
function holdAll(b,kind){let t0=0,raf=0,done=0;const HOLD=3000,stop=()=>{cancelAnimationFrame(raf);t0=0;b.style.removeProperty('--hold');b.classList.remove('holdfull');};
 const tick=()=>{if(!t0)return;const k=Math.min(1,(performance.now()-t0)/HOLD);b.style.setProperty('--hold',(k*100)+'%');if(k>=1){done=1;b.classList.add('holdfull');}raf=requestAnimationFrame(tick);};
 b.addEventListener('pointerdown',e=>{if(e.button)return;done=0;t0=performance.now();raf=requestAnimationFrame(tick);});
 const up=()=>{if(!t0)return;const ok=done;stop();if(ok){const SS=loadStats();for(const c of CHARS){if(c.bossOnly||c.special)continue;if(kind==='random'&&SS[c.id]&&SS[c.id].rndBl)continue;if(kind==='urandom'&&!(SS[c.id]&&SS[c.id].rndBl))continue;if(!rndOK(c,window.__fl,SS))continue;add(c.id);}save();render();}};
 b.addEventListener('pointerup',up);b.addEventListener('pointerleave',()=>{done=0;stop();});b.addEventListener('pointercancel',()=>{done=0;stop();});
 b.onclick=()=>{if(done){done=0;return;}{const tm=cfg.roster.length%2;for(let i=0;i<(cfg.rndN||1);i++)add(kind,tm);}save();render();};}
/* V38.4: keywords in the search bar pick filters: Sub:Low  Tier:A  From:Deltarune (quotes or _ for spaces)  Is:Normal / Is:Unbalanced */
function kwParse(txt){const out={},FRS=[...new Set(CHARS.filter(c=>!c.bossOnly).map(c=>FRANCHISE[c.id]||'?'))];
 /* V60.1: not:tier:s  not:from:silksong  not:sub:low  not:is:unbalanced exclude instead of filter (they can be repeated) */
 const rest=txt.replace(/(?:\b(not):)?\b(sub|tier|from|is):("[^"]*"|\S*)/gi,(m,neg,k,v)=>{k=k.toLowerCase();v=v.replace(/^"|"$/g,'').replace(/_/g,' ').trim().toLowerCase();if(!v)return m;let key,h;
  if(k==='sub'){h=['High','Mid','Low'].find(x=>x.toLowerCase()===v);key='s';}
  else if(k==='tier'){h=['SS','S','A','B','C'].find(x=>x.toLowerCase()===v);key='t';}
  else if(k==='from'){const nm=x=>x==='?'?'unknown':x.toLowerCase();h=FRS.find(x=>nm(x)===v);if(!h){const p=FRS.filter(x=>nm(x).startsWith(v));if(p.length===1)h=p[0];}key='f';}
  else if(k==='is'){if(v==='normal'||v==='n'||v==='balanced')h='n';else if(v==='unbalanced'||v==='u'||v==='unb')h='u';key='u';}
  if(h===undefined)return m;
  if(neg){const nk='n'+key;(out[nk]=out[nk]||[]).push(h);}else out[key]=h;return'';});
 return{rest:rest.replace(/\s+/g,' ').trim(),out};}
function kwApply(raw){window.__qraw=raw;const P=kwParse(raw),FL=window.__fl=window.__fl||{},KW=window.__kw=window.__kw||{};window.__q=P.rest;
 for(const k of ['s','t','f','u','ns','nt','nf','nu']){if(P.out[k]!==undefined){FL[k]=P.out[k];KW[k]=1;}else if(KW[k]){delete KW[k];FL[k]='';}}   /* a filter picked by a keyword goes away with the keyword */
 const fb=$('#cfilt');if(fb)for(const x of fb.querySelectorAll('select[data-k]')){const k=x.dataset.k;x.value=FL[k]||'';x.classList.toggle('all',!x.value);x.classList.toggle(({s:'fsub',t:'ftier',f:'ffra',u:'fbal'})[k],!!x.value);}}
function applyFilter(){const g=$('#grid'),q=(window.__q||'').trim().toLowerCase();const F=window.__fl||{};for(const c of g.children){const d=c.dataset;c.hidden=(!!q&&!((d.n||'').includes(q)||(d.f||'').toLowerCase().includes(q)))||(F.t&&d.t!==F.t)||(F.s&&d.s!==F.s)||(F.f&&d.f!==F.f)||(F.u&&F.u!=='sp'&&d.u!==F.u)||(F.nt&&F.nt.includes(d.t))||(F.ns&&F.ns.includes(d.s))||(F.nf&&F.nf.includes(d.f))||(F.nu&&F.nu.includes(d.u));}
 const f=[...g.children].find(c=>!c.hidden);if(f){const h=f.getBoundingClientRect().height;if(h)g.style.maxHeight=(5*h+4*10+6)+'px';}}   /* the list shows up to five rows and scrolls */
/* V35.9: character select ordering. Leaderboard orders put placement #1 first when ascending; characters with no score on that board always go last */
function sortedChars(by,dir){const L=CHARS.slice();if(by==='date'){const ix=c=>{const i=ADDED.indexOf(c.id);return i<0?1e6+CHARS.indexOf(c):i;};L.sort((a,b)=>ix(a)-ix(b));if(dir==='desc')L.reverse();return L;}
 if(by==='alpha'){L.sort((a,b)=>a.name.localeCompare(b.name));if(dir==='desc')L.reverse();return L;}
 const rank={};
 if(by==='main'){const TO=['SS','S','A','B','C'],SO=['High','Mid','Low'];CHARS.filter(c=>TIERS[c.id]).sort((a,b)=>TO.indexOf(TIERS[a.id][0])-TO.indexOf(TIERS[b.id][0])||SO.indexOf(TIERS[a.id][1])-SO.indexOf(TIERS[b.id][1])||(WINRATE[b.id]||0)-(WINRATE[a.id]||0)).forEach((c,i)=>rank[c.id]=i+1);}
 else{const ST=loadStats(),lb=loadLb(by),av=a=>a.reduce((x,y)=>x+y,0)/a.length,rows=[];for(const c of CHARS){const e=lb[c.id];if(!e||!e.runs||!e.runs.length||lb[c.id].sig!==lbSig(c.id,ST,null,by))continue;rows.push({id:c.id,w:av(e.runs.map(r=>r.w)),d:av(e.runs.map(r=>r.d))});}
  rows.sort((a,b)=>by==='z'?(b.w-a.w||b.d-a.d):(a.w-b.w));rows.forEach((r,i)=>rank[r.id]=i+1);}
 const key=c=>rank[c.id]||Infinity,sg=dir==='desc'?-1:1;
 L.sort((a,b)=>{const ka=key(a),kb=key(b);if(ka===kb)return 0;if(ka===Infinity)return 1;if(kb===Infinity)return -1;return(ka-kb)*sg;});return L;}
/* V35.10: translucent filter tags on Random entries, coloured like the filter tints */
function rndTags(e){if(!e.fl)return'';const T=[['s','rts',v=>v],['t','rtt',v=>v+' tier'],['f','rtf',v=>v==='?'?'Unknown':v],['u','rtu',v=>v==='u'?'Unbalanced':'Normal']];
 const NT=[['nt','rtt',v=>'not '+v+' tier'],['ns','rts',v=>'not '+v],['nf','rtf',v=>'not '+(v==='?'?'Unknown':v)],['nu','rtu',v=>v==='u'?'not Unbalanced':'not Normal']];
 return NT.flatMap(x=>(e.fl[x[0]]||[]).map(v=>` <i class="rtag ${x[1]}">${String(x[2](v)).replace(/</g,'&lt;')}</i>`)).join('')+T.filter(x=>e.fl[x[0]]).map(x=>` <i class="rtag ${x[1]}">${String(x[2](e.fl[x[0]])).replace(/</g,'&lt;')}</i>`).join('');}
const okE=e=>!isRndId(e.id)||rndPool(e.id,e.fl,loadStats()).length,nFight=()=>cfg.roster.filter(okE).length;   /* V35.11: Randoms whose filters match nothing do not count as fighters */
function render(){
 const tourMode=cfg.mode==='tour';$('#linesec').hidden=tourMode;$('#tsec').hidden=!tourMode;
 const bossMode=cfg.mode==='boss',zomMode=cfg.mode==='zombies',tmrMode=cfg.mode==='timer',eggMode=cfg.mode==='eggs',tmDuel=tmrMode&&nFight()>1,soloMode=zomMode||tmrMode||eggMode,fixedAr=bossMode||soloMode;
 if(tmDuel)cfg.roster.forEach(e=>{if(e.team>1)e.team-=2;});
 seg($('#arena'),Object.entries(ARENAS).filter(([k])=>k!=='boss').map(([k,v])=>[k,v[0]]),cfg.arena,k=>cfg.arena=k);$('#arenaNote').textContent=bossMode?ARENAS.boss[1]:zomMode?'A tall arena with a barrier along the top. Zombies glide in through it, one wave every 5 seconds.':tmrMode?'A single box with a big white timer ball.':eggMode?'A tall arena with a barrier along the top. Eggs drift in through it.':ARENAS[cfg.arena][1];$('#arena').style.opacity=fixedAr?.35:'';$('#arena').style.pointerEvents=fixedAr?'none':'';
 seg($('#mode'),[['ffa','Free-for-all'],['teams','Teams'],['teams1','Teams 1v1'],['boss','Boss'],['zombies','Zombies'],['timer','Timer'],['eggs','Eggs'],['tour','Tournament']],cfg.mode,k=>cfg.mode=k);$('#modeNote').textContent={ffa:'Free-for-all gives every fighter its own color.',teams:'Team play colors each ball in its team color.',boss:'One Boss with 100x health against the rest of the party.',teams1:'Teams, one fighter at a time: each team sends out its first fighter, and when one falls the next in that team\'s lineup steps in.',zombies:'Survive endless zombie waves. The lineup is the party; with exactly one fighter the final wave goes on the Leaderboard.',timer:'One fighter: kill the 5000 health timer ball as fast as you can (the fighter\'s health follows the ball, and it cannot die). Two teams (Red and Blue): each gets its own box and ball, and the faster team wins.',tour:'A single-elimination bracket: fill every slot (manually or with Random), then watch it play out. Semifinals are best of 3 and the final is best of 5 (Round of 32: quarterfinals best of 3, semifinals best of 5, final best of 7).',eggs:'Break 1000 eggs as fast as you can. With exactly one fighter the time goes on the Leaderboard.'}[cfg.mode]||'';
 seg($('#rndn'),[[1,'x1'],[2,'x2'],[4,'x4'],[8,'x8'],[16,'x16']],cfg.rndN||1,k=>cfg.rndN=k);
 const grid=$('#grid');grid.innerHTML='';
 {let rr=$('#rndrow');if(rr)rr.remove();rr=document.createElement('div');rr.id='rndrow';rr.className='rndrow';
  const rb=document.createElement('button');rb.className='card';rb.innerHTML=`${ball(null)}<span>Random</span>`;rb.title='A different random character each match (skips the unbalanced characters)';holdAll(rb,'random');rr.append(rb);
  const ub=document.createElement('button');ub.className='card unb';ub.innerHTML=`${ball('ur')}<span>Unbalanced Random</span>`;ub.title='A different random unbalanced character each match';holdAll(ub,'urandom');rr.append(ub);
  const tb=document.createElement('button');tb.className='card';tb.innerHTML=`${ball('tr')}<span>True Random</span>`;tb.title='Picks from every character, including the unbalanced ones';holdAll(tb,'trandom');rr.append(tb);
  const eb=document.createElement('button');eb.className='card ever';eb.innerHTML='<span class="evstar"></span><span>Everyone</span>';eb.title='Adds every character that fits the current filters to the lineup';
  eb.onclick=()=>{const SS=loadStats();for(const c of rndPool('trandom',window.__fl,SS))add(c.id);save();render();};rr.append(eb);
  grid.before(rr);}
 {let sb=$('#csearch');if(!sb){sb=document.createElement('input');sb.id='csearch';sb.type='search';sb.placeholder='Search characters';sb.autocomplete='off';sb.oninput=()=>{kwApply(sb.value);applyFilter();};grid.before(sb);}sb.value=window.__qraw!==undefined?window.__qraw:(window.__q||'');
  let fb=$('#cfilt');if(fb)fb.remove();fb=document.createElement('div');fb.id='cfilt';fb.className='cfilt';const FL=window.__fl=window.__fl||{};
  const fr=[...new Set(CHARS.filter(c=>!c.bossOnly).map(c=>FRANCHISE[c.id]||'?'))].sort((a,b)=>a==='?'?1:b==='?'?-1:a.localeCompare(b));
  const FCLS={s:'fsub',t:'ftier',f:'ffra',u:'fbal'};const sel=(k,label,opts)=>{const l=document.createElement('label');l.textContent=label+' ';const x=document.createElement('select');x.innerHTML='<option value="">All</option>'+opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('');x.dataset.k=k;x.value=FL[k]||'';const tint=()=>{x.classList.toggle('all',!x.value);x.classList.toggle(FCLS[k],!!x.value);};tint();x.onchange=()=>{FL[k]=x.value;tint();applyFilter();};l.append(x);fb.append(l);};
  sel('s','Sub-tier',['High','Mid','Low'].map(t=>[t,t]));sel('t','Tier',['SS','S','A','B','C'].map(t=>[t,t]));sel('f','Franchise',fr.map(f=>[f,f==='?'?'Unknown':f]));sel('u','Balance',[['n','Normal'],['u','Unbalanced']]);
  {const mk=(k,label,opts,def)=>{const l=document.createElement('label');l.textContent=label+' ';const x=document.createElement('select');x.innerHTML=opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('');x.value=FL[k]||def;if(k==='sd')x.classList.add(x.value==='desc'?'fdesc':'fasc');x.onchange=()=>{FL[k]=x.value;render();};l.append(x);fb.append(l);};
   mk('sb','Sort by',[['date','Date added'],['main','Main leaderboard'],['z','Zombies leaderboard'],['t','Timer leaderboard'],['e','Eggs leaderboard'],['alpha','Alphabetical']],'date');
   mk('sd','Order',[['asc','Ascending'],['desc','Descending']],'asc');}
  const cl=document.createElement('button');cl.textContent='Clear';cl.onclick=()=>{window.__fl={};window.__q='';window.__qraw='';window.__kw={};render();};fb.append(cl);sb.after(fb);}
 const SS=loadStats(),hid=c=>!!(SS[c.id]&&SS[c.id].rndBl),mkCard=c=>{const b=document.createElement('button');b.className='card'+(hid(c)?' unb':'');b.dataset.id=c.id;b.dataset.n=c.name.toLowerCase();b.dataset.f=FRANCHISE[c.id]||'?';b.dataset.t=(TIERS[c.id]||['Special'])[0];b.dataset.s=(TIERS[c.id]||['',''])[1];b.dataset.u=c.special?'sp':hid(c)?'u':'n';b.innerHTML=`${ball(c)}<span>${c.name}${c.bossOnly?' (Boss only)':''}</span><i class="inf" role="button" tabindex="0" title="Inspect ${c.name}" aria-label="Inspect ${c.name}">i</i>`;const inf=b.querySelector('.inf');inf.onclick=e=>{e.stopPropagation();e.preventDefault();InspectChar.open(c.id);};inf.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.stopPropagation();e.preventDefault();InspectChar.open(c.id);}};b.onclick=()=>{{const tm=cfg.roster.length%2;for(let i=0;i<(cfg.rndN||1);i++)add(c.id,tm);};save();render()};return b;};
 const hidden=[],special=[];for(const c of sortedChars((window.__fl||{}).sb||'date',(window.__fl||{}).sd||'asc')){if(c.bossOnly&&!bossMode)continue;if(c.special){special.push(c);continue;}grid.append(mkCard(c));}
 {let sp=$('#spbox');if(sp)sp.remove();if(special.length){sp=document.createElement('details');sp.id='spbox';sp.className='hidbox';sp.open=!!window.__spOpen;sp.ontoggle=()=>{window.__spOpen=sp.open;};
  const sm=document.createElement('summary');sm.textContent='Special ('+special.length+')';sm.title='Special characters are controlled by the player. They are never picked by Random or True Random.';sp.append(sm);
  const sg=document.createElement('div');sg.className='grid';for(const c of special)sg.append(mkCard(c));sp.append(sg);grid.after(sp);}}
 applyFilter();InspectChar.order=()=>[...document.querySelectorAll('#grid .card:not([hidden]),#spbox .card')].map(b=>b.dataset.id);
 const r=$('#roster');r.innerHTML='';
 cfg.roster.forEach((e,i)=>{const c=byId(e.id),row=document.createElement('div');row.className='rost'+(okE(e)?'':' inval');
  const ring=soloMode&&!tmDuel?null:tmDuel?TEAMS[e.team===1?3:e.team].c:bossMode?(e.boss?TEAMS[0].c:TEAMS[3].c):(cfg.mode==='teams'||cfg.mode==='teams1')?TEAMS[e.team].c:null;
  if(e.id==='fusion'){e.mods=e.mods||[];row.classList.add('fus');}
  row.innerHTML=`${ball(c||(e.id==='trandom'?'tr':e.id==='urandom'?'ur':null))}<b>${e.id==='fusion'?fusName(e.mods):c?c.name:(e.id==='trandom'?'True Random':e.id==='urandom'?'Unbalanced Random':'Random')}${e.boss?' <i class="bosstag">BOSS</i>':''}${rndTags(e)}${okE(e)?'':' <i class="rtag rtx">No match: skipped</i>'}</b>${ring?`<span class="ringc" style="border-color:${ring}" title="Ring color in the fight"></span>`:''}`;
  if(bossMode){const b=document.createElement('button');b.textContent=e.boss?'Is the Boss':'Make Boss';b.className=e.boss?'on':'';b.onclick=()=>{cfg.roster.forEach(q=>q.boss=false);e.boss=true;save();render()};row.append(b);}
  else if(cfg.mode==='teams'||cfg.mode==='teams1'||tmDuel)TEAMS.slice(0,tmDuel?2:4).forEach((t0,ti)=>{let t=t0;const b=document.createElement('button');b.className='tm'+(e.team===ti?' on':'');if(tmDuel&&ti===1)t=TEAMS[3];b.style.background=t.c;b.title=t.n+' team';b.setAttribute('aria-label',t.n+' team');b.onclick=()=>{e.team=ti;save();render()};row.append(b);});
  if(e.id==='fusion'){const dot=row.querySelector('.dot');if(dot){dot.style.background=fusGrad(e.mods);}
   const bx=document.createElement('div');bx.className='fusbox';
   for(const q of FUS){const l=document.createElement('label');l.className='fchk';l.style.setProperty('--c',q.c);l.title=q.n+': '+q.d;const ck=document.createElement('input');ck.type='checkbox';ck.checked=e.mods.includes(q.k);
    ck.onchange=()=>{e.mods=FUS.filter(z=>z.k===q.k?ck.checked:e.mods.includes(z.k)).map(z=>z.k);save();render();};l.append(ck);const sp=document.createElement('span');l.append(sp);bx.append(l);}
   row.insertBefore(bx,row.querySelector('b').nextSibling);}
  const x=document.createElement('button');x.textContent='Remove';x.onclick=()=>{cfg.roster.splice(i,1);fixBoss();save();render()};row.append(x);r.append(row);});
 $('#count').textContent='('+nFight()+' fighters)';
 const teams=new Set(cfg.roster.map(e=>e.team));let m='';
 if(nFight()<(soloMode?1:2))m='Add at least '+(soloMode?1:2)+' fighter'+(soloMode?'.':'s.');else if(bossMode&&cfg.roster.filter(e=>e.boss).length!==1)m='Choose exactly one Boss.';else if((cfg.mode==='teams'||cfg.mode==='teams1')&&teams.size<2)m='Put fighters on at least 2 different teams.';else if(tmDuel&&teams.size<2)m='Timer with several fighters needs both the Red and Blue teams.';
 $('#msg').textContent=m;$('#go').disabled=!!m;
 if(tourMode)TOUR.mountSetup($('#tbox'),cfg);
}
$('#clear').onclick=()=>{cfg.roster=[];save();render()};
function fillTo(n,arena){const SS=loadStats(),l=CHARS.filter(c=>!c.bossOnly&&!c.special&&!(SS[c.id]&&SS[c.id].rndBl)),have=new Set(cfg.roster.map(e=>e.id));
 let pool=l.filter(c=>!have.has(c.id));const sh2=a=>{for(let i=a.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]];}return a;};sh2(pool);   /* different characters each time: shuffled, no repeats until the pool runs out */
 while(nFight()<n){if(!pool.length)pool=sh2(l.slice());add(pool.pop().id);}
 if(cfg.mode!=='boss'&&cfg.mode!=='zombies')cfg.arena=arena;save();render();}
$('#fill').onclick=()=>fillTo(8,'long');$('#fill16').onclick=()=>fillTo(16,'plus');
$('#go').onclick=()=>{fixBoss();save();location.href=(cfg.mode==='timer'&&nFight()>1)?'duel.html':'fight.html'};
fixBoss();render();
