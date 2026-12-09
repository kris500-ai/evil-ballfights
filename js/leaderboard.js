const ST=loadStats(),LB=lbClean(ST);
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length,f1=v=>(Math.round(v*10)/10).toLocaleString('en-US'),f0=v=>Math.round(v).toLocaleString('en-US');
function table(el,list){el.innerHTML='';const rows=list.filter(c=>LB[c.id]&&LB[c.id].runs.length).map(c=>{const r=LB[c.id].runs,w=r.map(x=>x.w),d=r.map(x=>x.d);return{c,n:r.length,aw:avg(w),hw:Math.max(...w),lw:Math.min(...w),ad:avg(d),hd:Math.max(...d),ld:Math.min(...d)};}).sort((a,b)=>b.aw-a.aw||b.ad-a.ad);
 if(!rows.length){el.innerHTML='<p class="note">No scores yet.</p>';return;}
 const t=document.createElement('table');t.className='lbt';t.innerHTML='<thead><tr><th>#</th><th>Character</th><th>Avg wave</th><th>Best wave</th><th>Worst wave</th><th>Avg damage</th><th>Best damage</th><th>Worst damage</th><th>Runs</th></tr></thead>';
 const tb=document.createElement('tbody');rows.forEach((r,i)=>{const tr=document.createElement('tr');tr.innerHTML=`<td>${i+1}</td><td><span class="dot" style="background:${r.c.fill};border-color:${r.c.line}"></span> ${r.c.name}</td><td><b>${f1(r.aw)}</b></td><td class="g">${r.hw}</td><td class="r">${r.lw}</td><td><b>${f0(r.ad)}</b></td><td class="g">${f0(r.hd)}</td><td class="r">${f0(r.ld)}</td><td>${r.n}</td>`;tb.append(tr);});t.append(tb);el.append(t);}
const norm=[],unb=[];for(const c of CHARS){if(c.special||c.bossOnly)continue;((ST[c.id]&&ST[c.id].rndBl)?unb:norm).push(c);}
function draw(){table(document.getElementById('lbN'),norm);table(document.getElementById('lbU'),unb);}
document.getElementById('clearlb').onclick=()=>{if(confirm('Clear every leaderboard score?')){saveLb({});location.reload();}};
draw();
