const ST=loadStats(),LBS={z:lbClean(ST,'z'),t:lbClean(ST,'t'),e:lbClean(ST,'e')};
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length,f1=v=>(Math.round(v*10)/10).toLocaleString('en-US'),f0=v=>Math.round(v).toLocaleString('en-US'),ft=v=>(Math.round(v*10)/10).toFixed(1)+'s';
const COLS={z:[['Character','nm'],['Avg wave','aw'],['Best wave','hw'],['Worst wave','lw'],['Avg damage','ad'],['Best damage','hd'],['Worst damage','ld'],['Runs','n']],
 t:[['Character','nm'],['Avg time','aw'],['Best time','hw'],['Worst time','lw'],['Runs','n']],e:[['Character','nm'],['Avg time','aw'],['Best time','hw'],['Worst time','lw'],['Runs','n']]};
const NOTE={z:'Every Zombies match with exactly one fighter logs its final wave and damage dealt here. Rematches with the same character are averaged; the best run is green and the worst is red. A character\'s scores are wiped whenever its stats, move toggles or mechanics change. Special characters are not ranked.',
 t:'Every Timer match with exactly one fighter logs the time it took to destroy the timer ball. Lower is better: the fastest run is green and the slowest is red. A character\'s scores are wiped whenever its stats, move toggles or mechanics change. Special characters are not ranked.',
 e:'Every Eggs match with exactly one fighter logs the time it took to break all the eggs. Lower is better: the fastest run is green and the slowest is red. A character\'s scores are wiped whenever its stats, move toggles or mechanics change. Special characters are not ranked.'};
COLS.m=[];NOTE.m='Every character ranked by balance tier, from High SS down to Low D. The win rate is how often the character beat the 20 normal characters in the balance test. Special characters are not ranked.';
let KIND='z';try{KIND=localStorage.getItem('ballfights.lbkind')||'z';}catch(e){}if(!COLS[KIND])KIND='z';
const SORT={};let FL={n:true,u:true};try{FL=Object.assign(FL,JSON.parse(localStorage.getItem('ballfights.lbfl')));}catch(e){}   /* per table: {k:column key,d:1 for high-to-low, -1 for low-to-high} */
function table(el,list){table0(el,list);const LB=LBS[KIND],ms=list.filter(c=>!(LB[c.id]&&LB[c.id].runs.length));if(ms.length){const d=document.createElement('details');d.className='lbmiss';d.innerHTML='<summary style="color:#ff4d4d;cursor:pointer;margin-top:8px">Not on this leaderboard ('+ms.length+')</summary><p style="color:#ff4d4d;margin:6px 0">'+ms.map(c=>c.name).join(', ')+'</p>';el.append(d);}}
function table0(el,list){el.innerHTML='';const LB=LBS[KIND],tm=KIND!=='z';
 const rows=list.filter(c=>LB[c.id]&&LB[c.id].runs.length).map(c=>{const r=LB[c.id].runs,w=r.map(x=>x.w),d=r.map(x=>x.d);return{c,nm:c.name,n:r.length,aw:avg(w),hw:tm?Math.min(...w):Math.max(...w),lw:tm?Math.max(...w):Math.min(...w),ad:avg(d),hd:Math.max(...d),ld:Math.min(...d)};});
 if(!rows.length){el.innerHTML='<p class="note">No scores yet.</p>';return;}
 const sk=el.id+KIND,so=SORT[sk]||(SORT[sk]={k:'aw',d:tm?-1:1});
 rows.sort((a,b)=>{let v=so.k==='nm'?a.nm.localeCompare(b.nm):a[so.k]-b[so.k];if(so.k==='nm')v=-v;v=-v*so.d;return v||(tm?a.aw-b.aw:b.aw-a.aw||b.ad-a.ad);});   /* ties fall back to average wave (or time) then damage */
 const cols=COLS[KIND],t=document.createElement('table');t.className='lbt';const hr='<th>#</th>'+cols.map(([n,k])=>`<th class="sortable${so.k===k?' on':''}" data-k="${k}">${n}<span class="arr"><i${so.k===k&&(k==='nm'?so.d===1:so.d===-1)?' class="act"':''}>&#9650;</i><i${so.k===k&&(k==='nm'?so.d===-1:so.d===1)?' class="act"':''}>&#9660;</i></span></th>`).join('');t.innerHTML='<thead><tr>'+hr+'</tr></thead>';
 t.querySelectorAll('th.sortable').forEach(th=>th.onclick=()=>{const k=th.dataset.k;if(so.k===k)so.d=-so.d;else{so.k=k;so.d=(tm&&k!=='nm'&&k!=='n')?-1:1;}draw();});
 const tb=document.createElement('tbody');rows.forEach((r,i)=>{const tr=document.createElement('tr');if(ST[r.c.id]&&ST[r.c.id].rndBl)tr.className='unbr';const name=`<td>${i+1}</td><td><span class="dot" style="background:${r.c.fill};border-color:${r.c.line}"></span> ${r.c.name}</td>`;
  tr.innerHTML=tm?`${name}<td><b>${ft(r.aw)}</b></td><td class="g">${ft(r.hw)}</td><td class="r">${ft(r.lw)}</td><td>${r.n}</td>`:`${name}<td><b>${f1(r.aw)}</b></td><td class="g">${r.hw}</td><td class="r">${r.lw}</td><td><b>${f0(r.ad)}</b></td><td class="g">${f0(r.hd)}</td><td class="r">${f0(r.ld)}</td><td>${r.n}</td>`;tb.append(tr);});t.append(tb);el.append(t);}
const norm=[],unb=[];for(const c of CHARS){if(c.special||c.bossOnly)continue;((ST[c.id]&&ST[c.id].rndBl)?unb:norm).push(c);}
const TORD=['SS','S','A','B','C'],SORD=['High','Mid','Low'];
function legend(){const L=TIERTH.slice().reverse(),cnt={};for(const c of CHARS)if(TIERS[c.id]&&((ST[c.id]&&ST[c.id].rndBl)?FL.u:FL.n))cnt[TIERS[c.id][0]]=(cnt[TIERS[c.id][0]]||0)+1;   /* V52.7: tier counts follow the Normal / Unbalanced filter */
 const cnts='<table class="tcnt"><tr>'+TORD.map(k=>`<th style="color:${tierCol(k,'Mid')}">${k}</th>`).join('')+'</tr><tr>'+TORD.map(k=>`<td>${cnt[k]||0}</td>`).join('')+'</tr></table>';return'<div class="tleg"><b>Tier thresholds (win rate against the 20 normal characters)</b><div class="tgrid">'+L.map((t,i)=>{const hi=i?L[i-1][2]:null;return`<div class="tchip" style="color:${tierCol(t[0],t[1])}"><span>${t[1]} ${t[0]}</span><i>${hi===null?t[2]+'%+':t[2]+'% to under '+hi+'%'}</i></div>`;}).join('')+cnts+'</div></div>';}
function mainTable(el){const rows=CHARS.filter(c=>TIERS[c.id]&&((ST[c.id]&&ST[c.id].rndBl)?FL.u:FL.n)).map(c=>({c,t:TIERS[c.id][0],s:TIERS[c.id][1],w:WINRATE[c.id]||0}));
 rows.sort((a,b)=>TORD.indexOf(a.t)-TORD.indexOf(b.t)||SORD.indexOf(a.s)-SORD.indexOf(b.s)||b.w-a.w);
 el.innerHTML=legend()+'<table class="lbt"><thead><tr><th>#</th><th>Character</th><th>Tier</th><th>Win rate</th></tr></thead><tbody>'+rows.map((r,i)=>`<tr class="${ST[r.c.id]&&ST[r.c.id].rndBl?'unbr':''}${i&&rows[i-1].t!==r.t?' tsep':''}"><td>${i+1}</td><td><span class="dot" style="background:${r.c.fill};border-color:${r.c.line}"></span> ${r.c.name}</td><td style="color:${tierCol(r.t,r.s)};font-weight:700">${r.s} ${r.t}</td><td>${(r.w*100).toFixed(1)}%</td></tr>`).join('')+'</tbody></table>';}
function fbar(){const bar=document.createElement('div');bar.className='lbfl';bar.innerHTML='<span>Show:</span>';
 for(const [k,n] of [['n','Normal'],['u','Unbalanced']]){const b=document.createElement('button');b.textContent=n;b.className=FL[k]?'on':'';b.setAttribute('aria-pressed',FL[k]);b.onclick=()=>{FL[k]=!FL[k];try{localStorage.setItem('ballfights.lbfl',JSON.stringify(FL));}catch(e){}draw();};bar.append(b);}
 return bar;}
function draw(){const sg=document.getElementById('lbkind');sg.innerHTML='';for(const [k,n] of [['m','Main'],['z','Zombies'],['t','Timer'],['e','Eggs']]){const b=document.createElement('button');b.textContent=n;b.dataset.k=k;b.className=KIND===k?'on':'';b.onclick=()=>{KIND=k;try{localStorage.setItem('ballfights.lbkind',k);}catch(e){}draw();};sg.append(b);}
 document.getElementById('lbnote').textContent=NOTE[KIND];const sec=document.getElementById('lbU').parentNode,h1=document.getElementById('lbN').parentNode.querySelector('h2');
 if(KIND==='m'){mainTable(document.getElementById('lbN'));document.getElementById('lbN').prepend(fbar());document.getElementById('lbU').innerHTML='';sec.style.display='none';h1.textContent='All characters';return;}
 sec.style.display='none';document.getElementById('lbU').innerHTML='';h1.textContent='Characters';
 const el=document.getElementById('lbN'),list=[...norm,...unb].filter(c=>unb.includes(c)?FL.u:FL.n);table(el,list);
 el.prepend(fbar());el.append(retestAbsent());}
/* V35.9: retest every character that has no score on the current board (3 hidden runs of that mode each) */
function retestAbsent(){const k=KIND,LB=LBS[k],miss=[...norm,...unb].filter(c=>!(LB[c.id]&&LB[c.id].runs.length)),box=document.createElement('div');box.className='row';box.style.marginTop='10px';
 const b=document.createElement('button');b.id='retestabs';const idle='Retest all Absent ('+miss.length+')';b.textContent=idle;b.disabled=!miss.length;b.title=miss.length?'Runs 3 hidden '+({z:'Zombies',t:'Timer',e:'Eggs'})[k]+' matches for every character that is not on this leaderboard yet':'Every character already has a score here';
 b.onclick=async()=>{if(b.disabled)return;b.disabled=true;const total=miss.length*3;let done=0;
  try{for(const c of miss){if(!document.body.contains(b))return;const base=done;await InspectChar.runModes(c.id,[({z:'zombies',t:'timer',e:'eggs'})[k]],3,n=>{b.textContent='Retesting '+c.name+' ('+(base+n)+'/'+total+')';},()=>document.body.contains(b));done+=3;}}
  finally{const ST2=loadStats();for(const q of ['z','t','e'])LBS[q]=lbClean(ST2,q);if(document.body.contains(b))draw();}};
 box.append(b);return box;}
document.getElementById('clearlb').onclick=()=>{if(confirm('Clear every leaderboard score (Zombies, Timer and Eggs)?')){saveLb({},'z');saveLb({},'t');saveLb({},'e');location.reload();}};
draw();
