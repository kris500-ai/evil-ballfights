const ST=loadStats(),LBS={z:lbClean(ST,'z'),t:lbClean(ST,'t'),e:lbClean(ST,'e')};
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length,f1=v=>(Math.round(v*10)/10).toLocaleString('en-US'),f0=v=>Math.round(v).toLocaleString('en-US'),ft=v=>(Math.round(v*10)/10).toFixed(1)+'s';
const COLS={z:[['Character','nm'],['Avg wave','aw'],['Best wave','hw'],['Worst wave','lw'],['Avg damage','ad'],['Best damage','hd'],['Worst damage','ld'],['Runs','n']],
 t:[['Character','nm'],['Avg time','aw'],['Best time','hw'],['Worst time','lw'],['Runs','n']],e:[['Character','nm'],['Avg time','aw'],['Best time','hw'],['Worst time','lw'],['Runs','n']]};
const NOTE={z:'Every Zombies match with exactly one fighter logs its final wave and damage dealt here. Rematches with the same character are averaged; the best run is green and the worst is red. A character\'s scores are wiped whenever its stats, move toggles or mechanics change. Special characters are not ranked.',
 t:'Every Timer match with exactly one fighter logs the time it took to destroy the timer ball. Lower is better: the fastest run is green and the slowest is red. A character\'s scores are wiped whenever its stats, move toggles or mechanics change. Special characters are not ranked.',
 e:'Every Eggs match with exactly one fighter logs the time it took to break all the eggs. Lower is better: the fastest run is green and the slowest is red. A character\'s scores are wiped whenever its stats, move toggles or mechanics change. Special characters are not ranked.'};
let KIND='z';try{KIND=localStorage.getItem('ballfights.lbkind')||'z';}catch(e){}if(!COLS[KIND])KIND='z';
const SORT={};   /* per table: {k:column key,d:1 for high-to-low, -1 for low-to-high} */
function table(el,list){el.innerHTML='';const LB=LBS[KIND],tm=KIND!=='z';
 const rows=list.filter(c=>LB[c.id]&&LB[c.id].runs.length).map(c=>{const r=LB[c.id].runs,w=r.map(x=>x.w),d=r.map(x=>x.d);return{c,nm:c.name,n:r.length,aw:avg(w),hw:tm?Math.min(...w):Math.max(...w),lw:tm?Math.max(...w):Math.min(...w),ad:avg(d),hd:Math.max(...d),ld:Math.min(...d)};});
 if(!rows.length){el.innerHTML='<p class="note">No scores yet.</p>';return;}
 const sk=el.id+KIND,so=SORT[sk]||(SORT[sk]={k:'aw',d:tm?-1:1});
 rows.sort((a,b)=>{let v=so.k==='nm'?a.nm.localeCompare(b.nm):a[so.k]-b[so.k];if(so.k==='nm')v=-v;v=-v*so.d;return v||(tm?a.aw-b.aw:b.aw-a.aw||b.ad-a.ad);});   /* ties fall back to average wave (or time) then damage */
 const cols=COLS[KIND],t=document.createElement('table');t.className='lbt';const hr='<th>#</th>'+cols.map(([n,k])=>`<th class="sortable${so.k===k?' on':''}" data-k="${k}">${n}<span class="arr"><i${so.k===k&&(k==='nm'?so.d===1:so.d===-1)?' class="act"':''}>&#9650;</i><i${so.k===k&&(k==='nm'?so.d===-1:so.d===1)?' class="act"':''}>&#9660;</i></span></th>`).join('');t.innerHTML='<thead><tr>'+hr+'</tr></thead>';
 t.querySelectorAll('th.sortable').forEach(th=>th.onclick=()=>{const k=th.dataset.k;if(so.k===k)so.d=-so.d;else{so.k=k;so.d=(tm&&k!=='nm'&&k!=='n')?-1:1;}draw();});
 const tb=document.createElement('tbody');rows.forEach((r,i)=>{const tr=document.createElement('tr');const name=`<td>${i+1}</td><td><span class="dot" style="background:${r.c.fill};border-color:${r.c.line}"></span> ${r.c.name}</td>`;
  tr.innerHTML=tm?`${name}<td><b>${ft(r.aw)}</b></td><td class="g">${ft(r.hw)}</td><td class="r">${ft(r.lw)}</td><td>${r.n}</td>`:`${name}<td><b>${f1(r.aw)}</b></td><td class="g">${r.hw}</td><td class="r">${r.lw}</td><td><b>${f0(r.ad)}</b></td><td class="g">${f0(r.hd)}</td><td class="r">${f0(r.ld)}</td><td>${r.n}</td>`;tb.append(tr);});t.append(tb);el.append(t);}
const norm=[],unb=[];for(const c of CHARS){if(c.special||c.bossOnly)continue;((ST[c.id]&&ST[c.id].rndBl)?unb:norm).push(c);}
function draw(){const sg=document.getElementById('lbkind');sg.innerHTML='';for(const [k,n] of [['z','Zombies'],['t','Timer'],['e','Eggs']]){const b=document.createElement('button');b.textContent=n;b.dataset.k=k;b.className=KIND===k?'on':'';b.onclick=()=>{KIND=k;try{localStorage.setItem('ballfights.lbkind',k);}catch(e){}draw();};sg.append(b);}
 document.getElementById('lbnote').textContent=NOTE[KIND];table(document.getElementById('lbN'),norm);table(document.getElementById('lbU'),unb);}
document.getElementById('clearlb').onclick=()=>{if(confirm('Clear every leaderboard score (Zombies, Timer and Eggs)?')){saveLb({},'z');saveLb({},'t');saveLb({},'e');location.reload();}};
draw();
