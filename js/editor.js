const $=s=>document.querySelector(s);
const ONLY=new URLSearchParams(location.search).get('only');if(ONLY)document.body.classList.add('only');   /* V33.4: embedded in a character's inspect menu */
/* stat categories: coloured icon in front of every line */
const IC={
 hp:['#22d82e','Health','<svg viewBox="0 0 14 14" fill="currentColor"><path d="M5 1h4v4h4v4H9v4H5V9H1V5h4z"/></svg>'],
 dmg:['#ff4d4d','Damage','<svg viewBox="0 0 14 14" fill="currentColor"><path d="M12.6 1.4l-.1 3.2L6.7 10.4 3.6 7.3 9.4 1.5z"/><path d="M2 8.6l3.4 3.4-1.1 1.1L.9 9.7z"/></svg>'],
 amt:['#ff9a2e','Amount','<svg viewBox="0 0 14 14" fill="currentColor"><circle cx="2.5" cy="7" r="2"/><circle cx="7" cy="7" r="2"/><circle cx="11.5" cy="7" r="2"/></svg>'],
 time:['#4da3ff','Time','<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="7" cy="7" r="5.5"/><path d="M7 3.8V7l2.3 1.4"/></svg>'],
 dist:['#b46bff','Size / distance / speed','<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 7h11M4 4.5 1.5 7 4 9.5M10 4.5 12.5 7 10 9.5"/></svg>'],
 rot:['#3bd4ff','Rotation / angle','<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7a4.5 4.5 0 1 1-1.4-3.3M11.8 1.6v3.2H8.6"/></svg>'],
 ratio:['#ffd84a','Multiplier / fraction','<svg viewBox="0 0 14 14" fill="currentColor"><text x="7" y="11.5" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace">%</text></svg>'],
 def:['#2fd0b0','Defence','<svg viewBox="0 0 14 14" fill="currentColor"><path d="M7 1l5 2v4.2c0 3-2.2 5-5 5.8-2.8-.8-5-2.8-5-5.8V3z"/></svg>'],
 other:['#9a9cab','Other','<svg viewBox="0 0 14 14" fill="currentColor"><circle cx="7" cy="7" r="2.6"/></svg>']};
function catOf(label,unit){const l=String(label).toLowerCase(),u=String(unit||'').toLowerCase();
 if(u==='damage')return'dmg';if(u==='hp'||u==='hp/s')return'hp';if(u==='%'&&/reduction/.test(l))return'def';
 if(u==='seconds')return'time';if(u==='count'||u==='dodges'||u==='clones')return'amt';
 if(u==='px'||u==='radius px'||u==='px/s')return'dist';if(u==='radians/s'||u==='degrees')return'rot';
 if(u==='multiplier'||u==='fraction'||u==='%')return'ratio';return'other';}
const ball=s=>s.fill?`<span class="dot${s.id==='soul'?' heart':s.id==='psoul'?' heart grey':''}" style="background:${s.fill};border-color:${s.line||'#fff'}"></span>`:'';
function spy(){const links=[...document.querySelectorAll('#toc a')];if(!links.length)return;   /* V14.5: the contents links are split into two tables, so pick the section by its position on the page, not by link order */
 const pos=links.map(a=>{const el=document.querySelector(a.getAttribute('href'));return[a,el?el.getBoundingClientRect().top:1e9];});
 let cur=pos.reduce((m,q)=>q[1]<m[1]?q:m,pos[0])[0],best=-1e9;
 for(const [a,top] of pos)if(top<=150&&top>best){best=top;cur=a;}
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=pos.reduce((m,q)=>q[1]>m[1]&&q[1]<1e9?q:m,pos[0])[0];
 links.forEach(a=>a.classList.toggle('cur',a===cur));}
addEventListener('scroll',spy,{passive:true});
function render(){
 const ov=loadOv(),root=$('#sheet');root.innerHTML='';const tc=$('#toc'),UN=[],SP=[],SS0=loadStats();tc.innerHTML='<h3>Contents</h3>';
 for(const s of SECTIONS){if(s.hidden||(ONLY&&s.id!==ONLY))continue;
  const a=document.createElement('a');a.href='#sec-'+s.id;a.innerHTML=(ball(s)?ball(s)+' ':'')+s.title;if(s.special)SP.push(a);else if(s.char&&SS0[s.id]&&SS0[s.id].rndBl)UN.push(a);else tc.append(a);
  const h=document.createElement('div');h.className='sech sec';h.id='sec-'+s.id;
  h.innerHTML=`<h2>${ball(s)?ball(s)+' ':''}${s.title}</h2>`;
  const rs=document.createElement('button');rs.textContent='Reset';rs.onclick=()=>{const o=loadOv();delete o[s.id];saveOv(o);render();};h.append(rs);root.append(h);
  let idx=0;
  for(const [k,label,def,unit] of s.stats){
   const cur=ov[s.id]&&typeof ov[s.id][k]==='number'?ov[s.id][k]:def,row=document.createElement('label'),c=IC[catOf(label,unit)];row.className='line'+(cur!==def?' chg':'')+(idx++%2?' alt':'');
   row.innerHTML=`<span class="ic" style="color:${c[0]}" title="${c[1]}">${c[2]}</span><span>${label}:</span>${unit==='toggle'?`<input type="checkbox" ${cur?'checked':''}>`:`<input type="number" step="any" value="${cur}">`}<em>${unit==='toggle'?(cur?'ON':'OFF'):unit}${cur!==def?'  (default '+(unit==='toggle'?(def?'ON':'OFF'):def)+')':''}</em>`;
   row.querySelector('input').onchange=e=>{const v=e.target.type==='checkbox'?(e.target.checked?1:0):parseFloat(e.target.value);const o=loadOv();o[s.id]=o[s.id]||{};if(!isFinite(v)||v===def)delete o[s.id][k];else o[s.id][k]=v;saveOv(o);render();};
   root.append(row);}
 }
 if(UN.length){const h=document.createElement('h3');h.className='toc2';h.textContent='Unbalanced';tc.append(h);for(const a of UN)tc.append(a);}
 if(SP.length){const h=document.createElement('h3');h.className='toc2';h.textContent='Special';tc.append(h);for(const a of SP)tc.append(a);}   /* V13.1: separate contents table */
 spy();
}
function legend(){const el=$('#legend');el.innerHTML=Object.values(IC).map(c=>`<span class="lg"><span class="ic" style="color:${c[0]}">${c[2]}</span>${c[1]}</span>`).join('');}
function asText(){const st=loadStats();return SECTIONS.filter(s=>!s.hidden).map(s=>'# '+s.title+'\n'+s.stats.map(([k,l,,u])=>l+': '+st[s.id][k]+' '+u).join('\n')).join('\n\n');}
/* paste text copied with "Copy as text" (or hand edited) back in as stat overrides */
function applyText(txt){const ov=loadOv();let sec=null,ok=0,bad=0;
 for(const raw of txt.split(/\r?\n/)){const line=raw.trim();if(!line)continue;
  if(line[0]==='#'){const ti=line.replace(/^#\s*/,'').trim();sec=SECTIONS.find(s=>s.title===ti)||null;continue;}
  const m=/^(.*):\s*(-?\d*\.?\d+(?:e[+-]?\d+)?)(?:\s|$)/i.exec(line);if(!sec||!m){bad++;continue;}
  const st=sec.stats.find(q=>q[1]===m[1].trim());if(!st){bad++;continue;}const v=parseFloat(m[2]);ov[sec.id]=ov[sec.id]||{};if(!isFinite(v)||v===st[2])delete ov[sec.id][st[0]];else ov[sec.id][st[0]]=v;ok++;}
 saveOv(ov);return[ok,bad];}
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(asText());$('#copy').textContent='Copied';setTimeout(()=>$('#copy').textContent='Copy as text',1500);}catch(e){prompt('Copy this text:',asText());}};
$('#paste').onclick=async()=>{const box=$('#pastebox'),ta=$('#pastetxt');box.hidden=false;try{const t=await navigator.clipboard.readText();if(t&&!ta.value)ta.value=t;}catch(e){}ta.focus();};
$('#pasteNo').onclick=()=>{$('#pastebox').hidden=true;$('#pasteMsg').textContent='';};
$('#pasteGo').onclick=()=>{const [ok,bad]=applyText($('#pastetxt').value);$('#pasteMsg').textContent='Applied '+ok+' stat'+(ok===1?'':'s')+(bad?' ('+bad+' line'+(bad===1?'':'s')+' skipped)':'')+'.';render();};
$('#resetAll').onclick=()=>{if(confirm('Reset every stat to its default?')){saveOv({});render();}};
legend();render();
