/* ===== Timer duel (V30): two single-box Timer matches side by side, one per team. They are separate matches, so nothing a team does can touch the other box. ===== */
(function(){
const $=id=>document.getElementById(id),cfg=loadCfg()||{roster:[]},TM=[0,3].map(i=>TEAMS[i]);
const fr=[$('fA'),$('fB')],lab=[$('labA'),$('labB')];
const SPDS=[.25,.5,1,2,4,8,16],SPC={.25:'#8aa0b8',.5:'#4fc3f7',1:'#ffd84a',2:'#7dff6a',4:'#ff9d2e',8:'#ff4a4a',16:'#d36bff'};
let speed=1,paused=false,fin=0,ready=0,frz=[0,0],dmx=[0,0],lastT=[0,0];
/* V34.10: a domain in one box freezes the other box while it is active (black tint fades in and out); V34.11: damage bar */
fr.forEach((f,i)=>{const col=f.parentNode;col.style.position='relative';const v=document.createElement('div');v.className='dfz';col.append(v);});
const dbar=document.getElementById('dbar');
fr.forEach((f,i)=>{f.src='fight.html?tt='+i+'&embed=1';});
lab.forEach((l,i)=>{l.style.color=TM[i].c;l.textContent=TM[i].n.toUpperCase()+' TEAM';});
const W=i=>fr[i].contentWindow,C=i=>{try{const e=W(i).E;return e&&e.ctl&&e.ctl.time?e:null;}catch(e){return null;}};
const all=fn=>{for(let i=0;i<2;i++){const e=C(i);if(e)fn(e,i);}};
const unlock=()=>{for(let i=0;i<2;i++){try{W(i).Sfx.unlock();}catch(e){}}};
function setSpeed(){all(e=>e.ctl.setSpeed(speed));$('spdv').textContent=speed+'x';$('spdv').style.color=SPC[speed]||'';}
const sl=$('spd');sl.value=SPDS.indexOf(speed);sl.oninput=()=>{speed=SPDS[+sl.value]||1;setSpeed();unlock();};
$('pause').onclick=()=>{unlock();if(fin)return;paused=!paused;all(e=>e.ctl.setPaused(paused));$('pause').textContent=paused?'Resume':'Pause';};
function again(newSeed){unlock();dmx=[0,0];lastT=[0,0];fin=0;paused=false;$('pause').textContent='Pause';$('dres').innerHTML='';
 for(let i=0;i<2;i++){try{const d=W(i).document;if(newSeed)d.getElementById('newseed').click();else W(i).E.ctl.reset();}catch(e){}}
 setTimeout(setSpeed,200);}
$('rematch').onclick=()=>again(0);$('newseed').onclick=()=>again(1);
$('skip').onclick=()=>{unlock();if(fin)return;paused=false;all(e=>e.ctl.setPaused(false));for(let i=0;i<2;i++){try{W(i).E.skip();}catch(e){}}};
const fmt=v=>v==null?'-':v.toFixed(1)+'s';
function fitBar(){try{dbar.style.marginLeft='0px';const par=dbar.getBoundingClientRect(),ed=[0,1].map(i=>{const f=fr[i],fr0=f.getBoundingClientRect(),e=W(i).E,cn=f.contentDocument.getElementById('c'),cv=cn.getBoundingClientRect(),rw=Math.min(cv.width,cv.height*cn.width/cn.height),k=rw/e.CW,l0=fr0.left+cv.left+(cv.width-rw)/2;return[l0+e.AR.x*k,l0+(e.AR.x+e.AR.w)*k];});
  dbar.style.marginLeft=(ed[0][0]-par.left)+'px';dbar.style.width=(ed[1][1]-ed[0][0])+'px';}catch(x){}}
const domOn=e=>{try{return !!(e.dom&&e.dom.f);}catch(x){return false;}};
const dmgOf=e=>{try{const b=e.tball&&e.tball();if(!b)return 0;return Math.max(0,(b.mx||b.hp)-(b.hp>0?b.hp:0));}catch(x){return 0;}};
setInterval(()=>{const a=C(0),b=C(1);if(!a||!b)return;if(!ready){ready=1;setSpeed();}
 for(let i=0;i<2;i++){const e=i?b:a,tt=e.ctl.time();if(tt<lastT[i]-.3){dmx=[0,0];}lastT[i]=tt;}   /* a restarted match resets the bar */
 for(let i=0;i<2;i++){const e=i?b:a;dmx[i]=Math.max(dmx[i],dmgOf(e));}
 fitBar();
 if(dbar){const tot=dmx[0]+dmx[1],r=tot>0?dmx[0]/tot*100:50;dbar.firstChild.style.width=r+'%';dbar.lastChild.style.width=(100-r)+'%';dbar.title='Damage: '+TM[0].n+' '+Math.round(dmx[0])+' / '+TM[1].n+' '+Math.round(dmx[1]);}
 if(fin)return;
 const dA0=domOn(a),dB0=domOn(b),nf=[dB0&&!dA0,dA0&&!dB0];
 for(let i=0;i<2;i++){if(nf[i]!==!!frz[i]){frz[i]=nf[i]?1:0;fr[i].parentNode.querySelector('.dfz').style.opacity=nf[i]?.62:0;}const e=i?b:a;e.ctl.setPaused(paused||!!frz[i]);}
 const dA=a.tdone,dB=b.tdone,tA=a.ctl.time(),tB=b.ctl.time();
 lab[0].textContent=TM[0].n.toUpperCase()+' TEAM  '+fmt(dA!=null?dA:tA);lab[1].textContent=TM[1].n.toUpperCase()+' TEAM  '+fmt(dB!=null?dB:tB);
 const aDone=dA!=null,bDone=dB!=null;
 if((aDone&&(bDone||tB>=dA))||(bDone&&(aDone||tA>=dB))){fin=1;all(e=>e.ctl.setPaused(true));
  let w=-1;if(aDone&&bDone)w=Math.abs(dA-dB)<1e-6?-1:dA<dB?0:1;else w=aDone?0:1;
  const r=$('dres');r.innerHTML='';const h=document.createElement('div');h.className='dwin';
  h.style.color=w<0?'#fff':TM[w].c;h.textContent=w<0?'DRAW':TM[w].n.toUpperCase()+' TEAM WINS';
  const s=document.createElement('div');s.className='dsub';s.textContent=TM[0].n+': '+fmt(dA)+'   '+TM[1].n+': '+fmt(dB);r.append(h,s);$('pause').textContent='Pause';
  for(let i=0;i<2;i++){const d=i?dB:dA;lab[i].textContent=TM[i].n.toUpperCase()+' TEAM  '+(d!=null&&(w<0||w===i||d<=(i?dA:dB)+1e-6)?fmt(d):'did not finish');}}
},100);
})();
