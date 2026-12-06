/* ===== BALL FIGHTS data. Every number the fights use lives in SECTIONS (edit it on the Stats page). =====
   Health and damage defaults are the shorts' values x5. To add a character: add a section with char:true,
   give it stats, then add its moves in js/attacks.js. */
const X=5;
const TEAMS=[{n:'Red',c:'#ff4d4d'},{n:'Yellow',c:'#ffd84a'},{n:'Green',c:'#22d82e'},{n:'Blue',c:'#2f6bff'}];
const FFA=['#ff4d4d','#ffd84a','#22d82e','#2f6bff','#ff9a2e','#4ac8ff','#9d6bff','#ffffff'];
const SPRITES={"punch":{"cw":48,"ch":40,"cols":8,"pv":[17,21],"d":[60,60,60,60,60,60,60,60,60,60,60]},"spark":{"cw":64,"ch":64,"cols":8,"pv":[32,32],"d":[80,80,80,80,80,80,80,80]},"ring":{"cw":120,"ch":52,"cols":8,"pv":[60,30],"d":[70,70,70,70,70,70,70,70,70,70,70,70,70,70,70,70]},"dust":{"cw":72,"ch":40,"cols":8,"pv":[36,33],"d":[70,70,70,70,70,70,70,70,70,70,70,70,70,70]},"rock":{"cw":64,"ch":56,"cols":8,"pv":[30,44],"d":[60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60]},"poof":{"cw":48,"ch":48,"cols":8,"pv":[24,28],"d":[70,70,70,70,70,70,70,70,70,70,70,70,70]},"slam":{"cw":128,"ch":64,"cols":8,"pv":[64,44],"d":[70,70,70,70,70,70,70,70,70,70,70,70,70,70,70,70,70,70,70]}};
/* [key, label, default, unit] */
const SECTIONS=[
 {id:'match',title:'Match',stats:[['clip','Clip length (shortform)',120,'seconds'],['clipL','Clip length (both Longform arenas)',1200,'seconds'],['clipB','Clip length (boss arena)',1200,'seconds'],['domCd','Domain cooldown (shortform): after a domain ends, Gojo and Sukuna cannot start one',1,'seconds'],['domCdL','Domain cooldown (longform and boss arena)',5,'seconds'],['seed','Random seed',784901230,'number'],
  ['pk','Health pickup (both Longform arenas)',100,'HP'],['pkInt','Health pickup interval (Longform small; first one at the same time)',20,'seconds'],['pkP','Health pickups per end of the plus (Longform)',1,'count'],['pkPInt','Health pickup interval (Longform; first ones at the same time)',30,'seconds'],['pkB','Health packs (boss arena, one per corner)',100,'HP'],['pkBInt','Health pack interval (boss arena)',15,'seconds'],['bk','Boss attack and effect scale (Boss arena)',4,'multiplier'],['bossParty','Party health multiplier (Boss arena)',5,'multiplier']]},
 {id:'wither',title:'Wither',char:true,name:'Wither',fill:'#24252b',line:'#7a7d8a',text:'#fff',stats:[
  ['hp','Health',100*X,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],
  ['bdDmg','Birth Detonation',10*X,'damage'],['bdR','Birth Detonation blast (radius)',330,'radius px'],
  ['skDmg','Skull Fire: damage (each)',5*X,'damage'],['skN','Skull Fire: skulls per barrage',3,'count'],['skWin','Skull Fire: launch window',1.5,'seconds'],['skR','Skull Fire: blast (radius)',70,'radius px'],['skTurn','Skull Fire: homing turn rate',1.1,'radians/s'],
  ['sbV','Skull Barrage: volleys',3,'count'],['sbN','Skull Barrage: skulls per volley',2,'count'],['sbAng','Skull Barrage: divergence angle',90,'degrees'],['sbDmg','Skull Barrage: damage (each)',5*X,'damage'],['sbTurn','Skull Barrage: homing turn rate',2.2,'radians/s'],
  ['chDmg','Charged Blue Skull',12*X,'damage'],['chN','Charged Blue Skulls fired',1,'count'],['chR','Charged Blue Skull blast (radius)',125,'radius px'],['chTurn','Charged Blue Skull homing turn rate',.7,'radians/s'],
  ['arFrac','Wither Armor activates below',.5,'fraction'],['arMul','Wither Armor damage taken',.5,'multiplier'],
  ['dsDmg','Dashing Charge',8*X,'damage'],['dsN','Dashing Charges per use',2,'count'],
  ['smDmg','Skeleton Summon blast',8*X,'damage'],['smN','Wither Skeletons summoned',4,'count'],['smR','Skeleton Summon blast (radius)',115,'radius px'],
  ['ddDmg','Death Detonation',10*X,'damage'],['ddR','Death Detonation blast (radius)',330,'radius px'],['ddT','Death Detonation charge time',3,'seconds'],
  ['gap','Time between attacks',4,'seconds']]},
 {id:'pfx',title:'Poison effect',stats:[['tick','Poison tick',1,'damage'],['int','Tick interval',.66,'seconds'],['dur','Duration after a hit',100,'seconds'],['minions','Tick duplicates and minions',1,'0 or 1']]},
 {id:'wfx',title:'Wither effect',stats:[['tick','Decay tick',1*X,'damage'],['int','Tick interval',.66,'seconds'],['dur','Duration after a hit',7,'seconds'],['minions','Tick duplicates and minions',1,'0 or 1']]},
 {id:'skel',title:'Wither Skeleton',stats:[['hp','Health (each)',10*X,'HP'],['ifr','Immunity frames after a hit',.3,'seconds'],['sword','Stone sword',4*X,'damage'],['cd','Sword cooldown',1,'seconds']]},
 {id:'mutant',title:'Mutant',char:true,name:'Mutant',fill:'#26c538',line:'#319a42',text:'#000',rndBl:1,stats:[
  ['hp','Health',670,'HP'],['ifr','Immunity frames after a hit',.1,'seconds'],['contact','Contact damage (original; clones scale with their damage multiplier)',2*X,'damage'],
  ['per','Mutants made per split',1,'count'],['int','Division interval',7,'seconds'],['cap','Swarm cap',128,'clones'],
  ['hpMin','Clone health: minimum (multiplier of its parent)',.5,'multiplier'],['hpMax','Clone health: maximum (multiplier of its parent)',1.7,'multiplier'],
  ['dmgMin','Clone damage: minimum (multiplier of its parent)',.5,'multiplier'],['dmgMax','Clone damage: maximum (multiplier of its parent)',2,'multiplier'],
  ['szMin','Clone size: minimum (multiplier of its parent)',.7,'multiplier'],['szMax','Clone size: maximum (multiplier of its parent)',1.3,'multiplier'],
  ['pLeech','Chance a clone is a Leech',0.01,'fraction'],['pRegen','Chance a clone is a Regen',0.01,'fraction'],['pPoison','Chance a clone is a Poison',0.01,'fraction'],
  ['leech','Leech: share of damage dealt that heals the clone',.5,'fraction'],['regen','Regen: health restored per second',2,'HP/s']]},
 {id:'dup',title:'Duplicator',char:true,name:'Duplicator',fill:'#ff00ff',line:'#000000',text:'#000',stats:[
  ['hp','Health',100*X,'HP'],['ifr','Immunity frames after a hit',.1,'seconds'],['contact','Contact damage',10,'damage'],
  ['per','Duplicates made per split',1,'count'],['int','Duplication interval',4.5,'seconds'],['cap','Swarm cap',128,'clones']]},
 {id:'knight',title:'Roaring Knight',char:true,name:'Roaring Knight',fill:'#000000',line:'#ffffff',text:'#fff',stats:[
  ['hp','Health',100*X,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['dr','Innate damage reduction',40,'%'],
  ['starN','Star Storm: stars fired',10,'count'],['starNL','Star Storm: stars fired (longform)',25,'count'],['starVL','Star Storm: speed multiplier (longform)',1.8,'multiplier'],['starDmg','Star Storm: star contact damage',15,'damage'],['fragN','Star Storm: fragments per star',6,'count'],['fragDmg','Star Storm: fragment damage',5,'damage'],
  ['starSwN','Star Storm: stars that also shoot a sword',0,'count'],['starSwDmg','Star Storm: shot sword damage',0,'damage'],
  ['swN','Orbiting Swords: swords',6,'count'],['swDmg','Orbiting Swords: damage each',20,'damage'],['trN','Tracking Swords: swords',12,'count'],['trDmg','Tracking Swords: damage each',4*X,'damage'],['trInt','Tracking Swords: launch interval',0.4,'seconds'],
  ['rsN','Rotating Slash: slashes',3,'count'],['rsBl','Rotating Slash: blades in the first slash',2,'count'],['rsDmg','Rotating Slash: damage per slash',6*X,'damage'],
  ['tnN','Sword Tunnel: swords per row',19,'count'],['tnDmg','Sword Tunnel: sword contact damage',2*X,'damage'],['tnVol','Sword Tunnel: circle volley damage per sword',8*X,'damage'],['tnV','Sword Tunnel: sword speed (shortform)',640,'px/s'],['tnVL','Sword Tunnel: sword speed (longform)',1800,'px/s'],['tnVS','Sword Tunnel: circle volley speed (shortform)',3500,'px/s'],['tnVSL','Sword Tunnel: circle volley speed (longform)',8000,'px/s'],
  ['bxN','Box Splitter: cuts',4,'count'],['bxDmg','Box Splitter: cut damage',10*X,'damage'],['bxPN','Box Splitter: projectiles per side',8,'count'],['bxPNL','Box Splitter: projectiles per side (longform)',20,'count'],['bxPDmg','Box Splitter: projectile damage',10,'damage'],
  ['gap','Time between attacks',5,'seconds']]},
 {id:'mah',title:'Mahoraga',char:true,name:'Mahoraga',fill:'#cfcfcf',line:'#777777',text:'#fff',stats:[
  ['hp','Health',100*X,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['sz','Size (compared to a normal ball)',1,'multiplier'],
  ['adAtk','Attacks every other fighter must make before he adapts (shortform)',4,'count'],['adAtkL','Attacks every other fighter must make before he adapts (longform)',4,'count'],['nreg','Base regeneration once adapted (shortform)',5,'HP/s'],['nregL','Base regeneration once adapted (longform)',5,'HP/s'],['regen','Regeneration after taking an adapted attack (heals the damage back)',150,'HP/s'],['dr','Damage reduction (overall, always on)',15,'%'],['adSwHit','Hits from Sword or Super Sword before he adapts',5,'count'],['adDupHit','Hits from Duplicator before he adapts',10,'count'],
  ['swDmg','Sword of Extermination',4*X,'damage'],['swN','Sword of Extermination: slashes per use',3,'count'],['spDmg','Sword of Extermination: splash damage',2*X,'damage'],['spR','Sword of Extermination: splash radius (radius)',70,'radius px'],
  ['rsDmg','Seismic Rush',6*X,'damage'],['rsN','Seismic Rush: rushes per use',2,'count'],['rsR','Seismic Rush: radius (radius)',100,'radius px'],
  ['esDmg','Energy-Transmuted Slash',4*X,'damage'],['esN','Energy-Transmuted Slash: slashes per use',3,'count'],['esAng','Energy-Transmuted Slash: cone angle',60,'degrees'],['esLen','Energy-Transmuted Slash: reach',1100,'px'],
  ['shDmg','Shadow Emergence',4*X,'damage'],['shN','Shadow Emergence: ambushes per use',4,'count'],
  ['adSw','Adapted Sword of Extermination',50,'damage'],['adSwR','Adapted Sword: radius (radius)',150,'radius px'],
  ['adRs','Adapted Seismic Rush',70,'damage'],['adRsR','Adapted Rush: radius (radius)',240,'radius px'],['adGap','Adapted attack interval',1,'seconds'],
  ['gap','Time between attacks before adapting',5,'seconds']]},
 {id:'sans',title:'Sans',char:true,name:'Sans',fill:'#ffffff',line:'#777777',text:'#000',stats:[
  ['hp','Health',1,'HP'],['dodges','Dodges',30,'dodges'],['dgIfr','Immunity frames after each dash',0.25,'seconds'],
  ['bbN','Bone Barrage: waves',8,'count'],['bbDmg','Bone Barrage: damage per wave hit',3*X,'damage'],
  ['gbN','Gaster Blaster: beams',3,'count'],['gbDmg','Gaster Blaster: damage per beam',7*X,'damage'],
  ['gsN','Gravity Slam: slams',4,'count'],['gsDmg','Gravity Slam: damage per slam',5*X,'damage'],
  ['krTick','KARMA Drain: damage per tick',1,'damage'],['krInt','KARMA Drain: tick interval',1,'seconds'],['krDur','KARMA Drain: duration after a hit',10,'seconds'],['krStack','KARMA Drain: tick speed-up per extra stack',0.7,'multiplier'],['krMax','KARMA Drain: max stacks',10,'count'],
  ['bwN','Bone Wall: waves',8,'count'],['bwDmg','Bone Wall: damage per wave hit',3*X,'damage'],
  ['bcN','Blaster Circle: blasters',30,'count'],['bcDmg','Blaster Circle: damage per beam',1*X,'damage'],['bcCh','Blaster Circle: charge time',.9,'seconds'],
  ['gpN','Gravity Pierce: slams',3,'count'],['gpDmg','Gravity Pierce: damage per slam',50,'damage'],['gpTrap','Gravity Pierce: trap time',1,'seconds'],
  ['gap','Time between attacks',4,'seconds']]},
 {id:'opm',title:'One Punch Man',char:true,name:'One Punch Man',fill:'#f2c933',line:'#6b5a14',text:'#fff',stats:[
  ['hp','Health',100*X,'HP'],['ifr','Immunity frames after a hit',0,'seconds'],['lsHeal','Serious Mode: health restored on entering it (fraction of max HP, can be above 1)',0.2,'fraction'],['lsDR','Serious Mode: damage reduction',80,'%'],
  ['npN','Consecutive Normal Punches: punches',5,'count'],['npDmg','Consecutive Normal Punches: damage each',3*X,'damage'],
  ['npuDmg','Normal Punch',20*X,'damage'],['npuCh','Normal Punch: charge time',.3,'seconds'],
  ['hpN','Normal Side Jumps: punches',5,'count'],['hpDmg','Normal Side Jumps: damage each',3*X,'damage'],
  ['omN','Normal Volley: strikes',8,'count'],['omDmg','Normal Volley: damage each',3*X,'damage'],
  ['tfN','Serious Table Flip: debris volleys',5,'count'],['tfD','Serious Table Flip: debris per volley',4,'count'],['tfDmg','Serious Table Flip: damage per debris',3*X,'damage'],
  ['shN','Serious Side Hops: afterimages',36,'count'],['shDur','Serious Side Hops: duration',4,'seconds'],['shRate','Serious Side Hops: punches per second',6,'count'],['shRot','Serious Side Hops: afterimage rotation speed',14,'radians/s'],['shDmg','Serious Side Hops: punch damage',3*X,'damage'],
  ['omxN','Omni Serious Punch: afterimages',8,'count'],['omxDmg','Omni Serious Punch',400,'damage'],['omxSlow','Omni Serious Punch: time slow',.25,'multiplier'],
  ['spDmg','Serious Punch',70*X,'damage'],['spCh','Serious Punch: charge time',.66,'seconds'],
  ['gap','Time between attacks',4,'seconds']]},
 {id:'sword',title:'Sword',char:true,name:'Sword',fill:'#ff6666',line:'#000000',text:'#000',stats:[
  ['hp','Health',500,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['dmg0','First hit damage',1*X,'damage'],['dmgInc','Damage added after every hit',1*X,'damage'],
  ['spin','Spin speed',5,'radians/s'],['len','Sword length',100,'px'],['mv','Move speed',240,'px/s'],['turn','Homing turn rate',1.4,'radians/s'],['pcd','Parry cooldown (no new parry for this long)',1,'seconds']]},
 {id:'ssword',title:'Super Sword',char:true,name:'Super Sword',fill:'#ffffff',line:'#e0202a',text:'#000',rndBl:1,stats:[
  ['hp','Health',1000,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['dmg0','First hit damage',1*X,'damage'],['dmgInc','Damage added after every hit',1*X,'damage'],
  ['spin','Base spin speed (scales with damage)',5,'radians/s'],['maxSpin','Max spin speed',30,'radians/s'],['spinGain','Spin speed gained per hit',0.5,'radians/s'],['tint','Hits for the sword to turn fully red',20,'count'],['len','Sword length',100,'px'],['mv','Move speed',240,'px/s'],['turn','Homing turn rate',1.4,'radians/s'],['pcd','Parry cooldown (no new parry for this long)',0.2,'seconds']]},
 {id:'xbow',title:'Crossbow',char:true,name:'Crossbow',fill:'#74a02c',line:'#000000',text:'#000',stats:[
  ['hp','Health',500,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['dmg0','First bolt damage',3,'damage'],['dmgInc','Damage added to the next bolt after every hit',3,'damage'],
  ['rate','Time between bolts',1,'seconds'],['recoil','Recoil: kick-back speed per shot',200,'px/s'],['boltV','Bolt speed',500,'px/s'],['aimTurn','Aiming turn rate',9,'radians/s'],['len','Crossbow size',80,'px'],['mv','Move speed',240,'px/s'],['turn','Homing turn rate',1.4,'radians/s']]},
 {id:'stick',title:'Stick',char:true,name:'Stick',fill:'#8a5cc7',line:'#2a1545',text:'#fff',stats:[
  ['hp','Health',100*X,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['dmg','Stick hit damage (the sweep itself)',4*X,'damage'],['wallDmg','Damage on every wall hit while flying',10,'damage'],['chg','Charge time',2,'seconds'],['sw','Swing time',.3,'seconds'],
  ['crawl','Creep speed toward the target while charging',330,'px/s'],['kbV','Knockback speed',1800,'px/s'],['bnc0','Bounces on the first hit',1,'count'],['bncInc','Extra bounces added by every further hit',1,'count'],['kbMax','Max bounces one launch can last',100,'count'],['len','Stick length',100,'px'],['gap','Time between attacks',4,'seconds']]},
 {id:'grimm',title:'Grimm',char:true,name:'Grimm',fill:'#2a2d33',line:'#e85a5c',text:'#fff',stats:[
  ['hp','Health',120*X,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],
  ['batN','Fire Bats: bats in the wave',4,'count'],['batInt','Fire Bats: time between bats',.35,'seconds'],['batDmg','Fire Bats: damage each',5*X,'damage'],['batSp','Fire Bats: bat speed',700,'px/s'],['batGap','Fire Bats: height difference between alternating rows',90,'px'],
  ['dvTel','Dive Dash: warning time',.6,'seconds'],['dvSp','Dive Dash: dash speed',1700,'px/s'],['dvDmg','Dive Dash: damage',7*X,'damage'],['dvTrDmg','Dive Dash: flame trail damage per tick',1*X,'damage'],['dvTrLife','Dive Dash: flame trail lifetime',1.2,'seconds'],['dvAng','Dive Dash: angle between the two dashes',45,'degrees'],['dvLen','Dive Dash: maximum length of each dash',650,'px'],
  ['spW','Cloak Spikes: spike width',46,'px'],['spGap','Cloak Spikes: gap between spikes',120,'px'],['spWaves','Cloak Spikes: waves',2,'count'],['spTel','Cloak Spikes: warning time',1,'seconds'],['spDmg','Cloak Spikes: damage',6*X,'damage'],['spContact','Cloak Spikes: contact damage while the spikes are out (per tick)',2*X,'damage'],
  ['upDmg','Dash Uppercut: claw slash damage',7*X,'damage'],['upDmg2','Dash Uppercut: uppercut damage',6*X,'damage'],['upRain','Dash Uppercut: fireballs raining down afterwards',0,'count'],['upRainDmg','Dash Uppercut: fireball damage',3*X,'damage'],
  ['flN','Flame Pillars: pillars',4,'count'],['flInt','Flame Pillars: time between pillars',.6,'seconds'],['flR','Flame Pillars: pillar radius',60,'radius px'],['flDmg','Flame Pillars: eruption damage',7*X,'damage'],['flLinger','Flame Pillars: how long the fire lingers',1,'seconds'],['flTick','Flame Pillars: lingering damage per tick',1.5*X,'damage'],
  ['pfRings','Pufferfish Bullet Hell: rings',7,'count'],['pfN','Pufferfish Bullet Hell: fireballs per ring',18,'count'],['pfInt','Pufferfish Bullet Hell: time between rings',.55,'seconds'],['pfDmg','Pufferfish Bullet Hell: damage each',3.5*X,'damage'],['pfSp','Pufferfish Bullet Hell: fireball speed',300,'px/s'],['pfDR','Pufferfish Bullet Hell: damage reduction while puffed up',40,'%'],['pfCurve','Pufferfish Bullet Hell: fireball curve (each ring curves the opposite way; 0 = straight)',0,'rad/s'],
  ['tpN','Scarlet Teleportation: strikes',5,'count'],['tpInt','Scarlet Teleportation: time per strike',.95,'seconds'],['tpMelee','Scarlet Teleportation: claw damage',6*X,'damage'],['tpFire','Scarlet Teleportation: fireball damage',3*X,'damage'],
  ['gcN','Grimmchild Swarm: Grimmkin summoned',4,'count'],['gcDur','Grimmchild Swarm: how long they stay',6,'seconds'],['gcInt','Grimmchild Swarm: time between bursts',1.2,'seconds'],['gcBurst','Grimmchild Swarm: fireballs per burst',3,'count'],['gcDmg','Grimmchild Swarm: fireball damage',2.5*X,'damage'],
  ['gap','Time between attacks',3.5,'seconds']],rndBl:0},
 {id:'gojo',title:'Satoru Gojo',char:true,name:'Gojo',fill:'#cfe9ff',line:'#2a5bff',text:'#000',stats:[
  ['hp','Health',80*X,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],
  ['infMax','Infinity Barrier: damage it can absorb',12*X,'damage'],['infRegen','Infinity Barrier: recharge',8,'HP/s'],['infBreak','Infinity Barrier: down time once broken',5,'seconds'],['infR','Infinity Barrier: radius beyond his body',26,'px'],
  ['blDur','Blue: duration',2,'seconds'],['blR','Blue: pull range',300,'radius px'],['blPull','Blue: pull speed',320,'px/s'],['blOrb','Blue: core size',46,'radius px'],['blDmg','Blue: damage per tick',3,'damage'],['blTick','Blue: tick interval',.25,'seconds'],
  ['bmDur','Maximum Output Blue: duration',4.5,'seconds'],['bmSp','Maximum Output Blue: roving speed',210,'px/s'],['bmOrb','Maximum Output Blue: core size',80,'radius px'],['bmR','Maximum Output Blue: pull range',420,'radius px'],['bmPull','Maximum Output Blue: pull speed',420,'px/s'],['bmDmg','Maximum Output Blue: damage per tick',6,'damage'],
  ['rdDmg','Red: damage',25,'damage'],['rdSp','Red: orb speed',1100,'px/s'],['rdWalls','Red: walls the target is blasted through',3,'count'],['rdWd','Red: damage on every wall hit',2*X,'damage'],['rdExpR','Red: explosion radius (bounces nearby enemies)',170,'radius px'],['rdExpWd','Red: explosion wall-hit damage (much lower)',2,'damage'],
  ['pCh','Hollow Purple: charge time',1,'seconds'],['pDmg','Hollow Purple: damage',150,'damage'],['pSp','Hollow Purple: orb speed',1400,'px/s'],['pOrb','Hollow Purple: orb size',70,'radius px'],
  ['p2Ch','200% Hollow Purple: chant time',2.2,'seconds'],['p2Dmg','200% Hollow Purple: damage',300,'damage'],['p2W','200% Hollow Purple: width',190,'radius px'],
  ['mrCh','Maximum Output Red: charge time',.8,'seconds'],['mrDmg','Maximum Output Red: damage',100,'damage'],['mrW','Maximum Output Red: beam width',18,'radius px'],
  ['tpN','Teleportation: combo strikes',5,'count'],['tpDmg','Teleportation: damage per strike',2*X,'damage'],['tpInt','Teleportation: time between strikes',.22,'seconds'],
  ['domThr','Unlimited Void: activates below (fraction of max HP)',0.2,'fraction'],['domHeal','Unlimited Void: instant heal when it starts (fraction of max HP)',.25,'fraction'],['domR','Unlimited Void: domain radius (longform; shortform covers the whole arena)',600,'radius px'],['domDur','Unlimited Void: duration',10,'seconds'],['domExp','Unlimited Void: expansion time (game time)',0.3,'seconds'],['domSlow','Unlimited Void: time scale while expanding',.5,'multiplier'],['domRegen','Unlimited Void: health regenerated per second (fraction of max HP)',0.005,'fraction'],['domDR','Unlimited Void: damage reduction while it is up',50,'%'],['domCd','Unlimited Void: attack cooldown multiplier for Gojo',.15,'multiplier'],
  ['gap','Time between attacks',4,'seconds']]},
 {id:'sukuna',title:'Ryomen Sukuna',char:true,name:'Sukuna',fill:'#ff8fa3',line:'#4a0a14',text:'#000',stats:[
  ['hp','Health',100*X,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],
  ['dsN','Dismantle: slashing waves',7,'count'],['dsDmg','Dismantle: damage each',2.5*X,'damage'],['dsSp','Dismantle: wave speed',1300,'px/s'],
  ['clN','Cleave: slashes',6,'count'],['clDmg','Cleave: base damage per slash',2*X,'damage'],['clPct','Cleave: extra damage (fraction of the target\'s max HP)',.02,'fraction'],
  ['swDmg','Spiderweb Cleave: damage',8*X,'damage'],['swR','Spiderweb Cleave: web radius',380,'radius px'],['swL','Spiderweb Cleave: radial lines',12,'count'],['swW','Spiderweb Cleave: line thickness',14,'radius px'],
  ['dfCh','Divine Flame: draw time',.9,'seconds'],['dfDmg','Divine Flame: damage',100,'damage'],['dfR','Divine Flame: pillar radius',250,'radius px'],['dfSp','Divine Flame: arrow speed',1200,'px/s'],['dfBurn','Divine Flame: burn damage per tick',X,'damage'],['dfBurnT','Divine Flame: burn duration',2,'seconds'],
  ['wcCh','World-Cutting Slash: charge time',.9,'seconds'],['wcDmg','World-Cutting Slash: damage',150,'damage'],['wcW','World-Cutting Slash: width',40,'radius px'],
  ['bfN','Black Flash: strikes',3,'count'],['bfDmg','Black Flash: first strike damage',3*X,'damage'],['bfMul','Black Flash: damage multiplier per strike',1.8,'multiplier'],
  ['ltN','Kamutoke Lightning: bolts',7,'count'],['ltDmg','Kamutoke Lightning: damage per bolt',5*X,'damage'],['ltR','Kamutoke Lightning: blast radius',70,'radius px'],['ltWarn','Kamutoke Lightning: warning time',.6,'seconds'],
  ['domThr','Malevolent Shrine: activates below (fraction of max HP)',0.16,'fraction'],['domHeal','Malevolent Shrine: instant heal when it starts (fraction of max HP)',.25,'fraction'],['domR','Malevolent Shrine: domain radius (longform; shortform covers the whole arena)',600,'radius px'],['domDur','Malevolent Shrine: duration',10,'seconds'],['domExp','Malevolent Shrine: expansion time (game time)',0.3,'seconds'],['domSlow','Malevolent Shrine: time scale while expanding',.5,'multiplier'],['domRegen','Malevolent Shrine: health regenerated per second (fraction of max HP)',0.01,'fraction'],['domDR','Malevolent Shrine: damage reduction while it is up',10,'%'],['domDps','Malevolent Shrine: damage over time inside the domain (per second)',50,'damage'],['domCd','Malevolent Shrine: attack cooldown multiplier for Sukuna while it is up',1.75,'multiplier'],
  ['gap','Time between attacks',4,'seconds']]},
 {id:'dummy',title:'Training Dummy',hidden:true,name:'Dummy',fill:'#E4D96F',line:'#444444',text:'#000',stats:[['hp','Health',500,'HP'],['ifr','Immunity frames',0,'seconds']]}];
{const k=SECTIONS.find(s=>s.id==='knight'),z=JSON.parse(JSON.stringify(k));   /* Kaizo Knight: a stronger Roaring Knight with its own copy of every Knight stat */
 z.id='kaizo';z.title=z.name='Kaizo Knight';z.fill='#ffffff';z.line='#85a2fd';z.text='#000';z.rndBl=1;z.stats.find(a=>a[0]==='gap')[2]=3.5;
 const KZV={"starN": 8.0, "starNL": 20.0, "starDmg": 20.0, "fragDmg": 10.0, "swN": 4.0, "swDmg": 10.0, "trN": 14.0, "trInt": 0.2, "rsBl": 4.0, "bxN": 2.0, "bxPDmg": 20.0, "gap": 3.5, "rndBl": 1.0};for(const a of z.stats)if(a[0] in KZV)a[2]=KZV[a[0]];   /* Kaizo keeps his own base values */
 z.stats.push(['dmul','Damage multiplier (applies to everything he deals)',1.5,'multiplier'],
  ['blkAfter','Block: hits taken normally before the block comes up',4,'count'],['blkN','Block: hits absorbed at high damage reduction (0 turns the block off)',3,'count'],['blkDR','Block: damage reduction while blocking',90,'%'],
  ['domExp','Starfall: expansion time (game time)',.3,'seconds'],['domSlow','Starfall: time scale while expanding',.5,'multiplier'],['domR','Starfall: domain radius (longform; shortform covers the whole arena)',600,'radius px'],['dsEnd','Starfall: how long the domain lasts after the final slash',1,'seconds'],
  ['dsAbsR','Starfall: stars absorbed per second (Star Storm stars on the field are used first, the rest are topped up)',6,'stars/s'],['dsAbs','Starfall: absorption duration',5,'seconds'],['dsPause','Starfall: pause before the roar',.5,'seconds'],['dsRelR','Starfall: stars released per second',6,'stars/s'],['dsRel','Starfall: star release duration',5,'seconds'],
  ['dsStarDmg','Starfall: star contact damage (absorbed and released stars)',20,'damage'],['dsGrav','Starfall: time the stars drift back before exploding',1,'seconds'],['dsFragN','Starfall: fragments per star',6,'count'],['dsFragDmg','Starfall: fragment damage',5,'damage'],['dsFragV','Starfall: fragment speed',260,'px/s'],
  ['dsMark','Starfall: time the final slash is marked before it lands',1.6,'seconds'],['dsW','Starfall: final slash width',40,'px'],['dsDmg','Starfall: final slash damage',300,'damage']);
 SECTIONS.splice(SECTIONS.indexOf(k)+1,0,z);}
 {const k=SECTIONS.find(s=>s.id==='grimm'),z=JSON.parse(JSON.stringify(k));   /* Nightmare Grimm: a stronger Grimm with its own copy of every Grimm stat */
 z.id='ngrimm';z.title=z.name='Nightmare Grimm';z.fill='#7b1231';z.line='#e85a5c';z.rndBl=1;
 const set=(key,v)=>{z.stats.find(a=>a[0]===key)[2]=v;};set('hp',185*X);set('gap',2);set('upRain',10);set('pfCurve',1);set('pfDR',60);
 z.stats.splice(z.stats.findIndex(a=>a[0]==='gap'),0,['dmul','Damage multiplier (applies to everything he deals)',2.5,'multiplier'],
  ['rzR','Raze: pillar radius (gaps between pillars are the same size)',60,'radius px'],['rzInt','Raze: time between columns',.3,'seconds'],['rzTel','Raze: warning time',.8,'seconds'],['rzDmg','Raze: eruption damage',6*X,'damage'],['rzLinger','Raze: how long the fire lingers',1,'seconds'],['rzTick','Raze: lingering damage per tick',1.5*X,'damage']);
 SECTIONS.splice(SECTIONS.indexOf(k)+1,0,z);}

const PVON=1;
/* ===== Hollow Knight / Pure Vessel ===== */
{const hk={id:'hk',title:'Hollow Knight',char:true,name:'Hollow Knight',fill:'#2b332e',line:'#e37d40',text:'#fff',stats:[
  ['hp','Health',80*X,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['roar','Roar duration after the chains break (frozen)',1.6,'seconds'],
  ['tsN','Triple Slash: slashes',3,'count'],['tsTel','Triple Slash: warning time per slash',.3,'seconds'],['tsGap','Triple Slash: pause between slashes',.12,'seconds'],['tsR','Triple Slash: reach',210,'px'],['tsAng','Triple Slash: arc width',120,'degrees'],['tsDmg','Triple Slash: damage per slash',48,'damage'],['tsStep','Triple Slash: lunge distance per slash',110,'px'],['tsPush','Triple Slash: knockback speed',1100,'px/s'],
  ['ldTel','Lunge Dash: warning time',.7,'seconds'],['ldSp','Lunge Dash: speed',2200,'px/s'],['ldDmg','Lunge Dash: damage',84,'damage'],['ldW','Lunge Dash: width',80,'px'],
  ['pyDur','Parry & Counter: guard duration',1.6,'seconds'],['pyDmg','Parry & Counter: counter damage',96,'damage'],['pyL','Parry & Counter: counter reach',1100,'px'],['pyW','Parry & Counter: counter width',90,'px'],
  ['plTel','Pillar Slam: warning time',.7,'seconds'],['plSR','Pillar Slam: slam radius',110,'radius px'],['plSDmg','Pillar Slam: slam damage',72,'damage'],['plW','Flame Geysers: pillar width',70,'px'],['plGap','Flame Geysers: gap between pillars',55,'px'],['plDmg','Flame Geysers: damage',84,'damage'],['plWaves','Flame Geysers: waves (each wave shifts the gaps)',1,'count'],
  ['spN','Infection Spit: blobs',16,'count'],['spInt','Infection Spit: time between blobs',.07,'seconds'],['spDmg','Infection Spit: damage',48,'damage'],['spR','Infection Spit: splash radius',48,'radius px'],['spW','Infection Spit: spread over the arena',.55,'fraction'],['spFlight','Infection Spit: flight time',.9,'seconds'],
  ['vlN','Infection Shot Volley: streams',4,'count'],['vlPer','Infection Shot Volley: orbs per stream',6,'count'],['vlInt','Infection Shot Volley: time between orbs',.08,'seconds'],['vlGapT','Infection Shot Volley: pause between streams',.3,'seconds'],['vlAng','Infection Shot Volley: alternating angle',22,'degrees'],['vlSp','Infection Shot Volley: orb speed',640,'px/s'],['vlDmg','Infection Shot Volley: damage',36,'damage'],
  ['bsN','Bouncing Slam: slams',4,'count'],['bsInt','Bouncing Slam: time between slams',.8,'seconds'],['bsDmg','Bouncing Slam: slam damage',72,'damage'],['bsR','Bouncing Slam: slam radius',105,'radius px'],['bsGlobs','Bouncing Slam: globs per slam',5,'count'],['bsGDmg','Bouncing Slam: glob damage',36,'damage'],['bsGSp','Bouncing Slam: glob speed',420,'px/s'],['bsLife','Bouncing Slam: glob lifetime',2.4,'seconds'],
  ['gap','Time between attacks',2.5,'seconds']]};
 const ar={id:'anchor',title:'Chain Anchor',stats:[['hp','Health (each)',8*X,'HP'],['ifr','Immunity frames after a hit',.2,'seconds'],['decay','Natural health decay while the chains hold',1,'HP/s']]};
 const k=SECTIONS.find(s=>s.id==='ngrimm'),i=SECTIONS.indexOf(k)+1;SECTIONS.splice(i,0,hk,ar);
 const z=JSON.parse(JSON.stringify(hk)),set=(key,v)=>{z.stats.find(a=>a[0]===key)[2]=v;};
 z.id='pv';z.title=z.name='Pure Vessel';z.fill='#8d929a';z.line='#f8f9fa';z.text='#fff';z.rndBl=1;
 z.stats=z.stats.filter(a=>!/^(sp|vl|bs)[A-Z]/.test(a[0])&&a[0]!=='roar');
 set('hp',160*X);set('gap',1.5);set('tsR',420);set('tsAng',100);set('tsTel',.2);set('tsGap',.06);set('tsStep',170);set('tsDmg',4*X);set('ldTel',.25);set('ldSp',4200);set('ldW',90);set('pyDur',1.2);set('pyW',150);set('pyDmg',8*X);set('plDmg',6*X);set('plWaves',2);set('plW',62);set('plGap',48);
 z.stats.splice(z.stats.findIndex(a=>a[0]==='gap'),0,['dmul','Damage multiplier (applies to everything it deals)',3.1,'multiplier'],
  ['sdFans','Soul Daggers: fans',3,'count'],['sdN','Soul Daggers: daggers per fan',9,'count'],['sdInt','Soul Daggers: time between daggers',.035,'seconds'],['sdAng','Soul Daggers: fan width',55,'degrees'],['sdSp','Soul Daggers: speed',950,'px/s'],['sdDmg','Soul Daggers: damage',3*X,'damage'],['sdPause','Soul Daggers: pause between fans',.35,'seconds'],
  ['feCh','Focus Explosion: channel time',1.3,'seconds'],['feR','Focus Explosion: sphere radius',250,'radius px'],['feDmg','Focus Explosion: damage',9*X,'damage'],['feN','Focus Explosion: secondary spheres',7,'count'],['feSR','Focus Explosion: secondary radius',85,'radius px'],['feSDmg','Focus Explosion: secondary damage',5*X,'damage'],['feDel','Focus Explosion: time between secondary spheres',.16,'seconds'],
  ['vtHp','Void Tendrils: only used at or below this health',50,'% of max'],['vtTel','Void Tendrils: warning time',.6,'seconds'],['vtSweep','Void Tendrils: sweep time',1.1,'seconds'],['vtW','Void Tendrils: tendril width',44,'px'],['vtN','Void Tendrils: whips',8,'count'],['vtRange','Void Tendrils: whip reach',480,'px'],['vtMin','Void Tendrils: closest range targeted (mid-range)',120,'px'],['vtDmg','Void Tendrils: damage',8*X,'damage'],
  ['blN','Teleportation Blitz: chained attacks',5,'count'],['blGap','Teleportation Blitz: pause between attacks',.1,'seconds'],['blDmg','Teleportation Blitz: aerial dive damage',6*X,'damage'],['blR','Teleportation Blitz: aerial dive radius',110,'radius px']);
 if(PVON)SECTIONS.splice(SECTIONS.indexOf(hk)+2,0,z);}
/* ===== Warden (V15) ===== */
{const w={id:'warden',title:'Warden',char:true,name:'Warden',fill:'#0c4151',line:'#089e92',text:'#fff',stats:[
  ['hp','Health',150*X,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['dr','Damage reduction',30,'%'],['sz','Size (compared to a normal ball)',1.3,'multiplier'],['mv','Calm movement speed',170,'px/s'],
  ['rgHits','Hits from one enemy before it enrages and locks on',5,'count'],['rgMv','Enraged sprint speed (multiplier of the calm speed)',2.4,'multiplier'],['rgGap','Time between attacks while enraged',2.6,'seconds'],
  ['emT','Sculk Emergence: time spent underground before erupting',.55,'seconds'],['emR','Sculk Emergence: eruption radius',300,'radius px'],['emDmg','Sculk Emergence: eruption damage',25,'damage'],['emPush','Sculk Emergence: push speed',1500,'px/s'],
  ['rrDur','Enraged Roar: duration (frozen)',1.1,'seconds'],
  ['bwDelay','Burrowing: silence before it burrows once the locked enemy is dead',1.2,'seconds'],['bwDur','Burrowing: time spent underground',1.6,'seconds'],
  ['bmCh','Sonic Boom: charge time',1.2,'seconds'],['bmDmg','Sonic Boom: damage',90,'damage'],['bmW','Sonic Boom: beam width',64,'px'],['bmN','Sonic Boom: shots',1,'count'],
  ['slTel','Melee Slam: warning time',.55,'seconds'],['slR','Melee Slam: reach',190,'px'],['slAng','Melee Slam: arc width',110,'degrees'],['slDmg','Melee Slam: damage',110,'damage'],['slPush','Melee Slam: knockback speed',1700,'px/s'],['slLunge','Melee Slam: closing lunge distance',280,'px'],
  ['dpR','Darkness Pulse: radius',440,'radius px'],['dpWaves','Darkness Pulse: waves',3,'count'],['dpInt','Darkness Pulse: time between waves',.6,'seconds'],['dpDmg','Darkness Pulse: damage per wave',6,'damage'],['dpBlind','Darkness Pulse: blindness duration (blinded enemies cannot target the Warden)',3,'seconds'],
  ['snInt','Vibration Tracking: time between sniffs',1.8,'seconds'],
  ['gap','Time between attacks (calm)',4.5,'seconds']]};
 SECTIONS.splice(SECTIONS.indexOf(SECTIONS.find(s=>s.id==='pv'))+1,0,w);}
/* ===== Ender Dragon (V16.2) ===== */
{const d={id:'edragon',title:'Ender Dragon',char:true,name:'Ender Dragon',fill:'#17121f',line:'#a64dff',text:'#fff',stats:[
  ['hp','Health',160*X,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['sz','Size (compared to a normal ball)',1.5,'multiplier'],['mv','Movement speed',200,'px/s'],
  ['cN','End Crystals: crystals summoned on spawn',2,'count'],['cNh','End Crystals: crystals summoned at half health',4,'count'],['cFrac','End Crystals: the second group appears at or below (fraction of max HP)',.5,'fraction'],['cTime','End Crystals: explode by themselves after',15,'seconds'],['cExpR','End Crystals: explosion radius',170,'radius px'],['cExpDmg','End Crystals: explosion damage',50,'damage'],['cRegen','End Crystals: health regenerated per second while the half-health crystals are active',15,'HP/s'],
  ['efN','Dragon Fireball: fireballs',3,'count'],['efInt','Dragon Fireball: time between fireballs',.45,'seconds'],['efSp','Dragon Fireball: speed',760,'px/s'],['efDmg','Dragon Fireball: impact damage',30,'damage'],['efR','Dragon Fireball: detonation radius',90,'radius px'],['efCR','Dragon Fireball: Dragon\'s Breath cloud radius',100,'radius px'],['efLife','Dragon Fireball: cloud lifetime',5,'seconds'],['efTick','Dragon Fireball: cloud damage per tick',4,'damage'],['efTI','Dragon Fireball: cloud tick interval',.5,'seconds'],
  ['bpDur','Dragon\'s Breath (Perch): sweep duration',3,'seconds'],['bpAng','Dragon\'s Breath (Perch): cone half-angle',40,'degrees'],['bpRange','Dragon\'s Breath (Perch): range',560,'px'],['bpCR','Dragon\'s Breath (Perch): cloud radius',70,'radius px'],['bpLife','Dragon\'s Breath (Perch): cloud lifetime',2.5,'seconds'],['bpRate','Dragon\'s Breath (Perch): clouds per second',10,'count'],['bpDmg','Dragon\'s Breath (Perch): cloud damage per tick',4,'damage'],['bpTick','Dragon\'s Breath (Perch): cloud tick interval',.5,'seconds'],
  ['bfTel','Wing Buffet: warning time',.8,'seconds'],['bfR','Wing Buffet: radius',340,'radius px'],['bfDmg','Wing Buffet: impact damage',25,'damage'],['bfPush','Wing Buffet: launch speed',1500,'px/s'],['bfAir','Wing Buffet: time in the air',1.1,'seconds'],['bfFall','Wing Buffet: fall damage on landing',70,'damage'],
  ['dvTel','Aerial Dive Charge: warning time',.9,'seconds'],['dvSp','Aerial Dive Charge: speed',2800,'px/s'],['dvW','Aerial Dive Charge: width',130,'px'],['dvDmg','Aerial Dive Charge: damage',60,'damage'],['dvPush','Aerial Dive Charge: scatter speed',1200,'px/s'],
  ['gap','Time between attacks',3.5,'seconds']]};
 const cr={id:'crystal',title:'End Crystal',stats:[['hp','Health (each)',1,'HP'],['ifr','Immunity frames after a hit',0,'seconds']]};
 SECTIONS.splice(SECTIONS.indexOf(SECTIONS.find(s=>s.id==='warden'))+1,0,d,cr);}
/* ===== FRIEREN (V18) ===== */
{const fr={id:'frieren',title:'Frieren',char:true,name:'Frieren',fill:'#EDE9F3',line:'#DCBB7B',text:'#3a3350',stats:[
  ['hp','Health',40*X,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],
  ['mana','Mana: maximum (it does not regenerate on its own; it is refilled once at half health)',130,'mana'],['hfFrac','Awakening: she refills all mana and unlocks her new attacks at or below (fraction of max HP)',.5,'fraction'],
  ['shProj','Mana Shield: mana spent per projectile blocked (at the reference damage)',6,'mana'],['shMelee','Mana Shield: mana spent per melee attack blocked (at the reference damage)',10,'mana'],['shHaz','Mana Shield: mana spent per laser or hazard hit blocked (at the reference damage)',12,'mana'],['shRef','Mana Shield: reference damage (the costs above are for a hit this strong; weaker hits cost proportionally less, stronger ones more)',20,'damage'],['shMin','Mana Shield: least mana one block can cost',1,'mana'],['shMax','Mana Shield: most mana one block can cost',80,'mana'],
  ['magN','Ordinary Magic: light beams',7,'count'],['magInt','Ordinary Magic: time between beams',.08,'seconds'],['magDmg','Ordinary Magic: damage per beam',7,'damage'],['magSp','Ordinary Magic: speed',560,'px/s'],['magTurn','Ordinary Magic: homing turn rate',6,'rad/s'],['magLife','Ordinary Magic: lifetime',3,'seconds'],['magR','Ordinary Magic: size',8,'radius px'],
  ['zCh','Zoltraak: chant time',1,'seconds'],['zW','Zoltraak: width (a bit bigger than a ball)',50,'radius px'],['zDmg','Zoltraak: damage',140,'damage'],
  ['jdCh','Judradjim: charge time',1.2,'seconds'],['jdR','Judradjim: orb size',48,'radius px'],['jdN','Judradjim: lightning volleys',4,'count'],['jdMax','Judradjim: how many enemies it targets (the highest-health ones)',3,'count'],['jdInt','Judradjim: time between volleys',.35,'seconds'],['jdDmg','Judradjim: damage per arc',18,'damage'],
  ['vzTel','Vollzanbel: warning time',.9,'seconds'],['vzW','Vollzanbel: geyser width',225,'px'],['vzH','Vollzanbel: geyser height',2100,'px'],['vzDur','Vollzanbel: duration',1.5,'seconds'],['vzDmg','Vollzanbel: eruption damage',35,'damage'],['vzTick','Vollzanbel: burn tick interval',.25,'seconds'],['vzTickDmg','Vollzanbel: burn damage per tick',10,'damage'],
  ['dmDur','Doom: pulling time',3.5,'seconds'],['dmR','Doom: pull range',760,'radius px'],['dmPull','Doom: pull speed',320,'px/s'],['dmCore','Doom: black hole size',40,'radius px'],['dmTick','Doom: core contact damage per tick',8,'damage'],['dmRate','Doom: rocks pulled in per second',11,'count'],['dmRockDmg','Doom: damage of an incoming rock',8,'damage'],['dmCap','Doom: most rocks it can hold',40,'count'],['dmShell','Doom: time it holds its rock shell before exploding',1.4,'seconds'],['dmEsp','Doom: speed of the rocks it shoots out',1200,'px/s'],['dmERock','Doom: damage of each shot rock',14,'damage'],['dmExpR','Doom: explosion radius',170,'radius px'],['dmExpDmg','Doom: explosion damage',35,'damage'],
  ['prCh','Plasma Ray: charge time',.8,'seconds'],['prW','Plasma Ray: thickness',30,'radius px'],['prDmg','Plasma Ray: damage',70,'damage'],
  ['gnCh','Stone Construct: summoning time',1.2,'seconds'],
  ['zpCh','Zoltraak Prime: chant time',1.5,'seconds'],['zpW','Zoltraak Prime: width (same as Zoltraak by default)',50,'radius px'],['zpDur','Zoltraak Prime: duration',2,'seconds'],['zpTick','Zoltraak Prime: damage tick interval',.2,'seconds'],['zpDmg','Zoltraak Prime: damage per tick',22,'damage'],['zpTrack','Zoltraak Prime: how fast the beam turns to follow',.7,'rad/s'],
  ['dnT','Final Glance: time before the pressure is released',1.6,'seconds'],['dnDmg','Final Glance: damage',25,'damage'],['dnWalls','Final Glance: walls an enemy is blasted through',3,'count'],['dnV','Final Glance: launch speed',1500,'px/s'],['dnWd','Final Glance: damage per wall',25,'damage'],
  ['gap','Time between attacks',3,'seconds']]};
 const gl={id:'golem',title:'Stone Golem',name:'Stone Golem',fill:'#8b6c47',line:'#3f2e1c',text:'#fff',stats:[['hp','Health (each)',60*X,'HP'],['ifr','Immunity frames after a hit',.2,'seconds'],['sz','Size (compared to a normal ball)',1.3,'multiplier'],['mv','Movement speed',150,'px/s'],['gMax','Most golems alive at once',3,'count'],
  ['gR','Ground Slam: radius',170,'radius px'],['gTel','Ground Slam: wind-up',.7,'seconds'],['gDmg','Ground Slam: damage',40,'damage'],['gCd','Ground Slam: cooldown',3,'seconds'],['gPush','Ground Slam: knockback',900,'px/s'],
  ['tDmg','Boulder Throw: damage',28,'damage'],['tCd','Boulder Throw: cooldown',5,'seconds'],['tSp','Boulder Throw: speed',650,'px/s']]};
 SECTIONS.splice(SECTIONS.indexOf(SECTIONS.find(s=>s.id==='crystal'))+1,0,fr,gl);}
/* ===== LACE (V19) ===== */
{SECTIONS.splice(SECTIONS.indexOf(SECTIONS.find(s=>s.id==='golem'))+1,0,{id:'lace',title:'Lace',char:true,name:'Lace',fill:'#17151d',line:'#f4efe6',text:'#fff',stats:[
  ['hp','Health',100*X,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],
  ['p2','Phase 2 begins at or below (fraction of max HP)',.66,'fraction'],['p3','Phase 3 begins at or below (fraction of max HP)',.33,'fraction'],
  ['tcN','Triple Cut: slashes',3,'count'],['tcTel','Triple Cut: warning time per slash',.3,'seconds'],['tcGap','Triple Cut: pause between slashes',.1,'seconds'],['tcR','Triple Cut: reach',210,'px'],['tcAng','Triple Cut: arc width',130,'degrees'],['tcDmg','Triple Cut: damage per slash',40,'damage'],['tcStep','Triple Cut: step forward per slash',110,'px'],['tcPush','Triple Cut: knockback speed',1000,'px/s'],['tcBehind','Triple Cut: she cancels the third slash if the target is behind her by more than',110,'degrees'],
  ['lgTel','Lunge: warning time',.45,'seconds'],['lgSp','Lunge: speed',3200,'px/s'],['lgDmg','Lunge: damage',60,'damage'],['lgW','Lunge: width',70,'px'],['lgGap','Lunge: pause between chained lunges',.25,'seconds'],['lgOver','Lunge: how far past the target it runs',260,'px'],['lgN2','Lunge: lunges in phase 2',2,'count'],['lgN3','Lunge: lunges in phase 3',3,'count'],
  ['bsLeap','Balestra Dive: leap distance',320,'px'],['bsAir','Balestra Dive: time in the air before the dive',.55,'seconds'],['bsR','Balestra Dive: spinning slash radius',150,'px'],['bsSpin','Balestra Dive: spinning slash damage',35,'damage'],['bsDive','Balestra Dive: dive warning time',.35,'seconds'],['bsSp','Balestra Dive: dive speed',3000,'px/s'],['bsDmg','Balestra Dive: dive damage',60,'damage'],['bsSkid','Balestra Dive: how far it skids past the target',280,'px'],['bsCirc','Balestra Dive: slash circles left behind (phase 2 and 3)',3,'count'],['bsCircR','Balestra Dive: circle radius',110,'radius px'],['bsDelay','Balestra Dive: circles detonate after',1,'seconds'],['bsCircDmg','Balestra Dive: circle damage',50,'damage'],
  ['pyNear','Parry (passive): guards after an attack when an enemy is closer than',300,'px'],['pyDur','Parry: guard duration',1.1,'seconds'],['pyN','Parry: forward flurry slashes',4,'count'],['pyDmg','Parry: flurry damage per slash',28,'damage'],['pyR','Parry: flurry reach',240,'px'],['pyBack','Parry: aerial riposte damage',70,'damage'],
  ['mlCh','Double Moulinet: charge time',.8,'seconds'],['mlN','Double Moulinet: target circles',2,'count'],['mlTel','Double Moulinet: circle warning time',.8,'seconds'],['mlGap','Double Moulinet: pause between circles',.4,'seconds'],['mlR','Double Moulinet: circle radius',130,'radius px'],['mlSl','Double Moulinet: slashes in the storm',10,'count'],['mlDmg','Double Moulinet: damage per storm slash',10,'damage'],['mlSlam','Double Moulinet: final slam damage',60,'damage'],
  ['spNear','Wall-Chase Spiral: used when the target is this close to an arena wall',110,'px'],['spTel','Wall-Chase Spiral: warning time',.3,'seconds'],['spSp','Wall-Chase Spiral: speed',2600,'px/s'],['spDmg','Wall-Chase Spiral: dash damage',30,'damage'],['spN','Wall-Chase Spiral: circular swings',8,'count'],['spR','Wall-Chase Spiral: swing radius',150,'px'],['spSw','Wall-Chase Spiral: damage per swing',15,'damage'],
  ['flR','Flourish: reach',200,'px'],['flDmg','Flourish: damage',25,'damage'],['flKnock','Flourish: knockback speed',700,'px/s'],
  ['rtDist','Evasive Retreat: distance',280,'px'],['lrCd','Ledge Recovery: cooldown',6,'seconds'],
  ['gap','Time between attacks',3,'seconds']]});}
/* ===== LOST LACE (V19.2) ===== */
{SECTIONS.splice(SECTIONS.indexOf(SECTIONS.find(s=>s.id==='lace'))+1,0,{id:'lostlace',title:'Lost Lace',char:true,name:'Lost Lace',fill:'#050508',line:'#e8e4ff',text:'#fff',rndBl:1,stats:[
  ['hp','Health',200*X,'HP'],
  ['ifr','Immunity frames after a hit',.33,'seconds'],
  ['dmul','Damage multiplier (applies to everything she deals)',1,'multiplier'],
  ['p2','Phase 2 begins at or below (fraction of max HP)',.75,'fraction'],
  ['p3','Phase 3 begins at or below (fraction of max HP)',.5,'fraction'],
  ['p4','Phase 4 begins at or below (fraction of max HP)',.3,'fraction'],
  ['vaT','Dive: time to sink into the Void after each attack',.3,'seconds'],
  ['vaGap','Dive: time spent in the Void before resurfacing far away',.25,'seconds'],
  ['hopC','Advance & Retreat: chance of hopping instead of diving after an attack',.15,'fraction'],
  ['hopD','Advance & Retreat: hop distance',220,'px'],
  ['hopT','Advance & Retreat: time per hop',.3,'seconds'],
  ['lpD','Leap: distance from the target she lands',300,'px'],
  ['lpT','Leap: time in the air',.45,'seconds'],
  ['pyNear','Parry & Riposte (passive): guards after an attack when an enemy is closer than',300,'px'],
  ['pyDur','Parry & Riposte: guard duration',1,'seconds'],
  ['pyN','Parry & Riposte: flurry slashes',6,'count'],
  ['pyR','Parry & Riposte: flurry reach',240,'px'],
  ['pyDmg','Parry & Riposte: damage per flurry slash',16,'damage'],
  ['dbDmg','Pin hit follow-up: damage of each of the two slashes',22,'damage'],
  ['tcN','Triple Cut: slashes',3,'count'],
  ['tcTel','Triple Cut: warning time per slash',.26,'seconds'],
  ['tcGap','Triple Cut: pause between slashes',.08,'seconds'],
  ['tcR','Triple Cut: reach',230,'px'],
  ['tcAng','Triple Cut: arc width',130,'degrees'],
  ['tcDmg','Triple Cut: damage per slash',30,'damage'],
  ['tcStep','Triple Cut: step forward per slash',120,'px'],
  ['tcPush','Triple Cut: knockback speed',900,'px/s'],
  ['tcNear','Triple Cut: third slash is cancelled (parry) if the target is closer than',130,'px'],
  ['tcFar','Triple Cut: third slash becomes Void Tendrils if the target is farther than',380,'px'],
  ['tnN','Void Tendrils: tendrils',5,'count'],
  ['tnSpread','Void Tendrils: fan width',40,'degrees'],
  ['tnTel','Void Tendrils: warning time',.35,'seconds'],
  ['tnStag','Void Tendrils: delay between tendrils',.07,'seconds'],
  ['tnLen','Void Tendrils: length',650,'px'],
  ['tnW','Void Tendrils: width',24,'radius px'],
  ['tnDmg','Void Tendrils: damage per tendril',28,'damage'],
  ['atBack','Aerial Void Tendrils: backwards propulsion',260,'px'],
  ['alTel','Aerial Lunge: warning time',.3,'seconds'],
  ['alSp','Aerial Lunge: speed',3200,'px/s'],
  ['alW','Aerial Lunge: width',80,'px'],
  ['alDmg','Aerial Lunge: damage',45,'damage'],
  ['alDev','Aerial Lunge: random aim deviation',8,'degrees'],
  ['alSlide','Aerial Lunge: slide past the target',240,'px'],
  ['bsLeap','Balestra: leap distance',340,'px'],
  ['bsAir','Balestra: time in the air',.55,'seconds'],
  ['bsR','Balestra: circular slash radius',150,'radius px'],
  ['bsDmg','Balestra: circular slash damage',28,'damage'],
  ['llTel','Lashing Lunge: wind-up (steps back)',.4,'seconds'],
  ['llBack','Lashing Lunge: step back distance',160,'px'],
  ['llSp','Lashing Lunge: speed',4000,'px/s'],
  ['llW','Lashing Lunge: width',80,'px'],
  ['llDmg','Lashing Lunge: damage',42,'damage'],
  ['llOver','Lashing Lunge: how far past the target she runs',200,'px'],
  ['llGap','Lashing Lunge: pause between lunges',.15,'seconds'],
  ['llTStep','Lashing Lunge: distance between ground tendrils',90,'px'],
  ['llTR','Lashing Lunge: ground tendril radius',44,'radius px'],
  ['llTDmg','Lashing Lunge: ground tendril damage',16,'damage'],
  ['llTTel','Lashing Lunge: ground tendril delay',.4,'seconds'],
  ['llSwDmg','Lashing Lunge: closing swipe damage',35,'damage'],
  ['cvN','Void Columns: columns',4,'count'],
  ['cvW','Void Columns: width',56,'px'],
  ['cvTel','Void Columns: warning time',.9,'seconds'],
  ['cvDmg','Void Columns: eruption damage',35,'damage'],
  ['cvHold','Void Columns: how long they writhe',.5,'seconds'],
  ['cvTick','Void Columns: damage per tick while writhing',5,'damage'],
  ['ldvC','Lashing Dive: chance of a column where she sank (always from phase 3)',.5,'fraction'],
  ['ldvW','Lashing Dive: column width',50,'px'],
  ['ldvDmg','Lashing Dive: column damage',28,'damage'],
  ['prN','Void Projectiles: projectiles',3,'count'],
  ['prInt','Void Projectiles: time between shots',.35,'seconds'],
  ['prFlight','Void Projectiles: flight time',.8,'seconds'],
  ['prR','Void Projectiles: landing radius',70,'radius px'],
  ['prDmg','Void Projectiles: damage',32,'damage'],
  ['bbN','Void Blobs: blobs',6,'count'],
  ['bbSp','Void Blobs: spacing between landing spots',110,'px'],
  ['bbFly','Void Blobs: flight time',.8,'seconds'],
  ['bbR0','Void Blobs: size in flight',20,'radius px'],
  ['bbFlyDmg','Void Blobs: damage if one hits in flight',14,'damage'],
  ['bbDelay','Void Blobs: delay before bursting',.6,'seconds'],
  ['bbR','Void Blobs: burst radius',90,'radius px'],
  ['bbDmg','Void Blobs: burst damage',30,'damage'],
  ['wvTel','Void Waves: warning time',1,'seconds'],
  ['wvSp','Void Waves: speed',1100,'px/s'],
  ['wvW','Void Waves: thickness',160,'px'],
  ['wvGap','Void Waves: height of the safe gap',220,'px'],
  ['wvDmg','Void Waves: damage',55,'damage'],
  ['wvPush','Void Waves: knockback speed',1300,'px/s'],
  ['lmTel','Lost Moulinet: circle warning time',.9,'seconds'],
  ['lmR','Lost Moulinet: circle radius',150,'radius px'],
  ['lmRise','Lost Moulinet: how high the final circle is drawn',50,'px'],
  ['lmStep','Lost Moulinet: time between circles',.45,'seconds'],
  ['lmDmg','Lost Moulinet: whirlwind damage',24,'damage'],
  ['lmSl','Lost Moulinet: slashes when the target is caught',12,'count'],
  ['lmSlDmg','Lost Moulinet: damage per slash when caught',6,'damage'],
  ['lmSlam','Lost Moulinet: slam damage when caught',50,'damage'],
  ['lmFar','Lost Moulinet: she teleports next to the target for the slam if farther than',320,'px'],
  ['lmEndR','Lost Moulinet: slam radius',170,'radius px'],
  ['lmEndDmg','Lost Moulinet: slam damage',45,'damage'],
  ['lmTN','Lost Moulinet: tendril eruptions after the slam',10,'count'],
  ['lmTR','Lost Moulinet: eruption radius',60,'radius px'],
  ['lmTRange','Lost Moulinet: eruption spread around her',380,'px'],
  ['lmTDmg','Lost Moulinet: eruption damage',24,'damage'],
  ['gap','Time between attacks',3,'seconds']]});}
/* ===== ASRIEL (V20) ===== */
{SECTIONS.splice(SECTIONS.indexOf(SECTIONS.find(s=>s.id==='lostlace'))+1,0,{id:'asriel',title:'Asriel',char:true,name:'Asriel',fill:'#382040',line:'#ffffff',text:'#fff',rndBl:1,stats:[
  ['hp','Health (phase 1)',800,'HP'],
  ['ifr','Immunity frames after a hit',.33,'seconds'],
  ['dmul','Damage multiplier (applies to everything he deals)',1,'multiplier'],
  ['p2hp','Phase 2: health',150,'HP'],
  ['p2dr','Phase 2: damage resistance',75,'%'],
  ['fmDur','Fire Magic: duration',4,'seconds'],
  ['fmInt','Fire Magic: time between fireballs (per stream)',.1,'seconds'],
  ['fmSp','Fire Magic: fall speed',380,'px/s'],
  ['fmSw','Fire Magic: sway speed',1.8,'rad/s'],
  ['fmAmp','Fire Magic: sway width (fraction of the arena)',.22,'fraction'],
  ['fmR','Fire Magic: fireball size',11,'radius px'],
  ['fmDmg','Fire Magic: damage',14,'damage'],
  ['sbN','Star Blazing: big stars',12,'count'],
  ['sbDur','Star Blazing: volley time',2.6,'seconds'],
  ['sbSp','Star Blazing: star speed',420,'px/s'],
  ['sbR','Star Blazing: star size',14,'radius px'],
  ['sbDmg','Star Blazing: star damage',22,'damage'],
  ['sbK','Star Blazing: small stars per detonation',12,'count'],
  ['sbSSp','Star Blazing: small star speed',260,'px/s'],
  ['sbSR','Star Blazing: small star size',7,'radius px'],
  ['sbSDmg','Star Blazing: small star damage',9,'damage'],
  ['sbLife','Star Blazing: small star lifetime',4,'seconds'],
  ['gaVol','Galacta Blazing: opening Star Blazing stars',6,'count'],
  ['gaR','Galacta Blazing: mega star radius',190,'radius px'],
  ['gaDesc','Galacta Blazing: time to descend',1.5,'seconds'],
  ['gaDmg','Galacta Blazing: contact damage while descending',40,'damage'],
  ['gaDur','Galacta Blazing: spiral duration',2.8,'seconds'],
  ['gaInt','Galacta Blazing: time between spiral rows',.035,'seconds'],
  ['gaArms','Galacta Blazing: spiral arms',3,'count'],
  ['gaTurn','Galacta Blazing: spiral twist per row',.35,'rad'],
  ['gaSp','Galacta Blazing: pellet speed',380,'px/s'],
  ['gaPR','Galacta Blazing: pellet size',7,'radius px'],
  ['gaPDmg','Galacta Blazing: pellet damage',8,'damage'],
  ['skN1','Shocker Breaker: bolts in the first strike',3,'count'],
  ['skN2','Shocker Breaker: bolts in the second strike',5,'count'],
  ['skW','Shocker Breaker: bolt width',70,'px'],
  ['skTel','Shocker Breaker: warning time',.8,'seconds'],
  ['skDmg','Shocker Breaker: bolt damage',45,'damage'],
  ['skSwW','Shocker Breaker: wave width',150,'px'],
  ['skSwSp','Shocker Breaker: wave speed',650,'px/s'],
  ['skSwTel','Shocker Breaker: wave warning time',.9,'seconds'],
  ['skSwDmg','Shocker Breaker: wave damage',50,'damage'],
  ['csN','Chaos Saber: slashes',4,'count'],
  ['csTel','Chaos Saber: warning time per slash',.55,'seconds'],
  ['csGap','Chaos Saber: pause between slashes',.3,'seconds'],
  ['csW','Chaos Saber: slash width',90,'px'],
  ['csDmg','Chaos Saber: damage',45,'damage'],
  ['csSparks','Chaos Saber: sparks after each cut',10,'count'],
  ['csSpDmg','Chaos Saber: spark damage',8,'damage'],
  ['cbN','Chaos Buster: energy bullets',14,'count'],
  ['cbInt','Chaos Buster: time between bullets',.09,'seconds'],
  ['cbSp','Chaos Buster: bullet speed',760,'px/s'],
  ['cbR','Chaos Buster: bullet size',8,'radius px'],
  ['cbDmg','Chaos Buster: bullet damage',11,'damage'],
  ['cbTel','Chaos Buster: laser charge time',1,'seconds'],
  ['cbDur','Chaos Buster: laser duration',1.1,'seconds'],
  ['cbW','Chaos Buster: laser width',80,'px'],
  ['cbDmg2','Chaos Buster: laser damage per tick (0.1s)',9,'damage'],
  ['cbTurn','Chaos Buster: laser tracking speed',.6,'rad/s'],
  ['hgT','Hyper Goner: duration',5,'seconds'],['hgR','Hyper Goner: domain radius (longform; shortform covers the whole arena)',600,'radius px'],['hgPull','Hyper Goner: pull speed on enemies',140,'px/s'],['hgInt','Hyper Goner: time between sucked-in diamonds',.09,'seconds'],['hgDDmg','Hyper Goner: diamond damage',14,'damage'],['hgDSp','Hyper Goner: diamond starting speed',140,'px/s'],['hgEnd','Hyper Goner: shatter damage (inside the domain)',30,'damage'],
  ['wgDur','Wing-Sweeps: duration',6,'seconds'],
  ['wgInt','Wing-Sweeps: time between star volleys',.45,'seconds'],
  ['wgN','Wing-Sweeps: star missiles per volley',3,'count'],
  ['wgSp','Wing-Sweeps: missile speed',360,'px/s'],
  ['wgDmg','Wing-Sweeps: missile damage',12,'damage'],
  ['wgBeam','Wing-Sweeps: time between rainbow beams',.8,'seconds'],
  ['wgTel','Wing-Sweeps: beam warning time',.6,'seconds'],
  ['wgW','Wing-Sweeps: beam width',60,'px'],
  ['wgBeamDmg','Wing-Sweeps: beam damage',28,'damage'],
  ['wgHold','Wing-Sweeps: beam linger time',.35,'seconds'],
  ['fbT','Angel of Death: total duration (he dies afterwards)',5,'seconds'],
  ['fbCh','Angel of Death: charge time',1.2,'seconds'],
  ['fbW','Angel of Death: beam width',130,'px'],
  ['fbTurn','Angel of Death: tracking speed',.5,'rad/s'],
  ['fbD0','Angel of Death: starting damage per tick (0.12s)',3,'damage'],
  ['fbD1','Angel of Death: damage per tick at full surge',14,'damage'],
  ['gap','Time between attacks',2.5,'seconds']]});}
/* ===== SOUL (V17): the player-controlled Special character ===== */
{const so={id:'soul',title:'SOUL',char:true,special:true,name:'SOUL',fill:'#ff0000',line:'#ff0000',text:'#fff',stats:[
  ['hp','Health',100*X,'HP'],['ifr','Immunity frames after a hit',.5,'seconds'],['sz','Size (compared to a normal ball)',.5,'multiplier'],['mv','Movement speed',260,'px/s'],
  ['slDmg','Slash: damage',20,'damage'],['slCd','Slash: cooldown',.45,'seconds'],['slReach','Slash: reach',150,'px'],['slAng','Slash: arc width',100,'degrees'],['slTime','Slash: swing time',.16,'seconds'],
  ['yDmg','Yellow Soul: bullet damage',3,'damage'],['yMax','Yellow Soul: bullets allowed on screen at once (this is its cooldown)',3,'count'],['yRate','Yellow Soul: minimum time between shots',.08,'seconds'],['yVuln','Yellow Soul: damage taken multiplier while yellow (1 = no change)',1,'multiplier'],['ySp','Yellow Soul: bullet speed',1100,'px/s'],['yLife','Yellow Soul: bullet lifetime',1,'seconds'],
  ['pCd','Parry: cooldown after a failed parry (counted from the press)',10,'seconds'],['pCdOk','Parry: cooldown after a successful parry',1,'seconds'],['pWin','Parry: window after pressing',.5,'seconds'],['pNeg','Parry: all damage negated for this long after a successful parry',.5,'seconds']]};
 SECTIONS.push(so);}
{SECTIONS.push({id:'psoul',title:'PURE SOUL',char:true,special:true,name:'PURE SOUL',fill:'#9a9aa6',line:'#9a9aa6',text:'#fff',stats:[
  ['hp','Health',100*X,'HP'],['ifr','Immunity frames after a hit',.5,'seconds'],['sz','Size (compared to a normal ball)',.5,'multiplier'],['mv','Movement speed',260,'px/s'],
  ['pCd','Parry: cooldown after a failed parry (counted from the press)',3,'seconds'],['pCdOk','Parry: cooldown after a successful parry',1,'seconds'],['pWin','Parry: window after pressing',.5,'seconds'],['pHs','Parry: hitstop when a hit is parried',.5,'seconds'],['pIfr','Parry: immunity after a successful parry',.8,'seconds'],
  ['pRSp','Reflect: speed multiplier for reflected projectiles (bigger = faster)',1.4,'multiplier'],['pRDmg','Reflect: damage multiplier for reflected projectiles',1,'multiplier'],
  ['pHeal','Parrying a beam or hazard: health restored',25,'HP'],['csN','Cross Stitch: number of slashes',6,'count'],['csDmg','Cross Stitch: damage per slash',10,'damage'],['csGap','Cross Stitch: time between slashes',.07,'seconds'],['csLen','Cross Stitch: slash length',420,'px']]});}
/* V14.4: base values normalised to the shared stats text */
{const NORM={"match":{"seed":571416471},"knight":{"dr":30,"gap":4},"kaizo":{"fragDmg":5,"swN":6,"swDmg":20,"rsBl":2,"bxN":4,"bxPDmg":5,"blkN":2,"blkDR":80,"dsAbsR":4,"dsRelR":4,"dsW":80},"mah":{"adAtk":4,"adAtkL":2,"nreg":2,"nregL":5,"regen":300,"sz":1.3},"sans":{"dodges":24,"bbDmg":10,"gbDmg":30,"gsDmg":20,"krDur":7,"bwDmg":10},"opm":{"lsHeal":0.3,"spDmg":250},"grimm":{"dvTrDmg":2,"spDmg":15},"ngrimm":{"hp":1000,"batN":5,"batInt":0.25,"batSp":900,"dvTrLife":2.4,"spTel":0.5,"spDmg":7.5,"flN":5,"gcN":5,"dmul":1.5},"hk":{"vlDmg":18,"bsGlobs":3,"bsGDmg":8,"bsLife":1.2},"pv":{"dmul":2,"hp":1000,"vtDmg":20,"gap":3},"gojo":{"pDmg":200,"mrDmg":150},"sukuna":{"dfDmg":150,"wcDmg":200},"wither":{"arMul":0.6},"warden":{"dr":0,"rgHits":6,"rgGap":2.8,"bmDmg":100,"slDmg":80},"edragon":{"cExpDmg":30,"cRegen":10},"frieren":{"hp":400,"mana":150,"zDmg":100,"vzDmg":50,"dmRockDmg":10,"dmExpDmg":50,"zpW":100},"soul":{"yDmg":7,"yRate":0.33,"yVuln":1.5,"ySp":900,"yLife":3}};for(const id in NORM){const sc=SECTIONS.find(s=>s.id===id);if(sc)for(const k in NORM[id]){const st=sc.stats.find(a=>a[0]===k);if(st)st[2]=NORM[id][k];}}}
for(const s of SECTIONS)if(s.char)s.stats.push(['rndBl','Normal Random blacklist (on = never picked by normal Random; moves the fighter into Unbalanced)',s.rndBl?1:0,'toggle']);   /* for balancing random matchups */
const CHARS=SECTIONS.filter(s=>s.char);   /* add bossOnly:true to a character section to make it selectable only as the Boss */
/* ===== MOVES: what the Moves page lists. To add a move: add an entry here, add its stats in SECTIONS, then add
   its function to IMPL in js/attacks.js. It shows up on the Moves page automatically and joins the character's
   rotation (moves not named in ORDER are appended to the end of the normal rotation). ===== */
const P='passive';   /* kind:'passive' = gimmicks shown on the Moves page in their own style (no preview) */
const MOVES={
 sans:[{id:'barrage',name:'BONE BARRAGE',when:'Always',desc:'Waves of bones sweep across from the left with a gap about half the arena tall.'},
  {id:'blaster',name:'GASTER BLASTER',when:'Always',desc:'Blasters appear around a target and fire piercing beams.'},
  {id:'slam',name:'GRAVITY SLAM',when:'Always',desc:'Turns a target blue and slams it into a random wall (left, right, up or down).'},
  {id:'wall',name:'BONE WALL',when:'Always',desc:'Waves of bones fall from the top with a gap about half the arena wide.'},
  {id:'circle',name:'BLASTER CIRCLE',when:'After 5 attacks',needAtk:5,desc:'Dozens of Gaster Blasters ring the nearest enemy and fire together.'},
  {id:'pierce',name:'GRAVITY PIERCE',when:'After 5 attacks',needAtk:5,desc:'A stronger slam: a red box marks the impact area, Sans slams the target into the wall inside it, then bones erupt from the wall and cut it.'},
  {id:'dodge',kind:P,name:'DODGE',when:'Passive',desc:'Sidesteps incoming hits until he runs out of dodges, with only 5 HP behind them.'},
  {id:'karma',kind:P,name:'KARMA',when:'Passive',desc:'His hits poison the target. Repeated hits stack and drain faster. It can never kill.'}],
 mah:[{id:'sword',name:'SWORD OF EXTERMINATION',when:'Always',desc:'Slashes the nearest enemy with splash damage.'},
  {id:'rush',name:'SEISMIC RUSH',when:'Always',desc:'Rushes in and slams the ground in a radius.'},
  {id:'shadow',name:'SHADOW EMERGENCE',when:'Always',desc:'Sinks into shadow, then bursts out beside a target and cuts.'},
  {id:'eslash',name:'ENERGY-TRANSMUTED SLASH',when:'Always',desc:'Fires a shockwave cone that cuts every enemy it passes through.'},
  {id:'adSword',name:'ADAPTED SWORD OF EXTERMINATION',when:'After adapting',desc:'A huge golden sword slam.'},
  {id:'adRush',name:'ADAPTED SEISMIC RUSH',when:'After adapting',desc:'A huge golden ground slam.'},
  {id:'adapt',kind:P,name:'ADAPTATION',when:'Passive',desc:'Once every other fighter has made 4 attacks (or, in a 1v1 only, hit him 5 times for Swords, 10 for Duplicator; in bigger matches Swords and Duplicators are ignored) he adapts, once per match. Attacks and status effects (KARMA, Wither) he already took flash yellow and are regenerated almost instantly. New ones flash red and hurt for good. He also regenerates slowly. His cooldowns shorten.'}],
 mutant:[{id:'split',kind:P,name:'DIVISION',when:'Passive',desc:'Divides on a timer up to the swarm cap. Every clone has random health (50% to 170% of its parent), damage (0.5x to 2x) and size (0.7x to 1.3x). Killing an original kills its clones. Enemies only target originals.'},
  {id:'leech',kind:P,name:'LEECH MUTATION',when:'Passive',desc:'Some clones (slightly red) heal themselves with a share of the damage they deal. A mutated clone becomes an original of its own.'},
  {id:'regen',kind:P,name:'REGEN MUTATION',when:'Passive',desc:'Some clones (slightly yellow) regenerate health over time. A mutated clone becomes an original of its own.'},
  {id:'poison',kind:P,name:'POISON MUTATION',when:'Passive',desc:'Some clones (darker) poison what they touch. Poison ticks damage over time, like the Wither effect. A mutated clone becomes an original of its own.'}],
 dup:[{id:'split',kind:P,name:'DUPLICATION',when:'Passive',desc:'Every duplicator splits on a timer up to the swarm cap. Killing the original kills every clone. Enemies only target the original.'}],
 wither:[{id:'birth',name:'BIRTH DETONATION',when:'On spawn',desc:'Charges the moment the fight starts, then blasts everything nearby.'},
  {id:'barrage',name:'SKULL FIRE',when:'Always',desc:'Fires a volley of slow-turning Wither Skulls.'},
  {id:'charged',name:'CHARGED SKULL',when:'Always',desc:'Fires a heavy blue skull with a bigger blast.'},
  {id:'volley',name:'SKULL BARRAGE',when:'After armor',desc:'Volleys of two skulls that fly apart at 90 degrees, then curve in on the same or different enemies.'},
  {id:'dash',name:'DASHING CHARGE',when:'After armor',desc:'Dashes across the arena through enemies.'},
  {id:'death',name:'DEATH DETONATION',when:'On death',desc:'When killed he turns invincible and flashes white, then explodes before dying. If the blast takes out everyone left, the match is a draw.'},
  {id:'armor',kind:P,name:'WITHER ARMOR',when:'Passive',desc:'Below half health he takes less damage and summons Wither Skeletons.'},
  {id:'decay',kind:P,name:'WITHER EFFECT',when:'Passive',desc:'His attacks leave a decay that ticks damage for several seconds.'}],
 opm:[{id:'punches',name:'CONSECUTIVE NORMAL PUNCHES',when:'Always',desc:'A rapid chain of punches.'},
  {id:'nPunch',name:'NORMAL PUNCH',when:'Always',desc:'A one-off, weaker Serious Punch.'},
  {id:'hops',name:'NORMAL SIDE JUMPS',when:'Always',desc:'Hops around the target, punching each time.'},
  {id:'jumps',name:'NORMAL VOLLEY',when:'Always',desc:'His body vanishes while afterimages surround the target and punch, then he dodges back into the arena.'},
  {id:'flip',name:'SERIOUS TABLE FLIP',when:'In Serious Mode',desc:'Debris volleys cover one random half of the arena. Debris count scales with arena width; it flies as high as the arena.'},
  {id:'shops',name:'SERIOUS SIDE HOPS',when:'In Serious Mode',desc:'His body vanishes while dozens of fast-spinning afterimages race around the arena and land punches, then he dodges back in.'},
  {id:'omni',name:'OMNI SERIOUS PUNCH',when:'In Serious Mode',desc:'Time slows as 8 afterimages close in, then all throw a Serious Punch at once.'},
  {id:'serious',name:'SERIOUS PUNCH',when:'In Serious Mode',desc:'A charged punch that pierces everything in line.'},
  {id:'laststand',kind:P,name:'SERIOUS MODE',when:'Passive',desc:'When his health runs out he enters Serious Mode: his border pulses red, he is healed by a set fraction of his max health (can go past it) and takes reduced damage. From then on he only uses Serious attacks.'}],
 knight:[{id:'star',name:'STAR STORM',when:'Always',desc:'Stars fly out, return, then burst into fragments.'},
  {id:'orbit',name:'ORBITING SWORDS',when:'Always',desc:'A huge stationary ring of swords that all strike one target.'},
  {id:'track',name:'TRACKING SWORDS',when:'Always',desc:'Many swords follow a target and strike one after another.'},
  {id:'rot',name:'ROTATING SLASH',when:'Always',desc:'Spinning red blades detonate across the whole arena.'},
  {id:'tunnel',name:'SWORD TUNNEL',when:'Always',desc:'A wall of fast swords, then a circle volley at the nearest enemies. The volley is very fast and pierces everything across the arena.'},
  {id:'box',name:'BOX SPLITTER',when:'Always',desc:'Cuts the whole arena in half (vertical, horizontal or diagonal, never aimed at one fighter) and the cut spits projectiles.'}],
 gojo:[{id:'infinity',kind:P,name:'INFINITY BARRIER',when:'Passive',desc:'An invisible field of infinitely divided space: incoming projectiles slow to a halt before touching him and strikes are absorbed, until the barrier is overloaded (it then drops briefly and recharges).'},
  {id:'blue',name:'CURSED TECHNIQUE LAPSE: BLUE',when:'Always',desc:'A point of intense gravity appears at the target and drags fighters and projectiles violently inward.'},
  {id:'blueMax',name:'MAXIMUM OUTPUT: BLUE',when:'Below 50% health, and in Unlimited Void',desc:'Unlocked below half health. In Unlimited Void these three are the only attacks he uses. A roving sphere of amplified attraction that tears across the arena, crushing whatever it sucks in.'},
  {id:'red',name:'CURSED TECHNIQUE REVERSAL: RED',when:'Always',desc:'A compact orb of repulsion from his fingertip that blasts the target backwards through several walls; the explosion also bounces nearby enemies, with far weaker wall damage.'},
  {id:'purple',name:'HOLLOW TECHNIQUE: PURPLE',when:'Always',desc:'Blue and Red collide into a large purple orb that is fired at high speed and erases everything in its path.'},
  {id:'maxRed',name:'MAXIMUM OUTPUT: RED',when:'Below 50% health, and in Unlimited Void',desc:'Unlocked below half health. In Unlimited Void these three are the only attacks he uses. A thin, piercing beam of red with translucent energy rings pulsing around it.'},
  {id:'purple200',name:'200% HOLLOW PURPLE',when:'Below 50% health, and in Unlimited Void',desc:'Unlocked below half health. In Unlimited Void these three are the only attacks he uses. He retreats to the far wall, chants, and fires a city-block-wide wave of annihilation.'},
  {id:'tp',name:'TELEPORTATION & SPATIAL COMPRESSION',when:'Always',desc:'Folds space to appear behind the target again and again for a rapid martial-arts combo.'},
  {id:'domain',dom:1,name:'UNLIMITED VOID',when:'Below 1% health',desc:'Cannot die in the first phase. Under 1% health he expands a black domain (time slows, everything outside freezes and fades to black). Everything trapped inside is frozen with its attacks while Gojo regenerates, takes reduced damage and attacks with a hugely shortened cooldown, for 20 seconds or until all trapped enemies die. Empty domain: it shatters and he dies. Only the first domain user in a match gets a domain. Preview runs the domain now.'}],
 sukuna:[{id:'dismantle',name:'DISMANTLE',when:'Always',desc:'A flick of the finger sends nearly invisible, high-speed slashing waves across the arena.'},
  {id:'cleave',name:'CLEAVE',when:'Always',desc:'Closes in and delivers adaptive slashes that hit harder against tougher targets (extra damage scales with their max health).'},
  {id:'spiderweb',name:'SPIDERWEB CLEAVE',when:'Always',desc:'Palm on the floor: a web of cutting lines spreads across the ground, shattering it into flying rubble.'},
  {id:'divine',name:'DIVINE FLAME (FURNACE)',when:'Always',desc:'Draws a flaming arrow that detonates into a towering pillar of fire and ash, leaving the ground burning.'},
  {id:'wcs',name:'WORLD-CUTTING SLASH',when:'Always',desc:'Marks a line through the target, then cuts across the whole arena, ignoring dodges, barriers and invulnerability.'},
  {id:'blackflash',name:'BLACK FLASH',when:'Always',desc:'A chain of strikes landed with perfect timing; every strike hits harder than the last.'},
  {id:'lightning',name:'KAMUTOKE LIGHTNING',when:'Always',desc:'Swings his vajra and calls down warned lightning bolts around the arena.'},
  {id:'domain',dom:1,name:'MALEVOLENT SHRINE',when:'Below 1% health',desc:'Cannot die in the first phase. Under 1% health he expands a black domain (time slows, everything outside freezes and fades to black) that becomes the Malevolent Shrine: trapped enemies take damage over time (it counts as Cleave and Dismantle for Mahoraga) while Sukuna regenerates, takes reduced damage and attacks more slowly (his attack cooldown is multiplied, configurable on the Stats page), for 20 seconds or until all trapped enemies die. Empty domain: it shatters and he dies. Only the first domain user in a match gets a domain. Preview runs the domain now.'}],
 stick:[{id:'swing',name:'ENCHANTED SWEEP',when:'Always',desc:'Charges for 2 seconds, then sweeps in a wide arc. The hit does a little damage and launches the target at constant speed; it takes damage on every wall it hits. Each extra hit on the same target adds one more wall (and more wall damage) before it stops.'}],
 xbow:[{id:'shoot',name:'CROSSBOW BOLT',when:'Always',desc:'Wanders and homes in like the Sword, aims at the nearest enemy and fires a bolt every second (configurable). Each shot kicks the crossbow backwards. Bolts pierce everything in their path and every hit adds damage to the next bolt. The crossbow itself does no damage. Preview: it keeps shooting the dummy (stuck at 1 HP) until you press Restart.'},
  {id:'recoil',kind:P,name:'RECOIL',when:'Passive',desc:'The crossbow is knocked back by every shot. Swords parry off the crossbow itself.'}],
 sword:[{id:'spin',name:'SPIN ATTACK',when:'Always',desc:'Spins and homes in on its target; every hit adds damage (the Super Sword also spins faster). Preview: it attacks the dummy for 5 seconds, then the dummy dies and it restarts.'},
  {id:'parry',kind:P,name:'PARRY',when:'Passive',desc:'His blade spins around him and hits harder after every hit (n+1). Touching another weapon (or the Stick) parries him and reverses his spin. After a parry he cannot be parried again for the parry cooldown, so he can attack instead of getting stunlocked.'}],
 ssword:[{id:'spin',name:'SPIN ATTACK',when:'Always',desc:'Spins and homes in on its target; every hit adds damage (the Super Sword also spins faster). Preview: it attacks the dummy for 5 seconds, then the dummy dies and it restarts.'},
  {id:'parry',kind:P,name:'PARRY',when:'Passive',desc:'Like Sword, but the spin speeds up with his damage and the blade turns redder with every hit. Touching another weapon (or the Stick) parries him. Shares the parry cooldown stat.'}]};
const ORDER={sans:{pre:['barrage','blaster','slam','wall']},mah:{pre:['sword','rush','shadow','eslash'],post:['sword','adSword','rush','adRush','shadow','eslash']},dup:{pre:[]},mutant:{pre:[]},
 wither:{pre:['barrage','charged','barrage','charged'],post:['dash','volley','barrage','dash','charged','volley']},
 opm:{pre:['punches','nPunch','hops','jumps'],post:['shops','flip','omni','serious']},
 knight:{pre:['star','orbit','track','rot','tunnel','box']},kaizo:{pre:['star','orbit','track','rot','tunnel','box']},grimm:{pre:['bats','dive','spikes','upper','pillars','puffer','tele','swarm']},ngrimm:{pre:['bats','dive','spikes','upper','pillars','puffer','tele','swarm','raze']},gojo:{pre:['blue','red','tp','maxRed','purple','tp','red','blueMax','purple200']},sukuna:{pre:['dismantle','cleave','spiderweb','divine','blackflash','lightning','wcs']},sword:{pre:[]},ssword:{pre:[]},stick:{pre:['swing']},xbow:{pre:[]}};
MOVES.grimm=[{id:'bats',name:'FIRE BATS',when:'Always',desc:'Opens his cloak and launches a horizontal wave of flaming bats across the arena, one after another, at alternating heights around the target.'},
 {id:'dive',name:'DIVE DASH',when:'Always',desc:'Teleports next to the target and dashes through it, then turns sharply and dashes a second time at an acute angle, like a V. Both dashes leave trails of scarlet flames.'},
 {id:'spikes',name:'CLOAK SPIKES',when:'Always',desc:'Plunges his cloak into the ground and thorny spikes erupt in columns across the whole arena, leaving narrow gaps to stand in. A second wave shifts the gaps.'},
 {id:'upper',name:'DASH UPPERCUT',when:'Always',desc:'Dashes at the target with a flaming claw slash, then launches into a fiery uppercut. The rain of fireballs afterwards is a stat (off for Grimm, used by Nightmare Grimm).'},
 {id:'pillars',name:'FLAME PILLARS',when:'Always',desc:'Hovers across the top of the arena and summons sequential geysers of scarlet fire right under the target. The fire lingers briefly.'},
 {id:'puffer',name:'PUFFERFISH BULLET HELL',when:'Always',desc:'Teleports to the centre, inflates, and unleashes dense rhythmic rings of red fireballs in every direction.'},
 {id:'tele',name:'SCARLET TELEPORTATION',when:'Always',desc:'Vanishes in crimson smoke between every strike, reappearing around the target to chain claw slashes and fireballs.'},
 {id:'swarm',name:'GRIMMCHILD SWARM',when:'Always',desc:'Summons winged Grimmkin around the edge of the arena that fire angled bursts of flame towards the centre.'}];
MOVES.kaizo=[...MOVES.knight.map(m=>({...m})),{id:'desp',dom:1,name:'STARFALL',when:'On death (domain)',desc:'When killed he teleports to the arena centre and opens a domain (time slows, everything outside freezes and fades to black). Inside, the Star Storm stars spiral into his body (absorbed stars hurt on contact), he pauses, roars and fires stars out one by one that slow down gradually, then they drift back and explode into fragments that only vanish when they hit an enemy. He then marks a thin slash across the whole arena and slashes for massive damage. The domain ends a second later: if every enemy inside is dead he lives on 1 health, otherwise he dies. He cannot be moved and takes no damage throughout.'}];
MOVES.ngrimm=[...MOVES.grimm.map(m=>({...m})),{id:'raze',name:'RAZE',when:'Always',desc:'Like Flame Pillars but untargeted: columns of fire geysers sweep across the whole arena, with gaps between the pillars the same size as the pillars.'}];
MOVES.ngrimm.find(m=>m.id==='dive').desc+='';MOVES.ngrimm.find(m=>m.id==='upper').desc='Dashes at the target with a flaming claw slash, launches into a fiery uppercut, then fireballs rain down across the arena.';

ORDER.warden={pre:['pulse','slam','boom'],post:['boom','slam','boom','pulse']};
ORDER.frieren={pre:['magic','zoltraak'],post:['judradjim','vollzanbel','doom','plasma','golem','zprime']};
MOVES.frieren=[{id:'mana',kind:P,name:'MANA SHIELDS',when:'Passive',desc:'Projectiles and melee attacks are completely blocked by hexagonal tiling mana shields, each block spending mana: weak attacks cost little and strong ones cost a lot. Her mana bar sits below her and turns redder as it runs low. She does not regenerate mana by herself, and with none left the shields fail. The shields also hold against sure-hit damage such as the Unlimited Void domain. Lasers and environmental hazards are blocked too.'},
 {id:'awaken',kind:P,name:'AWAKENING',when:'Below half health',desc:'At half health all of her mana is restored at once, she stops using Ordinary Magic and Zoltraak, and gains Judradjim, Vollzanbel, Doom, Plasma Ray, Stone Construct and Zoltraak Prime.'},
 {id:'magic',name:'ORDINARY MAGIC',when:'Always',desc:'Summons curving beams of light around her that home in on enemies.'},
 {id:'zoltraak',name:'ZOLTRAAK',when:'Always',desc:'A spell sigil appears in front of her and a narrow white beam, only a little wider than a ball, shoots out of it for heavy damage.'},
 {id:'judradjim',name:'JUDRADJIM',when:'Below half health',desc:'Raises a large ball of purple electricity above her, which fires arcs of purple lightning at the 3 enemies in the arena with the most health.'},
 {id:'vollzanbel',name:'VOLLZANBEL',when:'Below half health',desc:'A large geyser of crimson fire erupts from the bottom of the arena beneath an enemy.'},
 {id:'doom',name:'DOOM',when:'Below half health',desc:'A stationary miniature black hole with a very wide pull absorbs damaging rocks and debris from outside the arena. It then stops pulling, holds a shell of rocks, and explodes, firing the rocks everywhere at high speed.'},
 {id:'plasma',name:'PLASMA RAY',when:'Below half health',desc:'Fires a lone, thick thunderbolt of purple lightning at an enemy.'},
 {id:'golem',name:'STONE CONSTRUCT',when:'Below half health',desc:'Summons a brown Stone Golem (300 health, 1.3x size) that chases enemies, slams the ground and hurls boulders. At most 3 at a time.'},
 {id:'zprime',name:'ZOLTRAAK PRIME',when:'Below half health',desc:'A stronger Zoltraak: the same width as Zoltraak, black with white borders and streaks, shot from a matching sigil and lasting 2 seconds while it slowly follows the target.'},
 {id:'death',name:'FINAL GLANCE',when:'On death',desc:'Before dying she drops her staff and, with a mere glance, unleashes raw telekinetic mana pressure with no spell or gesture, blasting every enemy backward through the stone walls. Then she dies.'}];
ORDER.lace={pre:['triple','lunge','balestra','spiral'],post:['triple','lunge','balestra','spiral','moulinet']};
MOVES.lace=[{id:'triple',name:'TRIPLE CUT',when:'Always',desc:'Steps forward with three sweeping overhead pin slashes. If the target slips behind her she cancels the third swing into a parry or a backstep. Ends with a Flourish and a retreat.'},
 {id:'lunge',name:'DOUBLE & TRIPLE LUNGE',when:'Always',desc:'Levels her gilded pin and dashes across the arena in rapid thrusts: a single lunge in phase 1, double in phase 2 and triple in phase 3.'},
 {id:'balestra',name:'BALESTRA DIVE & SLASH CIRCLES',when:'Always',desc:'Leaps diagonally into the air with a spinning slash, then dives and skids across the floor. From phase 2 the skid leaves three large circles that detonate into white slashes.'},
 {id:'parry',kind:P,name:'PARRY & RIPOSTE',when:'After an attack, enemy too close',desc:'If an enemy is too close after an attack she holds her pin up and blocks any damage. If struck she retaliates with a quick forward flurry.'},
 {id:'spiral',name:'WALL-CHASE SPIRAL',when:'Target near a wall',desc:'Dashes at a target that is hugging an arena wall, swinging her pin in circles all the way.'},
 {id:'moulinet',name:'DOUBLE MOULINET',when:'Phase 3',desc:'Charges, then summons two white target circles one after the other on the target. Anyone caught is trapped in a storm of pin slashes and slammed down.'},
 {id:'flourish',kind:P,name:'FLOURISH & TOOL DEFLECT',when:'Finishes combos',desc:'Combos end with a fast pin flick that damages nearby targets and knocks thrown tools and other projectiles out of the air.'},
 {id:'retreat',kind:P,name:'EVASIVE RETREAT & LEDGE RECOVERY',when:'Between strikes',desc:'Glides backward after strikes to bait overextension, and when a blow sends her flying she quickly leaps back to the opposite side of the arena.'}];
ORDER.lostlace={pre:['tcut','llunge','tend','alunge','bal','atend','cols','proj','blob','wave','lmou']};
MOVES.lostlace=[{id:'void',kind:P,name:'DIVE',when:'After every attack',desc:'After each attack she sinks into the Void floor and resurfaces far away from every enemy. Inherently unbalanced: built to stand against Nightmare Grimm and Pure Vessel, and kept out of normal Random.'},
 {id:'parry',kind:P,name:'PARRY & RIPOSTE',when:'After an attack, enemy too close',desc:'If an enemy is too close after an attack she holds her pin up and blocks any damage. If struck she retaliates with a quick forward flurry, or by teleporting just above the ground behind the attacker, flurrying downwards, then leaping away.'},
 {id:'hop',kind:P,name:'ADVANCE & RETREAT',when:'Rarely, after an attack',desc:'Sometimes she hops one or two small steps toward or away from the target instead of diving.'},
 {id:'ldive',kind:P,name:'LASHING DIVE',when:'Phase 2+',desc:'Sometimes in phase 2, and always from phase 3, a column of Void tendrils lashes out where she sank as she resurfaces.'},
 {id:'tcut',name:'TRIPLE CUT',when:'Always',desc:'Three large overhead slashes, each stepping forward. A hit cancels the attack. The third swing is cancelled into a parry if the target is too close, or into Void Tendrils if it is far.'},
 {id:'llunge',name:'LASHING LUNGE',when:'Always',desc:'Steps back, then dashes with her pin extended, leaving Void tendrils lashing out of the ground behind her. Twice, then 60% a third lunge into a swipe, 20% Void Tendrils, 20% Balestra. A pin hit ends it with two slashes.'},
 {id:'tend',name:'VOID TENDRILS',when:'Always',desc:'Stands still and lashes out with long Void tendrils from her arm.'},
 {id:'alunge',name:'AERIAL LUNGE',when:'Always',desc:'Leaps, then lunges diagonally down at the target, deviating slightly and sliding after landing. A pin hit ends it with two slashes.'},
 {id:'bal',name:'BALESTRA',when:'Always',desc:'Leaps diagonally toward the target, slashing in a circle. A pin hit ends it with two slashes. At the height of the jump she performs an Aerial Lunge or Aerial Void Tendrils.'},
 {id:'atend',name:'AERIAL VOID TENDRILS',when:'Always',desc:'Leaps, lashes tendrils diagonally down at the target and is propelled backwards.'},
 {id:'cols',name:'VOID COLUMNS',when:'Phase 2+ (opens phase 2)',desc:'Waves her arms and summons four evenly spaced columns of Void tendrils that sprout as she starts an aerial attack.'},
 {id:'proj',name:'VOID PROJECTILES',when:'Phase 2+',desc:'Claps and points her pin, conjuring three glowing circles that fire arcing Void projectiles one after another. Sometimes performed in the air, leaping away afterwards.'},
 {id:'blob',name:'VOID BLOBS',when:'Phase 2+',desc:'Launches six evenly spaced Void blobs that arc out left and right. They burst into small circular slashes after landing. Sometimes performed in the air.'},
 {id:'wave',name:'VOID WAVES',when:'Phase 3+ (opens phase 3)',desc:'Dives and stays under while two massive Void waves sweep the arena, first one way and then the other. They destroy thrown tools and projectiles.'},
 {id:'lmou',name:'LOST MOULINET',when:'Phase 4 (opens phase 4)',desc:'Summons two to four circles, one on the target, and teleports through each in a whirlwind of slashes. Anyone caught is slashed and slammed into the floor. Otherwise she ends with a slam and Void tendrils around her.'}];
ORDER.asriel={pre:['fire','star','galacta','shock','saber','buster'],post:['wings']};
MOVES.asriel=[{id:'fire',name:'FIRE MAGIC',when:'Phase 1',desc:'Twin streams of rotating fireballs fall from the top of the arena, swaying side to side in dense, rhythmic columns.'},
 {id:'star',name:'STAR BLAZING',when:'Phase 1',desc:'A shower of multi-coloured stars from the upper corners that detonate mid-air into radial rings of smaller stars.'},
 {id:'galacta',name:'GALACTA BLAZING',when:'Phase 1',desc:'A Star Blazing volley, then a colossal star drops through the arena and explodes into a rapid, dense spiral of pellet stars.'},
 {id:'shock',name:'SHOCKER BREAKER',when:'Phase 1',desc:'Exclamation-mark warning zones are struck by towering lightning bolts, escalating to a wide sweeping lightning wave.'},
 {id:'saber',name:'CHAOS SABER',when:'Phase 1',desc:'Dual rainbow blades cleave across the arena in alternating slashes, scattering sparks across the center lane after each cut.'},
 {id:'buster',name:'CHAOS BUSTER',when:'Phase 1',desc:'His arm becomes a cannon that fires rapid energy bullets, then a massive rainbow laser that tracks slowly across the arena.'},
 {id:'goner',kind:P,name:'HYPER GONER',when:'At 0 HP in phase 1 (domain)',desc:'He cannot die yet. A domain opens in the middle of the arena (limited range in longform arenas) with a goat-skull vortex that slowly pulls enemies in and sucks in damaging diamonds, then the timeline shatters and he enters phase 2: far less health, heavy damage resistance.'},
 {id:'wings',name:'WINGED LASER WING-SWEEPS',when:'Phase 2',desc:'Spreads colossal prismatic wings across the background and fires overlapping volleys of star missiles and vertical rainbow beams from above.'},
 {id:'final',kind:P,name:'ANGEL OF DEATH',when:'At 0 HP in phase 2 (5 seconds)',desc:'Before dying he charges a massive rainbow beam from his chest that locks targets in place and surges in intensity for five seconds. Then he dies if enemies remain.'}];
MOVES.warden=[{id:'rage',kind:P,name:'ANGER & LOCK-ON',when:'Passive',desc:'Neutral and slow at first, attacking only now and then. Once one enemy has hit it enough times it enrages, locks on to that enemy until they die and attacks far more often. It takes reduced damage throughout.'},
 {id:'emerge',kind:P,name:'SCULK EMERGENCE & BURROWING',when:'Passive',desc:'On reaching maximum anger it sinks into the floor and erupts violently, pushing nearby entities aside. Once its target is dead and the threat goes silent, it burrows back beneath the floor, calms down and later resurfaces.'},
 {id:'roar',kind:P,name:'ENRAGED ROAR',when:'Passive',desc:'Lets out a deafening, chest-rattling roar after erupting, then enters a frenzied sprint with dramatically increased movement speed.'},
 {id:'sniff',kind:P,name:'VIBRATION TRACKING & SNIFF',when:'Passive',desc:'Its head tendrils sense footsteps and movement while it sniffs the air. It can target and hit enemies hidden or untouchable to others, such as those hiding underground or in afterimages.'},
 {id:'boom',name:'SONIC BOOM',when:'Always',desc:'Charges energy in its glowing ribcage, then fires a piercing blue shockwave beam straight at its target. The beam passes through walls and hits everything along its line, but shields, armor, dodges and other defenses still work against it.'},
 {id:'slam',name:'MELEE SLAM',when:'Always',desc:'Lunges close and swings its massive arms downward in a devastating close-range blow that launches targets backward.'},
 {id:'pulse',name:'DARKNESS PULSE',when:'Always',desc:'Emits waves of pitch-black vibration that damage nearby enemies and blind them. Blinded enemies cannot target the Warden.'}];
ORDER.edragon={pre:['fireball','breath','dive','buffet']};
MOVES.edragon=[{id:'crystals',kind:P,name:'END CRYSTALS',when:'On spawn & at half health',desc:'Summons End Crystals when it spawns and again at half health. Each crystal has 1 health and explodes when attacked, or on its own after a set time. While any crystal is active the Ender Dragon is invulnerable and untargetable, but it can still attack.'},
 {id:'regen',kind:P,name:'END CRYSTAL REGENERATION',when:'Passive',desc:'The half-health crystals tether to it with glowing healing beams, rapidly restoring its health until they are destroyed.'},
 {id:'shield',kind:P,name:'PERCH IMMUNITY SHIELD',when:'Passive',desc:'While perched it is completely immune to arrows and other ranged projectiles, deflecting them back in flames and forcing melee combat.'},
 {id:'terrain',kind:P,name:'TERRAIN DESTRUCTION',when:'Passive',desc:'Plows straight through hazards and cover in its way during its dive, obliterating enemy projectiles and zones on contact.'},
 {id:'fireball',name:'DRAGON FIREBALL',when:'Always',desc:'Spits volatile purple fireballs that detonate on impact, spreading a lingering cloud of toxic Dragon\'s Breath across the ground.'},
 {id:'breath',name:'DRAGON\'S BREATH (PERCH)',when:'Always',desc:'Lands at the centre of the arena and sweeps its head side to side, spewing a wide, sustained cone of purple acid clouds.'},
 {id:'buffet',name:'WING BUFFET & KNOCKBACK',when:'Always',desc:'Slams its massive wings downward, launching nearby targets high into the air for heavy fall damage.'},
 {id:'dive',name:'AERIAL DIVE CHARGE',when:'Always',desc:'Swoops across the arena in a fast, sweeping pass, ramming targets and scattering them to the sides.'}];
MOVES.psoul=[{id:'ctrl',kind:P,name:'PLAYER CONTROL',when:'Passive',desc:'Controlled by you like the Soul, but it has no main attack. Move with WASD (or the arrow keys), or with the disc dpad. Special characters are never picked by Random or True Random.'},
 {id:'parry',kind:P,name:'PARRY',when:'Q or the PARRY button',desc:'The Pure Soul flashes white for half a second. A hit in that window freezes the game briefly. A parried projectile (including hollow purple, arrows and skulls) is reflected back at the attacker as a white copy of that projectile; a parried melee or dash attack grants immunity and the Pure Soul answers with a flurry of near-horizontal cross-stitch slashes on the attacker. A parried beam or arena hazard instead heals a little health. Failed and successful parries have different cooldowns. Cooldowns, window, hitstop and slash stats are in Stats.'}];
MOVES.soul=[{id:'ctrl',kind:P,name:'PLAYER CONTROL',when:'Passive',desc:'Entirely controlled by you. The camera is locked on the Soul in Focus Mode. Move with WASD (or the arrow keys), or with the translucent disc dpad at the bottom left. Special characters are never picked by Random or True Random.'},
 {id:'slash',kind:P,name:'SLASH',when:'Click or aim',desc:'Click (or tap) in a direction to swing a slash in an arc that way, or drag the aim joystick at the bottom right to aim and slash. Damage, cooldown, reach and arc width are set in Stats. While aiming with the joystick a live reticle shows where the slash will go, and the slash is released when you let go of the stick.'},
 {id:'yellow',kind:P,name:'YELLOW SOUL MODE',when:'Hotkey (Tab) or button',desc:'Press the hotkey (default Tab, rebindable under Settings > Keybinds) or the YELLOW button beside the aim joystick to switch modes. The Yellow Soul is aimed manually: hold the mouse button (it shoots toward the cursor) or drag the aim stick (it shoots the way you aim, with the live reticle), or hold Space to shoot the way it last aimed. It can only have a few bullets on screen at once (that is its cooldown), and they are low-damage yellow bullets. Press again to go back to the red Soul.'}];
ORDER.hk={pre:['triple','lunge','parry','pillars','spit','volley','slam']};ORDER.pv={pre:['triple','lunge','parry','daggers','pillars','focus','tendril','blitz']};
MOVES.hk=[{id:'chains',kind:P,name:'ANCHORED CHAINS',when:'On spawn',desc:'Spawns invulnerable, immovable and untargetable, bound by translucent chains held by two small anchors at the arena sides. The enemy must destroy the anchors to break the chains. He then roars and his attacks begin.'},
 {id:'triple',name:'TRIPLE SLASH',when:'Always',desc:'Lunges forward with three sweeping, wide-arcing nail strikes that push the target backward.'},
 {id:'lunge',name:'LUNGE DASH',when:'Always',desc:'Lowers his nail and charges horizontally across the entire length of the battlefield in a rapid, grounded thrust.'},
 {id:'parry',name:'PARRY & COUNTER',when:'Always',desc:'Holds his nail up in a defensive stance. Striking him negates the hit and triggers an immediate, blindingly fast horizontal counter-slash.'},
 {id:'pillars',name:'PILLAR SLAM & FLAME GEYSERS',when:'Always',desc:'Leaps into the air and slams his nail into the floor, erupting towering pillars of orange Infection flame across the arena with narrow gaps between them.'},
 {id:'spit',name:'INFECTION SPIT BARRAGE',when:'Always',desc:'Tilts his head back and spews a chaotic, arcing fountain of glowing orange Infection blobs across the centre of the arena.'},
 {id:'volley',name:'INFECTION SHOT VOLLEY',when:'Always',desc:'Hovers mid-air and fires rapid, straight streams of orange orbs at the target, alternating the angle each stream.'},
 {id:'slam',name:'BOUNCING INFECTION SLAM',when:'Always',desc:'Floats above the battlefield and slams repeatedly onto the ground like a heavy weight, scattering bouncing Infection globs on every impact.'}];
MOVES.pv=[{id:'triple',name:'TRIPLE SLASH (SOUL-INFUSED)',when:'Always',desc:'Sweeps forward with three massive, lightning-fast nail arcs covering half the arena with extended soul-blade range.'},
 {id:'lunge',name:'LUNGE THRUST',when:'Always',desc:'Teleports into position and rockets across the arena floor in a near-instantaneous horizontal nail thrust.'},
 {id:'parry',name:'PARRY & RIPOSTE',when:'Always',desc:'Raises its nail in a brief, silent guard stance. Hitting it negates the hit and unleashes an immediate, sweeping soul-enhanced counter-slash.'},
 {id:'daggers',name:'SOUL DAGGERS',when:'Always',desc:'Fans out a wide spread of glowing white soul daggers from its cloak, firing them rapidly in a tight, fan-shaped barrage across the screen.'},
 {id:'pillars',name:'PILLAR SLAM & SOUL SWORDS',when:'Always',desc:'Plunges down from midair to slam its nail into the floor, summoning rows of towering white soul blades that erupt vertically from the ground.'},
 {id:'focus',name:'FOCUS EXPLOSION',when:'Always',desc:'Channels soul energy into a massive, expanding white sphere around itself before detonating smaller secondary spheres randomly across the arena.'},
 {id:'tendril',name:'VOID TENDRILS',when:'Low health',desc:'At low health it opens its shell and lashes out a sweeping wave of writhing black Void tendrils horizontally across half the arena.'},
 {id:'blitz',name:'TELEPORTATION BLITZ',when:'Always',desc:'Vanishes and reappears in pure white flashes between every attack, chaining aerial dives, lunges and dagger volleys with almost zero downtime.'}];
const VERSION='V20.1';
/* user move names and move order (set on the Moves page) */
const MVNAMES='ballfights.mvnames.v1',MVORDER='ballfights.mvorder.v1';
function loadMvNames(){try{return JSON.parse(localStorage.getItem(MVNAMES)||'{}')||{};}catch(e){return{};}}
function saveMvNames(o){try{localStorage.setItem(MVNAMES,JSON.stringify(o));}catch(e){}}
function mvName(c,id,def){const n=(loadMvNames()[c]||{})[id];return n||def;}
function loadMvOrder(){try{return JSON.parse(localStorage.getItem(MVORDER)||'{}')||{};}catch(e){return{};}}
function saveMvOrder(o){try{localStorage.setItem(MVORDER,JSON.stringify(o));}catch(e){}}
function mvSort(c,ms){const o=loadMvOrder()[c]||[];if(!o.length)return ms.slice();const ix=m=>{const i=o.indexOf(m.id);return i<0?999:i;};return ms.map((m,i)=>[m,i]).sort((a,b)=>ix(a[0])-ix(b[0])||a[1]-b[1]).map(q=>q[0]);}
const MVKEY='ballfights.moves.v1';
function loadMv(){try{return JSON.parse(localStorage.getItem(MVKEY))||{}}catch(e){return{}}}
function saveMv(o){try{localStorage.setItem(MVKEY,JSON.stringify(o))}catch(e){}}
function moveOn(c,id,mv){mv=mv||loadMv();return !(mv[c]&&mv[c][id]===false);}
/* ---- persistence (localStorage) ---- */
const KEY='ballfights.stats.v2',CFG='ballfights.cfg.v2';
function loadOv(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function saveOv(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function loadStats(){const ov=loadOv(),r={};for(const s of SECTIONS){r[s.id]={};for(const [k,,d] of s.stats){const v=ov[s.id]&&ov[s.id][k];r[s.id][k]=typeof v==='number'&&isFinite(v)?v:d;}}return r;}
function loadCfg(){try{return JSON.parse(localStorage.getItem(CFG))||null}catch(e){return null}}
function saveCfg(c){try{localStorage.setItem(CFG,JSON.stringify(c))}catch(e){}}
