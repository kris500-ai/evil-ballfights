const $=s=>document.querySelector(s);
const ONLY=new URLSearchParams(location.search).get('only');if(ONLY)document.body.classList.add('only');   /* V33.4: embedded in a character's inspect menu */
function toc(items){const t=$('#toc'),SS=loadStats(),un=[],sp=[];t.innerHTML='<h3>Contents</h3>';for(const [id,name,c] of items){const a=document.createElement('a');a.href='#sec-'+id;a.innerHTML='<span class="dot'+(id==='soul'?' heart':'')+'" style="background:'+c.fill+';border-color:'+c.line+'"></span> '+name;if(c.special)sp.push(a);else if(SS[id]&&SS[id].rndBl)un.push(a);else t.append(a);}
 if(un.length){const h=document.createElement('h3');h.className='toc2';h.textContent='Unbalanced';t.append(h);for(const a of un)t.append(a);}
 if(sp.length){const h=document.createElement('h3');h.className='toc2';h.textContent='Special';t.append(h);for(const a of sp)t.append(a);}}   /* V13.1: normal and unbalanced characters get separate contents tables */
function spy(){const links=[...document.querySelectorAll('#toc a')];if(!links.length)return;   /* V14.5: the contents links are split into two tables, so pick the section by its position on the page, not by link order */
 const pos=links.map(a=>{const el=document.querySelector(a.getAttribute('href'));return[a,el?el.getBoundingClientRect().top:1e9];});
 let cur=pos.reduce((m,q)=>q[1]<m[1]?q:m,pos[0])[0],best=-1e9;
 for(const [a,top] of pos)if(top<=150&&top>best){best=top;cur=a;}
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=pos.reduce((m,q)=>q[1]>m[1]&&q[1]<1e9?q:m,pos[0])[0];
 links.forEach(a=>a.classList.toggle('cur',a===cur));}
addEventListener('scroll',spy,{passive:true});
let drag=null;
const PEN='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zM20.7 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>';
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function rename(row,c,m,cur){const nm=row.querySelector('.nm'),inp=document.createElement('input');inp.type='text';inp.className='rn';inp.value=cur;inp.maxLength=40;nm.replaceWith(inp);inp.focus();inp.select();let fin=false;
 const done=ok=>{if(fin)return;fin=true;if(ok){const o=loadMvNames(),v=inp.value.trim();o[c.id]=o[c.id]||{};if(!v||v===m.name)delete o[c.id][m.id];else o[c.id][m.id]=v;saveMvNames(o);}render();};
 inp.onkeydown=e=>{if(e.key==='Enter')done(true);else if(e.key==='Escape')done(false);e.stopPropagation();};inp.onblur=()=>done(true);inp.onclick=e=>{e.preventDefault();e.stopPropagation();};}
const rnAll=document.getElementById('resetNames');if(rnAll)rnAll.onclick=()=>{if(!Object.keys(loadMvNames()).length||confirm('Reset every custom move name?')){saveMvNames({});render();}};
function render(){
 const mv=loadMv(),root=$('#list');root.innerHTML='';toc(CHARS.map(c=>[c.id,c.name,c]));
 for(const c of CHARS){if(ONLY&&c.id!==ONLY)continue;const ms=MOVES[c.id]||[],box=document.createElement('div');box.className='movebox sec';box.id='sec-'+c.id;
  const h=document.createElement('div');h.className='sech';h.innerHTML=`<h2><span class="dot${c.id==='soul'?' heart':c.id==='psoul'?' heart grey':''}" style="background:${c.fill};border-color:${c.line}"></span> ${c.name}</h2>`;
  box.append(h);
  const act=mvSort(c.id,ms.filter(m=>m.kind!=='passive')),ord=[...act,...ms.filter(m=>m.kind==='passive')];
  if(Object.keys(loadMvNames()[c.id]||{}).length){const rn=document.createElement('button');rn.textContent='Reset names';rn.title='Back to the default move names';rn.onclick=()=>{const o=loadMvNames();delete o[c.id];saveMvNames(o);render();};h.append(rn);}
  if((loadMvOrder()[c.id]||[]).length){const rs=document.createElement('button');rs.textContent='Reset order';rs.title='Back to the default attack order';rs.onclick=()=>{const o=loadMvOrder();delete o[c.id];saveMvOrder(o);render();};h.append(rs);}
  for(const m of ord){const on=moveOn(c.id,m.id,mv),pas=m.kind==='passive',dm=!!m.dom,row=document.createElement('label'),dn=mvName(c.id,m.id,m.name);row.className='move'+(on?'':' off')+(pas?' passive':'')+(dm?' domain':'');
   row.innerHTML=`<input type="checkbox" ${on?'checked':''}>${pas?'<span class="grip off"></span>':'<span class="grip" title="Drag to change the attack order"><i></i><i></i><i></i></span>'}<span class="mn"><span class="nm">${esc(dn)}</span><button type="button" class="pen" title="${dn!==m.name?'Rename (default: '+esc(m.name)+')':'Rename this move'}" aria-label="Rename ${esc(dn)}">${PEN}</button></span><span class="tag">${pas?'PASSIVE':(m.when||'Always')}</span><span class="md">${m.desc||''}</span>`;
   row.querySelector('input').onchange=e=>{const o=loadMv();o[c.id]=o[c.id]||{};if(e.target.checked)delete o[c.id][m.id];else o[c.id][m.id]=false;saveMv(o);render();};
   row.querySelector('.pen').onclick=e=>{e.preventDefault();e.stopPropagation();rename(row,c,m,dn);};
   if(!pas||PVPAS.includes(c.id+':'+m.id)){const gr=row.querySelector('.grip');if(!pas){gr.onmousedown=()=>{row.draggable=true;};gr.onmouseup=()=>{row.draggable=false;};}
    row.ondragstart=e=>{if(!row.draggable){e.preventDefault();return;}drag={c:c.id,id:m.id};row.classList.add('dragging');e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',m.id);}catch(_){}};
    row.ondragend=()=>{row.draggable=false;row.classList.remove('dragging');drag=null;document.querySelectorAll('.move.over').forEach(x=>x.classList.remove('over'));};
    row.ondragover=e=>{if(drag&&drag.c===c.id&&drag.id!==m.id){e.preventDefault();row.classList.add('over');}};
    row.ondragleave=()=>row.classList.remove('over');
    row.ondrop=e=>{if(!drag||drag.c!==c.id)return;e.preventDefault();const ids=act.map(x=>x.id).filter(x=>x!==drag.id);ids.splice(ids.indexOf(m.id),0,drag.id);const o=loadMvOrder();o[c.id]=ids;saveMvOrder(o);drag=null;render();};   /* the new order is also the attack order in fights */
    const pv=document.createElement('a');pv.className='pv';pv.href='fight.html?preview='+c.id+':'+m.id;pv.title='Preview this move';pv.setAttribute('aria-label','Preview '+dn);pv.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="10" cy="10" r="6.2"/><path d="M15 15l6 6"/></svg>';pv.onclick=e=>e.stopPropagation();if(ONLY)pv.target='_top';row.append(pv);}
   box.append(row);}
  root.append(box);}
 spy();
}
render();