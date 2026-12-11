const ST=loadStats(),LB=lbClean(ST);
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length,f1=v=>(Math.round(v*10)/10).toLocaleString('en-US'),f0=v=>Math.round(v).toLocaleString('en-US');
const COLS=[['Character','nm'],['Avg wave','aw'],['Best wave','hw'],['Worst wave','lw'],['Avg damage','ad'],['Best damage','hd'],['Worst damage','ld'],['Runs','n']];
const SORT={};   /* per table: {k:column key,d:1 for high-to-low, -1 for low-to-high} */
function table(el,list){el.innerHTML='';const rows=list.filter(c=>LB[c.id]&&LB[c.id].runs.length).map(c=>{const r=LB[c.id].runs,w=r.map(x=>x.w),d=r.map(x=>x.d);return{c,nm:c.name,n:r.length,aw:avg(w),hw:Math.max(...w),lw:Math.min(...w),ad:avg(d),hd:Math.max(...d),ld:Math.min(...d)};});
 if(!rows.length){el.innerHTML='<p class="note">No scores yet.</p>';return;}
 const so=SORT[el.id]||(SORT[el.id]={k:'aw',d:1});
 rows.sort((a,b)=>{let v=so.k==='nm'?a.nm.localeCompare(b.nm):a[so.k]-b[so.k];if(so.k==='nm')v=-v;v=-v*so.d;return v||b.aw-a.aw||b.ad-a.ad;});   /* ties fall back to average wave then damage */
 const t=document.createElement('table');t.className='lbt';const hr='<th>#</th>'+COLS.map(([n,k])=>`<th class="sortable${so.k===k?' on':''}" data-k="${k}">${n}<span class="arr"><i${so.k===k&&(k==='nm'?so.d===1:so.d===-1)?' class="act"':''}>&#9650;</i><i${so.k===k&&(k==='nm'?so.d===-1:so.d===1)?' class="act"':''}>&#9660;</i></span></th>`).join('');t.innerHTML='<thead><tr>'+hr+'</tr></thead>';
 t.querySelectorAll('th.sortable').forEach(th=>th.onclick=()=>{const k=th.dataset.k;if(so.k===k)so.d=-so.d;else{so.k=k;so.d=1;}draw();});
 const tb=document.createElement('tbody');rows.forEach((r,i)=>{const tr=document.createElement('tr');tr.innerHTML=`<td>${i+1}</td><td><span class="dot" style="background:${r.c.fill};border-color:${r.c.line}"></span> ${r.c.name}</td><td><b>${f1(r.aw)}</b></td><td class="g">${r.hw}</td><td class="r">${r.lw}</td><td><b>${f0(r.ad)}</b></td><td class="g">${f0(r.hd)}</td><td class="r">${f0(r.ld)}</td><td>${r.n}</td>`;tb.append(tr);});t.append(tb);el.append(t);}
const norm=[],unb=[];for(const c of CHARS){if(c.special||c.bossOnly)continue;((ST[c.id]&&ST[c.id].rndBl)?unb:norm).push(c);}
function draw(){table(document.getElementById('lbN'),norm);table(document.getElementById('lbU'),unb);}
document.getElementById('clearlb').onclick=()=>{if(confirm('Clear every leaderboard score?')){saveLb({});location.reload();}};
draw();
