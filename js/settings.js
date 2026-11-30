const $=s=>document.querySelector(s);
const TABS=[['general','General','#2f6bff'],['display','Display','#22d82e'],['audio','Audio','#ffd84a'],['keys','Keybinds','#ff4d4d'],['access','Accessibility','#b46bff'],['log','Changelog','#9a9cab']];
let tab=location.hash==='#log'?'log':'audio';
const pct=k=>Math.round(Sfx.lv(k)*100);
function row(key,label,opt){opt=opt||{};
 const r=document.createElement('div');r.className='srow'+(opt.sub?' sub':'');
 const nm=document.createElement('span');nm.className='sn';nm.innerHTML=label+(opt.note?' <em>'+opt.note+'</em>':'');
 const sl=document.createElement('input');sl.type='range';sl.min=0;sl.max=100;sl.step=1;sl.setAttribute('aria-label',label+' volume');
 const out=document.createElement('b');out.className='sv';
 const mute=document.createElement('button');mute.textContent='Mute';mute.title='Silence this completely';
 const sys=document.createElement('button');sys.textContent='System';sys.title='Back to the default level (100%, not muted)';
 const refresh=()=>{const m=!!Sfx.cfg.mu[key];sl.value=pct(key);out.textContent=m?'MUTED':pct(key)+'%';mute.className=m?'on':'';r.classList.toggle('muted',m);};
 sl.oninput=()=>{Sfx.cfg.lv[key]=sl.value/100;Sfx.save();refresh();};
 mute.onclick=()=>{if(Sfx.cfg.mu[key])delete Sfx.cfg.mu[key];else Sfx.cfg.mu[key]=true;Sfx.save();refresh();};
 sys.onclick=()=>{delete Sfx.cfg.lv[key];delete Sfx.cfg.mu[key];Sfx.save();refresh();};
 r.append(nm,sl,out,mute,sys);
 if(opt.play){const p=document.createElement('button');p.textContent='Play';p.className='pl';p.title='Test this sound at its current level';p.onclick=()=>{Sfx.unlock();Sfx.fire(opt.play);};r.append(p);}
 else{const sp=document.createElement('span');r.append(sp);}
 refresh();return r;}
function audio(root){
 const note=document.createElement('p');note.className='note';note.textContent='Final level of a sound = Master x Sound effects x its category x the sound itself. Mute silences one slider, System puts it back to the default level. Play tests a sound at its current level.';root.append(note);
 const h=document.createElement('h2');h.textContent='Volume';root.append(h);
 root.append(row('master','Master'),row('music','Music',{note:'(no music in the game yet)'}),row('effects','Sound effects'));
 const sep=t=>{const d=document.createElement('div');d.className='sep';d.innerHTML='<span>'+t+'</span>';return d;};
 for(const c of Sfx.CATS.filter(c=>!c.char))root.append(row('cat:'+c.id,c.label,{sub:1}));
 root.append(sep('Characters'));
 for(const c of Sfx.CATS.filter(c=>c.char))root.append(row('cat:'+c.id,c.label,{sub:1}));
 const rs=document.createElement('div');rs.className='row';const b=document.createElement('button');b.textContent='Reset all audio';b.onclick=()=>{if(confirm('Put every audio level back to default?')){Sfx.cfg={lv:{},mu:{}};Sfx.save();render();}};rs.append(b);root.append(rs);
 const det=document.createElement('details');det.className='adv';const sm=document.createElement('summary');sm.textContent='Advanced';det.append(sm);
 const dn=document.createElement('p');dn.className='note';dn.textContent='Every sound effect in the game, with its own level.';det.append(dn);
 let sepDone=false;for(const c of [...Sfx.CATS.filter(c=>!c.char),...Sfx.CATS.filter(c=>c.char)]){if(c.char&&!sepDone){sepDone=true;det.append(sep('Characters'));}const hh=document.createElement('h3');hh.textContent=c.label;det.append(hh);
  for(const q of Sfx.SOUNDS)if(q.cat===c.id)det.append(row('snd:'+q.id,q.label,{play:q.id,note:q.note?'('+q.note+')':''}));}
 root.append(det);}
const LOG=[
 ['V12.2',['Gojo only uses Maximum Output: Blue, Maximum Output: Red and 200% Hollow Purple during his Unlimited Void (their unlock effect now plays when the domain starts).','Focus Mode: if the focused fighter dies inside a domain, focus moves to a fighter who is inside that domain.','Focus Mode: if the focused fighter is outside a domain expansion, focus switches to the fighter who started the domain, then returns to the original fighter afterwards if they are alive.','Roaring Knight: Halving Slash and Roar removed (they will be reimplemented in a later version), along with their stats.','Version is now V12.2.']],
 ['V12.1',['Sukuna attacks more slowly while the Malevolent Shrine is up: new Sukuna stat, attack cooldown multiplier (default 2x, editable on the Stats page).','Gojo: Maximum Output: Red now unlocks below 50% health, like Maximum Output: Blue and 200% Hollow Purple.','Crossbow: main28 plays when it shoots and main91 plays when a bolt hits (each has its own slider under Settings > Audio).','The Speed button is now a slider with six fixed stops: 0.25x, 0.5x, 1x, 2x, 4x and 8x.','The Longform arena is renamed Longform (small).','New Longform arena: the same rules as Longform (small), extended up and down into a plus sign, with no diamond block. Four health pickups spawn at each end of the plus (new Match stats: pickups per end and the pickup interval).','Version is now V12.1.']],
 ['V12',['Gojo and Sukuna heal instantly when their domain starts (new stat on each: fraction of max HP, default 25%).','Gojo and Sukuna cannot drop below 1 health while a domain is ready and not on cooldown; they can no longer die through any damage source until it is used.','Top bar: Stats and Moves buttons swapped (Setup, Stats, Moves).','Setup, Stats and Moves buttons each have a slightly different tint.','Clicking the version number opens the Changelog.','The version number is also shown in the top bar during a match.','One Punch Man and Mahoraga can no longer escape a domain with Shadow Emergence, Serious Side Hops or Side Hops: fighters hidden when the domain opens are caught, and their teleports are kept inside the domain.','Focus Mode shows the focused fighter\'s cooldown bar and damage at the bottom of the screen.']],
 ['V11',['Team mode: the inside of a cooldown bar is the fighter\'s own colour; only the border is team coloured.','Changelog: every change has a slightly transparent checkbox so you can tick off and log features as you check them (ticks are remembered in this browser).','Shot Wither skulls now explode on the first enemy they touch (swept collision) instead of flying through crowds to reach their target.','World-Cutting Slash and Box Splitter (and Halving-style cut seams) now extend past the arena edge but are drawn only inside it, so the width of the cut is no longer visible at the walls.','Domain limitation replaced by a Domain cooldown: new Match stats (shortform, and longform/boss arena). It starts when a domain ends; until it is over neither Gojo nor Sukuna can start a domain. Each fighter still gets one domain. The cooldown shows as a purple timer under the match clock at the bottom right of the arena.','Malevolent Shrine can no longer be dodged: Sans dies to it, and fighters hidden mid-dodge when it opens are pulled inside instead of escaping it.','Focus Mode: sounds get quieter the further they are from the focused fighter and go silent when far enough away.','Version is now V11.']],
 ['V9',['New ball: Crossbow. Fires a piercing bolt every second (configurable) with recoil; every hit adds damage to the next bolt; the crossbow itself does no damage and Swords parry off it.','Focus Mode hint: a cooldown bar lightens when you hover it (click to focus).','Knight and its sword leave an afterimage trail while moving.','Longform: cooldown bars sort by damage dealt when the match ends; more than 12 fighters makes the page scroll.','One Punch Man Serious Mode now heals him (editable, can exceed max HP) and reduces damage instead of making him invulnerable.','Version label under the settings gear; this Changelog tab.','Previews no longer kill the dummy or restart: the move repeats until you press Restart.','Moves page: grey pen renames a move, three-line handle drags to change the attack order.','Gojo: Maximum Output Blue and 200% Hollow Purple only below 50% health; new Maximum Output: Red; Hollow Purple is now a large fast orb; Red also explodes and bounces nearby enemies; Teleportation strikes from different positions; blue pulse when moves unlock (cyan for Sans after 5 attacks).','Stick and Reversal Red no longer cancel or restart enemy cooldowns.','Domains: shortform covers the whole arena, longform about half; empty domain shatters and the caster dies; only the first domain user gets one; time stops outside and resumes at the end; casters regenerate and take reduced damage instead of being invulnerable; Unlimited Void freezes enemies and their attacks and cuts Gojo\'s cooldowns; Malevolent Shrine is simple damage over time and counts as Cleave and Dismantle for Mahoraga; slower, eased time slow; new black hole and shrine looks.','Sukuna: crescent-shaped Dismantle and Cleave (longer, no extra red line), fading 4-layer Spiderweb, 1.5x Furnace, wider World-Cutting Slash with a space-tear look, Black Flash from different positions, stronger effects overall. Gojo and Sukuna lose their spikes, blindfold and markings.','Swords stop rotating while held by a domain.']],
 ['V8',['Added Gojo and Sukuna with all their attacks and Domain Expansion (black circle, time slow, hidden outside, themed inside, glass shatter).']],
 ['V7',['Mahoraga counter shows opponent attacks (e.g. Adapt 0/4); x2/x4/x8 work for every character; Stick launch cancels enemy attacks (removed in V9); striped Stats rows with category icons; ball icons and highlighted contents lists; Paste stats text; Super Sword spin gain stat; Knight orbit swords deal damage; Rotating Slash 4/6/8 blades; Knight damage reduction; Wither invulnerable during Birth Detonation; Gravity Pierce redone with bones from the wall; Focus Mode; damage dealt under each bar; rematch keeps random characters.']],
 ['V6',['New Knight and Sans sounds; fight buttons moved above the canvas.']],
 ['V5',['Settings page with the Audio tab; Sword and Super Sword previews and scaling sliders; arrows to step through previews; Sword/Duplicator hits only count for adaptation in a 1v1; Withers immune to the Wither effect.']],
 ['V4',['Smash sounds removed except main40 (parry) and main44 (sword hit); Wither sounds kept.']],
 ['V3',['Stick matched to the reference video; new Sword sprite; Wither and Smash sounds; Sword parry cooldown.']],
 ['V2',['First round: Gravity Pierce, audio unlock, Box Splitter, boss scaling, preview controls, Serious Mode, Mahoraga changes, Random multipliers, and the Stick character.']]];
function changelog(root){const p=document.createElement('p');p.className='note';p.textContent='Current version: '+VERSION+'. Tick a box to mark a change as checked.';root.append(p);
 let ck={};try{ck=JSON.parse(localStorage.getItem('ballfights.logck')||'{}')||{};}catch(e){}
 for(const [v,items] of LOG){const h=document.createElement('h3');h.textContent=v;root.append(h);const ul=document.createElement('ul');ul.className='log';
  items.forEach((t,i)=>{const key=v+':'+i,li=document.createElement('li'),lb=document.createElement('label'),cb=document.createElement('input');cb.type='checkbox';cb.className='lck';cb.checked=!!ck[key];
   cb.onchange=()=>{if(cb.checked)ck[key]=1;else delete ck[key];li.classList.toggle('done',cb.checked);try{localStorage.setItem('ballfights.logck',JSON.stringify(ck));}catch(e){}};
   li.classList.toggle('done',cb.checked);lb.append(cb,document.createTextNode(' '+t));li.append(lb);ul.append(li);});root.append(ul);}}
function render(){
 const tabs=$('#tabs');tabs.innerHTML='';
 for(const [id,name,col] of TABS){const b=document.createElement('button');b.textContent=name;b.className='tab'+(id===tab?' on':'');b.style.setProperty('--tc',col);b.onclick=()=>{tab=id;render();};tabs.append(b);}
 const col=TABS.find(t=>t[0]===tab)[2],body=$('#body'),pan=$('#panel');pan.style.setProperty('--tc',col);body.innerHTML='';
 if(tab==='audio')audio(body);
 else if(tab==='log')changelog(body);
 else{const p=document.createElement('p');p.className='note';p.textContent='Nothing here yet.';body.append(p);}
}
render();
