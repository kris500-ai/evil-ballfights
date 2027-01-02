/* ===== BALL FIGHTS data. Every number the fights use lives in SECTIONS (edit it on the Stats page). =====
   Health and damage defaults are the shorts' values x5. To add a character: add a section with char:true,
   give it stats, then add its moves in js/attacks.js. */
const X=5;
const TEAMS=[{n:'Red',c:'#ff4d4d'},{n:'Yellow',c:'#ffd84a'},{n:'Green',c:'#22d82e'},{n:'Blue',c:'#2f6bff'}];
const FFA=['#ff4d4d','#ffd84a','#22d82e','#2f6bff','#ff9a2e','#4ac8ff','#9d6bff','#ffffff'];
const SPRITES={"punch":{"cw":48,"ch":40,"cols":8,"pv":[17,21],"d":[60,60,60,60,60,60,60,60,60,60,60]},"spark":{"cw":64,"ch":64,"cols":8,"pv":[32,32],"d":[80,80,80,80,80,80,80,80]},"ring":{"cw":120,"ch":52,"cols":8,"pv":[60,30],"d":[70,70,70,70,70,70,70,70,70,70,70,70,70,70,70,70]},"dust":{"cw":72,"ch":40,"cols":8,"pv":[36,33],"d":[70,70,70,70,70,70,70,70,70,70,70,70,70,70]},"rock":{"cw":64,"ch":56,"cols":8,"pv":[30,44],"d":[60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60,60]},"poof":{"cw":48,"ch":48,"cols":8,"pv":[24,28],"d":[70,70,70,70,70,70,70,70,70,70,70,70,70]},"slam":{"cw":128,"ch":64,"cols":8,"pv":[64,44],"d":[70,70,70,70,70,70,70,70,70,70,70,70,70,70,70,70,70,70,70]}};
/* [key, label, default, unit] */
const SECTIONS=[
 {id:'match',title:'Match',stats:[['dnSc','Damage number size scaling (0 keeps every number the old fixed size; higher makes big hits larger)',.6,'x'],['clip','Clip length (shortform)',120,'seconds'],['clipL','Clip length (both Longform arenas)',1200,'seconds'],['clipB','Clip length (boss arena)',1200,'seconds'],['domCd','Domain cooldown (shortform): after a domain ends, Gojo and Sukuna cannot start one',1,'seconds'],['domCdL','Domain cooldown (longform and boss arena)',5,'seconds'],['seed','Random seed',784901230,'number'],
  ['pk','Health pickup (both Longform arenas)',100,'HP'],['pkInt','Health pickup interval (Longform small; first one at the same time)',20,'seconds'],['pkP','Health pickups per end of the plus (Longform)',1,'count'],['pkPInt','Health pickup interval (Longform; first ones at the same time)',30,'seconds'],['pkB','Health packs (boss arena, one per corner)',100,'HP'],['pkBInt','Health pack interval (boss arena)',15,'seconds'],['bk','Boss attack and effect scale (Boss arena)',4,'multiplier'],['bossParty','Party health multiplier (Boss arena)',5,'multiplier']]},
 {id:'wither',title:'Wither',char:true,name:'Wither',fill:'#24252b',line:'#7a7d8a',text:'#fff',stats:[
  ['hp','Health',600,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],
  ['bdDmg','Birth Detonation',10*X,'damage'],['bdR','Birth Detonation blast (radius)',330,'radius px'],
  ['skDmg','Skull Fire: damage (each)',12,'damage'],['skN','Skull Fire: skulls per barrage',3,'count'],['skWin','Skull Fire: launch window',1.5,'seconds'],['skR','Skull Fire: blast (radius)',70,'radius px'],['skTurn','Skull Fire: homing turn rate',1.1,'radians/s'],
  ['sbV','Skull Barrage: volleys',3,'count'],['sbN','Skull Barrage: skulls per volley',2,'count'],['sbAng','Skull Barrage: divergence angle',90,'degrees'],['sbDmg','Skull Barrage: damage (each)',16,'damage'],['sbTurn','Skull Barrage: homing turn rate',2.2,'radians/s'],
  ['chDmg','Charged Blue Skull',12*X,'damage'],['chN','Charged Blue Skulls fired',1,'count'],['chR','Charged Blue Skull blast (radius)',125,'radius px'],['chTurn','Charged Blue Skull homing turn rate',.7,'radians/s'],
  ['arFrac','Wither Armor activates below',.5,'fraction'],['arMul','Wither Armor damage taken',.5,'multiplier'],
  ['dsDmg','Dashing Charge',8*X,'damage'],['dsN','Dashing Charges per use',2,'count'],
  ['smDmg','Skeleton Summon blast',8*X,'damage'],['smN','Wither Skeletons summoned',4,'count'],['smR','Skeleton Summon blast (radius)',115,'radius px'],
  ['ddDmg','Death Detonation',10*X,'damage'],['ddR','Death Detonation blast (radius)',330,'radius px'],['ddT','Death Detonation charge time',3,'seconds'],
  ['gap','Time between attacks',4.5,'seconds']]},
 {id:'pfx',title:'Poison effect',stats:[['tick','Poison tick',1,'damage'],['int','Tick interval',.66,'seconds'],['dur','Duration after a hit',100,'seconds'],['minions','Tick duplicates and minions',1,'0 or 1']]},
 {id:'wfx',title:'Wither effect',stats:[['tick','Decay tick',1*X,'damage'],['int','Tick interval',.66,'seconds'],['dur','Duration after a hit',7,'seconds'],['minions','Tick duplicates and minions',1,'0 or 1']]},
 {id:'skel',title:'Wither Skeleton',stats:[['hp','Health (each)',10*X,'HP'],['ifr','Immunity frames after a hit',.3,'seconds'],['sword','Stone sword',4*X,'damage'],['cd','Sword cooldown',1,'seconds']]},
 {id:'mutant',title:'Mutant',char:true,name:'Mutant',fill:'#26c538',line:'#319a42',text:'#000',rndBl:1,stats:[
  ['hp','Health',600,'HP'],['ifr','Immunity frames after a hit',.1,'seconds'],['contact','Contact damage (original; clones scale with their damage multiplier)',15,'damage'],
  ['per','Mutants made per split',1,'count'],['int','Division interval',7,'seconds'],['cap','Swarm cap',128,'clones'],
  ['hpMin','Clone health: minimum (multiplier of its parent)',.5,'multiplier'],['hpMax','Clone health: maximum (multiplier of its parent)',1.7,'multiplier'],
  ['dmgMin','Clone damage: minimum (multiplier of its parent)',.5,'multiplier'],['dmgMax','Clone damage: maximum (multiplier of its parent)',2,'multiplier'],
  ['szMin','Clone size: minimum (multiplier of its parent)',.7,'multiplier'],['szMax','Clone size: maximum (multiplier of its parent)',1.3,'multiplier'],
  ['pLeech','Chance a clone is a Leech',0.01,'fraction'],['pRegen','Chance a clone is a Regen',0.01,'fraction'],['pPoison','Chance a clone is a Poison',0.01,'fraction'],
  ['leech','Leech: share of damage dealt that heals the clone',.5,'fraction'],['regen','Regen: health restored per second',2,'HP/s']]},
 {id:'dup',title:'Duplicator',char:true,name:'Duplicator',fill:'#ff00ff',line:'#000000',text:'#000',stats:[
  ['hp','Health',800,'HP'],['ifr','Immunity frames after a hit',.1,'seconds'],['contact','Contact damage',12,'damage'],
  ['per','Duplicates made per split',1,'count'],['int','Duplication interval',4,'seconds'],['cap','Swarm cap',128,'clones']]},
 {id:'knight',title:'Roaring Knight',char:true,name:'Roaring Knight',fill:'#000000',line:'#ffffff',text:'#fff',stats:[
  ['hp','Health',600,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['dr','Innate damage reduction',40,'%'],
  ['starN','Star Storm: stars fired',10,'count'],['starNL','Star Storm: stars fired (longform)',25,'count'],['starVL','Star Storm: speed multiplier (longform)',1.8,'multiplier'],['starDmg','Star Storm: star contact damage',15,'damage'],['fragN','Star Storm: fragments per star',6,'count'],['fragDmg','Star Storm: fragment damage',5,'damage'],
  ['starSwN','Star Storm: stars that also shoot a sword',0,'count'],['starSwDmg','Star Storm: shot sword damage',0,'damage'],
  ['swN','Orbiting Swords: swords',6,'count'],['swDmg','Orbiting Swords: damage each',20,'damage'],['trN','Tracking Swords: swords',12,'count'],['trDmg','Tracking Swords: damage each',4*X,'damage'],['trInt','Tracking Swords: launch interval',0.4,'seconds'],
  ['rsN','Rotating Slash: slashes',3,'count'],['rsBl','Rotating Slash: blades in the first slash',2,'count'],['rsDmg','Rotating Slash: damage per slash',6*X,'damage'],
  ['tnN','Sword Tunnel: swords per row',19,'count'],['tnDmg','Sword Tunnel: sword contact damage',2*X,'damage'],['tnVol','Sword Tunnel: circle volley damage per sword',8*X,'damage'],['tnV','Sword Tunnel: sword speed (shortform)',640,'px/s'],['tnVL','Sword Tunnel: sword speed (longform)',1800,'px/s'],['tnVS','Sword Tunnel: circle volley speed (shortform)',3500,'px/s'],['tnVSL','Sword Tunnel: circle volley speed (longform)',8000,'px/s'],
  ['bxN','Box Splitter: cuts',4,'count'],['bxDmg','Box Splitter: cut damage',10*X,'damage'],['bxPN','Box Splitter: projectiles per side',8,'count'],['bxPNL','Box Splitter: projectiles per side (longform)',20,'count'],['bxPDmg','Box Splitter: projectile damage',10,'damage'],
  ['gap','Time between attacks',5,'seconds']]},
 {id:'mah',title:'Mahoraga',char:true,name:'Mahoraga',fill:'#cfcfcf',line:'#777777',text:'#fff',stats:[
  ['hp','Health',600,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['sz','Size (compared to a normal ball)',1,'multiplier'],
  ['adAtk','Attacks every other fighter must make before he adapts (shortform)',3,'count'],['adAtkL','Attacks every other fighter must make before he adapts (longform)',2,'count'],['nreg','Base regeneration once adapted (shortform)',2,'HP/s'],['nregL','Base regeneration once adapted (longform)',5,'HP/s'],['regen','Regeneration after taking an adapted attack (heals the damage back)',300,'HP/s'],['dr','Damage reduction (overall, always on)',10,'%'],['adSwHit','Hits from a one-attack fighter (Sword, Super Sword, Crossbow, Speedy, Orbislam) before he adapts in a 1v1',6,'count'],['adDupHit','Hits from Duplicator before he adapts',10,'count'],
  ['swDmg','Sword of Extermination',3.3*X,'damage'],['swN','Sword of Extermination: slashes per use',3,'count'],['spDmg','Sword of Extermination: splash damage',1.8*X,'damage'],['spR','Sword of Extermination: splash radius (radius)',70,'radius px'],
  ['rsDmg','Seismic Rush',4.8*X,'damage'],['rsN','Seismic Rush: rushes per use',2,'count'],['rsR','Seismic Rush: radius (radius)',100,'radius px'],
  ['esDmg','Energy-Transmuted Slash',3.3*X,'damage'],['esN','Energy-Transmuted Slash: slashes per use',3,'count'],['esAng','Energy-Transmuted Slash: cone angle',60,'degrees'],['esLen','Energy-Transmuted Slash: reach',1100,'px'],
  ['shDmg','Shadow Emergence',3.3*X,'damage'],['shN','Shadow Emergence: ambushes per use',4,'count'],
  ['adSw','Adapted Sword of Extermination',17,'damage'],['adSwR','Adapted Sword: radius (radius)',150,'radius px'],
  ['adRs','Adapted Seismic Rush',23,'damage'],['adRsR','Adapted Rush: radius (radius)',240,'radius px'],['adGap','Adapted attack interval',2.3,'seconds'],
  ['gap','Time between attacks before adapting',5,'seconds']]},
 {id:'sans',title:'Sans',char:true,name:'Sans',fill:'#ffffff',line:'#777777',text:'#000',stats:[
  ['hp','Health',1,'HP'],['dodges','Dodges',36,'dodges'],['dgIfr','Immunity frames after each dash',0.25,'seconds'],
  ['bbN','Bone Barrage: waves',8,'count'],['bbDmg','Bone Barrage: damage per wave hit',20,'damage'],
  ['gbN','Gaster Blaster: beams',4,'count'],['gbDmg','Gaster Blaster: damage per beam',38,'damage'],
  ['gsN','Gravity Slam: slams',4,'count'],['gsDmg','Gravity Slam: damage per slam',25,'damage'],
  ['krTick','KARMA Drain: damage per tick',1,'damage'],['krInt','KARMA Drain: tick interval',1,'seconds'],['krDur','KARMA Drain: duration after a hit',10,'seconds'],['krStack','KARMA Drain: tick speed-up per extra stack',0.7,'multiplier'],['krMax','KARMA Drain: max stacks',10,'count'],
  ['bwN','Bone Wall: waves',8,'count'],['bwDmg','Bone Wall: damage per wave hit',20,'damage'],
  ['bcN','Blaster Circle: blasters',30,'count'],['bcDmg','Blaster Circle: damage per beam',1*X,'damage'],['bcCh','Blaster Circle: charge time',.9,'seconds'],
  ['gpN','Gravity Pierce: slams',3,'count'],['gpDmg','Gravity Pierce: damage per slam',50,'damage'],['gpTrap','Gravity Pierce: trap time',1,'seconds'],
  ['gap','Time between attacks',2.7,'seconds']]},
 {id:'opm',title:'One Punch Man',char:true,name:'One Punch Man',fill:'#f2c933',line:'#6b5a14',text:'#fff',rndBl:1,stats:[
  ['hp','Health',550,'HP'],['ifr','Immunity frames after a hit',0,'seconds'],['lsHeal','Serious Mode: health restored on entering it (fraction of max HP, can be above 1)',0.2,'fraction'],['lsDR','Serious Mode: damage reduction',68,'%'],
  ['npN','Consecutive Normal Punches: punches',5,'count'],['npDmg','Consecutive Normal Punches: damage each',12,'damage'],
  ['npuDmg','Normal Punch',24*X,'damage'],['npuCh','Normal Punch: charge time',.3,'seconds'],
  ['hpN','Normal Side Jumps: punches',5,'count'],['hpDmg','Normal Side Jumps: damage each',12,'damage'],
  ['omN','Normal Volley: strikes',8,'count'],['omDmg','Normal Volley: damage each',12,'damage'],
  ['tfN','Serious Table Flip: debris volleys',5,'count'],['tfD','Serious Table Flip: debris per volley',4,'count'],['tfDmg','Serious Table Flip: damage per debris',12,'damage'],
  ['shN','Serious Side Hops: afterimages',36,'count'],['shDur','Serious Side Hops: duration',4,'seconds'],['shRate','Serious Side Hops: punches per second',6,'count'],['shRot','Serious Side Hops: afterimage rotation speed',14,'radians/s'],['shDmg','Serious Side Hops: punch damage',3.6*X,'damage'],
  ['omxN','Omni Serious Punch: afterimages',8,'count'],['omxDmg','Omni Serious Punch',400,'damage'],['omxSlow','Omni Serious Punch: time slow',.25,'multiplier'],
  ['spDmg','Serious Punch',84*X,'damage'],['spCh','Serious Punch: charge time',.66,'seconds'],
  ['gap','Time between attacks',4,'seconds']]},
 {id:'sword',title:'Sword',char:true,name:'Sword',fill:'#ff6666',line:'#000000',text:'#000',stats:[
  ['hp','Health',950,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['dmg0','First hit damage',1*X,'damage'],['dmgInc','Damage added after every hit',8.5,'damage'],
  ['spin','Spin speed',5,'radians/s'],['len','Sword length',100,'px'],['mv','Move speed',240,'px/s'],['turn','Homing turn rate',1.4,'radians/s'],['pcd','Parry cooldown (no new parry for this long)',1,'seconds']]},
 {id:'ssword',title:'Super Sword',char:true,name:'Super Sword',fill:'#ffffff',line:'#e0202a',text:'#000',rndBl:1,stats:[
  ['hp','Health',1500,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['dmg0','First hit damage',2.4*X,'damage'],['dmgInc','Damage added after every hit',2.4*X,'damage'],
  ['spin','Base spin speed (scales with damage)',5,'radians/s'],['maxSpin','Max spin speed',30,'radians/s'],['spinGain','Spin speed gained per hit',0.5,'radians/s'],['tint','Hits for the sword to turn fully red',20,'count'],['len','Sword length',100,'px'],['mv','Move speed',240,'px/s'],['turn','Homing turn rate',1.4,'radians/s'],['pcd','Parry cooldown (no new parry for this long)',0.2,'seconds']]},
 {id:'scepter',title:'Scepter',char:true,name:'Scepter',fill:'#FDA7EB',line:'#000000',text:'#000',stats:[
  ['hp','Health',1000,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['dmg0','First hit damage',9,'damage'],['dmgInc','Damage added after every hit',5,'damage'],
  ['spin','Spin speed',5,'radians/s'],['len','Scepter length',100,'px'],['mv','Move speed',240,'px/s'],['turn','Homing turn rate',1.4,'radians/s'],['pcd','Parry cooldown (no new parry for this long)',1,'seconds'],['ls','Lifesteal: fraction of the damage she deals that heals her',.5,'multiplier']]},
 {id:'dagger',title:'Dagger',char:true,name:'Dagger',fill:'#00ff00',line:'#000000',text:'#000',stats:[
  ['hp','Health',1000,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['dmg0','Hit damage',9,'damage'],['dmgInc','Damage added after every hit',0,'damage'],
  ['spin','Starting spin speed (1.5x the Sword)',7.5,'radians/s'],['spinGain','Spin speed gained per hit (no limit)',0.5,'radians/s'],['rehit','Re-hit delay on one enemy, as a share of one revolution',0.9,'x'],['len','Dagger length',67,'px'],['mv','Move speed',240,'px/s'],['turn','Homing turn rate',1.4,'radians/s'],['pcd','Parry cooldown (no new parry for this long)',1,'seconds']]},
 {id:'sdagger',title:'Super Dagger',char:true,name:'Super Dagger',fill:'#ffffff',line:'#00ff00',text:'#000',rndBl:1,stats:[
  ['hp','Health',1000,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['dmg0','Hit damage',9,'damage'],['dmgInc','Damage added after every hit',0,'damage'],
  ['spin','Starting spin speed (1.5x the Sword)',7.5,'radians/s'],['spinGain','Spin speed gained per hit (no limit)',0.5,'radians/s'],['rehit','Re-hit delay on one enemy, as a share of one revolution',0.9,'x'],['len','Dagger length (2x the Dagger)',134,'px'],['mv','Move speed',240,'px/s'],['turn','Homing turn rate',1.4,'radians/s'],['pcd','Parry cooldown (no new parry for this long)',1,'seconds']]},
 {id:'flail',title:'Flail',char:true,name:'Flail',fill:'#FFAB86',line:'#000000',text:'#000',stats:[
  ['hp','Health',1000,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['dmg0','First hit damage',9,'damage'],['dmgInc','Damage added after every hit',5,'damage'],
  ['spin','Handle spin speed',4,'radians/s'],['hlen','Handle length',34,'px'],['chain','Chain length',130,'px'],['hr0','Flailhead starting radius (x ball radius)',0.5,'multiplier'],['grow','Flailhead growth per hit',3.8,'px'],
  ['grav','Flailhead gravity',900,'px/s/s'],['stiff','Chain stiffness (pulls the head back when stretched)',260,'strength'],['tick','Damage interval while an enemy stays inside the flailhead',1,'seconds'],
  ['mv','Move speed',240,'px/s'],['turn','Homing turn rate',1.4,'radians/s'],['pcd','Parry cooldown (no new parry for this long)',1,'seconds']]},
 {id:'xbow',title:'Crossbow',char:true,name:'Crossbow',fill:'#74a02c',line:'#000000',text:'#000',stats:[
  ['hp','Health',550,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['dmg0','First bolt damage',1.5,'damage'],['dmgInc','Damage added to the next bolt after every hit',2.25,'damage'],
  ['rate','Time between bolts',1,'seconds'],['recoil','Recoil: kick-back speed per shot',200,'px/s'],['boltV','Bolt speed',500,'px/s'],['aimTurn','Rotation speed (it cannot aim)',2.5,'radians/s'],['len','Crossbow size',80,'px'],['mv','Move speed',240,'px/s'],['turn','Homing turn rate',1.4,'radians/s']]},
 {id:'stick',title:'Stick',char:true,name:'Stick',fill:'#8a5cc7',line:'#2a1545',text:'#fff',stats:[
  ['hp','Health',850,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['dmg','Stick hit damage (the sweep itself)',30,'damage'],['wallDmg','Damage on every wall hit while flying',10,'damage'],['chg','Charge time',2,'seconds'],['sw','Swing time',.3,'seconds'],
  ['crawl','Creep speed toward the target while charging',330,'px/s'],['kbV','Knockback speed',3200,'px/s'],['bnc0','Bounces on the first hit',1,'count'],['bncInc','Extra bounces added by every further hit',1,'count'],['len','Stick length',100,'px'],['hstop','Hitstop when the sweep connects',0.6,'seconds'],['gap','Time between attacks',3.4,'seconds']]},
 {id:'grimm',title:'Grimm',char:true,name:'Grimm',fill:'#2a2d33',line:'#e85a5c',text:'#fff',stats:[
  ['hp','Health',600,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],
  ['batN','Fire Bats: bats in the wave',4,'count'],['batInt','Fire Bats: time between bats',.35,'seconds'],['batDmg','Fire Bats: damage each',6*X,'damage'],['batSp','Fire Bats: bat speed',700,'px/s'],['batGap','Fire Bats: height difference between alternating rows',90,'px'],
  ['dvTel','Dive Dash: warning time',.6,'seconds'],['dvSp','Dive Dash: dash speed',1700,'px/s'],['dvDmg','Dive Dash: damage',8.4*X,'damage'],['dvTrDmg','Dive Dash: flame trail damage per tick',1*X,'damage'],['dvTrLife','Dive Dash: flame trail lifetime',1.2,'seconds'],['dvAng','Dive Dash: angle between the two dashes',45,'degrees'],['dvLen','Dive Dash: maximum length of each dash',650,'px'],
  ['spW','Cloak Spikes: spike width',46,'px'],['spGap','Cloak Spikes: gap between spikes',120,'px'],['spWaves','Cloak Spikes: waves',2,'count'],['spTel','Cloak Spikes: warning time',1,'seconds'],['spDmg','Cloak Spikes: damage',7.2*X,'damage'],['spContact','Cloak Spikes: contact damage while the spikes are out (per tick)',2*X,'damage'],
  ['upDmg','Dash Uppercut: huge claw slash damage',7*X,'damage'],['upRain','Dash Uppercut: large fireballs fired after the slash',5,'count'],['upRainDmg','Dash Uppercut: fireball damage',6*X,'damage'],
  ['flN','Flame Pillars: pillars',4,'count'],['flInt','Flame Pillars: time between pillars',.6,'seconds'],['flR','Flame Pillars: pillar radius',60,'radius px'],['flDmg','Flame Pillars: eruption damage',7*X,'damage'],['flLinger','Flame Pillars: how long the fire lingers',1,'seconds'],['flTick','Flame Pillars: lingering damage per tick',1.5*X,'damage'],
  ['pfRings','Pufferfish Bullet Hell: rings',7,'count'],['pfN','Pufferfish Bullet Hell: fireballs per ring',18,'count'],['pfInt','Pufferfish Bullet Hell: time between rings',.55,'seconds'],['pfDmg','Pufferfish Bullet Hell: damage each',3.5*X,'damage'],['pfSp','Pufferfish Bullet Hell: fireball speed',300,'px/s'],['pfDR','Pufferfish Bullet Hell: damage reduction while puffed up',40,'%'],['pfCurve','Pufferfish Bullet Hell: fireball curve (each ring curves the opposite way; 0 = straight)',0,'rad/s'],
  
  ['gcN','Grimmchild Swarm: Grimmkin summoned',4,'count'],['gcDur','Grimmchild Swarm: how long they stay',6,'seconds'],['gcInt','Grimmchild Swarm: time between bursts',1.2,'seconds'],['gcBurst','Grimmchild Swarm: fireballs per burst',3,'count'],['gcDmg','Grimmchild Swarm: fireball damage',2.5*X,'damage'],
  ['gap','Time between attacks',2.4,'seconds']],rndBl:0},
 {id:'gojo',title:'Satoru Gojo',char:true,name:'Gojo',fill:'#cfe9ff',line:'#2a5bff',text:'#000',stats:[
  ['hp','Health',500,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],
  ['infMax','Infinity Barrier: damage it can absorb',12*X,'damage'],['infRegen','Infinity Barrier: recharge',8,'HP/s'],['infBreak','Infinity Barrier: down time once broken',5,'seconds'],['infR','Infinity Barrier: radius beyond his body',26,'px'],
  ['blDur','Blue: duration',2,'seconds'],['blR','Blue: pull range',300,'radius px'],['blPull','Blue: pull speed',320,'px/s'],['blOrb','Blue: core size',46,'radius px'],['blDmg','Blue: damage per tick',3,'damage'],['blTick','Blue: tick interval',.25,'seconds'],
  ['bmDur','Maximum Output Blue: duration',4.5,'seconds'],['bmSp','Maximum Output Blue: roving speed',210,'px/s'],['bmOrb','Maximum Output Blue: core size',80,'radius px'],['bmR','Maximum Output Blue: pull range',420,'radius px'],['bmPull','Maximum Output Blue: pull speed',420,'px/s'],['bmDmg','Maximum Output Blue: damage per tick',6,'damage'],
  ['rdDmg','Red: damage',25,'damage'],['rdSp','Red: orb speed',1100,'px/s'],['rdWalls','Red: walls the target is blasted through',3,'count'],['rdWd','Red: damage on every wall hit',2*X,'damage'],['rdExpR','Red: explosion radius (bounces nearby enemies)',170,'radius px'],['rdExpWd','Red: explosion wall-hit damage (much lower)',2,'damage'],
  ['pCh','Hollow Purple: charge time',1,'seconds'],['pDmg','Hollow Purple: damage',150,'damage'],['pSp','Hollow Purple: orb speed',1400,'px/s'],['pOrb','Hollow Purple: orb size',70,'radius px'],
  ['p2Ch','200% Hollow Purple: chant time',2.2,'seconds'],['p2Dmg','200% Hollow Purple: damage',300,'damage'],['p2W','200% Hollow Purple: width',190,'radius px'],
  ['mrCh','Maximum Output Red: charge time',.8,'seconds'],['mrDmg','Maximum Output Red: damage',100,'damage'],['mrW','Maximum Output Red: beam width',18,'radius px'],
  ['tpN','Teleportation: combo strikes',5,'count'],['tpDmg','Teleportation: damage per strike',2*X,'damage'],['tpInt','Teleportation: time between strikes',.22,'seconds'],
  ['domThr','Unlimited Void: activates below (fraction of max HP)',0.2,'fraction'],['domHeal','Unlimited Void: instant heal when it starts (fraction of max HP)',.25,'fraction'],['domR','Unlimited Void: domain radius (longform; shortform covers the whole arena)',600,'radius px'],['domDur','Unlimited Void: duration',10,'seconds'],['domExp','Unlimited Void: expansion time (game time)',0.3,'seconds'],['domSlow','Unlimited Void: time scale while expanding',.5,'multiplier'],['domRegen','Unlimited Void: health regenerated per second (fraction of max HP)',0.005,'fraction'],['domDR','Unlimited Void: damage reduction while it is up',50,'%'],['domCd','Unlimited Void: attack cooldown multiplier for Gojo',.15,'multiplier'],
  ['gap','Time between attacks',5.5,'seconds']]},
 {id:'sukuna',title:'Ryomen Sukuna',char:true,name:'Sukuna',fill:'#ff8fa3',line:'#4a0a14',text:'#000',stats:[
  ['hp','Health',550,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],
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
 const set=(key,v)=>{z.stats.find(a=>a[0]===key)[2]=v;};set('hp',185*X);set('gap',2);set('upRain',5);set('pfCurve',1.8);set('pfDR',60);
 z.stats.splice(z.stats.findIndex(a=>a[0]==='gap'),0,['dmul','Damage multiplier (applies to everything he deals)',2.5,'multiplier'],
  ['rzR','Raze: pillar radius (gaps between pillars are the same size)',60,'radius px'],['rzInt','Raze: time between columns',.3,'seconds'],['rzTel','Raze: warning time',.8,'seconds'],['rzDmg','Raze: eruption damage',6*X,'damage'],['rzLinger','Raze: how long the fire lingers',1,'seconds'],['rzTick','Raze: lingering damage per tick',1.5*X,'damage']);
 SECTIONS.splice(SECTIONS.indexOf(k)+1,0,z);}

const PVON=1;
/* ===== Hollow Knight / Pure Vessel ===== */
{const hk={id:'hk',title:'Hollow Knight',char:true,name:'Hollow Knight',fill:'#2b332e',line:'#e37d40',text:'#fff',stats:[
  ['hp','Health',700,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['roar','Roar duration after the chains break (frozen)',1.6,'seconds'],
  ['tsN','Triple Slash: slashes',3,'count'],['tsTel','Triple Slash: warning time per slash',.3,'seconds'],['tsGap','Triple Slash: pause between slashes',.12,'seconds'],['tsR','Triple Slash: reach',210,'px'],['tsAng','Triple Slash: arc width',120,'degrees'],['tsDmg','Triple Slash: damage per slash',54,'damage'],['tsStep','Triple Slash: lunge distance per slash',110,'px'],['tsPush','Triple Slash: knockback speed',1100,'px/s'],
  ['ldTel','Lunge Dash: warning time',.7,'seconds'],['ldSp','Lunge Dash: speed',2200,'px/s'],['ldDmg','Lunge Dash: damage',84,'damage'],['ldW','Lunge Dash: width',80,'px'],
  ['pyDur','Parry & Counter: guard duration',1.6,'seconds'],['pyDmg','Parry & Counter: counter damage',96,'damage'],['pyL','Parry & Counter: counter reach',1100,'px'],['pyW','Parry & Counter: counter width',90,'px'],
  ['plTel','Pillar Slam: warning time',.7,'seconds'],['plSR','Pillar Slam: slam radius',110,'radius px'],['plSDmg','Pillar Slam: slam damage',72,'damage'],['plW','Flame Geysers: pillar width',70,'px'],['plGap','Flame Geysers: gap between pillars',55,'px'],['plDmg','Flame Geysers: damage',84,'damage'],['plWaves','Flame Geysers: waves (each wave shifts the gaps)',1,'count'],
  ['spN','Infection Spit: blobs',16,'count'],['spInt','Infection Spit: time between blobs',.07,'seconds'],['spDmg','Infection Spit: damage',48,'damage'],['spR','Infection Spit: splash radius',48,'radius px'],['spW','Infection Spit: spread over the arena',.55,'fraction'],['spFlight','Infection Spit: flight time',.9,'seconds'],
  ['vlN','Infection Shot Volley: waves (each sweeps the opposite way)',2,'count'],['vlPer','Infection Shot Volley: orbs per wave',12,'count'],['vlInt','Infection Shot Volley: time between orbs',.08,'seconds'],['vlGapT','Infection Shot Volley: pause between waves',.3,'seconds'],['vlAng','Infection Shot Volley: fan width',70,'degrees'],['vlSp','Infection Shot Volley: orb speed',640,'px/s'],['vlDmg','Infection Shot Volley: damage',36,'damage'],
  ['bsN','Bouncing Slam: slams',4,'count'],['bsInt','Bouncing Slam: time between slams',.8,'seconds'],['bsDmg','Bouncing Slam: slam damage',72,'damage'],['bsR','Bouncing Slam: slam radius',105,'radius px'],['bsGlobs','Bouncing Slam: globs per slam',5,'count'],['bsGDmg','Bouncing Slam: glob damage',36,'damage'],['bsGSp','Bouncing Slam: glob speed',420,'px/s'],['bsLife','Bouncing Slam: glob lifetime',2.4,'seconds'],
  ['gap','Time between attacks',1.6,'seconds']]};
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
  ['hp','Health',600,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['dr','Damage reduction',30,'%'],['sz','Size (compared to a normal ball)',1.3,'multiplier'],['mv','Calm movement speed',170,'px/s'],
  ['rgHits','Hits from one enemy before it enrages and locks on',5,'count'],['rgMv','Enraged sprint speed (multiplier of the calm speed)',2.4,'multiplier'],['rgGap','Time between attacks while enraged',2.4,'seconds'],
  ['emT','Sculk Emergence: time spent underground before erupting',.55,'seconds'],['emR','Sculk Emergence: eruption radius',300,'radius px'],['emDmg','Sculk Emergence: eruption damage',25,'damage'],['emPush','Sculk Emergence: push speed',1500,'px/s'],
  ['rrDur','Enraged Roar: duration (frozen)',1.1,'seconds'],
  ['bwDelay','Burrowing: silence before it burrows once the locked enemy is dead',1.2,'seconds'],['bwDur','Burrowing: time spent underground',1.6,'seconds'],
  ['bmCh','Sonic Boom: charge time',1.2,'seconds'],['bmDmg','Sonic Boom: damage',120,'damage'],['bmW','Sonic Boom: beam width',64,'px'],['bmN','Sonic Boom: shots',1,'count'],
  ['slTel','Melee Slam: warning time',.55,'seconds'],['slR','Melee Slam: reach',190,'px'],['slAng','Melee Slam: arc width',110,'degrees'],['slDmg','Melee Slam: damage',110,'damage'],['slPush','Melee Slam: knockback speed',1700,'px/s'],['slLunge','Melee Slam: closing lunge distance',280,'px'],
  ['dpR','Darkness Pulse: radius',440,'radius px'],['dpWaves','Darkness Pulse: waves',3,'count'],['dpInt','Darkness Pulse: time between waves',.6,'seconds'],['dpDmg','Darkness Pulse: damage per wave',6,'damage'],['dpBlind','Darkness Pulse: blindness duration (blinded enemies cannot target the Warden)',3,'seconds'],
  ['snInt','Vibration Tracking: time between sniffs',1.8,'seconds'],
  ['gap','Time between attacks (calm)',4.5,'seconds']]};
 SECTIONS.splice(SECTIONS.indexOf(SECTIONS.find(s=>s.id==='pv'))+1,0,w);}
/* ===== Ender Dragon (V16.2) ===== */
{const d={id:'edragon',title:'Ender Dragon',char:true,name:'Ender Dragon',fill:'#17121f',line:'#a64dff',text:'#fff',stats:[
  ['hp','Health',650,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['sz','Size (compared to a normal ball)',1.5,'multiplier'],['mv','Movement speed',200,'px/s'],
  ['cN','End Crystals: crystals summoned on spawn',2,'count'],['cNh','End Crystals: crystals summoned at half health',4,'count'],['cFrac','End Crystals: the second group appears at or below (fraction of max HP)',.5,'fraction'],['cTime','End Crystals: explode by themselves after',15,'seconds'],['cExpR','End Crystals: explosion radius',170,'radius px'],['cExpDmg','End Crystals: explosion damage',50,'damage'],['cRegen','End Crystals: health regenerated per second while the half-health crystals are active',15,'HP/s'],
  ['efN','Dragon Fireball: fireballs',3,'count'],['efInt','Dragon Fireball: time between fireballs',.45,'seconds'],['efSp','Dragon Fireball: speed',760,'px/s'],['efDmg','Dragon Fireball: impact damage',30,'damage'],['efR','Dragon Fireball: detonation radius',90,'radius px'],['efCR','Dragon Fireball: Dragon\'s Breath cloud radius',100,'radius px'],['efLife','Dragon Fireball: cloud lifetime',5,'seconds'],['efTick','Dragon Fireball: cloud damage per tick',2,'damage'],['efTI','Dragon Fireball: cloud tick interval',.5,'seconds'],
  ['bpDur','Dragon\'s Breath (Perch): sweep duration',3,'seconds'],['bpAng','Dragon\'s Breath (Perch): cone half-angle',40,'degrees'],['bpRange','Dragon\'s Breath (Perch): range',560,'px'],['bpCR','Dragon\'s Breath (Perch): cloud radius',70,'radius px'],['bpLife','Dragon\'s Breath (Perch): cloud lifetime',2.5,'seconds'],['bpRate','Dragon\'s Breath (Perch): clouds per second',10,'count'],['bpDmg','Dragon\'s Breath (Perch): cloud damage per tick',2,'damage'],['bpTick','Dragon\'s Breath (Perch): cloud tick interval',.5,'seconds'],
  ['bfTel','Wing Buffet: warning time',.8,'seconds'],['bfR','Wing Buffet: radius',340,'radius px'],['bfDmg','Wing Buffet: impact damage',25,'damage'],['bfPush','Wing Buffet: launch speed',1500,'px/s'],['bfAir','Wing Buffet: time in the air',1.1,'seconds'],['bfFall','Wing Buffet: fall damage on landing',70,'damage'],
  ['dvTel','Aerial Dive Charge: warning time',.9,'seconds'],['dvSp','Aerial Dive Charge: speed',2800,'px/s'],['dvW','Aerial Dive Charge: width',130,'px'],['dvDmg','Aerial Dive Charge: damage',60,'damage'],['dvPush','Aerial Dive Charge: scatter speed',1200,'px/s'],
  ['gap','Time between attacks',3.1,'seconds']]};
 const cr={id:'crystal',title:'End Crystal',stats:[['hp','Health (each)',1,'HP'],['ifr','Immunity frames after a hit',0,'seconds']]};
 SECTIONS.splice(SECTIONS.indexOf(SECTIONS.find(s=>s.id==='warden'))+1,0,d,cr);}
/* ===== FRIEREN (V18) ===== */
{const fr={id:'frieren',title:'Frieren',char:true,name:'Frieren',fill:'#EDE9F3',line:'#DCBB7B',text:'#3a3350',stats:[
  ['hp','Health',400,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],
  ['mana','Mana: maximum (it does not regenerate on its own; it is refilled once at half health)',150,'mana'],['hfFrac','Awakening: she refills all mana and unlocks her new attacks at or below (fraction of max HP)',.5,'fraction'],
  ['shProj','Mana Shield: mana spent per projectile blocked (at the reference damage)',6,'mana'],['shMelee','Mana Shield: mana spent per melee attack blocked (at the reference damage)',10,'mana'],['shHaz','Mana Shield: mana spent per laser or hazard hit blocked (at the reference damage)',12,'mana'],['shRef','Mana Shield: reference damage (the costs above are for a hit this strong; weaker hits cost proportionally less, stronger ones more)',20,'damage'],['shMin','Mana Shield: least mana one block can cost',1,'mana'],['shMax','Mana Shield: most mana one block can cost',80,'mana'],
  ['magN','Ordinary Magic: light beams',7,'count'],['magInt','Ordinary Magic: time between beams',.08,'seconds'],['magDmg','Ordinary Magic: damage per beam',6,'damage'],['magSp','Ordinary Magic: speed',560,'px/s'],['magTurn','Ordinary Magic: homing turn rate',6,'rad/s'],['magLife','Ordinary Magic: lifetime',3,'seconds'],['magR','Ordinary Magic: size',8,'radius px'],
  ['zCh','Zoltraak: chant time',1,'seconds'],['zW','Zoltraak: width (a bit bigger than a ball)',50,'radius px'],['zDmg','Zoltraak: damage',100,'damage'],
  ['jdCh','Judradjim: charge time',1.2,'seconds'],['jdR','Judradjim: orb size',48,'radius px'],['jdN','Judradjim: lightning volleys',4,'count'],['jdMax','Judradjim: how many enemies it targets (the highest-health ones)',3,'count'],['jdInt','Judradjim: time between volleys',.35,'seconds'],['jdDmg','Judradjim: damage per arc (3 or more enemies)',18,'damage'],['jdSolo','Judradjim: damage per arc against one enemy (two enemies: halfway between)',35,'damage'],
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
  ['hp','Health',800,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],
  ['p2','Phase 2 begins at or below (fraction of max HP)',.66,'fraction'],['p3','Phase 3 begins at or below (fraction of max HP)',.33,'fraction'],
  ['tcN','Triple Cut: slashes',3,'count'],['tcTel','Triple Cut: warning time per slash',.3,'seconds'],['tcGap','Triple Cut: pause between slashes',.1,'seconds'],['tcR','Triple Cut: reach',210,'px'],['tcAng','Triple Cut: arc width',130,'degrees'],['tcDmg','Triple Cut: damage per slash',41,'damage'],['tcStep','Triple Cut: step forward per slash',110,'px'],['tcPush','Triple Cut: knockback speed',1000,'px/s'],['tcBehind','Triple Cut: she cancels the third slash if the target is behind her by more than',110,'degrees'],
  ['lgTel','Lunge: warning time',.45,'seconds'],['lgSp','Lunge: speed',3200,'px/s'],['lgDmg','Lunge: damage',56,'damage'],['lgW','Lunge: width',70,'px'],['lgGap','Lunge: pause between chained lunges',.25,'seconds'],['lgOver','Lunge: how far past the target it runs',260,'px'],['lgN2','Lunge: lunges in phase 2',2,'count'],['lgN3','Lunge: lunges in phase 3',3,'count'],
  ['bsLeap','Balestra Dive: leap distance',320,'px'],['bsAir','Balestra Dive: time in the air before the dive',.55,'seconds'],['bsR','Balestra Dive: spinning slash radius',150,'px'],['bsSpin','Balestra Dive: spinning slash damage',33,'damage'],['bsDive','Balestra Dive: dive warning time',.35,'seconds'],['bsSp','Balestra Dive: dive speed',3000,'px/s'],['bsDmg','Balestra Dive: dive damage',56,'damage'],['bsSkid','Balestra Dive: how far it skids past the target',280,'px'],['bsCirc','Balestra Dive: slash circles left behind (phase 2 and 3)',3,'count'],['bsCircR','Balestra Dive: circle radius',110,'radius px'],['bsDelay','Balestra Dive: circles detonate after',1,'seconds'],['bsCircDmg','Balestra Dive: circle damage',47,'damage'],
  ['pyNear','Parry (passive): guards after an attack when an enemy is closer than',300,'px'],['pyDur','Parry: guard duration',1.1,'seconds'],['pyN','Parry: forward flurry slashes',4,'count'],['pyDmg','Parry: flurry damage per slash',26,'damage'],['pyR','Parry: flurry reach',240,'px'],['pyBack','Parry: aerial riposte damage',65,'damage'],
  ['mlCh','Double Moulinet: charge time',.8,'seconds'],['mlN','Double Moulinet: target circles',2,'count'],['mlTel','Double Moulinet: circle warning time',.8,'seconds'],['mlGap','Double Moulinet: pause between circles',.4,'seconds'],['mlR','Double Moulinet: circle radius',130,'radius px'],['mlSl','Double Moulinet: slashes in the storm',10,'count'],['mlDmg','Double Moulinet: damage per storm slash',10,'damage'],['mlSlam','Double Moulinet: final slam damage',56,'damage'],
  ['spNear','Wall-Chase Spiral: used when the target is this close to an arena wall',110,'px'],['spTel','Wall-Chase Spiral: warning time',.3,'seconds'],['spSp','Wall-Chase Spiral: speed',2600,'px/s'],['spDmg','Wall-Chase Spiral: dash damage',28,'damage'],['spN','Wall-Chase Spiral: circular swings',8,'count'],['spR','Wall-Chase Spiral: swing radius',150,'px'],['spSw','Wall-Chase Spiral: damage per swing',15,'damage'],
  ['flR','Flourish: reach',200,'px'],['flDmg','Flourish: damage',23,'damage'],['flKnock','Flourish: knockback speed',700,'px/s'],
  ['rtDist','Evasive Retreat: distance',280,'px'],['lrCd','Ledge Recovery: cooldown',6,'seconds'],
  ['gap','Time between attacks',2.2,'seconds']]});}
/* ===== LOST LACE (V19.2) ===== */
{SECTIONS.splice(SECTIONS.indexOf(SECTIONS.find(s=>s.id==='lace'))+1,0,{id:'lostlace',title:'Lost Lace',char:true,name:'Lost Lace',fill:'#050508',line:'#e8e4ff',text:'#fff',rndBl:1,stats:[
  ['hp','Health',200*X,'HP'],
  ['ifr','Immunity frames after a hit',.33,'seconds'],
  ['dmul','Damage multiplier (applies to everything she deals)',1.4,'multiplier'],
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
  ['prN','Void Portals: portals',3,'count'],
  ['prInt','Void Portals: time between portals opening',.35,'seconds'],
  ['prWait','Void Portals: time before a portal fires',.5,'seconds'],
  ['prPR','Void Portals: portal radius',34,'radius px'],
  ['prR','Void Portals: bolt radius',16,'radius px'],
  ['prSp','Void Portals: bolt speed',700,'px/s'],
  ['prRange','Void Portals: range a portal looks for enemies in',420,'px'],
  ['prDmg','Void Portals: bolt damage',32,'damage'],
  ['bbN','Void Saws: blobs',6,'count'],
  ['bbFly','Void Saws: flight time',.8,'seconds'],
  ['bbR0','Void Saws: size in flight',20,'radius px'],
  ['bbFlyDmg','Void Saws: damage if one hits in flight',14,'damage'],
  ['bbDelay','Void Saws: delay before a blob becomes a saw',.5,'seconds'],
  ['bbSaw','Void Saws: time the saw spins',1,'seconds'],
  ['bbTick','Void Saws: time between saw hits',.25,'seconds'],
  ['bbR','Void Saws: saw radius',70,'radius px'],
  ['bbDmg','Void Saws: damage per saw hit',14,'damage'],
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
  ['gap','Time between attacks',2.2,'seconds']]});}
/* ===== ASRIEL (V20) ===== */
{SECTIONS.splice(SECTIONS.indexOf(SECTIONS.find(s=>s.id==='lostlace'))+1,0,{id:'asriel',title:'Asriel',char:true,name:'Asriel',fill:'#382040',line:'#ffffff',text:'#fff',rndBl:1,stats:[
  ['hp','Health (phase 1)',800,'HP'],
  ['ifr','Immunity frames after a hit',.33,'seconds'],
  ['dmul','Damage multiplier (applies to everything he deals)',1.6,'multiplier'],
  ['p2hp','Phase 2: health',150,'HP'],
  ['p2dr','Phase 2: damage resistance',75,'%'],
  ['fmDur','Fire Magic: duration',4,'seconds'],
  ['fmInt','Fire Magic: time between fireballs (per stream)',.1,'seconds'],
  ['fmSp','Fire Magic: fall speed',380,'px/s'],
  ['fmSw','Fire Magic: sway speed',1.8,'rad/s'],
  ['fmAmp','Fire Magic: sway width (fraction of the arena)',.22,'fraction'],
  ['fmR','Fire Magic: fireball size',11,'radius px'],
  ['fmDmg','Fire Magic: damage',14,'damage'],
  ['sbN','Star Blazing: big stars',8,'count'],
  ['sbDur','Star Blazing: volley time',5,'seconds'],
  ['sbSp','Star Blazing: star speed',420,'px/s'],
  ['sbR','Star Blazing: star size',28,'radius px'],
  ['sbDmg','Star Blazing: star damage',22,'damage'],
  ['sbK','Star Blazing: small stars per detonation',12,'count'],
  ['sbSSp','Star Blazing: small star speed',260,'px/s'],
  ['sbSR','Star Blazing: small star size',14,'radius px'],
  ['sbSDmg','Star Blazing: small star damage',9,'damage'],
  ['sbLife','Star Blazing: small star lifetime',4,'seconds'],
  ['gaVol','Galacta Blazing: opening Star Blazing stars',4,'count'],
  ['gaR','Galacta Blazing: mega star radius',190,'radius px'],
  ['gaDesc','Galacta Blazing: time to descend',1.5,'seconds'],
  ['gaDmg','Galacta Blazing: contact damage while descending',40,'damage'],
  ['gaDur','Galacta Blazing: spiral duration',2.8,'seconds'],
  ['gaInt','Galacta Blazing: time between spiral rows',.035,'seconds'],
  ['gaArms','Galacta Blazing: spiral arms',3,'count'],
  ['gaTurn','Galacta Blazing: spiral twist per row',.35,'rad'],
  ['gaSp','Galacta Blazing: pellet speed',380,'px/s'],
  ['gaPR','Galacta Blazing: pellet size',14,'radius px'],
  ['gaPDmg','Galacta Blazing: pellet damage',8,'damage'],
  ['skW','Shocker Breaker: bolt width (the last two rounds are 50% wider)',70,'px'],
  ['skTel','Shocker Breaker: warning time',.8,'seconds'],
  ['skDmg','Shocker Breaker: bolt damage',45,'damage'],
  ['csN','Chaos Saber: single slashes before the double slash',6,'count'],
  ['csTel','Chaos Saber: warning time per slash',.55,'seconds'],
  ['csGap','Chaos Saber: pause between slashes',.3,'seconds'],
  ['csW','Chaos Saber: slash width',90,'px'],
  ['csDmg','Chaos Saber: damage',45,'damage'],
  ['csSparks','Chaos Saber: sparks after each cut',10,'count'],
  ['csSpDmg','Chaos Saber: spark damage',8,'damage'],
  ['cbN','Chaos Buster: waves of bullets',9,'count'],['cbTW','Chaos Buster: lane warning time',.45,'seconds'],['cbLn','Chaos Buster: bullets per lane',6,'count'],
  ['cbInt','Chaos Buster: time between waves',.8,'seconds'],
  ['cbSp','Chaos Buster: bullet speed',520,'px/s'],
  ['cbR','Chaos Buster: bullet size',12,'radius px'],
  ['cbDmg','Chaos Buster: bullet damage',11,'damage'],
  ['cbTel','Chaos Buster: laser charge time',1,'seconds'],
  ['cbDur','Chaos Buster: laser duration',1.1,'seconds'],
  ['cbW','Chaos Buster: laser width',80,'px'],
  ['cbDmg2','Chaos Buster: laser damage per tick (0.1s)',9,'damage'],
  ['cbTurn','Chaos Buster: laser tracking speed',.6,'rad/s'],
  ['hgT','Hyper Goner: duration',5,'seconds'],['domExp','Hyper Goner: expansion time (game time)',.6,'seconds'],['domSlow','Hyper Goner: time scale while expanding',.5,'multiplier'],['hgR','Hyper Goner: domain radius (longform; shortform covers the whole arena)',600,'radius px'],['hgPull','Hyper Goner: pull speed on enemies',140,'px/s'],['hgInt','Hyper Goner: time between sucked-in diamonds',.09,'seconds'],['hgDDmg','Hyper Goner: diamond damage',14,'damage'],['hgDSp','Hyper Goner: diamond starting speed',140,'px/s'],['hgEnd','Hyper Goner: shatter damage (inside the domain)',30,'damage'],
  ['wgDur','Rainbow Bolts: duration',6,'seconds'],
  ['wgInt','Rainbow Bolts: time between volleys',.45,'seconds'],
  ['wgN','Rainbow Bolts: bolts per volley',3,'count'],
  ['wgTurn','Rainbow Bolts: starting homing turn rate (grows exponentially once a bolt reaches the end of its path)',1.3,'rad/s'],['wgTrail','Rainbow Bolts: trail length',1,'seconds'],['wgR','Rainbow Bolts: size',9,'px'],['wgSp','Rainbow Bolts: speed',360,'px/s'],
  ['wgDmg','Rainbow Bolts: damage',10,'damage'],
  ['fbT','Angel of Death: total duration (he dies afterwards)',5,'seconds'],
  ['fbCh','Angel of Death: charge time',1.2,'seconds'],
  ['fbW','Angel of Death: beam width',130,'px'],
  ['fbTurn','Angel of Death: tracking speed',.5,'rad/s'],
  ['fbD0','Angel of Death: starting damage per tick (0.12s)',3,'damage'],
  ['fbD1','Angel of Death: damage per tick at full surge',14,'damage'],
  ['gap','Time between attacks',2.5,'seconds']]});}
/* ===== FLOWERY (V21) ===== */
{const i=SECTIONS.indexOf(SECTIONS.find(s=>s.id==='asriel'))+1;SECTIONS.splice(i,0,{id:'flowery',title:'Flowery',char:true,name:'Flowery',fill:'#F7E86C',line:'#6D5542',text:'#3a2c1c',stats:[
  ['hp','Health',750,'HP'],
  ['ifr','Immunity frames after a hit',.33,'seconds'],
  ['p1','Allies phase 1 (Seth + Aqua) at or below (fraction of max HP)',.75,'fraction'],
  ['p2','Allies phase 2 (Green + Orange) at or below',.5,'fraction'],
  ['p3','Allies phase 3 (Blue + Yellow) at or below',.25,'fraction'],
  ['stSp','Bamboo Stalks: scroll speed',760,'px/s'],
  ['stW','Bamboo Stalks: width',22,'px'],
  ['stN','Bamboo Stalks: waves (the last is all white, after the lily pad)',6,'count'],
  ['stG0','Bamboo Stalks: first safe (blue) gap height',300,'px'],
  ['stGmin','Bamboo Stalks: smallest safe gap height',110,'px'],
  ['stDev','Bamboo Stalks: how far the gap can shift between waves',200,'px'],
  ['stInt','Bamboo Stalks: time between waves',.45,'seconds'],
  ['stDmg','Bamboo Stalks: damage',14,'damage'],
  ['stLily','Lily Pad: airborne time (obstacles pass harmlessly)',1.2,'seconds'],
  ['stPad','Lily Pad: radius',42,'radius px'],
  ['jaN','Jarona: dashes',4,'count'],
  ['jaWind','Jarona: charge-up (flashes white)',.5,'seconds'],
  ['jaSp','Jarona: dash speed',1500,'px/s'],
  ['jaDmg','Jarona: damage',30,'damage'],
  ['jaKb','Jarona: knockback speed',900,'px/s'],
  ['jaGap','Jarona: pause between dashes',.35,'seconds'],
  ['sbN','Speedblitz: teleport strikes',10,'count'],['sbInt','Speedblitz: time per strike',.165,'seconds'],['sbDmg','Speedblitz: damage per strike',15,'damage'],
  ['jaOver','Jarona: overshoot past the target',160,'px'],
  ['jaRec','Jarona: recoil of Flowery after a hit',160,'px'],
  ['fanDmg','Fan: damage',16,'damage'],
  ['fanSp','Fan: speed',430,'px/s'],
  ['fanR','Fan: size',13,'radius px'],
  ['fanLife','Fan: lifetime',3.2,'seconds'],
  ['clD','Jarona Delta: orbit distance of the four copies',300,'px'],
  ['clSp','Jarona Delta: orbit speed',1.6,'rad/s'],
  ['clOrb','Jarona Delta: orbit time before the first dash',1.5,'seconds'],
  ['clBar','Jarona Delta: fans in the final barrage',12,'count'],
  ['pbR','Prism Blow: cone reach',520,'px'],
  ['pbAng','Prism Blow: cone width',70,'degrees'],
  ['pbTel','Prism Blow: warning time',.55,'seconds'],
  ['pbDur','Prism Blow: blowing time (enemies caught are stunned until it ends)',1.8,'seconds'],
  ['pbMul','Prism Blow: damage multiplier on weakened enemies',.5,'multiplier'],
  ['pbWkN','Prism Blow: hits that stay weakened',3,'count'],
  ['pbWkT','Prism Blow: weakness expires after',10,'seconds'],
  ['mwCh','Mysterious Wind: petals converge for',1.6,'seconds'],
  ['mwR','Mysterious Wind: shockwave radius',380,'radius px'],
  ['mwDmg','Mysterious Wind: shockwave damage',40,'damage'],
  ['mwKb','Mysterious Wind: knockback speed',1500,'px/s'],
  ['vnN','Thorn Thicket: vines',6,'count'],
  ['vnInt','Thorn Thicket: time between vines',.2,'seconds'],
  ['vnTel','Thorn Thicket: warning time',.6,'seconds'],
  ['vnAng','Thorn Thicket: random vine angle (either side of straight down)',14,'degrees'],
  ['vnW','Thorn Thicket: vine thickness',36,'px'],
  ['vnDmg','Thorn Thicket: contact damage',25,'damage'],
  ['vnLife','Thorn Thicket: time before the vines dissipate',5,'seconds'],
  ['omN','Omega Flowery: dashes across the arena',4,'count'],
  ['omSp','Omega Flowery: dash speed',1900,'px/s'],
  ['omR','Omega Flowery: rainbow explosion radius',95,'radius px'],
  ['omDmg','Omega Flowery: explosion damage',35,'damage'],
  ['omStep','Omega Flowery: distance between explosions',150,'px'],
  ['omDel','Omega Flowery: explosion delay',.55,'seconds'],
  ['omWind','Omega Flowery: wind-up before the final dash',.7,'seconds'],
  ['omFinSp','Omega Flowery: final dash speed',2300,'px/s'],
  ['omAoeR','Omega Flowery: final dash explosion radius',260,'radius px'],['omAoeDmg','Omega Flowery: final dash explosion damage',60,'damage'],['omAoeKb','Omega Flowery: final dash explosion knockback',900,'px/s'],['omFinDmg','Omega Flowery: final dash damage',50,'damage'],
  ['gap','Time between attacks',1.4,'seconds']]},
{id:'fwaqua',title:'Aqua (Flowery ally)',name:'Aqua',fill:'#4fd1e0',line:'#fff',text:'#000',stats:[
  ['hp','Health',60,'HP'],
  ['ifr','Immunity frames after a hit',.2,'seconds'],
  ['sz','Size (compared to a normal ball)',.75,'multiplier'],
  ['mv','Movement speed',170,'px/s'],
  ['alDist','Distance kept from Flowery',170,'px'],
  ['aqGap','Knife waves: time between',3,'seconds'],
  ['aqDur','Knife waves: duration',1.8,'seconds'],
  ['aqInt','Knife waves: time between knives',.045,'seconds'],
  ['aqW','Knife waves: rope sway speed',7,'rad/s'],
  ['aqA','Knife waves: rope sway width',.7,'rad'],
  ['aqSp','Knife waves: knife speed',500,'px/s'],
  ['aqDmg','Knife waves: knife damage',8,'damage']]},
{id:'fwseth',title:'Seth (Flowery ally)',name:'Seth',fill:'#9a7bd9',line:'#fff',text:'#000',stats:[
  ['hp','Health',60,'HP'],
  ['ifr','Immunity frames after a hit',.2,'seconds'],
  ['sz','Size (compared to a normal ball)',.75,'multiplier'],
  ['mv','Movement speed',170,'px/s'],
  ['alDist','Distance kept from Flowery',170,'px'],
  ['seInt','Books: time between words (per book)',1.6,'seconds'],
  ['seBr','Books: orbit radius',95,'radius px'],
  ['seSp','Books: word speed',260,'px/s'],
  ['seDmg','Books: word damage',11,'damage']]},
{id:'fwgreen',title:'Green (Flowery ally)',name:'Green',fill:'#58c94a',line:'#fff',text:'#000',stats:[
  ['hp','Health',80,'HP'],
  ['ifr','Immunity frames after a hit',.2,'seconds'],
  ['sz','Size (compared to a normal ball)',.75,'multiplier'],
  ['mv','Movement speed',170,'px/s'],
  ['alDist','Distance kept from Flowery',170,'px'],
  ['grNear','Distance kept from Flowery (overrides the base distance)',90,'px'],
  ['grGap','Eggs: time between',2.5,'seconds'],
  ['grHeal','Eggs: healing each',12,'HP'],
  ['grFl','Death flames: count',4,'count'],
  ['grFlR','Death flames: radius',60,'radius px'],
  ['grFlDmg','Death flames: damage per tick (0.3s)',7,'damage'],
  ['grFlLife','Death flames: lifetime',7,'seconds']]},
{id:'fworange',title:'Orange (Flowery ally)',name:'Orange',fill:'#ff9a2e',line:'#fff',text:'#000',stats:[
  ['hp','Health',80,'HP'],
  ['ifr','Immunity frames after a hit',.2,'seconds'],
  ['sz','Size (compared to a normal ball)',.75,'multiplier'],
  ['mv','Movement speed',170,'px/s'],
  ['alDist','Distance kept from Flowery',170,'px'],
  ['orRange','Dash: range',420,'px'],
  ['orWind','Dash: wind-up',.5,'seconds'],
  ['orSp','Dash: speed',1300,'px/s'],
  ['orDmg','Dash: damage',28,'damage'],
  ['orRec','Dash: recoil damage to himself',8,'HP'],
  ['orBack','Dash: recoil knockback',150,'px'],
  ['orGap','Dash: time between',3,'seconds'],
  ['fiDmg','Homing fists: damage',14,'damage'],
  ['fiSp','Homing fists: speed',380,'px/s'],
  ['fiTurn','Homing fists: turn rate',3,'rad/s']]},
{id:'fwblue',title:'Blue (Flowery ally)',name:'Blue',fill:'#3d7bff',line:'#fff',text:'#000',stats:[
  ['hp','Health',60,'HP'],
  ['ifr','Immunity frames after a hit',.2,'seconds'],
  ['sz','Size (compared to a normal ball)',.75,'multiplier'],
  ['mv','Movement speed',170,'px/s'],
  ['alDist','Distance kept from Flowery',170,'px'],
  ['blGap','Butterflies: time between swarms',4,'seconds'],
  ['bfN','Butterflies: per swarm',8,'count'],
  ['bfDmg','Butterflies: damage',7,'damage'],
  ['bfSp','Butterflies: speed',170,'px/s'],
  ['bfLife','Butterflies: lifetime',6,'seconds']]},
{id:'fwyellow',title:'Yellow (Flowery ally)',name:'Yellow',fill:'#ffe14a',line:'#fff',text:'#000',stats:[
  ['hp','Health',60,'HP'],
  ['ifr','Immunity frames after a hit',.2,'seconds'],
  ['sz','Size (compared to a normal ball)',.75,'multiplier'],
  ['mv','Movement speed',170,'px/s'],
  ['alDist','Distance kept from Flowery',170,'px'],
  ['yeGap','Flowers: time between volleys',3.2,'seconds'],
  ['yeN','Flowers: per enemy',2,'count'],
  ['yeR','Flowers: distance from the enemy',120,'px'],
  ['yeDel','Flowers: time before he shoots them',.9,'seconds'],
  ['yeFlDmg','Flowers: contact damage',9,'damage'],
  ['yeSp','Burst shots: speed',330,'px/s'],
  ['yeLife','Burst shots: lifetime',.7,'seconds'],
  ['yePDmg','Burst shots: damage',9,'damage']]});}
/* ===== ASSASSIN BEAR + CYBEAR (V22) ===== */
SECTIONS.push({id:'assbear',title:'Assassin Bear',char:true,special:true,name:'Assassin Bear',fill:'#000000',line:'#ff1a1a',text:'#fff',stats:[
  ['hp','Health',10,'HP'],['ifr','Immunity frames after a hit',.05,'seconds'],['sz','Size (compared to a normal ball)',1,'multiplier'],['mv','Movement speed',1400,'px/s'],['flat','Damage taken per hit (flat, ignores the attacker\'s damage)',1,'damage'],
  ['dmg','Claw: damage',999,'damage'],['cd','Claw: time between swings',.33,'seconds'],['reach','Claw: reach',190,'px'],['arc','Claw: arc width',100,'degrees']]},
{id:'cybear',title:'Cybear',char:true,special:true,name:'Cybear',fill:'#c9ccd1',line:'#00e5ff',text:'#000',stats:[
  ['hp','Health',100,'HP'],['ifr','Immunity frames after a hit',.05,'seconds'],['sz','Size (compared to a normal ball)',1,'multiplier'],['mv','Movement speed',1700,'px/s'],['flat','Damage taken per hit (flat, ignores the attacker\'s damage)',1,'damage'],
  ['dmg','Claw: damage',999,'damage'],['cd','Claw: time between swings',.66,'seconds'],['reach','Claw: reach',200,'px'],['arc','Claw: arc width',150,'degrees']]});
/* ===== SONIC (V23) ===== */
SECTIONS.push({id:'sonic',title:'Sonic',char:true,name:'Sonic',fill:'#2a45b0',line:'#9c2a30',text:'#fff',stats:[
  ['hp','Health',500,'HP'],
  ['ifr','Immunity frames after a hit',.5,'seconds'],
  ['sz','Size (compared to a normal ball)',1,'multiplier'],
  ['mv','Movement speed (he runs after Chaos Emeralds)',520,'px/s'],
  ['gap','Time between attacks',1.5,'seconds'],
  ['emFirst','Chaos Emeralds: first one appears after',2,'seconds'],
  ['emInt','Chaos Emeralds: time between new ones',2.5,'seconds'],
  ['emR','Chaos Emeralds: pickup radius',16,'px'],
  ['emTurn','Chaos Emeralds: how sharply he turns toward them',3,'rad/s'],
  ['supDur','Super Sonic: duration (all 7 emeralds are used up)',25,'seconds'],
  ['supDmg','Super Sonic: damage multiplier',1.4,'multiplier'],
  ['supSp','Super Sonic: speed multiplier',1.4,'multiplier'],
  ['supGap','Super Sonic: attack gap multiplier',.6,'multiplier'],
  ['supHeal','Super Sonic: health restored on transforming',150,'HP'],
  ['supDrain','Super Sonic: rings drain (health lost per second)',5,'HP/s'],
  ['sdN','Spin Dash: dashes',2,'count'],
  ['sdCh','Spin Dash: rev-up time',.55,'seconds'],
  ['sdSp','Spin Dash: speed',1700,'px/s'],
  ['sdDmg','Spin Dash: damage',60,'damage'],
  ['sdKb','Spin Dash: knockback speed',700,'px/s'],
  ['sdOver','Spin Dash: overshoot past the target',120,'px'],
  ['hmN','Homing Attack: hits',4,'count'],
  ['hmSp','Homing Attack: speed',1500,'px/s'],
  ['hmDmg','Homing Attack: damage',34,'damage'],
  ['hmKb','Homing Attack: knockback speed',350,'px/s'],
  ['hmGap','Homing Attack: pause between hits',.12,'seconds'],
  ['sbN','Sonic Boom: volleys',3,'count'],
  ['sbPer','Sonic Boom: crescents per volley',3,'count'],
  ['sbSpread','Sonic Boom: angle between crescents',24,'degrees'],
  ['sbInt','Sonic Boom: time between volleys',.3,'seconds'],
  ['sbSp','Sonic Boom: crescent speed',700,'px/s'],
  ['sbDmg','Sonic Boom: damage',34,'damage'],
  ['sbR','Sonic Boom: crescent size',26,'radius px'],
  ['btCh','Blue Tornado: charge-up',.4,'seconds'],
  ['btDur','Blue Tornado: duration',1.6,'seconds'],
  ['btR','Blue Tornado: radius',230,'radius px'],
  ['btPull','Blue Tornado: pull speed',520,'px/s'],
  ['btDmg','Blue Tornado: damage every 0.25s',10,'damage'],
  ['btFling','Blue Tornado: finishing damage',48,'damage'],
  ['btKb','Blue Tornado: fling speed',1000,'px/s'],
  ['ccT','Chaos Control: time stopped',1.4,'seconds'],
  ['ccN','Chaos Control: strikes',6,'count'],
  ['ccDmg','Chaos Control: damage per strike',26,'damage'],
  ['ccInt','Chaos Control: time between strikes',.16,'seconds'],
  ['rpCh','Wall Run: tyre spin-up time',1,'seconds'],
  ['rpLaps','Wall Run: laps around the arena',2,'count'],
  ['rpSp','Wall Run: speed',2800,'px/s'],
  ['rpDmg','Wall Run: damage',48,'damage'],
  ['rpKb','Wall Run: knockback speed',500,'px/s'],
  ['rpW','Wall Run: extra hit width',20,'px'],
  ['rpHitCd','Wall Run: time before the same fighter can be hit again',.5,'seconds'],
  ['cbN','Chaos Blast (Super only): blasts',2,'count'],
  ['cbR','Chaos Blast (Super only): radius',340,'radius px'],
  ['cbDmg','Chaos Blast (Super only): damage',50,'damage'],
  ['cbKb','Chaos Blast (Super only): knockback speed',900,'px/s']]});
/* ===== MARIO (V25) ===== */
SECTIONS.push({id:'mario',title:'Mario',char:true,name:'Mario',fill:'#d8232a',line:'#2a45d8',text:'#fff',stats:[
  ['hp','Health',650,'HP'],
  ['ifr','Immunity frames after a hit',.5,'seconds'],
  ['sz','Size (compared to a normal ball)',1,'multiplier'],
  ['mv','Movement speed (he runs after powerups)',240,'px/s'],
  ['gap','Time between attacks',.8,'seconds'],
  ['puFirst','Powerups: first one appears after',1,'seconds'],
  ['puInt','Powerups: time between new ones',3.5,'seconds'],
  ['puMax','Powerups: most on the field at once',3,'count'],
  ['puLife','Powerups: time before one vanishes',16,'seconds'],
  ['puR','Powerups: pickup radius',18,'px'],
  ['puTurn','Powerups: how sharply he turns toward them',3,'rad/s'],
  ['tMush','Super Mushroom: only appears at or below this health',100,'% health'],
  ['tFire','Fire Flower: only appears at or below this health',100,'% health'],
  ['tLeaf','Super Leaf: only appears at or below this health',80,'% health'],
  ['tHam','Hammer Suit: only appears at or below this health',65,'% health'],
  ['tShell','Blue Shell: only appears at or below this health',50,'% health'],
  ['tStar','Super Star: only appears at or below this health',35,'% health'],
  ['tMega','Mega Mushroom: only appears at or below this health',20,'% health'],
  ['dMush','Super Mushroom: duration',12,'seconds'],
  ['dFire','Fire Flower: duration',10,'seconds'],
  ['dLeaf','Super Leaf: duration',10,'seconds'],
  ['dHam','Hammer Suit: duration',10,'seconds'],
  ['dShell','Blue Shell: duration (ends after the current spin)',10,'seconds'],
  ['dStar','Super Star: duration',9,'seconds'],
  ['dMega','Mega Mushroom: duration',9,'seconds'],
  ['jsAir','Jump Stomp: air time',.65,'seconds'],
  ['jsR','Jump Stomp: shockwave radius',95,'radius px'],
  ['jsDmg','Jump Stomp: damage',30,'damage'],
  ['jsKb','Jump Stomp: knockback speed',450,'px/s'],
  ['trAir','Triple Jump: air time of each hop',.45,'seconds'],
  ['trR','Triple Jump: first shockwave radius (grows each hop)',70,'radius px'],
  ['trDmg','Triple Jump: first hop damage',14,'damage'],
  ['trGrow','Triple Jump: damage multiplier per hop',1.7,'multiplier'],
  ['muSz','Super Mushroom: size multiplier',1.35,'multiplier'],
  ['muHeal','Super Mushroom: health restored',70,'HP'],
  ['gpAir','Ground Pound: air time',.9,'seconds'],
  ['gpR','Ground Pound: shockwave radius',200,'radius px'],
  ['gpDmg','Ground Pound: damage',45,'damage'],
  ['gpKb','Ground Pound: knockback speed',800,'px/s'],
  ['fbN','Fireballs: count',6,'count'],
  ['fbInt','Fireballs: time between throws',.22,'seconds'],
  ['fbSp','Fireballs: speed',680,'px/s'],
  ['fbDmg','Fireballs: damage',18,'damage'],
  ['fbR','Fireballs: size',14,'radius px'],
  ['fbBnc','Fireballs: wall bounces before fizzling',4,'count'],
  ['lfN','Tail Spin: spins',2,'count'],
  ['lfDash','Tail Spin: flying speed to the target',1300,'px/s'],
  ['lfR','Tail Spin: radius',150,'radius px'],
  ['lfDmg','Tail Spin: damage per spin',34,'damage'],
  ['lfKb','Tail Spin: knockback speed',700,'px/s'],
  ['hmV','Hammer Toss: volleys',2,'count'],
  ['hmN','Hammer Toss: hammers per volley',5,'count'],
  ['hmInt','Hammer Toss: time between volleys',.6,'seconds'],
  ['hmSpread','Hammer Toss: spread of each volley',40,'degrees'],
  ['hmSp','Hammer Toss: speed',520,'px/s'],
  ['hmDmg','Hammer Toss: damage',30,'damage'],
  ['hmR','Hammer Toss: size',22,'radius px'],
  ['shDur','Shell Spin: time spent spinning',3,'seconds'],
  ['shSp','Shell Spin: speed',1500,'px/s'],
  ['shDmg','Shell Spin: damage per hit',30,'damage'],
  ['shCd','Shell Spin: time before the same fighter can be hit again',.4,'seconds'],
  ['stSpd','Super Star: speed multiplier',1.5,'multiplier'],
  ['stN','Star Dash: dashes',4,'count'],
  ['stSp','Star Dash: speed',1700,'px/s'],
  ['stDmg','Star Dash: damage',42,'damage'],
  ['stKb','Star Dash: knockback speed',700,'px/s'],
  ['sbN','Starman Burst: stars per ring',12,'count'],
  ['sbSp','Starman Burst: star speed',620,'px/s'],
  ['sbDmg','Starman Burst: damage',24,'damage'],
  ['mgSz','Mega Mushroom: size multiplier',2.4,'multiplier'],
  ['mgHeal','Mega Mushroom: health restored',120,'HP'],
  ['mgAir','Mega Stomp: air time',1.1,'seconds'],
  ['mgR','Mega Stomp: shockwave radius',340,'radius px'],
  ['mgDmg','Mega Stomp: damage',80,'damage'],
  ['mgKb','Mega Stomp: knockback speed',1000,'px/s'],
  ['mgCrush','Mega Mushroom: crushing damage on touch (every 0.4s)',26,'damage']]});
/* ===== TROBBIO (V26) ===== */
SECTIONS.push({id:'trobbio',title:'Trobbio',char:true,name:'Trobbio',fill:'#FF3366',line:'#9c1238',text:'#fff',stats:[
  ['hp','Health',700,'HP'],
  ['ifr','Immunity frames after a hit',.33,'seconds'],
  ['sz','Size (compared to a normal ball)',1,'multiplier'],
  ['mv','Movement speed',210,'px/s'],
  ['gap','Time between attacks',2.05,'seconds'],
  ['p2','Phase 2 begins at or below this health fraction',.5,'fraction'],
  ['p2Mul','Phase 2: damage multiplier for his attacks',1.25,'multiplier'],
  ['p2Wh','Phase 2: damage multiplier for whirlwind attacks',1.5,'multiplier'],
  ['pfDR','Whirlwind: damage reduction while spinning',70,'%'],
  ['wwSp','Wondrous Whirlwind: speed',1100,'px/s'],
  ['wwDur','Wondrous Whirlwind: time spent spinning',1.6,'seconds'],
  ['wwDmg','Wondrous Whirlwind: contact damage',55,'damage'],
  ['wwCd','Wondrous Whirlwind: time before the same fighter can be hit again',.45,'seconds'],
  ['wwKb','Wondrous Whirlwind: knockback speed',500,'px/s'],
  ['wsDmg','Whirlwind projectiles: damage',42,'damage'],
  ['wsSp','Whirlwind projectiles: speed',520,'px/s'],
  ['wsR','Whirlwind projectiles: size',36,'radius px'],
  ['wsCurve','Whirlwind projectiles: how sharply they curve',1.6,'rad/s'],
  ['fwN','Fabulous Fireworks: circles',5,'count'],
  ['fwDelay','Fabulous Fireworks: delay before a circle explodes',.8,'seconds'],
  ['fwInt','Fabulous Fireworks: time between circles appearing',.15,'seconds'],
  ['fwR','Fabulous Fireworks: explosion radius',100,'radius px'],
  ['fwDmg','Fabulous Fireworks: damage',57,'damage'],
  ['tbN','Glitter Bombs: bombs',3,'count'],
  ['tbSp','Glitter Bombs: throw speed',650,'px/s'],
  ['tbBounce','Glitter Bombs: most wall bounces before stopping',2,'count'],
  ['tbFly','Glitter Bombs: longest time in flight',.8,'seconds'],
  ['tbPrime','Glitter Bombs: time to prime once stopped',.7,'seconds'],
  ['tbBurn','Glitter Bombs: how long the smoke pillar lasts',.6,'seconds'],
  ['tbW','Glitter Bombs: smoke pillar width',70,'px'],
  ['tbDmg','Glitter Bombs: damage',48,'damage'],
  ['tbGap','Glitter Bombs: time between throws',.18,'seconds'],
  ['fsT','Floorboard Shuffle: time to cross underground',.55,'seconds'],
  ['fsRattle','Floorboard Shuffle: warning rattle before he emerges',.5,'seconds'],
  ['pyN','Passionate Pyrotechnics (phase 2): fire pillars',5,'count'],
  ['pyInt','Passionate Pyrotechnics: time between pillars',.35,'seconds'],
  ['pyTel','Passionate Pyrotechnics: warning before a pillar erupts',.8,'seconds'],
  ['pyR','Passionate Pyrotechnics: pillar radius',60,'radius px'],
  ['pyDmg','Passionate Pyrotechnics: damage',63,'damage'],
  ['flGap','Flourish: time between short dashes',1.1,'seconds'],
  ['flSp','Flourish: dash speed',800,'px/s'],
  ['dgCd','Whirlwind Dodge: cooldown',4,'seconds'],
  ['dgR','Whirlwind Dodge: triggers when an enemy is this close',130,'px'],
  ['dgSp','Whirlwind Dodge: backwards dash speed',1100,'px/s']]});
/* ===== TORMENT TROBBIO (V27): inherently unbalanced ===== */
{const b=SECTIONS.find(s=>s.id==='trobbio'),z=JSON.parse(JSON.stringify(b));z.id='ttrob';z.title=z.name='Tormented Trobbio';z.fill='#44355D';z.line='#974498';z.rndBl=1;
 const set=(k,v)=>{const a=z.stats.find(x=>x[0]===k);if(a)a[2]=v;};
 set('hp',850);set('mv',230);set('gap',1.8);set('wwDmg',43);set('wsDmg',35);set('fwDmg',46);set('tbDmg',38);set('pyN',7);set('pyDmg',50);
 z.stats.push(['spInt','Woeful Whirlwind: time between trail sparkles',.1,'seconds'],['spDelay','Woeful Whirlwind: delay before a sparkle explodes',.9,'seconds'],['spR','Woeful Whirlwind: sparkle explosion radius',45,'radius px'],['spDmg','Woeful Whirlwind: sparkle explosion damage',20,'damage'],
  ['flDelay','Fell Fireworks: warning before the four lines explode',.55,'seconds'],['flW','Fell Fireworks: line width',60,'px'],['flDmg','Fell Fireworks: line damage',48,'damage'],
  ['opR','Entrance flash: radius',150,'radius px'],['opDmg','Entrance flash: damage',30,'damage'],['fluT','Flutter: time to drift across the arena',1.1,'seconds']);
 SECTIONS.splice(SECTIONS.indexOf(b)+1,0,z);}
/* ===== YHARON (V28) ===== */
SECTIONS.push({id:'yharon',title:'Yharon',char:true,name:'Yharon',fill:'#C84A3E',line:'#4A2E24',text:'#fff',stats:[
  ['hp','Health',700,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['sz','Size (compared to a normal ball)',1.5,'multiplier'],['mv','Movement speed',240,'px/s'],
  ['gap','Time between attacks',1.1,'seconds'],['ctDmg','Contact damage (while flying around)',18,'damage'],['pfDR','Roar: damage reduction before a fast charge',40,'%'],
  ['p2','Phase 2 begins at or below (fraction of max HP)',.55,'fraction'],['p3','Phase 3 begins at or below (fraction of max HP)',.25,'fraction'],
  ['p2Mul','Phase 2: damage multiplier',1.25,'multiplier'],
  ['chSp','Charge: speed',1300,'px/s'],['chOver','Charge: distance travelled past the target',260,'px'],['chDmg','Charge: damage',35,'damage'],['chKb','Charge: launch speed',700,'px/s'],
  ['roar','Fast Charge: roar time',.8,'seconds'],['fcSp','Fast Charge: speed',2400,'px/s'],['fcDist','Fast Charge: distance multiplier',2,'multiplier'],['fcDmg','Fast Charge: damage',45,'damage'],
  ['fbN','Flare Bombs: bombs',5,'count'],['fbSp0','Flare Bombs: starting speed',120,'px/s'],['fbAcc','Flare Bombs: acceleration',520,'px/s²'],['fbTurn','Flare Bombs: turn rate',1.1,'rad/s'],['fbDmg','Flare Bombs: damage',28,'damage'],
  ['tnSp','Flare Tornadoes: fall speed',520,'px/s'],['tnLife','Flare Tornadoes: time before they settle',1,'seconds'],['nadoR','Flarenado: radius',110,'radius px'],['nadoDur','Flarenado: duration',4,'seconds'],['nadoDps','Flarenado: damage per second',40,'damage'],
  ['infTel','Infernado: warning time',.7,'seconds'],['infR','Infernado: column half-width',90,'radius px'],['infSeg','Infernado: segments',9,'count'],['infAmp','Infernado: how far the segments sway',14,'px'],['infDur','Infernado: duration',4,'seconds'],['infDps','Infernado: damage per second',55,'damage'],
  ['hlRings','Flare Dust Bullet Hell: rings',6,'count'],['hlInt','Flare Dust Bullet Hell: time between rings',.6,'seconds'],['hlN','Flare Dust Bullet Hell: dusts per ring',30,'count'],['hlSp','Flare Dust Bullet Hell: speed',300,'px/s'],['hlDmg','Flare Dust Bullet Hell: damage',22,'damage'],['hlSelf','Flare Dust Bullet Hell: max health lost (fraction, shrinks near death)',.04,'fraction'],
  ['rgN','Homing Flare Ring: flares',10,'count'],['rgDur','Homing Flare Ring: loop time',1.6,'seconds'],['rgDelay','Homing Flare Ring: delay before seeking',1.6,'seconds'],['rgDmg','Homing Flare Ring: flare damage',20,'damage'],
  ['dfN','Dragon Fireballs: fireballs',4,'count'],['dfInt','Dragon Fireballs: time between',.5,'seconds'],['dfDelay','Dragon Fireballs: time to land',.9,'seconds'],['dfR','Dragon Fireballs: radius',100,'radius px'],['dfDmg','Dragon Fireballs: damage',40,'damage'],['dfSpread','Dragon Fireballs: rain spread',420,'px'],['dfR2','Dragon Fireballs: rain radius',70,'radius px'],['dfDmg2','Dragon Fireballs: rain damage',25,'damage'],
  ['dtN','Death Ring: flare bombs',16,'count'],['dtSp','Death Ring: speed',260,'px/s'],['dtT','Death Ring: time to detonate',2.5,'seconds'],['dtR','Death Ring: blast radius',90,'radius px'],['dtDmg','Death Ring: damage',35,'damage']]});
/* ===== SUPREME CALAMITAS (V29) ===== */
SECTIONS.push({id:'calamitas',title:'Supreme Calamitas',char:true,name:'Calamitas',fill:'#86111D',line:'#B09F5A',text:'#fff',rndBl:1,stats:[
  ['hp','Health',600,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['sz','Size (compared to a normal ball)',1,'multiplier'],['mv','Hover speed',230,'px/s'],['dr','Damage reduction',25,'%'],['dmul','Damage multiplier (applies to everything she deals)',1.7,'multiplier'],['gap','Time between attacks',1.3,'seconds'],
  ['dbN','Brimstone Darts: bursts',3,'count'],['dbInt','Brimstone Darts: time between bursts',.8,'seconds'],['dtSp','Brimstone Darts: speed',330,'px/s'],['dtDmg','Brimstone Darts: damage',7,'damage'],
  ['fbN','Brimstone Fireblast: darts in its ring',8,'count'],['fbSp','Brimstone Fireblast: speed',300,'px/s'],['fbDmg','Brimstone Fireblast: damage',12,'damage'],
  ['gbN','Brimstone Gigablast: darts in its ring',20,'count'],['gbSp','Brimstone Gigablast: speed',230,'px/s'],['gbDmg','Brimstone Gigablast: damage',16,'damage'],['gbInt','Brimstone Gigablast: time between launches',1,'seconds'],['rgSp','Blast rings: dart speed',300,'px/s'],
  ['hbN','Hellblasts: shots',14,'count'],['hbSp0','Hellblasts: starting speed',250,'px/s'],['hbAcc','Hellblasts: acceleration',260,'px/s²'],['hbInt','Hellblasts: time between shots',.17,'seconds'],['hbDmg','Hellblasts: damage',9,'damage'],
  ['chWarn','Charge: translucent warning time',.7,'seconds'],['chSp','Charge: speed',1700,'px/s'],['chOver','Charge: distance past the target',200,'px'],['chDmg','Charge: damage',32,'damage'],['chGap','Charge: time between charges',.45,'seconds'],
  ['pfDR','Bullet Hell: damage reduction while she is in one',85,'%'],['bhWave','Bullet Hell: time between waves',1.9,'seconds'],['bhSp','Bullet Hell: spacing between hellblasts',44,'px'],['bhV','Bullet Hell: hellblast speed',300,'px/s'],['bhDmg','Bullet Hell: damage',10,'damage'],
  ['brN','Brothers: projectiles per barrage',8,'count'],['brInt','Brothers: time between projectiles',.45,'seconds'],['brSp','Brothers: projectile speed',430,'px/s'],['brDmg','Brothers: projectile damage',14,'damage'],['brGap','Brothers: time between barrages',5,'seconds'],
  ['skN','Soul Seekers: count',10,'count'],['skInt','Soul Seekers: time between volleys',2.2,'seconds'],['skSp','Soul Seekers: dart speed',320,'px/s'],['skDmg','Soul Seekers: dart damage',6,'damage'],
  ['mlSp','Whispering Maelstrom: speed',85,'px/s'],['mlR','Whispering Maelstrom: radius',190,'radius px'],['mlDps','Whispering Maelstrom: damage per second at its centre',28,'damage']]},
 {id:'catast',title:'Catastrophe',name:'Catastrophe',fill:'#6b1420',line:'#2fd3d0',text:'#fff',stats:[['hp','Health',120,'HP'],['ifr','Immunity frames after a hit',.33,'seconds']]},
 {id:'cataclys',title:'Cataclysm',name:'Cataclysm',fill:'#7a2a3a',line:'#c24a9a',text:'#fff',stats:[['hp','Health',120,'HP'],['ifr','Immunity frames after a hit',.33,'seconds']]},
 {id:'soulsk',title:'Soul Seeker',name:'Soul Seeker',fill:'#6a1f2e',line:'#e0405a',text:'#fff',stats:[['hp','Health',1,'HP'],['ifr','Immunity frames after a hit',.2,'seconds']]});
/* ===== ZOMBIES (V24) ===== */
/* ===== TIMER / EGGS (V30) ===== */
SECTIONS.push({id:'tball',title:'Timer (game mode)',name:'Timer Ball',fill:'#ffffff',line:'#9a9aa8',text:'#000',stats:[
  ['hp','Timer ball: health',5000,'HP'],['ifr','Immunity frames after a hit',0,'seconds'],['rad','Timer ball: radius',80,'px (shortform scale)'],
  ['tsp','Timer ball: drift speed',45,'px/s'],['tdamp','Timer ball: how fast it slows down after being knocked (per second)',.9,'rate'],
  ['link','The tested character\'s health follows the ball (1 + max health x ball health fraction); 1 = on',1,'toggle']]},
 {id:'egg',title:'Eggs (game mode)',name:'Egg',fill:'#DED8C2',line:'#8f8869',text:'#000',stats:[
  ['hp','Egg health',1,'HP'],['ifr','Immunity frames after a hit',0,'seconds'],['egInt','Time between egg spawns',.2,'seconds'],['egMax','Most eggs on screen at once',32,'count'],['egDrain','Health every fighter loses per egg broken (percent of its whole health pool, incl. after-death phases; never kills)',1,'%'],['egGoal','Eggs to kill',100,'count'],['egBurst','Eggs per spawn (raise this, or lower the time between spawns, to increase the spawn rate)',1,'count'],['egSp','Egg bounce speed',230,'px/s'],['egR','Egg size',13,'radius px'],['egGlide','Speed entering through the top barrier',90,'px/s']]});
SECTIONS.push({id:'zombie',title:'Zombies (game mode)',name:'Zombie',fill:'#1f6b2a',line:'#0d3a14',text:'#fff',stats:[
  ['hp','Health (every zombie sets its own; unused)',3,'HP'],
  ['ifr','Immunity frames after a hit',0,'seconds'],
  ['mv','Zombie walking speed',120,'px/s'],
  ['zGlide','Speed entering through the top barrier',90,'px/s'],
  ['zAng','Entry angle spread (random, centred straight down)',80,'degrees'],
  ['zHpN','Normal zombie health per wave (health = this x wave number)',2,'x wave'],
  ['zHpS','Tiny swarm zombie health per wave',0.5,'x wave'],
  ['zHpB','Boss health per wave',15,'x wave'],
  ['zInt','Minimum time between waves (the next wave also waits for every zombie to be cleared)',5,'seconds'],
  ['zN1','Wave 1: zombies',3,'count'],
  ['zN2','Wave 2: zombies',5,'count'],
  ['zN','Normal wave: zombies from wave 3',5,'count'],
  ['zNStep','Normal wave: gains one extra zombie every',8,'waves'],
  ['zSw','Swarm wave (5, 15, 25 ...): tiny zombies',17,'count'],
  ['zSwW','Swarm waves come every',10,'waves'],
  ['zBossW','Boss waves come every (10, 20, 30 ...)',10,'waves'],
  ['zBossSp','Boss walking speed',80,'px/s'],
  ['zDmg','Zombie contact damage at the start (doubles every few waves)',1,'damage'],
  ['zDmgW','Contact damage doubles every',10,'waves'],
  ['zPk','Health pickup',25,'HP'],
  ['zPkInt','Health pickup: time before a new one',12,'seconds'],
  ['zPkMax','Health pickups at once',2,'count']]});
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
/* ===== GERSON, the Hammer of Justice (V32) ===== */
SECTIONS.push({id:'gerson',title:'Gerson',char:true,name:'Gerson',fill:'#64A926',line:'#CFC3D4',text:'#000',stats:[
 ['hp','Health',800,'HP'],['ifr','Immunity frames after a hit',.33,'seconds'],['sz','Size (compared to a normal ball)',1,'multiplier'],['mv','Movement speed',230,'px/s'],
 ['dgCd','Dodge: cooldown (he has unlimited dodges)',1.5,'seconds'],['dgD','Dodge: distance',130,'px'],['dgIfr','Dodge: immunity frames after a dodge',.2,'seconds'],
 ['arN','Arrow Rain: arrows',16,'count'],['arDur','Arrow Rain: duration',3,'seconds'],['arSpL','Arrow Rain: slowest arrow',380,'px/s'],['arSpH','Arrow Rain: fastest arrow',780,'px/s'],['arDmg','Arrow Rain: damage per arrow',16,'damage'],
 ['sbN','Shell Bounce: hits before the slam',8,'count'],['sbSp','Shell Bounce: shell speed',760,'px/s'],['sbDmg','Shell Bounce: shell damage',22.5,'damage'],['sbTrDmg','Shell Bounce: damage of each trail star',4.5,'damage'],['sbSlDmg','Shell Bounce: slam impact damage',33.8,'damage'],['sbStars','Shell Bounce: stars from the broken shell',16,'count'],['sbStDmg','Shell Bounce: damage per falling star',4.5,'damage'],
 ['erN','Eightfold Rain: arrows',20,'count'],['erDur','Eightfold Rain: duration',3.2,'seconds'],['erSp','Eightfold Rain: arrow speed',560,'px/s'],['erDmg','Eightfold Rain: damage per arrow',15,'damage'],
 ['hbN','Hammer Bro: small hammers',26,'count'],['hbInt','Hammer Bro: time between small hammers',.12,'seconds'],['hbDmg','Hammer Bro: small hammer damage',10.5,'damage'],['hbBigN','Hammer Bro: medium hammers',10,'count'],['hbBigInt','Hammer Bro: time between medium hammers',.24,'seconds'],['hbBigDmg','Hammer Bro: medium hammer damage',22.5,'damage'],['axDmg','Hammer Bro: giant axe damage',52.5,'damage'],['axHang','Hammer Bro: axe hang time',1,'seconds'],
 ['ssN','Shell Scatter: shells',10,'count'],['ssSp','Shell Scatter: shell speed',430,'px/s'],['ssDmg','Shell Scatter: damage per hit',18,'damage'],['ssB','Shell Scatter: wall bounces before it breaks',4,'count'],
 ['srSteps','Spiral Rain: volleys (8 arrows each)',7,'count'],['srInt','Spiral Rain: time between volleys',.25,'seconds'],['srSp','Spiral Rain: arrow speed',430,'px/s'],['srDmg','Spiral Rain: damage per arrow',16,'damage'],
 ['hzN','Hammer Blitz: slams',10,'count'],['hzInt','Hammer Blitz: time between afterimages',.2,'seconds'],['hzTel','Hammer Blitz: warning time before each slam',.3,'seconds'],['hzR','Blitz slam width (both blitz moves)',42,'px'],['hzDmg','Hammer Blitz: damage per slam',12,'damage'],
 ['crN','Creeping Rain: arrows',50,'count'],['crDur','Creeping Rain: duration',4,'seconds'],['crSp','Creeping Rain: arrow speed (all equal)',170,'px/s'],['crDmg','Creeping Rain: damage per arrow',11,'damage'],
 ['sxN','Spiral Blitz: slams',20,'count'],['sxInt','Spiral Blitz: time between afterimages',.1,'seconds'],['sxTel','Spiral Blitz: warning time before each slam',.3,'seconds'],['sxDmg','Spiral Blitz: damage per slam',12,'damage'],
 ['gap','Time between attacks',2.2,'seconds']]});
{const NORM={"match":{"seed":88986814,"clip":1200},"knight":{"dr":30,"gap":4},"kaizo":{"fragDmg":5,"swN":6,"swDmg":20,"rsBl":2,"bxN":4,"bxPDmg":5,"blkN":2,"blkDR":80,"dsAbsR":4,"dsRelR":4,"dsW":80},"mah":{"nreg":3,"sz":1.3,"adAtk":4,"adSw":50,"adRs":70},"sans":{"bbDmg":10,"krDur":7,"bwDmg":10},"opm":{"lsHeal":0.3,"spDmg":150.0,"lsDR":80,"npDmg":10.8,"npuDmg":108.0,"hpDmg":10.8,"omDmg":10.8,"tfDmg":7.2,"shDmg":10.8,"omxDmg":240.0},"grimm":{"dvTrDmg":2,"spDmg":15},"ngrimm":{"hp":1000,"batN":5,"batInt":0.25,"batSp":900,"dvTrLife":2.4,"spTel":0.5,"spDmg":7.5,"flN":5,"gcN":5,"dmul":1.5},"hk":{"vlDmg":18,"bsGlobs":3,"bsGDmg":8,"bsLife":1.2},"pv":{"dmul":2,"hp":1000,"vtDmg":20,"gap":3},"gojo":{"pDmg":200,"mrDmg":150},"sukuna":{"dfDmg":150,"wcDmg":200},"wither":{"arMul":0.6},"warden":{"dr":0,"rgHits":6,"bmDmg":100,"slDmg":80},"edragon":{"cExpDmg":30,"cRegen":10},"frieren":{"vzDmg":50,"dmRockDmg":10,"dmExpDmg":50,"zpW":100},"soul":{"yDmg":7,"yRate":0.33,"yVuln":1.5,"ySp":900,"yLife":3},"xbow":{"dmg0":2,"dmgInc":3},"trobbio":{"pfDR":30},"ttrob":{"pfDR":30},"calamitas":{"dr":0,"pfDR":95},"mutant":{"cap":32},"dup":{"cap":32},"tball":{"ifr":0.1},"zombie":{"mv":60,"zInt":2}};for(const id in NORM){const sc=SECTIONS.find(s=>s.id===id);if(sc)for(const k in NORM[id]){const st=sc.stats.find(a=>a[0]===k);if(st)st[2]=NORM[id][k];}}}
SECTIONS.push({id:'undyne',title:'Undyne',char:true,name:'Undyne',fill:'#3182ce',line:'#c53030',text:'#fff',stats:[
 ['hp','Health',700,'HP'],['ifr','Immunity frames after a hit',.3,'seconds'],['sz','Size (compared to a normal ball)',1,'multiplier'],['mv','Movement speed',235,'px/s'],
 ['udHeal','Undying: health restored on rising (fraction of max HP, can be above 1)',0.5,'fraction'],['udDR','Undying: damage reduction',5,'%'],
 ['spN','Spear Rain: spears',22,'count'],['spDur','Spear Rain: duration',2.8,'seconds'],['spSpL','Spear Rain: slowest spear',340,'px/s'],['spSpH','Spear Rain: fastest spear',700,'px/s'],['spDmg','Spear Rain: damage per spear',28,'damage'],
 ['vlN','Spear Volley: spears',18,'count'],['vlInt','Spear Volley: time between spears',.16,'seconds'],['vlSp','Spear Volley: spear speed',760,'px/s'],['vlSpread','Spear Volley: aim spread',.12,'radians'],['vlDmg','Spear Volley: damage per spear',24,'damage'],
 ['clN','Spear Columns: columns',3,'count'],['clN2','Spear Columns: columns when Undying',5,'count'],['clWaves','Spear Columns: waves',4,'count'],['clTel','Spear Columns: warning time',.45,'seconds'],['clGap','Spear Columns: time between waves',.5,'seconds'],['clSp','Spear Columns: spear speed',1500,'px/s'],['clSpace','Spear Columns: column spacing',95,'px'],['clDmg','Spear Columns: damage per spear',38,'damage'],
 ['thTel','Justice Throw: aiming time',.5,'seconds'],['thSp','Justice Throw: spear speed',1200,'px/s'],['thDmg','Justice Throw: damage',88,'damage'],
 ['rgRings','Spear Rings: rings',5,'count'],['rgInt','Spear Rings: first gap between rings',.75,'seconds'],['rgShrink','Spear Rings: gap multiplier per ring (below 1 = faster)',.82,'multiplier'],['rgSp','Spear Rings: spear speed',360,'px/s'],['rgR','Spear Rings: ring start radius',330,'px'],['rgDmg','Spear Rings: damage per spear',12,'damage'],
 ['rtN','Spinning Rings: spears per ring',8,'count'],['rtDur','Spinning Rings: time to close in',2.1,'seconds'],['rtR0','Spinning Rings: start radius',340,'px'],['rtW','Spinning Rings: spin speed',2.4,'rad/s'],['rtDmg','Spinning Rings: damage per spear',14,'damage'],
 ['bgN','Spear Barrage: spears',24,'count'],['bgInt','Spear Barrage: time between spears',.09,'seconds'],['bgSp','Spear Barrage: spear speed',720,'px/s'],['bgDmg','Spear Barrage: damage per spear',11,'damage'],
 ['gap','Time between attacks',1.1,'seconds']]});
SECTIONS.push({id:'zmart',title:'Zenith Martlet',char:true,name:'Zenith Martlet',fill:'#060F34',line:'#41BBFF',text:'#fff',rndBl:1,stats:[
 ['hp','Health',600,'HP'],['ifr','Immunity frames after a hit',.3,'seconds'],['sz','Size (compared to a normal ball)',1,'multiplier'],['mv','Movement speed',230,'px/s'],
 ['arDR','Armor (phase 1): damage reduction',35,'%'],['brHeal','Armor break: health restored (fraction of max HP, can be above 1)',.5,'fraction'],['brMul','Broken armor (phase 2): damage multiplier',1.6,'multiplier'],
 ['sN','Feather Split: bursts',3,'count'],['sK','Feather Split: feathers per burst',7,'count'],['sSpread','Feather Split: cone spread',.9,'radians'],['sSp','Feather Split: feather speed',420,'px/s'],['sDmg','Feather Split: damage per feather',38.27,'damage'],
 ['tN','Talon Slash: talons',3,'count'],['tTel','Talon Slash: warning time',.7,'seconds'],['tDmg','Talon Slash: damage',99.5,'damage'],
 ['cN','Feather Circle: feathers per ring',5,'count'],['cOrb','Feather Circle: orbit time',1.4,'seconds'],['cSp','Feather Circle: charge speed',460,'px/s'],['cDmg','Feather Circle: damage',53.58,'damage'],['cK','Feather Circle: cone feathers on impact',5,'count'],
 ['bTel','Talon Blast: talon warning time',.8,'seconds'],['bDmg','Talon Blast: talon damage',122.46,'damage'],
 ['mN','Falling Meteors: meteors',4,'count'],['mSpL','Falling Meteors: slowest speed',260,'px/s'],['mSpH','Falling Meteors: fastest speed',560,'px/s'],['mDmg','Falling Meteors: explosion damage',91.85,'damage'],
 ['tpDur','Tornado: duration',3,'seconds'],['tpN','Tornado: falling items',26,'count'],['tpSp','Tornado: item speed',760,'px/s'],['tpWind','Tornado: wind strength',520,'px/s²'],['tpDmg','Tornado: item damage',53.58,'damage'],
 ['dTel','Zenith Dive: warning time',.9,'seconds'],['dSp','Zenith Dive: speed',1100,'px/s'],['dDmg','Zenith Dive: damage',153.08,'damage'],
 ['spRings','Feather Spiral: rings',5,'count'],['spInt','Feather Spiral: time between rings',.45,'seconds'],['spDmg','Feather Spiral: damage per feather',42.1,'damage'],
 ['gap','Time between attacks',1.2,'seconds']]});
SECTIONS.push({id:'dealer',title:'Dealer Guy',char:true,name:'Dealer Guy',fill:'#932838',line:'#EED9D5',text:'#fff',stats:[
 ['hp','Health',650,'HP'],['ifr','Immunity frames after a hit',.3,'seconds'],['sz','Size (compared to a normal ball)',1,'multiplier'],['mv','Movement speed',230,'px/s'],
 ['cN','Hand: cards',5,'count'],['cDmg','Hand: base damage per card (High Card)',15,'damage'],['cDraw','Hand: time to draw the cards',.7,'seconds'],['cWait','Hand: pause before the throw',.25,'seconds'],['cSp','Hand: card speed',720,'px/s'],
 ['xPair','Multiplier: Pair',3,'multiplier'],['xTwo','Multiplier: Double Pair',10,'multiplier'],['xTrips','Multiplier: Three Of A Kind',15,'multiplier'],['xStr','Multiplier: Straight',20,'multiplier'],['xFl','Multiplier: Flush',25,'multiplier'],['xFH','Multiplier: Full House',30,'multiplier'],
 ['gap','Time between attacks',2,'seconds']]});
SECTIONS.push({id:'nameless',title:'Guy with No Name',char:true,name:'Guy with No Name',fill:'#919CB7',line:'#7B543B',text:'#fff',stats:[
 ['hp','Health',1000,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['sz','Size (compared to a normal ball)',1,'multiplier'],['mv','Movement speed',240,'px/s'],
 ['shots','Six Shooter: shots per volley',6,'count'],['sDmg','Six Shooter: damage per shot',45,'damage'],['sInt','Six Shooter: time between shots',0.12,'seconds'],['tol','Six Shooter: how directly aligned an enemy must be',10,'px'],['wind','Six Shooter: pause before the first shot',0.15,'seconds'],['reload','Reload time',2.8,'seconds']]});
SECTIONS.push({id:'bee',title:'Vicious Bee',char:true,name:'Vicious Bee',fill:'#2F4E66',line:'#BCE6EA',text:'#fff',stats:[
 ['hp','Health',1500,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['sz','Size (compared to a normal ball)',0.5,'multiplier'],['mv','Movement speed',260,'px/s'],['gap','Time between attacks',1,'seconds'],
 ['rad','Attack range (radius, about the size of the shortform arena)',420,'px'],['spR','Spike: indicator size (radius)',60,'px'],['tel','Spike: time for the indicator to turn fully red',0.6,'seconds'],['stay','Spike: time it lingers before retracting',0.5,'seconds'],['sDmg','Spike: damage',40,'damage'],
 ['stN','Tracking Spike: waves',3,'count'],['stInt','Tracking Spike: time between waves',0.66,'seconds'],['sgDur','Spike Storm: duration',3,'seconds'],['sgInt','Spike Storm: time between spikes',0.1,'seconds']]});
SECTIONS.push({id:'wbee',title:'Windy Bee',char:true,name:'Windy Bee',fill:'#CFDBDB',line:'#90A6BA',text:'#1d2b38',stats:[
 ['hp','Health',1500,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['sz','Size (compared to a normal ball)',0.5,'multiplier'],['mv','Movement speed',260,'px/s'],['gap','Time between attacks',1,'seconds'],
 ['tnR','Tornado: radius',85,'px'],['tnSp','Tornado: erratic movement speed',150,'px/s'],['tnMin','Tornado: minimum damage per tick',20,'damage'],['tnMax','Tornado: maximum damage per tick',40,'damage'],['tnInt','Tornado: time between damage ticks',0.5,'seconds'],['tnLife','Tornado: lasts for this many of his attacks',3,'count'],['tnSum','Tornado: summon attack length',0.8,'seconds'],['tnGrow','Tornado: time to grow to full size from his position',1,'seconds'],['tnHome','Tornado: homing turn rate (very slight)',0.7,'rad/s'],['tnSep','Tornado: minimum distance between tornadoes',120,'px'],
 ['gTel','Wind Gust: time the red rectangle tracks an enemy',1,'seconds'],['gW','Wind Gust: width',150,'px'],['gL','Wind Gust: length',800,'px'],['gDmg','Wind Gust: damage',10,'damage'],['gKb','Wind Gust: knockback speed',1500,'px/s'],['gN','Wind Gust: wall hits while flying',4,'count'],['gWd','Wind Gust: damage per wall hit',12,'damage'],
 ['cdDur','Death: cloud time (heals 10% of the final attacker\'s max health)',2.5,'seconds']]});
SECTIONS.push({id:'stickbug',title:'Stick Bug',char:true,name:'Stick Bug',fill:'rgba(0,0,0,.5)',line:'#5B3B31',text:'#fff',stats:[
 ['hp','Health',1000,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['sz','Size (compared to a normal ball)',1,'multiplier'],['mv','Movement speed',260,'px/s'],['gap','Time between attacks',2,'seconds'],['shk','Shake at the start of each attack',0.35,'seconds'],
 ['ssR','Stick Storm: indicator radius',230,'px'],['ssTel','Stick Storm: time for the indicator to grow',1,'seconds'],['ssDur','Stick Storm: spin time',3,'seconds'],['ssL1','Stick Storm: short set length',90,'px'],['ssL2','Stick Storm: middle set length',150,'px'],['ssL3','Stick Storm: long set length',220,'px'],['ssV1','Stick Storm: short set spin speed (negative = other way)',10,'rad/s'],['ssV2','Stick Storm: middle set spin speed',-7.2,'rad/s'],['ssV3','Stick Storm: long set spin speed',4.8,'rad/s'],['ssDmg','Stick Storm: damage per hit',10,'damage'],['ssInt','Stick Storm: time before the same stick can hit the same enemy again',0.5,'seconds'],
 ['spN','Stick Spinners: count',3,'count'],['spR','Stick Spinners: indicator radius (the stick is this long, one end on the pivot)',90,'px'],['spTel','Stick Spinners: time for the indicators to grow',0.8,'seconds'],['spV','Stick Spinners: spin speed',1.3,'rad/s'],['spDmg','Stick Spinners: damage per hit',15,'damage'],['spInt','Stick Spinners: time before a spinner can hit the same enemy again',0.7,'seconds'],['spLife','Stick Spinners: last for this many of his attacks',2,'count'],
 ['nyN','Stick Nymphs: summoned per attack',3,'count'],['nyMax','Stick Nymphs: most alive at once',6,'count'],['nySum','Stick Nymphs: summon time',0.6,'seconds'],
 ['sptDur','Splinter Trap: duration',3,'seconds'],['sptMv','Splinter Trap: movement speed multiplier',0.5,'multiplier'],['sptAs','Splinter Trap: attack speed multiplier',0.5,'multiplier'],['sptDps','Splinter Trap: damage per second',10,'damage'],
 ['dtFrac','Defense Totem: health fraction that triggers it',0.5,'multiplier'],['dtDR','Defense Totem: damage reduction while the totem lives',65,'%']]});
SECTIONS.push({id:'snymph',title:'Stick Nymph',name:'Stick Nymph',fill:'rgba(0,0,0,.5)',line:'#5B3B31',text:'#fff',stats:[['hp','Health (each)',50,'HP'],['ifr','Immunity frames after a hit',0.2,'seconds'],['sz','Size (compared to a normal ball)',0.5,'multiplier'],['mv','Walking speed',70,'px/s'],['dmg','Contact damage',5,'damage'],['cd','Time between contact hits',0.6,'seconds']]});
SECTIONS.push({id:'stotem',title:'Defense Totem',name:'Defense Totem',fill:'#b3735f',line:'#5B3B31',text:'#fff',stats:[['hp','Health',100,'HP'],['ifr','Immunity frames after a hit',0.2,'seconds'],['sz','Size (compared to a normal ball)',1,'multiplier']]});
SECTIONS.push({id:'gms',title:'Grand Mother Silk',char:true,name:'Grand Mother Silk',fill:'#EAE9EA',line:'#A88E6A',text:'#4a4540',stats:[
 ['hp','Health',1000,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['sz','Size (compared to a normal ball)',1.5,'multiplier'],['mv','Drift speed (she only moves with Claw Swipe and Glide)',0,'px/s'],['gap','Time between attacks',0.3,'seconds'],
 ['ph2','Phase 2 (faster attacks, Silk Web): health fraction',0.9,'fraction'],['ph3','Phase 3 (shriek, faster, stronger Blade Flurry and Silk Web): health fraction',0.62,'fraction'],['ph4','Phase 4 (fakes her death, Debris Rain): health fraction',0.46,'fraction'],['ph5','Phase 5 (shriek, faster, Spike Pull): health fraction',0.23,'fraction'],
 ['gm2','Phase 2: attack gap multiplier',0.7,'multiplier'],['gm3','Phase 3: attack gap multiplier',0.5,'multiplier'],['gm4','Phase 4: attack gap multiplier (slightly slower again)',0.6,'multiplier'],['gm5','Phase 5: attack gap multiplier',0.45,'multiplier'],['shkT','Shriek: time she stops',1,'seconds'],
 ['bDmg','Blades: damage',80,'damage'],['bHr','Blades: hit radius',36,'px'],['bLen','Blades: length',90,'px'],['mvMin','Claw Swipe and Glide: least distance she moves (half the shortform arena)',240,'px'],
 ['flHover','Blade Flurry: time the blades hover before moving',0.25,'seconds'],['flWave','Blade Flurry: time between waves',0.6,'seconds'],['flSp','Blade Flurry: blade speed',1900,'px/s'],
 ['wlHover','Blade Walls: hover time',0.3,'seconds'],['wlSp','Blade Walls: blade speed',1500,'px/s'],
 ['rnHover','Blade Rain: hover time',0.25,'seconds'],['rnSp','Blade Rain: blade speed',2100,'px/s'],
 ['swWind','Claw Swipe: wind-up',0.6,'seconds'],['swDash','Claw Swipe: dash time',0.22,'seconds'],['swR','Claw Swipe: claw arc radius',170,'px'],['swDmg','Claw Swipe: damage',90,'damage'],
 ['glN','Glide: number of small dashes',4,'count'],['glInt','Glide: time of each dash',0.12,'seconds'],
 ['wbN','Silk Web: silk lines',12,'count'],['wbEvery','Silk Web: used once per this many blade attacks',4,'count'],['wbShr','Silk Web: shriek time',0.7,'seconds'],['wbTel','Silk Web: time the lines glow before triggering',0.9,'seconds'],['wbW','Silk Web: line half width',24,'px'],
 ['domR','Silk Web domain: radius (longform; shortform covers the arena)',340,'px'],['domExp','Silk Web domain: expansion time',.3,'seconds'],['domSlow','Silk Web domain: time slows to',0.35,'multiplier'],['domDur','Silk Web domain: longest duration',8,'seconds'],['gmN','Silk Web domain: slashes',10,'count'],['gmInt','Silk Web domain: time between slashes',0.2,'seconds'],['gmPct','Silk Web domain: all slashes together take this share of max health',0.5,'fraction'],
 ['dbTel','Debris Rain: time the thick silk appears before the rocks',0.9,'seconds'],['dbDur','Debris Rain: how long rocks fall',2.4,'seconds'],['dbDps','Debris Rain: damage per second inside a column',130,'damage'],
 ['fkSink','Faked death: time to fall below the floor',1,'seconds'],['fkHold','Faked death: downtime before the silk lines',0.8,'seconds'],['fkDur','Faked death: how long each debris wave lasts',2.2,'seconds'],['fkRise','Faked death: time to rise out of the floor',1.1,'seconds']]});
SECTIONS.push({id:'axe',title:'Axe',char:true,name:'Axe',fill:'#BE0101',line:'#000000',text:'#fff',stats:[
 ['hp','Health',950,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['dmg0','Hit damage',5,'damage'],['crit0','Starting crit chance',3,'%'],['critInc','Crit chance gained after every hit',2,'%'],
 ['critBase','Crit damage: flat part',2,'damage'],['critMul','Crit damage: added per 1% crit chance',17,'damage'],['stop','Crit hitstop',0.25,'seconds'],
 ['spin','Spin speed',5,'radians/s'],['len','Axe length',100,'px'],['mv','Move speed',240,'px/s'],['turn','Homing turn rate',1.4,'radians/s'],['pcd','Parry cooldown (no new parry for this long)',1,'seconds']]});
SECTIONS.push({id:'lance',title:'Lance',char:true,name:'Lance',fill:'#FEE896',line:'#000000',text:'#000',stats:[
 ['hp','Health',950,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['dmg0','Hit damage (normal hits do only this)',5,'damage'],['dmgInc','Joust damage added per enemy hit so far',16,'damage'],
 ['aim','Lance aims at the nearest enemy instead of spinning (1 = yes)',0,'toggle'],['spin','Spin speed',5,'radians/s'],['aimTurn','Aiming turn rate',3.5,'radians/s'],['len','Lance length',180,'px'],['mv','Move speed',240,'px/s'],['turn','Homing turn rate',1.4,'radians/s'],['pcd','Parry cooldown (no new parry for this long)',1,'seconds'],
 ['jint','Time between jousts',2,'seconds'],['jsp','Joust top speed',1950,'px/s'],['jdr','Joust damage reduction (100 = invincible)',100,'%'],['jwind','Joust: time standing still before moving',0.25,'seconds'],['jacc','Joust: time to reach full speed (exponential ease-in)',0.6,'seconds'],['jstop','Joust hit hitstop',0.25,'seconds'],['jextra','Extra wait before the next joust for every additional enemy hit by one joust',0.5,'seconds'],['jmax','Longest a joust can last once moving',1.2,'seconds']]});
SECTIONS.push({id:'radiance',title:'Radiance',char:true,name:'Radiance',fill:'#B3ACAD',line:'#7D7779',text:'#2a2628',rndBl:1,stats:[
 ['hp','Health',1100,'HP'],['sz','Size (compared to a normal ball)',1.5,'multiplier'],['ifr','Immunity frames after a hit',0.33,'seconds'],['mv','Drift speed',60,'px/s'],['gap','Pause between attacks',0.9,'seconds'],
 ['tfAt','Absolute Radiance: health fraction that triggers it',0.5,'fraction'],['tfFall','Absolute Radiance: time to fall to the floor',0.9,'seconds'],['tfVoid','Absolute Radiance: time wrapped in void (untargetable, invincible, heals)',1.0,'seconds'],['tfFree','Absolute Radiance: time to turn white after breaking free',0.5,'seconds'],['p2Mul','Absolute Radiance: damage multiplier',2,'multiplier'],['p2Q','Absolute Radiance: attack speed multiplier',1.3,'multiplier'],['p1Q','Phase 1 part 2: attack speed multiplier',1.12,'multiplier'],['p2At','Phase 1 part 2 starts at health fraction',0.75,'fraction'],['p4At','Absolute Radiance final part starts at health fraction',0.5,'fraction'],
 ['bbN','Beam Burst: bursts',3,'count'],['bbGap','Beam Burst: time between bursts',0.9,'seconds'],['bbTel','Beam Burst: warning time',0.45,'seconds'],['bbW','Beam Burst: beam width',34,'px'],['bbDmg','Beam Burst: damage per beam',54.4,'damage'],
 ['sbN','Sword Burst: swords',12,'count'],['sbForm','Sword Burst: time to form each sword',0.07,'seconds'],['sbHold','Sword Burst: pause before launch',0.35,'seconds'],['sbSp','Sword Burst: sword speed',520,'px/s'],['sbCurve','Sword Burst: sword curve',0.55,'radians/s'],['sbDmg','Sword Burst: damage',51,'damage'],
 ['srG','Sword Rain: groups',4,'count'],['srG2','Sword Rain: groups (Absolute Radiance)',5,'count'],['srGap','Sword Rain: time between groups',1.0,'seconds'],['srCols','Sword Rain: columns',18,'count'],['srN','Sword Rain: swords per group',12,'count'],['srSp','Sword Rain: sword speed',700,'px/s'],['srDmg','Sword Rain: damage',44.2,'damage'],
 ['swWalls','Sword Wall: walls',3,'count'],['swGap','Sword Wall: time between walls',1.5,'seconds'],['swN','Sword Wall: swords per wall',6,'count'],['swSp','Sword Wall: sword speed',560,'px/s'],['swDmg','Sword Wall: damage',44.2,'damage'],
 ['wlTel','Wall of Light: warning before each laser',0.15,'seconds'],['wlSp','Wall of Light: sweep speed (same as Shocker Breaker wave)',650,'px/s'],['wlW','Wall of Light: laser width',192,'px'],['wlDmg','Wall of Light: damage',76.5,'damage'],
 ['orN','Orb: orbs',3,'count'],['orInt','Orb: time between orbs',1.0,'seconds'],['orSp','Orb: speed',300,'px/s'],['orTurn','Orb: turn rate (high, but never perfect)',4.2,'radians/s'],['orR','Orb: size',30,'px'],['orLife','Orb: life',2.75,'seconds'],['orDmg','Orb: damage',61.2,'damage'],
  ['bgN','Big Beam: beams',3,'count'],['bgGap','Big Beam: time between beams',1.0,'seconds'],['bgTel','Big Beam: tracking warning',0.8,'seconds'],['bgW','Big Beam: width',70,'px'],['bgDmg','Big Beam: damage',81.6,'damage'],
 ['obN','Orb Barrage: orbs',9,'count'],['obInt','Orb Barrage: time between orbs',0.4,'seconds'],['obSp','Orb Barrage: speed',200,'px/s'],['obTurn','Orb Barrage: turn rate',1.6,'radians/s'],['obR','Orb Barrage: orb size',22,'px'],['obLife','Orb Barrage: life',4,'seconds'],['obDmg','Orb Barrage: damage',51,'damage']]});
SECTIONS.push({id:'minos',title:'Minos Prime',char:true,name:'Minos Prime',fill:'#D3DDDE',line:'#8896D0',text:'#1d2540',stats:[
 ['hp','Health',750,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['mv','Drift speed',230,'px/s'],['gap','Pause between attacks',0.2,'seconds'],
 ['p2At','Second phase: health fraction that triggers it',0.5,'fraction'],['p2Q','Second phase: attack speed multiplier',1.25,'multiplier'],
 ['dkWind','Dropkick: crouch time',0.35,'seconds'],['dkFrom','Dropkick: distance he teleports in from',220,'px'],['dkR','Dropkick: explosion radius',95,'px'],['dkDmg','Dropkick: explosion damage',52.5,'damage'],
 ['bxN','Boxing Combo: punches',4,'count'],['bxInt','Boxing Combo: time between punches',0.2,'seconds'],['bxReach','Punch, kick and uppercut: extra reach',40,'px'],['bxDmg','Boxing Combo: damage per punch',31.5,'damage'],['bxKb','Punch and kick: knockback',90,'px/s'],
 ['snSp','Snake Throw: speed',420,'px/s'],['snTurn','Snake Throw: homing turn rate',2.6,'radians/s'],['snLife','Snake Throw: life',3,'seconds'],['snR','Snake Throw: hit radius',32.5,'px'],['snDmg','Snake Throw: damage',31.5,'damage'],
 ['kcInt','Kick Combo: time between kicks',0.3,'seconds'],['kcDmg','Kick Combo: damage per kick',31.5,'damage'],
 ['rkDist','Rider Kick: distance he teleports out to',300,'px'],['rkAim','Rider Kick: aiming pause',0.45,'seconds'],['rkW','Rider Kick: kick width',26,'px'],['rkDmg','Rider Kick: kick damage',31.5,'damage'],['rkR','Rider Kick: shockwave radius',230,'px'],['rkWDmg','Rider Kick: shockwave damage',26.25,'damage'],
 ['slH','Ground Slam: height he drops from',190,'px'],['slWind','Ground Slam: hang time',0.35,'seconds'],['slR','Ground Slam: explosion radius',100,'px'],['slDmg','Ground Slam: explosion damage',52.5,'damage'],['slBW','Ground Slam: shockwave thickness',110,'px'],['slKb','Ground Slam: shockwave knockback',650,'px/s'],['slWDmg','Ground Slam: shockwave damage',26.25,'damage'],
 ['ucDmg','Uppercut: damage',31.5,'damage'],['ucKb','Uppercut: launch force',450,'px/s'],['ucFollow','Uppercut: time until the overhead',0.4,'seconds'],['ohDmg','Overhead: damage',31.5,'damage'],['ohKb','Overhead: knockback',350,'px/s']]});
SECTIONS.push({id:'sisyphus',title:'Sisyphus Prime',char:true,name:'Sisyphus Prime',fill:'#D9B613',line:'#B61B14',text:'#4a0a06',rndBl:1,stats:[
 ['hp','Health',1000,'HP'],['sz','Size (compared to a normal ball)',1.25,'multiplier'],['ifr','Immunity frames after a hit',0.33,'seconds'],['mv','Drift speed',210,'px/s'],['gap','Pause between attacks',0.2,'seconds'],
 ['p2At','Second phase: health fraction that triggers it',0.5,'fraction'],['p2Q','Second phase: attack speed multiplier',1.35,'multiplier'],
 ['reach','Punch, kick and stomp: extra reach',40,'px'],['bxKb','Punch and kick: knockback',90,'px/s'],
 ['ucDmg','Uppercut Combo: uppercut damage',24.62,'damage'],['ucKb','Uppercut Combo: launch force',780,'px/s'],['glT','Uppercut Combo: time until the glint explodes',0.7,'seconds'],['glR','Uppercut Combo: glint explosion radius',170,'px'],['glKb','Uppercut Combo: glint explosion knockback',450,'px/s'],['glDmg','Uppercut Combo: glint explosion damage',18.88,'damage'],
 ['smDmg','Sumo Combo: damage per hit (4 hits)',24.62,'damage'],['smWR','Sumo Combo: stomp shockwave radius',200,'px'],['smWDmg','Sumo Combo: stomp shockwave damage',20.51,'damage'],
 ['clWind','Clap: time before the clap',0.3,'seconds'],['clDmg','Clap: damage',24.62,'damage'],['clW','Clap: shockwave thickness',110,'px'],['clA','Clap: shockwave half-angle',0.85,'radians'],['clKb','Clap: shockwave knockback',650,'px/s'],['clSp','Clap: shockwave speed',800,'px/s'],['clWDmg','Clap: shockwave damage',20.51,'damage'],
 ['exDist','Explosion: distance he hovers from the enemy',90,'px'],['exWind','Explosion: charge time',0.55,'seconds'],['exR1','Explosion: small blast radius',150,'px'],['exDmg1','Explosion: small blast damage',41.04,'damage'],['exR2','Explosion: big blast radius',320,'px'],['exDmg2','Explosion: big blast damage',27.08,'damage'],
 ['ohDmg','Overhead: damage',24.62,'damage'],['ohKb','Overhead: knockback',350,'px/s'],
 ['slH','Ground Slam: height he drops from',190,'px'],['slWind','Ground Slam: hang time',0.3,'seconds'],['slDmg','Ground Slam: damage',24.62,'damage'],['slBW','Ground Slam: shockwave thickness',110,'px'],['slKb','Ground Slam: shockwave knockback',650,'px/s'],['slWDmg','Ground Slam: shockwave damage',20.51,'damage'],
 ['rhM','Roundhouse Kick: reach (times his size)',3.2,'multiplier'],['rhDmg','Roundhouse Kick: damage',24.62,'damage']]});
SECTIONS.push({id:'jevil',title:'Jevil',char:true,name:'Jevil',fill:'#A6BDD0',line:'#6D6DC0',text:'#23234a',stats:[
 ['hp','Health',1200,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['sz','Size (compared to a normal ball)',1.1,'multiplier'],['mv','Move speed',240,'px/s'],['gap','Time between attacks',0.6,'seconds'],['hopT','Hop between attacks: time',0.3,'seconds'],
 ['ph2','Phase 2 (Carousel, Club Bombs, Diamond Release, Spade Spiral II): health fraction',0.8,'fraction'],['ph3','Phase 3 (Carousel II, Spade Bombs, Three-Club, Spinning Scythes II): health fraction',0.6,'fraction'],['ph4','Phase 4 (Diamond Tossing, Chaos Bomb, Diamond Release II, Final Chaos): health fraction',0.4,'fraction'],['lastPh','He jumps straight to Final Chaos at or below this health fraction',0.15,'fraction'],
 ['gm2','Phase 2: attack gap multiplier',0.9,'multiplier'],['gm3','Phase 3: attack gap multiplier',0.8,'multiplier'],['gm4','Phase 4: attack gap multiplier',0.7,'multiplier'],['gm5','Phase 5: attack gap multiplier',0.6,'multiplier'],['atkUp','Phase 5: damage increase per attack',0.05,'fraction'],['atkMax','Phase 5: most damage increase',0.5,'fraction'],['chW','Phase 5: how much more likely Chaos Bomb is',3,'multiplier'],
 ['dSp','Spade bullet damage',27,'damage'],['dHt','Heart bullet damage',27,'damage'],['dCl','Club bullet damage',27,'damage'],['dDi','Diamond bullet damage',31,'damage'],['dSc','Scythe damage',36,'damage'],['dCa','Carousel animal damage',22,'damage'],['dRed','Big red scythe damage',70,'damage'],
 ['fsN','Five-Spade: volleys',6,'count'],['fsInt','Five-Spade: time between volleys',0.66,'seconds'],['fsSp','Five-Spade: speed',400,'px/s'],['fsSpread','Five-Spade: spread between spades',0.17,'radians'],
 ['spN','Spade Spiral: spades',10,'count'],['spInt','Spade Spiral: time between spades',0.16,'seconds'],['spSp','Spade Spiral: speed',460,'px/s'],['spR','Spade Spiral: spade size',33,'radius px'],['sp2Mul','Spade Spiral II: more spades, faster (multiplier)',1.4,'multiplier'],
 ['hbN','Heart Bombs: bombs',6,'count'],['hbInt','Heart Bombs: time between bombs',0.75,'seconds'],['bmSp','All bombs: fall speed',260,'px/s'],['hbSp','Heart Bombs: heart speed',238,'px/s'],['hbRad','Heart Bombs: size of the heart square',30,'radius px'],
 ['scN','Spinning Scythes: scythes',4,'count'],['scDur','Spinning Scythes: duration',4.5,'seconds'],['scRot','Spinning Scythes: spin speed',1.6,'radians/s'],['scRad','Spinning Scythes: closest approach to the middle',40,'px'],['rsTel','Spinning Scythes II: red scythe warning',0.7,'seconds'],['rsSp','Spinning Scythes II: red scythe speed',1100,'px/s'],
 ['caRows','Carousel: animals per column',3,'count'],['caDur','Carousel: how long columns keep coming',4.5,'seconds'],['caColInt','Carousel: time between columns',0.55,'seconds'],['caSp','Carousel: speed',320,'px/s'],['caGap','Carousel: gap between animals',130,'px'],['caAmp','Carousel: how far they bob',12,'px'],
 ['cbN','Club Bombs: bombs',7,'count'],['cbInt','Club Bombs: time between bombs',0.75,'seconds'],['cbSp','Club Bombs: club speed',420,'px/s'],
 ['sbN','Spade Bombs: bombs',6,'count'],['sbInt','Spade Bombs: time between bombs',0.75,'seconds'],['sbSp','Spade Bombs: spade speed',330,'px/s'],
 ['drDur','Diamond Release: duration',3,'seconds'],['drInt','Diamond Release: time between diamonds',0.1,'seconds'],['drSp','Diamond Release: speed',720,'px/s'],['dr2Int','Diamond Release II: time between diamonds',0.27,'seconds'],['dr2Sp','Diamond Release II: speed',340,'px/s'],
 ['tcN','Three-Club: clubs',8,'count'],['tcSpawn','Three-Club: time between clubs appearing',0.66,'seconds'],['tcBursts','Three-Club: triple shots per club',3,'count'],['tcGap','Three-Club: gap between triple shots',0.16,'seconds'],['tcSp','Three-Club: speed',260,'px/s'],['tcR','Three-Club: circle size',18,'radius px'],
 ['tsN','Diamond Tossing: diamonds',8,'count'],['tsInt','Diamond Tossing: time between throws',0.3,'seconds'],['tsSp','Diamond Tossing: speed',720,'px/s'],
 ['chN','Chaos Bomb: bombs',8,'count'],['chInt','Chaos Bomb: time between bombs',0.6,'seconds'],
 ['domExp','Final Chaos domain: expansion time',0.6,'seconds'],['domSlow','Final Chaos domain: time slow while expanding',0.5,'multiplier'],['domDur','Final Chaos domain: longest duration',14,'seconds'],['domR','Final Chaos domain: radius (longform; shortform covers the arena)',420,'px'],
 ['fcW','Final Chaos: Devilsknife width',56,'px'],['fcTel','Final Chaos: Devilsknife warning',0.5,'seconds'],['fcSp','Final Chaos: Devilsknife fall speed',1300,'px/s'],['fcDmg','Final Chaos: Devilsknife damage',45,'damage'],['plDur','Final Chaos: light pillar time',1.3,'seconds'],['plDps','Final Chaos: light pillar damage per second',60,'damage'],['fgDur','Final Chaos: time the giant Devilsknife takes to fall',6,'seconds'],['fgDmg','Final Chaos: giant Devilsknife damage',120,'damage']]});
SECTIONS.push({id:'frostmaw',title:'Frostmaw',char:true,name:'Frostmaw',fill:'#DDE3E6',line:'#787B71',text:'#1d2b33',stats:[
 ['hp','Health',1200,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['dr','Damage reduction',30,'%'],['sz','Size (compared to a normal ball)',1.3,'multiplier'],['mv','Movement speed',170,'px/s'],['gap','Time between attacks',3.3,'seconds'],
 ['frStk','Frost: slow and cooldown penalty per stack',0.1,'fraction'],['frMax','Frost: stacks that freeze an enemy solid',6,'count'],['fzDur','Frost: time frozen solid (movement and cooldowns stop)',2,'seconds'],['frHold','Frost: time before stacks start to melt',4,'seconds'],
 ['swTel','Ice Swipe: warning time',0.5,'seconds'],['swR','Ice Swipe: reach',180,'px'],['swAng','Ice Swipe: arc width',100,'degrees'],['swDmg','Ice Swipe: damage',70,'damage'],['swPush','Ice Swipe: knockback speed',900,'px/s'],['swLunge','Ice Swipe: closing lunge distance',220,'px'],
 ['fbDur','Frost Breath: duration',3.2,'seconds'],['fbR','Frost Breath: reach',460,'px'],['fbAng','Frost Breath: cone width',50,'degrees'],['fbMv','Frost Breath: creeping speed',60,'px/s'],['fbTick','Frost Breath: exposure time per stack of Frost',0.5,'seconds'],['fbDmg','Frost Breath: damage per exposure tick',4,'damage'],
 ['cbTel','Ice Cube: wind-up',0.45,'seconds'],['cbSp','Ice Cube: speed',430,'px/s'],['cbR','Ice Cube: size',45,'radius px'],['cbMin','Ice Cube: only used when the enemy is at least this far away',700,'px'],['cbDmg','Ice Cube: damage',35,'damage'],['cbStk','Ice Cube: stacks of Frost applied',2,'count'],
 ['smTel','Double Slam: warning time',0.7,'seconds'],['smR','Double Slam: radius of each fist',90,'px'],['smDmg','Double Slam: damage',150,'damage'],['smStill','Double Slam: time he cannot move afterwards',0.66,'seconds'],
 ['roTel','Roar: duration before the blast',2,'seconds'],['roRad','Roar: radius it reaches (about the small arena)',520,'px'],['roSp','Roar: speed enemies are blasted back at',1500,'px/s'],['roDmg','Roar: damage when they hit the wall',60,'damage'],['roStun','Roar: time they are stunned after the wall',0.4,'seconds']]});
SECTIONS.push({id:'wrought',title:'Wroughtnaut',char:true,name:'Wroughtnaut',fill:'#939698',line:'#4A4A4C',text:'#1a1a1c',stats:[
 ['hp','Health',2000,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['sz','Size (compared to a normal ball)',1.3,'multiplier'],['mv','Movement speed (slow march)',110,'px/s'],['gap','Time between attacks',1.8,'seconds'],
 ['wMul','Vulnerable: damage multiplier (all damage is negated otherwise)',5,'multiplier'],['wCap','Vulnerable: maximum damage per hit',500,'damage'],['wStuck','Vulnerable: time the axe stays stuck in the ground',2.8,'seconds'],
 ['swTel','Axe Swing: warning time',0.55,'seconds'],['swR','Axe Swing: reach',190,'px'],['swAng','Axe Swing: arc width',110,'degrees'],['swDmg','Axe Swing: damage',75,'damage'],['swPush','Axe Swing: knockback speed',700,'px/s'],['spMul','Axe Swing: spinning swing reach multiplier',1,'multiplier'],
 ['slTel','Axe Slam: warning time',0.8,'seconds'],['slD','Axe Slam: distance of the impact',150,'px'],['slR','Axe Slam: impact radius',120,'px'],['slDmg','Axe Slam: damage',150,'damage'],
 ['stTel','Stomp: warning time',0.6,'seconds'],['stR','Stomp: radius',260,'px'],['stDmg','Stomp: maximum damage (point blank)',60,'damage'],['stMin','Stomp: minimum damage (edge)',30,'damage'],['stKb','Stomp: maximum knockback speed',800,'px/s']]});
SECTIONS.push({id:'ghost',title:'Ghost',char:true,name:'Ghost',fill:'#FFFFFF',line:'#424A62',text:'#1b2030',stats:[
 ['hp','Health',900,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['sz','Size (multiplier of a normal character)',0.8,'multiplier'],['mv','Move speed',240,'px/s'],['turn','Homing turn rate',1.4,'radians/s'],['gap','Pause between actions',0.5,'seconds'],
 ['nd','Nail damage',21,'damage'],['nlen','Nail reach',64,'px'],['slCd','Nail slash cooldown',0.5,'seconds'],['slArc','Nail slash half-angle',1.2,'radians'],['soulMax','Soul he can store',9,'count'],['cost','Soul cost of a spell',3,'count'],['csT','Spell cast time',0.4,'seconds'],
 ['vsDmg','Vengeful Spirit: damage',42,'damage'],['vsR','Vengeful Spirit: size',46,'radius px'],['vsSp','Vengeful Spirit: speed',900,'px/s'],
 ['ssDmg','Shade Soul: damage per hit',28,'damage'],['ssTick','Shade Soul: time between hits on one enemy',0.15,'seconds'],['ssR','Shade Soul: size',62,'radius px'],['ssSp','Shade Soul: speed',750,'px/s'],
 ['dvDmg','Desolate Dive: damage while falling',66,'damage'],['dvExpDmg','Desolate Dive: explosion damage',66,'damage'],['dvExp','Desolate Dive: explosion radius',130,'radius px'],['dvSp','Dive: fall speed',1700,'px/s'],
 ['ddDmg','Descending Dark: damage while falling',102,'damage'],['ddExpDmg','Descending Dark: explosion damage',102,'damage'],['ddExp','Descending Dark: explosion radius',210,'radius px'],['ddScale','Descending Dark: size',1.6,'multiplier'],
 ['hwN','Howling Wraiths: hits',3,'count'],['hwInt','Wraiths: time between hits',0.2,'seconds'],['hwDmg','Howling Wraiths: damage per hit',22,'damage'],['hwR','Howling Wraiths: radius',150,'radius px'],
 ['swDmg','Abyss Shriek: damage per hit (it has one extra hit)',30,'damage'],['swR','Abyss Shriek: radius',230,'radius px'],
 ['hlCost','Focus: soul spent',1,'soul'],['spDelay','Delay after reaching enough soul before dashing to cast',.5,'seconds'],['hlEvery','Spells needed before he can focus to heal',2,'count'],['hlT','Focus: time standing still',1.5,'seconds'],['hlAmt','Focus: health restored',100,'HP'],['hlStun','Focus: stun when interrupted',1.0,'seconds'],
 ['dsCd','Dash: cooldown',2.5,'seconds'],['dsDist','Dash: distance',260,'px'],['dsT','Dash: duration',0.18,'seconds']]});
SECTIONS.push({id:'hornet',title:'Hornet',char:true,name:'Hornet',fill:'#FFFFFF',line:'#79404B',text:'#3a1f27',stats:[
 ['hp','Health',750,'HP'],['ifr','Immunity frames after a hit',0.33,'seconds'],['nd','Needle damage',26,'damage'],['mv','Move speed',240,'px/s'],['turn','Homing turn rate',1.4,'radians/s'],['gap','Pause between silk skills',0.5,'seconds'],
 ['nlen','Needle reach',100,'px'],['slCd','Needle slash cooldown',0.5,'seconds'],['slArc','Needle slash half-angle',1.2,'radians'],['silkMax','Silk she can store',10,'count'],['cost','Silk cost of a skill',4,'count'],
 ['bindCost','Silk cost of Bind',3,'count'],['bindStun','Bind: stun when interrupted',1.5,'seconds'],['bindEvery','Silk skills needed before she can Bind',2,'count'],['bindT','Bind: weaving time (a hit interrupts it)',1.0,'seconds'],['bindHeal','Bind: health restored',130,'HP'],
 ['spMul','Silkspear: damage (x needle)',3,'multiplier'],['spSp','Silkspear: throw speed',1300,'px/s'],['spRange','Silkspear: range',672,'px'],['spBack','Silkspear: return speed',900,'px/s'],['spWall','Silkspear: return speed after hitting a wall',3200,'px/s'],['spR','Silkspear: hit radius',14,'px'],
 ['tsN','Thread Storm: total hits',11,'count'],['tsInt','Thread Storm: time between hits',0.1,'seconds'],['tsR','Thread Storm: radius',230,'px'],['tsMul','Thread Storm: first 4 hits (x needle)',0.75,'multiplier'],['tsLast','Thread Storm: 5th hit (x needle)',0.25,'multiplier'],['tsExt','Thread Storm: extended hits (x needle)',0.15,'multiplier'],
 ['csT','Cross Stitch: how long she guards',1.2,'seconds'],['csN','Cross Stitch: counter hits',4,'count'],['csMul','Cross Stitch: counter hit (x needle)',0.75,'multiplier'],['csR','Cross Stitch: counter radius',140,'px'],['csInv','Cross Stitch: invulnerable after countering',0.4,'seconds'],
 ['sdWind','Sharpdart: wind-up (vulnerable)',0.2,'seconds'],['sdD','Sharpdart: dash distance',520,'px'],['sdSp','Sharpdart: dash speed',1500,'px/s'],['sdMul','Sharpdart: dash damage (x needle)',2.75,'multiplier'],['sdSmall','Sharpdart: small slash (x needle)',0.25,'multiplier'],['sdN','Sharpdart: small slashes per enemy',3,'count'],['sdInv','Sharpdart: invulnerable after the dash',0.3,'seconds'],
 ['rrCharge','Rune Rage: charge time',0.8,'seconds'],['rrChR','Rune Rage: charge circle radius',110,'px'],['rrN','Rune Rage: runes',9,'count'],['rrBase','Rune Rage: first rune damage (the next on the same enemy does 1/2, then 1/3...)',90,'damage'],['rrR','Rune Rage: rune blast radius',48,'px'],['rrDelay','Rune Rage: time before a rune explodes',0.55,'seconds'],['rrSpread','Rune Rage: random spread around her',230,'px'],
 ['pnN','Pale Nails: nails',3,'count'],['pnWait','Pale Nails: time before they fire',1.0,'seconds'],['pnDist','Pale Nails: how far behind her they rest',95,'px'],['pnMul','Pale Nails: damage per nail (x needle)',1,'multiplier'],['pnSp','Pale Nails: speed',900,'px/s'],['pnTurn','Pale Nails: homing turn rate',2.2,'radians/s']]});



for(const [id,v] of [['grimm',1.4],['warden',1.5],['flowery',1.3],['knight',1.25]]){const sc=SECTIONS.find(s=>s.id===id);if(sc&&!sc.stats.find(x=>x[0]==='dmul'))sc.stats.push(['dmul','Damage multiplier (everything it deals)',v,'multiplier']);}   /* V25.4: balance knob */
for(const s of SECTIONS)if(s.char)s.stats.push(['rndBl','Normal Random blacklist (on = never picked by normal Random; moves the fighter into Unbalanced)',s.rndBl?1:0,'toggle']);   /* for balancing random matchups */
SECTIONS.push({id:'fusion',title:'Fusion',char:true,special:true,name:'Fusion',fill:'#bdbdc6',line:'#ffffff',text:'#000',stats:[
 ['hp','Health',1000,'HP'],['ifr','Immunity frames after a hit',.1,'seconds'],['sz','Size (compared to a normal ball)',1,'multiplier'],['mv','Starting movement speed',230,'px/s'],
 ['contact','Contact damage (Speedy, Grower, Duplicator, Gravitron, Slammy)',1,'damage'],
 ['spInc','Speedy: speed gained per bounce',50,'px/s'],['spMax','Speedy: top speed',10000,'px/s'],
 ['grInc','Grower: size gained per bounce',.05,'multiplier'],['grMax','Grower: maximum size',3,'multiplier'],['grIfr','Grower: enemy immunity frames kept (0.5 = ignores half)',.5,'multiplier'],
 ['dpInt','Duplicator: duplication interval',10,'seconds'],['dpCap','Duplicator: swarm cap',32,'copies'],
 ['gv0','Gravitron: base pull',30,'px/s'],['gvInc','Gravitron: pull gained per bounce',22,'px/s'],['gvR','Gravitron: pull range',380,'px'],
 ['st0','Sticky: base stick time',.6,'seconds'],['stInc','Sticky: stick time gained per bounce',.3,'seconds'],['stTick','Sticky: time between damage ticks',.1,'seconds'],['stDmg','Sticky: damage per tick',1,'damage'],['stCd','Sticky: cooldown before sticking again',1.2,'seconds'],
 ['lzRot','Lazer: spin speed',1.5,'rad/s'],['lzLen','Lazer: length',700,'px'],['lzTick','Lazer: time between damage ticks',.1,'seconds'],['lz0','Lazer: base damage per tick',1,'damage'],['lzGain','Lazer: extra damage per tick per damage dealt',.004,'damage'],
 ['slInc','Slammy: damage added to all attacks per bounce',1,'damage'],
 ['spInt','Splodey: time between bomb drops',1.2,'seconds'],['sp0','Splodey: base bombs per drop',2,'count'],['spN','Splodey: bombs gained per bounce',.5,'count'],['spR','Splodey: bomb blast radius',32,'px'],['spDmg','Splodey: damage per bomb',1,'damage'],
 ['drInt','Drilly: time between drills',1.5,'seconds'],['dr0','Drilly: base drill DPS',6,'damage/s'],['drInc','Drilly: DPS gained per bounce',3,'damage/s'],['drFall','Drilly: drill fall speed',70,'px/s'],['drSz','Drilly: drill size',15,'px'],
 ['or0','Orbital: orbiters at start',0,'count'],['orInc','Orbital: orbiters gained per bounce',1,'count'],['orR','Orbital: orbiter size',9,'px'],['orGap','Orbital: orbit distance from the ball',23,'px'],['orSpd','Orbital: orbit speed',3,'rad/s'],['orDmg','Orbital: damage per hit',1,'damage']]});
SECTIONS.push({id:'speedy',title:'Speedy',char:true,name:'Speedy',fill:'#ff0000',line:'#000000',text:'#fff',stats:SECTIONS.find(q=>q.id==='fusion').stats.filter(a=>['hp','ifr','sz','mv','contact','spInc','spMax'].includes(a[0])).map(a=>{a=a.slice();if(a[0]==='contact'){a[2]=10;a[1]='Contact damage';}return a;})});   /* V34.6: a fixed Speedy fusion preset */
{const ORBV={orDmg:3,contact:1,orInc:1,hp:1000,or0:0,orSpd:4,mv:260,slInc:1},fu=SECTIONS.find(q=>q.id==='fusion');SECTIONS.push({id:'orbislam',title:'Orbislam',char:true,name:'Orbislam',fill:'#00b3b3',line:'#bd8000',text:'#000',rndBl:1,stats:fu.stats.filter(a=>['hp','ifr','sz','mv','slInc','or0','orInc','orR','orGap','orSpd','orDmg','contact'].includes(a[0])).map(a=>{a=a.slice();if(a[0] in ORBV)a[2]=ORBV[a[0]];return a;}).concat([['rndBl','Normal Random blacklist (on = never picked by normal Random; moves the fighter into Unbalanced)',1,'toggle']])});}   /* V31.4: a Slammy + Orbital fusion preset */
SECTIONS.push({id:'plasmidia',title:'Plasmidia',char:true,name:'Plasmidia',fill:'#4F5B63',line:'#33B6E9',text:'#fff',rndBl:1,stats:[
 ['hp','Health',1000,'HP'],['dr','Damage reduction',10,'%'],['ifr','Immunity frames after a hit',.33,'seconds'],['sz','Size (compared to a normal ball)',1.1,'multiplier'],['mv','Movement speed (floating)',150,'px/s'],['gap','Time between attacks',0.8,'seconds'],
 ['p2','Phase 2 begins at or below (fraction of max HP): double needle clusters',.75,'fraction'],['p3','Phase 3 begins at or below (fraction of max HP): Unlife Redeath unlocks',.5,'fraction'],
 ['tlGap','Teleport: time spent hidden between spots',.18,'seconds'],
 ['ndGap','Plasmium Needles: time between clusters',0.7,'seconds'],['ndN','Plasmium Needles: needles per cluster',4,'count'],['ndTel','Plasmium Needles: warning beam time',.45,'seconds'],['ndSp','Plasmium Needles: speed',600,'px/s'],['ndTurn','Plasmium Needles: homing turn rate',.9,'rad/s'],['ndDmg','Plasmium Needles: damage',3.5,'damage'],['ndDbl','Plasmium Needles: chance of a double cluster in phase 2',.25,'fraction'],
 ['ncN','Needle Cloud: needles',15,'count'],['ncDmg','Needle Cloud: damage per needle',5,'damage'],
 ['nsC','Needle Streams: clusters',4,'count'],['nsN','Needle Streams: needles per stream',12,'count'],['nsInt','Needle Streams: time between needles',.09,'seconds'],['nsDmg','Needle Streams: damage per needle',4,'damage'],
 ['ddFall','Deep Dive: damage to anyone she lands on',40,'damage'],['ddCov','Deep Dive: share of the arena width the boulders cover',.5,'fraction'],['ddTel','Deep Dive: warning time before the boulders fall',.8,'seconds'],['ddR','Deep Dive: boulder radius',48,'px'],['ddDmg','Deep Dive: boulder damage',22,'damage'],['ddSp','Deep Dive: damage of the splash where she resurfaces',30,'damage'],
 ['ebTel','Expelling Burst: charge time',1.0,'seconds'],['ebR','Expelling Burst: explosion radius',210,'px'],['ebDmg','Expelling Burst: damage',50,'damage'],
 ['pbHp','Plasmium Bubble: bubble health',100,'HP'],['pbHeal','Plasmium Bubble: healing per tick',7,'HP'],['pbInt','Plasmium Bubble: time between heals',.4,'seconds'],['pbN','Plasmium Bubble: heals before it pops',19,'count'],['pbStun','Plasmium Bubble: stun when the bubble is broken',3,'seconds'],
 ['urN','Unlife Redeath: rings',3,'count'],['urR','Unlife Redeath: capture radius',125,'px'],['urT','Unlife Redeath: time for the rings to close in',1.7,'seconds'],['urDomR','Unlife Redeath: domain radius (longform; shortform covers the whole arena)',420,'px'],['domExp','Unlife Redeath: expansion time (game time)',.6,'seconds'],['domSlow','Unlife Redeath: time scale while expanding',.5,'multiplier'],['urFade','Unlife Redeath: time for the plasmium visuals to fade in from black',1.2,'seconds'],['urDomT','Unlife Redeath: time trapped before the final blow (after the fade-in)',1.8,'seconds'],['urPct','Unlife Redeath: damage as a fraction of max health (below this fraction they die instantly)',.5,'fraction'],['urMin','Unlife Redeath: minimum damage',100,'damage'],
 ['rndBl','Normal Random blacklist (on = never picked by normal Random; moves the fighter into Unbalanced)',1,'toggle']]});   /* V33 */
/* V33.4: tiers shown in the inspect menu: id -> [tier, sub-tier]. Measured against the 20 normal characters. */
/* win rate (0-1) in the V34 balance sweep: each character against the 20 normal characters (unbalanced ones against the same 20) */
/* V45.10.2 balance pass (small shortform arena, 1v1): health first, then damage, then cooldowns */
{const BAL={"plasmidia":{"hp":700},"grimm":{"hp":1400,"dmul":1.719},"knight":{"hp":1000},"warden":{"hp":1000},"mah":{"hp":1000},"ngrimm":{"hp":1500},"flowery":{"hp":700},"ttrob":{"hp":1000},"hk":{"hp":900},"kaizo":{"hp":900,"dmul":1.7},"xbow":{"hp":1000,"dmg0":9,"dmgInc":18,"boltV":400,"recoil":60,"mv":260,"rate":0.37,"aimTurn":4},"asriel":{"hp":1300},"sword":{"hp":1000,"dmg0":9,"dmgInc":9},"ssword":{"hp":1000,"dmg0":9,"dmgInc":9,"spin":15,"spinGain":0,"len":100,"turn":1,"mv":160},"mutant":{"hp":1000,"per":2,"int":5,"contact":8},"lace":{"hp":900},"wither":{"hp":900,"gap":5},"mario":{"hp":900},"sukuna":{"hp":700},"stick":{"hp":1000,"dmg":50,"wallDmg":15,"gap":3.85},"gerson":{"hp":900,"dmul":1.05},"pv":{"hp":1100},"dealer":{"hp":1000},"frieren":{"hp":500},"edragon":{"hp":800},"trobbio":{"hp":900},"speedy":{"hp":1000,"contact":7,"spInc":90},"sonic":{"hp":600},"axe":{"hp":1000,"dmg0":9,"critBase":9,"critMul":18,"critInc":3,"mv":240,"turn":0.6,"crit0":0},"lance":{"hp":1000,"dmg0":9,"dmgInc":18,"jdr":90},"dup":{"hp":1000,"int":6},"orbislam":{"hp":1000},"yharon":{"hp":900},"undyne":{"hp":700,"gap":1.1,"udHeal":0.5,"udDR":5},"sans":{"dodges":40},"opm":{"hp":500},"minos":{"hp":800},"hornet":{"hp":800},"dagger":{"mv":260,"turn":1.4,"spinGain":1.6},"sdagger":{"mv":260,"turn":1.4,"spinGain":1.6},"flail":{"stiff":150,"spin":6,"chain":130,"grow":5}};for(const id in BAL){const sc=SECTIONS.find(s=>s.id===id);if(!sc)continue;for(const k in BAL[id]){let x=sc.stats.find(a=>a[0]===k);if(x)x[2]=BAL[id][k];else if(k==='dmul')sc.stats.push(['dmul','Damage multiplier (everything it deals)',BAL[id][k],'multiplier']);}}}
const WINRATE={'wrought':0.39,'frostmaw':0.345,'jevil':0.47,'gms':0.565,'stickbug':0.4,'wbee':0.25,'bee':0.335,'sisyphus':0.694,'minos':0.68,'radiance':0.894,'hornet':0.56,'lance':0.33,'axe':0.53,'dealer':0.375,'zmart':0.75,'undyne':0.506,'speedy':0.4,'gojo':0.73,'sukuna':0.753,'frieren':0.768,'opm':0.884,'flowery':0.547,'knight':0.612,'sonic':0.579,'sans':0.589,'lace':0.479,'grimm':0.507,'hk':0.389,'mah':0.691,'mario':0.151,'wither':0.375,'edragon':0.355,'warden':0.347,'dup':0.276,'stick':0.204,'sword':0.447,'xbow':0.276,'trobbio':0.275,'yharon':0.71,'gerson':0.735,'kaizo':0.875,'pv':0.781,'asriel':0.95,'ngrimm':0.863,'lostlace':0.806,'mutant':0.575,'ssword':0.785,'ttrob':0.54,'calamitas':0.805,'orbislam':0.844,'plasmidia':0.6,'dagger':0.505,'sdagger':0.76,'flail':0.375,'scepter':0.46,'ghost':0.58,'nameless':0.415};
/* V34.2: tiers come from the win rate. Each tier is split into thirds (Low, Mid, High). Rows: [tier, sub-tier, lowest win rate % that qualifies] */
const TIERTH=[['C','Low',0],['C','Mid',27.6],['C','High',34],['B','Low',37.5],['B','Mid',39.5],['B','High',43.1],['A','Low',49.2],['A','Mid',53.5],['A','High',57],['S','Low',59.5],['S','Mid',68.5],['S','High',73.2],['SS','Low',76.4],['SS','Mid',80.6],['SS','High',87.9]];
const TIERBASE={SS:'#ff5fa2',S:'#ee3b3b',A:'#ff9a2e',B:'#ffd93d',C:'#3ecf5a',D:'#9a9aa8',Special:'#a35cf0'};
function tierFor(wr){let r=TIERTH[0];for(const t of TIERTH)if(wr*100>=t[2])r=t;return[r[0],r[1]];}
function tierCol(tier,sub){const c=TIERBASE[tier]||'#a35cf0',m=sub==='High'?[255,255,255,.22]:sub==='Low'?[0,0,0,.22]:null;if(!m)return c;const n=[1,3,5].map(i=>parseInt(c.substr(i,2),16));return'#'+n.map(v=>Math.round(v*(1-m[3])+m[0]*m[3]).toString(16).padStart(2,'0')).join('');}   /* High = lighter, Low = darker */
/* V34.4: franchise each character comes from (used by the character select filter). '?' = not sure yet */
const FRANCHISE={sisyphus:'Ultrakill',minos:'Ultrakill',radiance:'Hollow Knight',hornet:'Silksong',ghost:'Hollow Knight',lance:'Earclacks',axe:'Earclacks',dagger:'Earclacks',scepter:'Earclacks',sdagger:'Earclacks',flail:'Earclacks',dealer:'SpennTF2',nameless:'SpennTF2',bee:'Bee Swarm',wbee:'Bee Swarm',stickbug:'Bee Swarm',gms:'Silksong',jevil:'Deltarune',frostmaw:'Minecraft',wrought:'Minecraft',zmart:'Undertale',speedy:'Earclacks',assbear:'?',cybear:'?',orbislam:'Earclacks',plasmidia:'Silksong',wither:'Minecraft',warden:'Minecraft',edragon:'Minecraft',sans:'Undertale',undyne:'Undertale',asriel:'Undertale',flowery:'Deltarune',soul:'Undertale',psoul:'Undertale',gerson:'Deltarune',knight:'Deltarune',kaizo:'Deltarune',hk:'Hollow Knight',pv:'Hollow Knight',grimm:'Hollow Knight',ngrimm:'Hollow Knight',lace:'Silksong',lostlace:'Silksong',trobbio:'Silksong',ttrob:'Silksong',gojo:'Jujutsu Kaisen',sukuna:'Jujutsu Kaisen',mah:'Jujutsu Kaisen',opm:'One Punch Man',frieren:'Frieren',sonic:'Sonic',mario:'Mario',yharon:'Terraria',calamitas:'Terraria',dup:'Earclacks',mutant:'?',stick:'Earclacks',sword:'Earclacks',ssword:'Earclacks',xbow:'Earclacks',fusion:'?'};
/* V35.11: the characters a Random / Unbalanced Random / True Random entry can pick (its kind's pool narrowed by its filters). An empty pool means the entry is not a fighter. */
/* V41.3: every fighter gets 0.33s of immunity frames (these had none, 0.3 or 0.5) */
for(const id of ['opm','sonic','mario','undyne','zmart','dealer']){const sc=SECTIONS.find(s=>s.id===id);if(!sc)continue;const st=sc.stats.find(q=>q[0]==='ifr');if(st)st[2]=0.33;else sc.stats.splice(1,0,['ifr','Immunity frames after a hit',0.33,'seconds']);}
const isRndId=id=>id==='random'||id==='trandom'||id==='urandom';
function rndPool(kind,fl,ST){return CHARS.filter(c=>{if(c.bossOnly||c.special)return false;const un=!!(ST&&ST[c.id]&&ST[c.id].rndBl);if(kind==='random'&&un)return false;if(kind==='urandom'&&!un)return false;return rndOK(c,fl,ST);});}
/* V35.10: Random / Unbalanced Random / True Random can carry the character-select filters {s:sub-tier,t:tier,f:franchise,u:'n'|'u'} */
function rndOK(c,fl,ST){if(!fl)return true;const t=TIERS[c.id]||['Special',''];if(fl.t&&t[0]!==fl.t)return false;if(fl.s&&t[1]!==fl.s)return false;if(fl.f&&(FRANCHISE[c.id]||'?')!==fl.f)return false;if(fl.u){const un=!!(ST&&ST[c.id]&&ST[c.id].rndBl);if((fl.u==='u')!==un)return false;}
 const inn=(a,v)=>Array.isArray(a)&&a.includes(v);if(inn(fl.nt,t[0])||inn(fl.ns,t[1])||inn(fl.nf,FRANCHISE[c.id]||'?'))return false;if(fl.nu&&fl.nu.length){const un=!!(ST&&ST[c.id]&&ST[c.id].rndBl);if(inn(fl.nu,un?'u':'n'))return false;}return true;}
const TIERS={};for(const k in WINRATE)TIERS[k]=tierFor(WINRATE[k]);
/* V35.8 balance pass (small arena) */
{const NORM2={"wither":{"bdDmg":80.85,"skDmg":19.4,"sbDmg":25.87,"chDmg":97.02,"dsDmg":64.68,"smDmg":64.68,"ddDmg":80.85,"gap":4.6},"hk":{"tsDmg":68,"ldDmg":106,"pyDmg":121,"plSDmg":91,"plDmg":106,"spDmg":61,"vlDmg":23,"bsDmg":91,"bsGDmg":10.65,"hp":900},"mario":{"jsDmg":41.58,"trDmg":19.4,"gpDmg":62.37,"fbDmg":24.95,"lfDmg":47.12,"hmDmg":41.58,"shDmg":41.58,"stDmg":58.21,"sbDmg":33.26,"mgDmg":110.88,"mgCrush":36.04,"hp":700},"warden":{"emDmg":33.26,"bmDmg":133.06,"slDmg":106.44,"dpDmg":7.98},"edragon":{"cExpDmg":41.4,"efDmg":41.4,"efTick":2.76,"bpDmg":2.76,"bfDmg":34.5,"bfFall":96.6,"dvDmg":82.8},"undyne":{"spDmg":34.66,"vlDmg":29.71,"clDmg":47.03,"thDmg":108.94,"rgDmg":14.87,"rtDmg":17.34,"bgDmg":13.63},"plasmidia":{"ndDmg":5.59,"ncDmg":7.98,"nsDmg":6.37,"ddDmg":35.09,"ddSp":47.38,"ebDmg":79.75,"urMin":157.92},"frieren":{"shRef":23,"magDmg":6.9,"zDmg":115,"jdDmg":20.7,"jdSolo":40.25,"vzDmg":57.5,"vzTickDmg":11.5,"dmTick":9.2,"dmRockDmg":11.5,"dmERock":16.1,"dmExpDmg":57.5,"prDmg":80.5,"zpDmg":31,"dnDmg":28.75,"dnWd":28.75,"hp":500,"mana":182},"ngrimm":{"dmul":2},"kaizo":{"blkDR":55,"blkN":1,"blkAfter":5,"hp":900},"opm":{"lsHeal":0.45},"mah":{"adSw":48,"adRs":62,"adGap":2.3,"nreg":2.5},"asriel":{"dmul":1.9},"grimm":{"dmul":1.7},"dup":{"contact":14},"trobbio":{"wwDmg":52,"wsDmg":40,"fwDmg":54,"tbDmg":45,"pyDmg":60},"sukuna":{"dsDmg":17.5,"clDmg":14,"swDmg":56,"dfDmg":210,"dfBurn":7.61,"wcDmg":280,"bfDmg":21,"ltDmg":35,"domDps":80},"gerson":{"arDmg":17.14,"sbDmg":24.1,"sbTrDmg":4.82,"sbSlDmg":36.2,"sbStDmg":4.82,"erDmg":16.07,"hbDmg":11.25,"hbBigDmg":24.1,"axDmg":56.24,"ssDmg":19.28,"srDmg":17.14,"hzDmg":30.53,"crDmg":11.78,"sxDmg":12.85},"sans":{"bbDmg":11.5,"gbDmg":52,"gsDmg":28.75,"krTick":1.15,"bwDmg":11.5,"bcDmg":5.75,"gpDmg":57.5},"yharon":{"ctDmg":21.86,"chDmg":42.5,"fcDmg":54.65,"fbDmg":34.0,"nadoDps":48.58,"infDps":66.79,"hlDmg":26.72,"rgDmg":24.29,"dfDmg":48.58,"dfDmg2":30.36,"dtDmg":42.5},"knight":{"dmul":1.6,"gap":3.5},"lostlace":{"pyDmg":17.92,"dbDmg":24.64,"tcDmg":33.6,"tnDmg":31.36,"alDmg":50.4,"bsDmg":31.36,"llDmg":47.04,"llTDmg":17.92,"llSwDmg":39.2,"cvDmg":39.2,"cvTick":5.6,"ldvDmg":31.36,"prDmg":35.84,"bbFlyDmg":15.68,"bbDmg":15.68,"wvDmg":61.6,"lmDmg":26.88,"lmSlDmg":6.72,"lmSlam":56.0,"lmEndDmg":50.4,"lmTDmg":26.88},"sonic":{"sdDmg":81.0,"hmDmg":45.9,"sbDmg":45.9,"btDmg":13.5,"btFling":64.8,"ccDmg":35.1,"rpDmg":64.8,"cbDmg":67.5},"calamitas":{"dtDmg":12.6,"fbDmg":21.6,"gbDmg":28.8,"hbDmg":16.2,"chDmg":57.6,"bhDmg":18.0,"brDmg":25.2,"skDmg":10.8,"mlDps":50.4},"pv":{"tsDmg":23.0,"ldDmg":96.6,"pyDmg":46.0,"plSDmg":82.8,"plDmg":34.5,"sdDmg":17.25,"feDmg":51.75,"feSDmg":28.75,"vtDmg":23.0,"blDmg":34.5},"minos":{"dkDmg":49.88,"bxDmg":29.92,"snDmg":29.92,"kcDmg":29.92,"rkDmg":29.92,"rkWDmg":24.94,"slDmg":49.88,"slWDmg":24.94,"ucDmg":29.92,"ohDmg":29.92}};for(const id in NORM2){const sc=SECTIONS.find(s=>s.id===id);if(sc)for(const k in NORM2[id]){const st=sc.stats.find(a=>a[0]===k);if(st)st[2]=NORM2[id][k];}}}
/* V45.10.6 no-decimals norm: every damage stat is a whole number (applies to any future damage stat too) */
for(const sc of SECTIONS)if(sc.stats)for(const st of sc.stats)if(st[3]==='damage'&&typeof st[2]==='number'&&st[0]!=='lzGain'&&st[2]>=1)st[2]=Math.round(st[2]);
const CHARS=SECTIONS.filter(s=>s.char);   /* add bossOnly:true to a character section to make it selectable only as the Boss */
/* V35.9: order characters were added (oldest first) for the character select's "Date added" sort; append every new character here */
const ADDED=['wither','mutant','dup','knight','kaizo','mah','sans','opm','sword','ssword','xbow','stick','grimm','ngrimm','hk','pv','warden','edragon','frieren','lace','lostlace','asriel','flowery','gojo','sukuna','assbear','cybear','sonic','mario','trobbio','ttrob','yharon','calamitas','soul','psoul','gerson','fusion','speedy','orbislam','plasmidia','undyne','zmart','dealer','axe','lance','hornet','radiance','minos','sisyphus','dagger','sdagger','flail','scepter','ghost','nameless','bee','wbee','stickbug','gms','jevil','frostmaw','wrought'];
/* ===== MOVES: what the Moves page lists. To add a move: add an entry here, add its stats in SECTIONS, then add
   its function to IMPL in js/attacks.js. It shows up on the Moves page automatically and joins the character's
   rotation (moves not named in ORDER are appended to the end of the normal rotation). ===== */
const PVPAS=['asriel:final','flowery:omega','plasmidia:needles'];   /* passives that still get a preview button on the Moves page */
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
 mah:[{id:'sword',name:'EXTERMINATION SWORD',when:'Always',desc:'Slashes the nearest enemy with splash damage.'},
  {id:'rush',name:'SEISMIC RUSH',when:'Always',desc:'Rushes in and slams the ground in a radius.'},
  {id:'shadow',name:'SHADOW EMERGENCE',when:'Always',desc:'Sinks into shadow, then bursts out beside a target and cuts.'},
  {id:'eslash',name:'ENERGY SLASH',when:'Always',desc:'Fires a shockwave cone that cuts every enemy it passes through.'},
  {id:'adSword',name:'ADAPTED SWORD',when:'After adapting',desc:'A huge golden sword slam.'},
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
 opm:[{id:'punches',name:'CONSECUTIVE PUNCHES',when:'Always',desc:'A rapid chain of punches.'},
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
  {id:'blue',name:'LAPSE: BLUE',when:'Always',desc:'A point of intense gravity appears at the target and drags fighters and projectiles violently inward.'},
  {id:'blueMax',name:'MAXIMUM OUTPUT: BLUE',when:'Below 50% health, and in Unlimited Void',desc:'Unlocked below half health. In Unlimited Void these three are the only attacks he uses. A roving sphere of amplified attraction that tears across the arena, crushing whatever it sucks in.'},
  {id:'red',name:'REVERSAL: RED',when:'Always',desc:'A compact orb of repulsion from his fingertip that blasts the target backwards through several walls; the explosion also bounces nearby enemies, with far weaker wall damage.'},
  {id:'purple',name:'HOLLOW PURPLE',when:'Always',desc:'Blue and Red collide into a large purple orb that is fired at high speed and erases everything in its path.'},
  {id:'maxRed',name:'MAXIMUM OUTPUT: RED',when:'Below 50% health, and in Unlimited Void',desc:'Unlocked below half health. In Unlimited Void these three are the only attacks he uses. A thin, piercing beam of red with translucent energy rings pulsing around it.'},
  {id:'purple200',name:'200% HOLLOW PURPLE',when:'Below 50% health, and in Unlimited Void',desc:'Unlocked below half health. In Unlimited Void these three are the only attacks he uses. He retreats to the far wall, chants, and fires a city-block-wide wave of annihilation.'},
  {id:'tp',name:'SPATIAL TELEPORT',when:'Always',desc:'Folds space to appear behind the target again and again for a rapid martial-arts combo.'},
  {id:'domain',dom:1,name:'UNLIMITED VOID',when:'Below 1% health',desc:'Cannot die in the first phase. Under 1% health he expands a black domain (time slows, everything outside freezes and fades to black). Everything trapped inside is frozen with its attacks while Gojo regenerates, takes reduced damage and attacks with a hugely shortened cooldown, for 20 seconds or until all trapped enemies die. Empty domain: it shatters and he dies. Only the first domain user in a match gets a domain. Preview runs the domain now.'}],
 sukuna:[{id:'dismantle',name:'DISMANTLE',when:'Always',desc:'A flick of the finger sends nearly invisible, high-speed slashing waves across the arena.'},
  {id:'cleave',name:'CLEAVE',when:'Always',desc:'Closes in and delivers adaptive slashes that hit harder against tougher targets (extra damage scales with their max health).'},
  {id:'spiderweb',name:'SPIDERWEB CLEAVE',when:'Always',desc:'Palm on the floor: a web of cutting lines spreads across the ground, shattering it into flying rubble.'},
  {id:'divine',name:'DIVINE FLAME',when:'Always',desc:'Draws a flaming arrow that detonates into a towering pillar of fire and ash, leaving the ground burning.'},
  {id:'wcs',name:'WORLD-CUTTING SLASH',when:'Always',desc:'Marks a line through the target, then cuts across the whole arena, ignoring dodges, barriers and invulnerability.'},
  {id:'blackflash',name:'BLACK FLASH',when:'Always',desc:'A chain of strikes landed with perfect timing; every strike hits harder than the last.'},
  {id:'lightning',name:'KAMUTOKE LIGHTNING',when:'Always',desc:'Swings his vajra and calls down warned lightning bolts around the arena.'},
  {id:'domain',dom:1,name:'MALEVOLENT SHRINE',when:'Below 1% health',desc:'Cannot die in the first phase. Under 1% health he expands a black domain (time slows, everything outside freezes and fades to black) that becomes the Malevolent Shrine: trapped enemies take damage over time (it counts as Cleave and Dismantle for Mahoraga) while Sukuna regenerates, takes reduced damage and attacks more slowly (his attack cooldown is multiplied, configurable on the Stats page), for 20 seconds or until all trapped enemies die. Empty domain: it shatters and he dies. Only the first domain user in a match gets a domain. Preview runs the domain now.'}],
 stick:[{id:'swing',name:'ENCHANTED SWEEP',when:'Always',desc:'Charges for 2 seconds, then sweeps in a wide arc. The hit does a little damage and launches the target at constant speed; it takes damage on every wall it hits. Each extra hit on the same target adds one more wall (and more wall damage) before it stops.'}],
 xbow:[{id:'shoot',name:'CROSSBOW BOLT',when:'Always',desc:'Wanders and homes in like the Sword, cannot aim: it keeps rotating and fires a bolt every second in whatever direction it points (configurable). Each shot kicks the crossbow backwards. Bolts pierce everything in their path and every hit adds damage to the next bolt. The crossbow itself does no damage. Preview: it keeps shooting the dummy (stuck at 1 HP) until you press Restart.'},
  {id:'recoil',kind:P,name:'RECOIL',when:'Passive',desc:'The crossbow is knocked back by every shot. Swords parry off the crossbow itself.'}],
 sword:[{id:'spin',name:'SPIN ATTACK',when:'Always',desc:'Spins at a constant fast speed and homes in on its target; every hit adds damage. Preview: it attacks the dummy for 5 seconds, then the dummy dies and it restarts.'},
  {id:'parry',kind:P,name:'PARRY',when:'Passive',desc:'His blade spins around him and hits harder after every hit (n+1). Touching another weapon (or the Stick) parries him and reverses his spin. After a parry he cannot be parried again for the parry cooldown, so he can attack instead of getting stunlocked.'}],
 ssword:[{id:'spin',name:'SPIN ATTACK',when:'Always',desc:'Spins at a constant fast speed and homes in on its target; every hit adds damage. Preview: it attacks the dummy for 5 seconds, then the dummy dies and it restarts.'},
  {id:'parry',kind:P,name:'PARRY',when:'Passive',desc:'Like Sword, but the spin speeds up with his damage and the blade turns redder with every hit. Touching another weapon (or the Stick) parries him. Shares the parry cooldown stat.'}]};
const ORDER={sans:{pre:['barrage','blaster','slam','wall']},mah:{pre:['sword','rush','shadow','eslash'],post:['sword','adSword','rush','adRush','shadow','eslash']},dup:{pre:[]},mutant:{pre:[]},fusion:{pre:[]},speedy:{pre:[]},orbislam:{pre:[]},
 wither:{pre:['barrage','charged','barrage','charged'],post:['dash','volley','barrage','dash','charged','volley']},
 opm:{pre:['punches','nPunch','hops','jumps'],post:['shops','flip','omni','serious']},
 radiance:{pre:['beams','orbs','sburst','rain','wall','light','big','barrage']},hornet:{pre:['spear','storm','stitch','dart','rage','nails','bind']},knight:{pre:['star','orbit','track','rot','tunnel','box']},kaizo:{pre:['star','orbit','track','rot','tunnel','box']},grimm:{pre:['bats','dive','spikes','upper','pillars','puffer','swarm']},ngrimm:{pre:['bats','dive','spikes','upper','pillars','puffer','swarm','raze']},gojo:{pre:['blue','red','tp','maxRed','purple','tp','red','blueMax','purple200']},sukuna:{pre:['dismantle','cleave','spiderweb','divine','blackflash','lightning','wcs']},sword:{pre:[]},ssword:{pre:[]},stick:{pre:['swing']},xbow:{pre:[]}};
MOVES.grimm=[{id:'bats',name:'FIRE BATS',when:'Always',desc:'Opens his cloak and launches a horizontal wave of flaming bats across the arena, one after another, at alternating heights around the target.'},
 {id:'dive',name:'DIVE DASH',when:'Always',desc:'Teleports next to the target and dashes through it, then turns sharply and dashes a second time at an acute angle, like a V. Both dashes leave trails of scarlet flames.'},
 {id:'spikes',name:'CLOAK SPIKES',when:'Always',desc:'Plunges his cloak into the ground and thorny spikes erupt in columns across the whole arena, leaving narrow gaps to stand in. A second wave shifts the gaps.'},
 {id:'upper',name:'DASH UPPERCUT',when:'Always',desc:'Dashes at the target with a huge flaming claw slash, then dashes back and fires five large red fireballs with long trails, fanned out like a five-pronged candelabra.'},
 {id:'pillars',name:'FLAME PILLARS',when:'Always',desc:'Hovers across the top of the arena and summons sequential geysers of scarlet fire right under the target. The fire lingers briefly.'},
 {id:'puffer',name:'PUFFER BULLET HELL',when:'Always',desc:'Teleports to the centre, inflates, and unleashes dense rhythmic rings of red fireballs in every direction.'},
 {id:'swarm',name:'GRIMMCHILD SWARM',when:'Always',desc:'Summons winged Grimmkin around the edge of the arena that fire angled bursts of flame towards the centre.'}];
MOVES.kaizo=[...MOVES.knight.map(m=>({...m})),{id:'desp',dom:1,name:'STARFALL',when:'On death (domain)',desc:'When killed he teleports to the arena centre and opens a domain (time slows, everything outside freezes and fades to black). Inside, the Star Storm stars spiral into his body (absorbed stars hurt on contact), he pauses, roars and fires stars out one by one that slow down gradually, then they drift back and explode into fragments that only vanish when they hit an enemy. He then marks a thin slash across the whole arena and slashes for massive damage. The domain ends a second later: if every enemy inside is dead he lives on 1 health, otherwise he dies. He cannot be moved and takes no damage throughout.'}];
MOVES.ngrimm=[...MOVES.grimm.map(m=>({...m})),{id:'raze',name:'RAZE',when:'Always',desc:'Like Flame Pillars but untargeted: columns of fire geysers sweep across the whole arena, with gaps between the pillars the same size as the pillars.'}];
MOVES.ngrimm.find(m=>m.id==='dive').desc+='';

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
 {id:'lunge',name:'DOUBLE/TRIPLE LUNGE',when:'Always',desc:'Levels her gilded pin and dashes across the arena in rapid thrusts: a single lunge in phase 1, double in phase 2 and triple in phase 3.'},
 {id:'balestra',name:'BALESTRA DIVE',when:'Always',desc:'Leaps diagonally into the air with a spinning slash, then dives and skids across the floor. From phase 2 the skid leaves three large circles that detonate into white slashes.'},
 {id:'parry',kind:P,name:'PARRY & RIPOSTE',when:'After an attack, enemy too close',desc:'If an enemy is too close after an attack she holds her pin up and blocks any damage. If struck she retaliates with a quick forward flurry.'},
 {id:'spiral',name:'WALL-CHASE SPIRAL',when:'Target near a wall',desc:'Dashes at a target that is hugging an arena wall, swinging her pin in circles all the way.'},
 {id:'moulinet',name:'DOUBLE MOULINET',when:'Phase 3',desc:'Charges, then summons two white target circles one after the other on the target. Anyone caught is trapped in a storm of pin slashes and slammed down.'},
 {id:'flourish',kind:P,name:'FLOURISH DEFLECT',when:'Finishes combos',desc:'Combos end with a fast pin flick that damages nearby targets and knocks thrown tools and other projectiles out of the air.'},
 {id:'retreat',kind:P,name:'EVASIVE RETREAT',when:'Between strikes',desc:'Glides backward after strikes to bait overextension, and when a blow sends her flying she quickly leaps back to the opposite side of the arena.'}];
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
 {id:'proj',name:'VOID PORTALS',when:'Phase 2+',desc:'Summons three void vortex portals in random places across the arena. Each shoots a Void Bolt at a nearby enemy before shrinking away. Sometimes performed in the air.'},
 {id:'blob',name:'VOID SAWS',when:'Phase 2+',desc:'Scatters six Void blobs randomly around the arena. Half a second after landing each turns into a void vortex sawblade that spins rapidly for a second before shrinking away. Sometimes performed in the air.'},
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
 {id:'wings',name:'RAINBOW BOLTS',when:'Phase 2',desc:'Spreads colossal prismatic wings and fires rainbow bolts with long trails that curve in on the enemies with very light homing.'},
 {id:'final',kind:P,name:'ANGEL OF DEATH',when:'At 0 HP in phase 2 (5 seconds)',desc:'Before dying he charges a massive rainbow beam from his chest that locks targets in place and surges in intensity for five seconds. Then he dies if enemies remain.'}];
ORDER.flowery={pre:['stalks','jarona','prism','jaronab','wind','jaronad','thicket']};
MOVES.flowery=[{id:'allies',kind:P,name:'ALLIES',when:'75%, 50% and 25% health',desc:'Summons Seth + Aqua, then Green + Orange, then Blue + Yellow (0.75x size). While both allies of a pair live he is invincible and untargetable.'},
 {id:'stalks',name:'BAMBOO STALKS',when:'Always',desc:'Thin bamboo stalks rush in from the right, their blue segments (safe gaps) shrinking each wave. A blue lily pad follows the second-to-last wave: touching it makes an enemy airborne briefly, the only way past the final all-white stalks.'},
 {id:'jarona',name:'JARONA',when:'Always',desc:'Dashes at the closest enemy four times. Each time he charges for half a second (flashing white), then dashes, recoiling and knocking the target back.'},
 {id:'prism',name:'PRISM BLOW',when:'Always',desc:'Blows a cone of pink petals. Anyone caught is stunned until the attack ends and has their next hits weakened by 50%.'},
 {id:'jaronab',name:'SPEEDBLITZ',when:'Always',desc:'Teleports around the enemy and strikes again and again, like Spatial Teleport but 25% faster. Each strike leaves a translucent afterimage that lingers for one attack.'},
 {id:'wind',name:'MYSTERIOUS WIND',when:'Always',desc:'Yellow petals orbit and converge into him, then a large shockwave scatters them and sends nearby enemies flying.'},
 {id:'jaronad',name:'JARONA DELTA',when:'Always',desc:'Splits into four copies that orbit the enemy and Jarona once each. The last one calls a barrage of fans.'},
 {id:'thicket',name:'THORN THICKET',when:'Always',desc:'Thick vines shoot from the ceiling at slight angles. Contact hurts, and the vines act as walls until they dissipate.'},
 {id:'omega',kind:P,name:'OMEGA FLOWERY',when:'On death',desc:'Turns rainbow with a super-saiyan aura and cannot be hurt. Dashes at the farthest enemy four times leaving rainbow explosions, then once more for huge damage. If the enemy survives, he dies.'}];

/* ===== FUSION (V31): a customisable special character built from up to ten passive modifiers ===== */
const FUS=[
 {k:'speedy',n:'Speedy',s:'speedy',p:'speed',c:'#ff0000',d:'Every bounce, moves faster.'},
 {k:'grower',n:'Grower',s:'grower',p:'grow',c:'#00ff16',d:'Every bounce, grows bigger.'},
 {k:'duplicator',n:'Duplicator',s:'Dupli',p:'cator',c:'#ff00de',d:'Duplicates every 10 seconds.'},
 {k:'gravitron',n:'Gravitron',s:'gravi',p:'tron',c:'#fff800',d:'Every bounce, pulls enemies harder.'},
 {k:'sticky',n:'Sticky',s:'sticky',p:'stick',c:'#00feff',d:'Every bounce, sticks for longer to an enemy or a wall.'},
 {k:'lazer',n:'Lazer',s:'lazer',p:'lazer',c:'#006bff',d:'Spins and fires a red laser; damage dealt strengthens it.'},
 {k:'slammy',n:'Slammy',s:'slammy',p:'slam',c:'#bd8000',d:'Every bounce, +1 damage on all attacks.'},
 {k:'splodey',n:'Splodey',s:'Splodey',p:'splode',c:'#ffad00',d:'Every bounce, drops more bombs.'},
 {k:'drilly',n:'Drilly',s:'drilly',p:'drill',c:'#768000',d:'Every bounce, drills deal more damage.'},
 {k:'orbital',n:'Orbital',s:'Orbi',p:'orbital',c:'#00b3b3',d:'Every bounce, adds an orbiter.'}];
const fusMods=m=>FUS.filter(q=>(m||[]).includes(q.k));
const fusName=m=>{const l=fusMods(m);if(!l.length)return'Fusion';if(l.length===1)return l[0].n;const w=l.slice(0,-1).map(q=>q.s).join('')+l[l.length-1].p;return (w.charAt(0).toUpperCase()+w.slice(1)).replace(/slammyorbital/i,'orbislam').replace(/^orbislam/,'Orbislam');};
const fusCols=m=>{const l=fusMods(m);return l.length?l.map(q=>q.c):['#bdbdc6'];};
const fusGrad=m=>{const c=fusCols(m);if(c.length===1)return c[0];const n=c.length;return 'conic-gradient(from 0deg,'+c.map((x,i)=>x+' '+(i*100/n)+'% '+((i+1)*100/n)+'%').join(',')+')';};
MOVES.speedy=[{id:'mods',kind:P,name:'SPEEDY',when:'Always',desc:'A fixed Speedy fusion: every wall bounce (or enemy hit) makes the ball faster, and it deals contact damage.'}];
MOVES.orbislam=[{id:'mods',kind:P,name:'SLAMMY + ORBITAL',when:'Always',desc:'A fixed Slammy + Orbital fusion: every wall bounce (or enemy hit) adds an orbiter and +1 damage to every orbiter hit.'}];
MOVES.fusion=[{id:'mods',kind:P,name:'MODIFIERS',when:'Always',desc:'A customisable special character. Tick up to ten coloured boxes in the lineup to give it passive abilities that grow with every wall bounce. Its name is built from the chosen modifiers.'}];
ORDER.bee={pre:['track','storm']};
ORDER.wbee={pre:['tornado','gust']};
ORDER.stickbug={pre:['storm','spinners','nymphs']};
ORDER.plasmidia={pre:['cloud','stream','burst','dive','stream','cloud','bubble','dive','redeath']};
MOVES.plasmidia=[{id:'needles',kind:P,name:'PLASMIUM NEEDLES',when:'Passive',desc:'Roughly every second, a cluster of plasmium bubbles appears somewhere in the arena and forms four needles. Each is shown by a white beam, then fires and curves slightly onto the nearest enemy. Pauses while she performs other attacks. From phase 2 a second cluster can follow straight after.'},
 {id:'cloud',name:'NEEDLE CLOUD',when:'Always',desc:'Teleports above the enemy, shrieks and summons a cloud of bubbles that all turn into needles and fire at it.'},
 {id:'stream',name:'NEEDLE STREAMS',when:'Always',desc:'Shrieks as clusters appear along the top of the arena. Each beams downward, slowly turning onto the enemy, then fires a curving stream of needles. A needle that hits stops its whole stream.'},
 {id:'burst',name:'EXPELLING BURST',when:'Always',desc:'Vanishes, reappears faintly behind the enemy, charges, and bursts outwards in a huge energy explosion.'},
 {id:'dive',name:'DEEP DIVE',when:'Always',desc:'Shields herself and dives, then boulders rain down over half of the arena to the floor, like a table flip. She rises from a spot far away, splashing.'},
 {id:'bubble',name:'PLASMIUM BUBBLE',when:'Always',desc:'Encases herself in a bubble and heals each 0.4 seconds. Only the bubble can be damaged (100 health); breaking it stuns her.'},
 {id:'redeath',name:'UNLIFE REDEATH',when:'Phase 3 (below 50% health)',desc:'Roars and three rings lock onto the enemy. If they close on it, it is dragged into a domain and trapped in a plasmium bubble beneath her, where it takes half of its max health (at least 100), dying outright if it is already at or below half.'}];
ORDER.gerson={pre:['arrow','shell','eight','bro','scatter','spiral','blitz','creep','sblitz']};
MOVES.gerson=[{id:'dodge',kind:P,name:'ETERNAL DODGE',when:'Passive',desc:'Gerson sidesteps any attack with a flash of ease, as many times as he likes, but only once every 1.5 seconds.'},
 {id:'arrow',name:'ARROW RAIN',when:'Always',desc:'Thin red arrows rain in from the four sides of the arena at random speeds, many of them aimed at the nearest enemy.'},
 {id:'shell',name:'SHELL BOUNCE',when:'Always',desc:'Smacks a green shell through the enemy with his hammer, vanishing and reappearing on the other side to smack it back, eight times. The last hit sends it up, where he knocks it down; it shatters into stars that fly up and rain down. The shell leaves a trail of damaging stars.'},
 {id:'eight',name:'EIGHTFOLD RAIN',when:'Always',desc:'Like Arrow Rain, but the arrows come from all eight directions, diagonals included.'},
 {id:'bro',name:'HAMMER BRO',when:'Always',desc:'Lobs small hammers in wide arcs, then larger ones, then throws a giant axe that hangs in the air for a second before crashing down.'},
 {id:'scatter',name:'SHELL SCATTER',when:'Always',desc:'Fires multicoloured shells that bounce around the arena. Each one pierces through one enemy before it breaks.'},
 {id:'spiral',name:'SPIRAL RAIN',when:'Always',desc:'Red arrows spiral in towards the centre of the arena from all eight directions.'},
 {id:'blitz',name:'HAMMER BLITZ',when:'Always',desc:'Vanishes, then afterimages appear on the four sides of a nearby enemy and slam their hammers down on the spot where it was standing.'},
 {id:'creep',name:'CREEPING RAIN',when:'Always',desc:'Eight-direction arrows again, but far more of them, all at the same slow speed.'},
 {id:'sblitz',name:'SPIRAL BLITZ',when:'Always',desc:'Afterimages spiral in around the enemy, each slamming down in turn.'}];
ORDER.zmart={pre:['split','talons','circle','blast','meteors','tornado','dive'],post:['spiral','mfeather','meteors','blast','split','talons','dive','circle']};
ORDER.dealer={pre:['deal']};
MOVES.dealer=[{id:'deal',name:'DEAL A HAND',when:'Always',desc:'Every two seconds he draws five random playing cards beneath him, then throws only the cards that make the hand (the middle card for a High Card) at the middle of the nearest enemy, so they converge on it; the rest fade away. The poker hand he draws sets the damage of every card: High Card x1, Pair x3, Double Pair x10, Three Of A Kind x15, Straight x20, Flush x25, Full House x30. The hand name pops up above him, bigger and more golden for better hands.'}];
ORDER.undyne={pre:['rain','volley','columns','throw'],post:['rings','rrings','barrage','columns','volley']};
MOVES.zmart=[{id:'armor',kind:P,name:'ZENITH ARMOR',when:'Passive',desc:'Her first phase is clad in heavy plating that reduces all damage she takes. When her health runs out the plating shatters: she is healed by a set fraction of her max health, loses the damage reduction and deals much more damage, and her pattern changes.'},
 {id:'split',name:'FEATHER SPLIT',when:'Always',desc:'Feathers fly to spots around the nearest enemy and burst into a dense cone aimed at them, or a full circle of feathers.'},
 {id:'talons',name:'TALON SLASH',when:'Always',desc:'Talons hover beside the nearest enemy, then slash through them after a short delay.'},
 {id:'circle',name:'FEATHER CIRCLE',when:'Always',desc:'Two rings of feathers circle the arena, then each charges the nearest enemy and bursts into a targeted cone on impact.'},
 {id:'blast',name:'TALON BLAST',when:'Always',desc:'Targeted cones and circular sprays of feathers, ending with two huge talons that rake the left then the right side of the arena.'},
 {id:'meteors',name:'FALLING METEORS',when:'Always',desc:'Four meteors streak diagonally across the arena from alternating sides at different speeds. Once her plating is broken they split in two.'},
 {id:'tornado',name:'TORNADO',when:'Always',desc:'A howling wind shoves everyone sideways, back and forth, while feathers and debris rain down extremely fast.'},
 {id:'dive',name:'ZENITH DIVE',when:'Always',desc:'Locks onto the nearest enemy with a glowing line, then glides and charges straight through them.'},
 {id:'spiral',name:'FEATHER SPIRAL',when:'Plating broken',desc:'Rings of three feathers spiral inward on the nearest enemy while talons slash at them, ending with two targeted cones from above and below.'},
 {id:'mfeather',name:'METEOR FEATHERS',when:'Plating broken',desc:'Alternates three targeted feather sprays with a meteor fired straight at the nearest enemy.'}];
MOVES.undyne=[{id:'undying',kind:P,name:'UNDYING',when:'Passive',desc:'When her health runs out she rises as Undyne the Undying: her ball turns grey, her border pulses red, she is healed by a set fraction of her max health and takes reduced damage. From then on she only uses her Undying attacks.'},
 {id:'rain',name:'SPEAR RAIN',when:'Always',desc:'Spears of justice fly in from all four sides of the arena, some slow and some fast, many aimed at the nearest enemy.'},
 {id:'volley',name:'SPEAR VOLLEY',when:'Always',desc:'Hurls a continuous volley of spears straight at the nearest enemy.'},
 {id:'columns',name:'SPEAR COLUMNS',when:'Always',desc:'Columns around the nearest enemy light up, then spears erupt upward through each one in waves (more columns once she is Undying).'},
 {id:'throw',name:'JUSTICE THROW',when:'Always',desc:'Takes careful aim, then throws one huge piercing spear at the nearest enemy.'},
 {id:'rings',name:'SPEAR RINGS',when:'Undying phase',desc:'Rings of six spears appear around the nearest enemy and converge on them. The gap between rings keeps getting shorter.'},
 {id:'rrings',name:'SPINNING RINGS',when:'Undying phase',desc:'Rings of spears spin around the nearest enemy while closing in on them.'},
 {id:'barrage',name:'SPEAR BARRAGE',when:'Undying phase',desc:'Rapidly summons individual spears from the edges that each target the enemy.'}];
MOVES.flail=[{id:'spin',name:'FLAIL SWING',when:'Always',desc:'Spins a handle around himself. A stretchy chain and a heavy flailhead trail from it with their own gravity and momentum, and only the flailhead hurts. The first hit does 9 damage and every hit adds 5; every hit also makes the flailhead bigger, with no limit. It ignores immunity frames when it loses contact with an enemy and touches them again, and keeps damaging an enemy that stays inside it once a second. Preview: it attacks the dummy for 5 seconds, then the dummy dies and it restarts.'},
  {id:'parry',kind:P,name:'PARRY',when:'Passive',desc:'When the flailhead touches another weapon (or the Stick) it is parried: the handle reverses its spin and the flail freezes for a moment. After a parry it cannot be parried again for the parry cooldown.'}];
MOVES.sdagger=[{id:'spin',name:'SPIN ATTACK',when:'Always',desc:'Spins a huge dagger (twice the size of the Dagger) around him and homes in on his target. Every hit does a flat 9 damage but adds spin speed, with no limit. His cooldown bar shows his health and the text shows his spin speed. Preview: it attacks the dummy for 5 seconds, then the dummy dies and it restarts.'},
  {id:'parry',kind:P,name:'PARRY',when:'Passive',desc:'Touching another weapon (or the Stick) parries the dagger and reverses its spin. After a parry it cannot be parried again for the parry cooldown.'}];
MOVES.scepter=[{id:'spin',name:'SPIN ATTACK',when:'Always',desc:'Spins a scepter around her like the Sword and homes in on her target. Hits start at 9 damage and gain 5 per hit. Lifesteal: she heals for as much damage as she deals; hitting a teammate in team mode heals them by her damage instead. Preview: it attacks the dummy for 5 seconds, then the dummy dies and it restarts.'},
  {id:'parry',kind:P,name:'PARRY',when:'Passive',desc:'Touching another weapon (or the Stick) parries the scepter and reverses her spin. After a parry she cannot be parried again for the parry cooldown.'}];
MOVES.dagger=[{id:'spin',name:'SPIN ATTACK',when:'Always',desc:'Spins a short dagger around him and homes in on his target. Every hit does a flat 9 damage but adds spin speed, with no limit. His cooldown bar shows his health and the text shows his spin speed. Preview: it attacks the dummy for 5 seconds, then the dummy dies and it restarts.'},
  {id:'parry',kind:P,name:'PARRY',when:'Passive',desc:'Touching another weapon (or the Stick) parries the dagger and reverses its spin. After a parry it cannot be parried again for the parry cooldown.'}];
MOVES.axe=[{id:'spin',name:'SPIN ATTACK',when:'Always',desc:'Spins and homes in on its target. Every hit does only 5 damage but adds 2% crit chance (it starts at 3%). Preview: it attacks the dummy for 5 seconds, then the dummy dies and it restarts.'},
  {id:'crit',kind:P,name:'CRITICAL HIT',when:'Passive',desc:'Each hit has a chance to crit. A crit freezes both fighters for 0.25 seconds of hitstop, then deals 2 + 17 x the crit chance in damage (at 20% crit chance, 342).'},
  {id:'parry',kind:P,name:'PARRY',when:'Passive',desc:'Touching another weapon (or the Stick) parries the axe and reverses its spin. After a parry it cannot be parried again for the parry cooldown.'}];
MOVES.lance=[{id:'jab',name:'LANCE',when:'Always',desc:'Spins and homes in on its target. Every hit does only 5 damage, but each one (and each joust hit) counts towards the joust damage.'},
  {id:'joust',name:'JOUST',when:'Every 2 seconds',desc:'Becomes invincible (a pixel shield replaces his health number; the damage reduction is a stat, 100% by default), stands still for a quarter of a second, then accelerates with an exponential ease-in, leaving afterimages, in the direction the lance faces until he hits a wall, passing through every enemy. Plays a spear thrust when it starts. Every enemy hit after the first in one joust adds 0.5 seconds to the wait for the next joust. Each enemy hit takes 5 + 16 x (enemies hit so far) damage once, after 0.25 seconds of hitstop, with the axe critical hit sound.'},
  {id:'parry',kind:P,name:'PARRY',when:'Passive',desc:'Touching another weapon (or the Stick) parries the lance and reverses its spin. Does not apply during a joust.'}];
MOVES.radiance=[{id:'beams',name:'BEAM BURST',when:'Always',desc:'Blinks away and fires three bursts of 8 beams of light, each rotated randomly.'},{id:'sburst',name:'SWORD BURST',when:'Always',desc:'Forms a starburst of long swords in front of her, one by one, then launches them in curving paths (two rings as Absolute Radiance).'},{id:'rain',name:'SWORD RAIN',when:'Always',desc:'Groups of swords fall from the top of the arena.'},{id:'wall',name:'SWORD WALL',when:'Always',desc:'Walls of swords cross the arena with gaps.'},{id:'light',name:'WALL OF LIGHT',when:'Always',desc:'Thick lasers of white light strike down one after another across the arena.'},{id:'orbs',name:'LIGHT ORBS',when:'Always',desc:'Summons big golden orbs that home in hard and explode on contact.'},{id:'big',name:'BIG BEAM',when:'Absolute Radiance final part',desc:'Tracks an enemy and fires a huge beam.'},{id:'barrage',name:'ORB BARRAGE',when:'Absolute Radiance final part',desc:'Constantly fires slow homing orbs that explode on contact.'}];
MOVES.minos=[{id:'dropkick',name:'DROPKICK',when:'Always',desc:'Crouches, teleports in and dropkicks the nearest enemy, causing a large explosion.'},{id:'boxing',name:'BOXING COMBO',when:'Always',desc:'Teleports next to an enemy and throws four fast punches. The last one hits hardest.'},{id:'snake',name:'SNAKE THROW',when:'Always',desc:'Throws a homing golden snake.'},{id:'kicks',name:'KICK COMBO',when:'Always',desc:'Teleports in for two kicks, then throws a snake.'},{id:'rider',name:'RIDER KICK',when:'Always',desc:'Teleports away, aims, then slams across the arena in a kick that sends out a shockwave where he lands.'},{id:'slam',name:'GROUND SLAM',when:'Always',desc:'Drops from above onto an enemy, causing an explosion and a wide shockwave.'},{id:'uppercut',name:'UPPERCUT',when:'Always',desc:'Launches an enemy upwards, then teleports above them for an overhead strike. In his second phase he throws a snake in between.'},{id:'p2',name:'WEAK.',kind:'passive',when:'Below half health',desc:'Wreathed in blue flames with a pulsing aura, he attacks 25 percent faster.'}];
MOVES.sisyphus=[{id:'upper',name:'UPPERCUT COMBO',when:'Always',desc:'Launches an enemy with an uppercut, then throws a blinking glint at where they are heading. It explodes shortly after.'},{id:'sumo',name:'SUMO COMBO',when:'Always',desc:'A four-hit combo: punch, knee, flying kick and a stomp that sends out a shockwave.'},{id:'clap',name:'CLAP',when:'Always',desc:'Teleports in front of an enemy and claps, hitting them and sending out a shockwave.'},{id:'explode',name:'EXPLOSION',when:'Always',desc:'Hovers near an enemy, curls up to charge, then sets off a small blast followed by a bigger one.'},{id:'over',name:'OVERHEAD',when:'Always',desc:'Teleports above an enemy and punches them downward.'},{id:'slam',name:'GROUND SLAM',when:'Always',desc:'Drops from above onto an enemy, hitting them and sending out a shockwave.'},{id:'round',name:'ROUNDHOUSE KICK',when:'Always',desc:'Teleports next to an enemy and sweeps a kick around himself.'},{id:'p2',name:'YES! THAT IS IT!',kind:'passive',when:'Below half health',desc:'Wreathed in orange flames with a pulsing red aura, he attacks 35 percent faster.'}];
MOVES.nameless=[{id:'gun',kind:P,name:'SIX SHOOTER',when:'Enemy dead level',desc:'Bounces around until an enemy lines up directly left or right of him. Then he stops and fires 6 shots in quick succession, each a yellow hitscan line across the whole arena that hits everything on it for 60 damage.'},
  {id:'reload',kind:P,name:'RELOAD',when:'After a volley',desc:'After firing he takes 2.8 seconds to reload and goes back to bouncing around. He cannot fire again until he is done.'}];
MOVES.bee=[{id:'track',name:'TRACKING SPIKE',when:'Standing still',desc:'Three waves, 0.66s apart. Each wave puts a red indicator under every enemy in range that slowly fills in over 0.6s, then a large spike shoots up for 40 damage and lingers for 0.5s before retracting.'},
  {id:'storm',name:'SPIKE STORM',when:'Standing still',desc:'For 3 seconds a spike indicator (and spike) appears at a random spot around him every 0.1s. Same 0.6s warning, 40 damage each.'}];
MOVES.jevil=[{id:'five',name:'FIVE-SPADE',when:'Phase 1 on',desc:'Teleports to the left and right edges and fires volleys of five spades, the middle one aimed at the nearest enemy. They spread apart as they travel.'},
 {id:'spiral',name:'SPADE SPIRAL',when:'Phase 1 on',desc:'Ten big spades appear in a circle around the arena and bound towards the middle one after another in a spiral.'},
 {id:'hearts',name:'HEART BOMBS',when:'Phase 1 on',desc:'Bombs with hearts fall into the arena and burst into four hearts in a spinning square that flies at the nearest enemy.'},
 {id:'scythes',name:'SPINNING SCYTHES',when:'Phase 1 on',desc:'Four scythes swing around the middle of the arena, fanning in and out as they spin.'},
 {id:'carousel',name:'CAROUSEL',when:'Phase 2 on',desc:'Rows of carousel horses sweep across the arena bobbing up and down, their path tilting over time.'},
 {id:'clubs',name:'CLUB BOMBS',when:'Phase 2 on',desc:'Bombs with clubs fall and burst into a three-way club spread aimed at the nearest enemy.'},
 {id:'diamonds',name:'DIAMOND RELEASE',when:'Phase 2 on',desc:'Fast diamonds shoot up from the bottom of the arena at random places.'},
 {id:'spiral2',name:'SPADE SPIRAL II',when:'Phase 2 on',desc:'A longer, faster spade spiral that can change direction.'},
 {id:'carousel2',name:'CAROUSEL II',when:'Phase 3 on',desc:'Horses and ducks bob in opposite rhythm across the arena. The path stays level.'},
 {id:'spades',name:'SPADE BOMBS',when:'Phase 3 on',desc:'Bombs with spades fall and burst into ten spades flying out evenly in all directions.'},
 {id:'threeclub',name:'THREE-CLUB',when:'Phase 3 on',desc:'Clubs appear around the edges and each fires three fast three-way bursts at the nearest enemy.'},
 {id:'scythes2',name:'SPINNING SCYTHES II',when:'Phase 3 on',desc:'The four scythes again, plus a huge red scythe that cleaves across the top or bottom three times after a warning.'},
 {id:'toss',name:'DIAMOND TOSSING',when:'Phase 4 on',desc:'Teleports rapidly between the sides of the arena and throws a fast diamond at the nearest enemy each time.'},
 {id:'chaos',name:'CHAOS BOMB',when:'Phase 4 on',desc:'Heart, spade, club and diamond bombs fall at random. Diamond bombs fire three diamonds in a line at the nearest enemy.'},
 {id:'diamonds2',name:'DIAMOND RELEASE II',when:'Phase 4 on',desc:'A much slower diamond release while he pretends to be tired.'},
 {id:'final',dom:1,name:'FINAL CHAOS',when:'End of phase 4, or at 15% health (domain)',desc:'A real domain. Giant Devilsknives fall through the dark, each leaving a lingering pillar of light. They land randomly, then from the edges in, then in the centre, then a final enormous one comes down over most of the arena.'}];
MOVES.frostmaw=[{id:'swipe',name:'ICE SWIPE',when:'Always',desc:'Swipes an arc with one hand after a warning, like the Warden melee slam.'},
 {id:'breath',name:'FROST BREATH',when:'Always',desc:'Breathes frost in a cone while creeping forward. Every half second an enemy is in it adds a stack of Frost: each stack slows movement and cooldowns by 10 percent, and the sixth freezes them solid (and their cooldown bar) for 2 seconds before they shatter free.'},
 {id:'cube',name:'ICE CUBE',when:'Enemy far away',desc:'Fires a large cube of ice that adds 2 stacks of Frost and bursts into falling ice shards. Only used when the enemy is far away.'},
 {id:'roar',name:'ROAR',when:'Battle start, or when the cube cannot be used',desc:'Blasts every enemy back into a wall; they are Flying and take damage when they hit it. Used instantly at the start of a battle.'},
 {id:'slam',name:'DOUBLE SLAM',when:'Below half health',desc:'Slams both fists down on one connected marked area for much more damage than the swipe, then cannot move for 0.66 seconds.'}];
MOVES.wrought=[{id:'swing',name:'AXE SWING',when:'Always',desc:'Swings its axe in an arc after a short delay, destroying any shield or block. Below half health it chains a double swing, and below 25% a triple swing whose last swing is a spin that hits everything around it.'},
 {id:'slam',name:'AXE SLAM',when:'Always',desc:'Slams its axe down on a marked spot for its heaviest hit, and the axe gets stuck in the ground. While it is stuck he is vulnerable: the wound on his back takes 5x damage (up to 500 per hit).'},
 {id:'stomp',name:'STOMP',when:'Always',desc:'Stomps the ground, throwing up rubble and hurting everyone nearby. Closer enemies take more damage and are knocked further.'},
 {id:'passive',kind:P,name:'IRON PLATING',when:'Passive',desc:'Negates all damage (every hit and tick shows a cyan -0 with a block sound) except while the axe is stuck in the ground after an Axe Slam. True damage such as Unlife Redeath goes straight through.'}];
MOVES.gms=[{id:'flurry',name:'BLADE FLURRY',when:'Phase 1 on',desc:'Three blades hover above the enemy and drop, then three more sweep across the arena from one side. Every horizontal set leaves a gap. From phase 3 the first set is sent again (sometimes only two sets).'},
  {id:'walls',name:'BLADE WALLS',when:'Phase 1 on',desc:'Three blades at each wall hover, then sweep across at the enemy from both sides.'},
  {id:'rain',name:'BLADE RAIN',when:'Phase 1 on',desc:'All six blades drop from the top, leaving uneven gaps.'},
  {id:'swipe',name:'CLAW SWIPE',when:'Every second step between attacks',desc:'Winds up a claw, then dashes at least half the arena away in a huge slash. Blade Rain starts at once.'},
  {id:'glide',name:'GLIDE',when:'Every other step between attacks',desc:'Several small dashes that carry her at least half the arena away from the enemy.'},
  {id:'web',name:'SILK WEB',when:'Phase 2 on',desc:'She shrieks, silk lines glow across the arena, then trigger. Enemies on a line are pulled into a black domain as white silhouettes and slashed for half of their max health, ignoring blocks. Phase 3: it repeats once.'},
  {id:'debris',name:'DEBRIS RAIN',when:'Phase 4 on',desc:'Thick silk appears in the centre or on the sides and rocks rain down, then Blade Rain follows at once.'},
  
  {id:'fake',kind:P,name:'FAKED DEATH',when:'Below 46% health',desc:'She falls below the floor, untargetable, while silk lines drag debris down in the centre and then the sides. She rises out of the floor and fights on.'}];
MOVES.stickbug=[{id:'storm',name:'STICK STORM',when:'Standing still',desc:'A large red circle grows around him, then three sets of opposite sticks of different lengths spin rapidly out of his body, each at its own speed and direction, like a tornado of sticks.'},
  {id:'spinners',name:'STICK SPINNERS',when:'Standing still',desc:'Three red circles grow at random spots in the arena and turn into sticks that spin slowly around their centre. They last for 2 attacks, hurt anyone they touch and give the Splinter Trap debuff.'},
  {id:'nymphs',name:'STICK NYMPHS',when:'Standing still',desc:'Summons 3 small stick nymphs (50 health, half size) that slowly walk to the nearest enemy and hurt on contact. At most 6 alive.'},
  {id:'trap',kind:P,name:'SPLINTER TRAP',when:'When a spinner hits',desc:'Every enemy who has attacked Stick Bug gets a ring of jagged sticks for 3s: half movement speed, half attack speed and 10 damage per second.'},
  {id:'totem',kind:P,name:'DEFENSE TOTEM',when:'At half health',desc:'Becomes untargetable and takes 65 percent less damage. A totem appears somewhere on the field, linked to him by a light brown line. Destroying the totem removes the reduction and makes him targetable again. He keeps attacking meanwhile.'}];
MOVES.wbee=[{id:'tornado',name:'TORNADO',when:'Standing still',desc:'Summons a tornado from his position that grows to full size and wanders erratically around the arena with very slight homing (tornadoes keep a little distance from each other), doing 20 to 40 damage every 0.5s to anyone inside. A thick curved wind line links it to Windy Bee. Each tornado lasts for 3 of his attacks, so there can be two at once.'},
  {id:'gust',name:'WIND GUST',when:'Standing still',desc:'A large red rectangle tracks an enemy, then he blows a huge gust along it. Anyone caught is blasted back with 4 counts of Flying and takes damage on every wall hit, like Stick.'},
  {id:'death',kind:P,name:'LAST BREATH',when:'On death',desc:'Drifts to the middle of the arena and summons a cloud over whoever landed the final blow, healing them for 10 percent of their max health before it fades away.'}];
MOVES.ghost=[{id:'nail',kind:P,name:'NAIL',when:'Always',desc:'Swings a small cracked nail held at his side at enemies in reach. Each swing that connects gives 1 soul (he stores up to 9, shown as a rounded bar under his name).'},
  {id:'dash',kind:P,name:'SHADOW DASH',when:'Every 2.5s',desc:'Dashes away from an incoming attack and avoids it. He turns fully black with black afterimages and a black bow shock. Cannot dash while casting or focusing.'},
  {id:'soul',kind:P,name:'SOUL SPELLS',when:'3 soul',desc:'At 3 soul he casts a spell based on where the closest enemy is: to the side Vengeful Spirit, below Desolate Dive, above Howling Wraiths. Every other use of each becomes its void version (Shade Soul, Descending Dark, Abyss Shriek).'},
  {id:'vs',name:'VENGEFUL SPIRIT',when:'Enemy to the side',desc:'Fires a large soul fireball horizontally that pierces enemies.'},
  {id:'ss',name:'SHADE SOUL',when:'Every other Vengeful Spirit',desc:'A much larger, void fireball that can hit the same enemy several times as it passes. Does more damage. He turns black while casting it.'},
  {id:'dive',name:'DESOLATE DIVE',when:'Enemy below',desc:'Dives to the bottom of the arena with a white afterimage trail and bow shock, hurting enemies he falls through, then lands in an explosion of soul.'},
  {id:'dark',name:'DESCENDING DARK',when:'Every other Desolate Dive',desc:'A bigger, black dive: larger bow shock and hitbox, and a larger explosion of void.'},
  {id:'wraith',name:'HOWLING WRAITHS',when:'Enemy above',desc:'A large blast of souls above him that hits several times.'},
  {id:'shriek',name:'ABYSS SHRIEK',when:'Every other Howling Wraiths',desc:'A larger, black blast with one extra hit.'},
  {id:'focus',name:'FOCUS',when:'Every 2 spells',desc:'Stands still for 1.5 seconds with a white aura rising around him, then heals 100 health for 1 soul. If he is hit, there is a small explosion, he does not heal, and he is stunned briefly.'}];
MOVES.hornet=[{id:'needle',kind:P,name:'NEEDLE SLASH',when:'Always',desc:'Slashes enemies in reach with her needle. Every enemy hit restores 1 silk (she stores up to 10, shown as a bar under her name).'},
  {id:'spear',name:'SILKSPEAR',when:'4 silk',desc:'Throws the needle forward, piercing every enemy for 3x needle damage. It comes back slowly, but retracts much faster after hitting a wall. She cannot slash until it returns.'},
  {id:'storm',name:'THREAD STORM',when:'4 silk',desc:'A huge whirl of silk around her strikes 11 times: 4 hits of 0.75x needle, one of 0.25x, then weaker extended hits. Destroys weak projectiles.'},
  {id:'stitch',name:'CROSS STITCH',when:'4 silk',desc:'Raises the needle in a guard, with a parry star like the Pure Vessel parry. Blocks the first hit that lands on her (any damage that can hurt her). She then vanishes, hits the attacker with 4 cross-stitch slashes of 0.75x needle (like the Pure Soul parry) and reappears on the other side of it, briefly invulnerable.'},
  {id:'dart',name:'SHARPDART',when:'4 silk',desc:'After a short vulnerable wind-up, dashes through enemies for 2.75x needle, then 3 small 0.25x slashes on each enemy hit. Invulnerable during the dash and shortly after.'},
  {id:'rage',name:'RUNE RAGE',when:'4 silk',desc:'Charges like the Pure Vessel focus attack (it cannot be interrupted), then 9 runes appear and explode. Only 1 or 2 land on an enemy, the rest are scattered around the arena. The first rune on an enemy does 90, the next half.'},
  {id:'nails',name:'PALE NAILS',when:'4 silk',desc:'Summons 3 spectral nails behind her that rest well behind her, then fire after a second at the nearest enemy, curving slightly. Each does 1x needle damage and vanishes on hit.'},
  {id:'bind',name:'BIND',when:'After 2 silk skills',desc:'Weaves silk to heal herself. She can only bind after every 2 silk skills, and a hit interrupts it.'}];
MOVES.assbear=[{id:'claw',kind:P,name:'BLACK CLAW',when:'Always',desc:'Rushes the nearest enemy at incredible speed and swings a large black claw again and again for 999 damage. Has takes a flat 1 damage per hit but only has 10 health.'}];
MOVES.cybear=[{id:'claw',kind:P,name:'METAL CLAW',when:'Always',desc:'A stronger Assassin Bear. Rushes the nearest enemy and swings a metal claw that releases a huge blue arc slash for 999 damage. takes a flat 1 damage per hit and has 100 health.'}];
ORDER.sonic={pre:['spin','homing','boom','loop','tornado','control','blast']};
MOVES.sonic=[{id:'emeralds',kind:P,name:'CHAOS EMERALDS',when:'Passive',desc:'A Chaos Emerald appears in the arena every few seconds and Sonic runs to collect them. With all seven he turns into Super Sonic: golden, faster, stronger and healed, but his rings drain health, and the emeralds are used up when it wears off.'},
 {id:'spin',name:'SPIN DASH',when:'Always',desc:'Revs up in place, then dashes through the nearest enemy. Twice in a row.'},
 {id:'homing',name:'HOMING ATTACK',when:'Always',desc:'Locks on and rams the nearest enemy, bouncing off and locking on again, four times.'},
 {id:'boom',name:'SONIC BOOM',when:'Always',desc:'Throws fans of blue crescent blasts at the nearest enemy.'},
 {id:'loop',name:'WALL RUN',when:'Always',desc:'Sticks to the nearest wall with a few small bounces, spins and squashes like a tyre, then races around the inside of the arena, hitting anyone in his way.'},
 {id:'tornado',name:'BLUE TORNADO',when:'Always',desc:'Spins up a tornado that drags enemies in, hurts them, then flings them away.'},
 {id:'control',name:'CHAOS CONTROL',when:'Always',desc:'Stops time for everyone else and teleports around the nearest enemy with a flurry of strikes.'},
 {id:'blast',name:'CHAOS BLAST',when:'Super Sonic only',desc:'A huge golden shockwave that damages and launches everyone nearby.'}];
ORDER.mario={pre:['stomp','triple','pound','fireb','tail','hammer','shell','sdash','sburst','mstomp']};
MOVES.mario=[{id:'powerups',kind:P,name:'POWERUPS',when:'Passive',desc:'Powerups appear around the arena and Mario runs to collect them, like Sonic with his emeralds. Each one swaps his moves for a short time. The stronger the powerup, the lower his health has to be before it can appear: Super Mushroom and Fire Flower any time, then Super Leaf, Hammer Suit, Blue Shell, Super Star and finally the Mega Mushroom.'},
 {id:'stomp',name:'JUMP STOMP',when:'No powerup',desc:'Leaps high and lands on the nearest enemy with a shockwave.'},
 {id:'triple',name:'TRIPLE JUMP',when:'No powerup',desc:'Three hops at the nearest enemy, each landing harder than the last. The third is a big one.'},
 {id:'pound',name:'GROUND POUND',when:'Super Mushroom',desc:'Mario grows. Leaps very high and slams down with a huge shockwave.'},
 {id:'fireb',name:'FIREBALLS',when:'Fire Flower',desc:'Throws a stream of fireballs that bounce off the walls a few times.'},
 {id:'tail',name:'TAIL SPIN',when:'Super Leaf',desc:'Flies at the nearest enemy and spins his tail twice, hitting everything around him.'},
 {id:'hammer',name:'HAMMER TOSS',when:'Hammer Suit',desc:'Hurls two volleys of big spinning hammers in a fan.'},
 {id:'shell',name:'SHELL SPIN',when:'Blue Shell',desc:'Hides in his shell and ricochets around the arena at high speed, bashing everyone he touches.'},
 {id:'sdash',name:'STAR DASH',when:'Super Star',desc:'Invincible and fast. Dashes through the nearest enemy again and again.'},
 {id:'sburst',name:'STARMAN BURST',when:'Super Star',desc:'Fires two rings of stars in every direction.'},
 {id:'mstomp',name:'MEGA STOMP',when:'Mega Mushroom',desc:'Mario becomes a giant who crushes anything he touches, and leaps to land a gigantic shockwave.'}];
ORDER.yharon={pre:['charge','bombs','fcharge','tornado','hell','ring','bigtor','fireballs']};
ORDER.calamitas={pre:['darts','hell','giga2','giga4','charge4','charge2']};
ORDER.trobbio={pre:['whirl','fireworks','bombs','shuffle','hidden','pyro']};
MOVES.yharon=[{id:'charge',name:'CHARGE',when:'Always',desc:'Two consecutive high-speed charges through the target, dealing heavy contact damage and launching them. In phase 3 these are fast charges.'},
 {id:'fcharge',name:'ROARING FAST CHARGE',when:'Always',desc:'Stops and roars for 0.8s with 40% damage reduction, then charges at twice the speed and distance. In phase 3 he chains several and teleports beside the target first.'},
 {id:'bombs',name:'FLARE BOMBS',when:'Phase 1',desc:'A line of flare bombs that start slow, then accelerate and weakly home in.'},
 {id:'tornado',name:'FLARE TORNADOES',when:'Phase 1',desc:'Two flare tornadoes fall diagonally away from him. At a wall, or after 1s, each becomes a lingering flarenado.'},
 {id:'bigtor',name:'INFERNADO',when:'Always',desc:'Summons a column of segmented fire on the target. The segments sway slightly left and right in a wave. In phase 2 and 3 the column is narrower but lasts longer.'},
 {id:'hell',name:'FLARE DUST HELL',when:'Always',desc:'Teleports above the target away from where they are moving and becomes an untouchable fireball, firing rings of flare dust with random openings (a star pattern in phase 3). Costs him a small amount of max health, less the lower he is.'},
 {id:'ring',name:'HOMING FLARE RING',when:'Phases 1 and 2',desc:'Flies in a loop, leaving a ring of flare bombs that hang in place, then all accelerate at the target\'s original position after a long delay and keep flying.'},
 {id:'fireballs',name:'DRAGON FIREBALLS',when:'Phases 2 and 3',desc:'Fireballs land on the target and each rains five smaller fireballs.'},
 {id:'phase',kind:P,name:'PHASES & DEATH RING',when:'Passive',desc:'Three phases: phase 1 until 55% health, phase 2 from 55% ("The air is getting warmer around you." and 25% more damage) and phase 3 from 25% (fast charges, star-pattern flare dust). On death he releases a ring of flare bombs that detonate after a few seconds. Contact with him hurts. Skipped from the original: the flame-pillar arena and enrage.'}];
MOVES.calamitas=[{id:'darts',name:'BRIMSTONE DARTS',when:'Attack cycle',desc:'Hovers above the target and fires bursts of 8 brimstone darts with even gaps. Some bursts become a homing Fireblast or Gigablast that explodes into a ring of darts.'},
 {id:'hell',name:'HELLBLAST BARRAGE',when:'Attack cycle',desc:'Takes position to one side of the target and fires a horizontal barrage of accelerating hellblasts.'},
 {id:'giga2',name:'2 GIGABLASTS',when:'Attack cycle',desc:'From the target\'s side, launches 2 slow homing gigablasts that burst into large rings of darts.'},
 {id:'giga4',name:'4 GIGABLASTS',when:'Attack cycle',desc:'The same, with 4 gigablasts.'},
 {id:'charge4',name:'SKULL CHARGE x4',when:'Attack cycle',desc:'Turns translucent as a warning, condenses her force field into a demonic skull and charges through the target 4 times (2 once she enters her second phase).'},
 {id:'charge2',name:'SKULL CHARGE x2',when:'Attack cycle',desc:'The same, with 2 charges (1 in her second phase).'},
 {id:'bh',kind:P,name:'BULLET HELLS',when:'Start, 75%, 50%, 30%, 10% health',desc:'Immobile (and taking 85% less damage) while waves of hellblasts cross the arena from the edges with gaps. Later bullet hells add fireblasts, gigablasts and flame skulls.'},
 {id:'bros',kind:P,name:'CALAMITY KIN',when:'50% health',desc:'She teleports above the target and summons her brothers. She is untouchable until both fall. Catastrophe fires slashes and Cataclysm fires fists, swapping sides between barrages. Each gets a stronger second phase (accelerating slashes and a delayed lunge slice, double fists and an energy sphere that streams fists back).'},
 {id:'maelstrom',kind:P,name:'WHISPERING MAELSTROM',when:'30% health',desc:'A huge maelstrom drifts after the nearest enemy for the rest of the fight, hurting far more near its centre.'},
 {id:'seekers',kind:P,name:'SOUL SEEKERS',when:'20% health',desc:'A rotating ring of 10 soul seekers fires synchronised dart volleys. She is untouchable until they are all destroyed.'},
 {id:'field',kind:P,name:'SUPREME WITCH',when:'Passive',desc:'25% damage reduction, a cosmetic force field, and a faster second phase once her brothers fall (or below 40% health).'}];
MOVES.trobbio=[{id:'flourish',kind:P,name:'WHIRLWIND DODGE',when:'Passive',desc:'Trobbio moves with short, showy dashes, and if an enemy gets too close he whirls backwards out of reach.'},
 {id:'phase2',kind:P,name:'PHASE 2',when:'At 50% health',desc:'Strikes a pose and cries out his name. Hidden Glitter Bombs is replaced by Passionate Pyrotechnics, and all his attacks hit harder, whirlwinds most of all.'},
 {id:'whirl',name:'WONDROUS WHIRLWIND',when:'Always',desc:'Spins into a whirlwind and tears at the nearest enemy, bouncing off walls. Takes much less damage while spinning. When he stops he strikes a pose and sends out two curving whirlwinds.'},
 {id:'fireworks',name:'FABULOUS FIREWORKS',when:'Always',desc:'Jumps and creates five sparkling circles around the arena, which burst into fireworks after a short delay.'},
 {id:'bombs',name:'GLITTER BOMBS',when:'Always',desc:'Throws three glitter bombs that bounce off the walls, prime, and release a pillar of damaging smoke along a row or column.'},
 {id:'shuffle',name:'FLOORBOARD SHUFFLE',when:'Always',desc:'Sinks into the floorboards (untouchable) and rattles to the far side, then leaps out into an aerial attack.'},
 {id:'hidden',name:'HIDDEN GLITTER BOMBS',when:'Phase 1',desc:'Goes under the floor to the centre of the arena and throws three glitter bombs out of a hatch before shuffling away.'},
 {id:'pyro',name:'PYROTECHNICS',when:'Phase 2',desc:'Disappears underground, then five fire pillars burst from the floor one after another, each with a warning fizzle. He launches out of the fifth into an aerial attack.'}];
ORDER.ttrob={pre:['whirl','fireworks','bombs','shuffle','hidden','pyro']};
MOVES.ttrob=[{id:'flourish',kind:P,name:'WHIRLWIND DODGE',when:'Passive',desc:'Short showy dashes, and a backwards whirl out of reach when an enemy gets too close. He enters with a huge flash that hurts anyone standing too near.'},
 {id:'phase2',kind:P,name:'PHASE 2',when:'At 50% health',desc:'Strikes a pose and cries out. Hidden Baleful Bombs is replaced by Profane Pyrotechnics, and all his attacks hit harder, whirlwinds most of all.'},
 {id:'whirl',name:'WOEFUL WHIRLWIND',when:'Always',desc:'A whirlwind that tears around the arena, bouncing off walls, shedding sparkles that explode a moment later. Ends with two curving whirlwinds that shed sparkles too.'},
 {id:'fireworks',name:'FELL FIREWORKS',when:'Always',desc:'Four telegraphed lines in a plus or an X explode through the arena, then five sparkling circles burst into fireworks.'},
 {id:'bombs',name:'BALEFUL BOMBS',when:'Always',desc:'Three bombs bounce around, prime, then release pillars of smoke shaped like a plus or an X.'},
 {id:'shuffle',name:'FLOORBOARD SHUFFLE',when:'Always',desc:'Sinks into the floor (untouchable), rattles to the far side, and leaps out into an aerial attack or a long Flutter.'},
 {id:'hidden',name:'HIDDEN BALEFUL BOMBS',when:'Phase 1',desc:'Travels under the floor to the centre and throws three bombs out of a hatch before shuffling away.'},
 {id:'pyro',name:'PROFANE PYROTECHNICS',when:'Phase 2',desc:'Goes underground and seven fire pillars burst from the floor one after another. He launches out of the fifth into an aerial attack while the last two still go off.'}];
MOVES.warden=[{id:'rage',kind:P,name:'ANGER & LOCK-ON',when:'Passive',desc:'Neutral and slow at first, attacking only now and then. Once one enemy has hit it enough times it enrages, locks on to that enemy until they die and attacks far more often. It takes reduced damage throughout.'},
 {id:'emerge',kind:P,name:'SCULK EMERGENCE',when:'Passive',desc:'On reaching maximum anger it sinks into the floor and erupts violently, pushing nearby entities aside. Once its target is dead and the threat goes silent, it burrows back beneath the floor, calms down and later resurfaces.'},
 {id:'roar',kind:P,name:'ENRAGED ROAR',when:'Passive',desc:'Lets out a deafening, chest-rattling roar after erupting, then enters a frenzied sprint with dramatically increased movement speed.'},
 {id:'sniff',kind:P,name:'VIBRATION TRACKING',when:'Passive',desc:'Its head tendrils sense footsteps and movement while it sniffs the air. It can target and hit enemies hidden or untouchable to others, such as those hiding underground or in afterimages.'},
 {id:'boom',name:'SONIC BOOM',when:'Always',desc:'Charges energy in its glowing ribcage, then fires a piercing blue shockwave beam straight at its target. The beam passes through walls and hits everything along its line, but shields, armor, dodges and other defenses still work against it.'},
 {id:'slam',name:'MELEE SLAM',when:'Always',desc:'Lunges close and swings its massive arms downward in a devastating close-range blow that launches targets backward.'},
 {id:'pulse',name:'DARKNESS PULSE',when:'Always',desc:'Emits waves of pitch-black vibration that damage nearby enemies and blind them. Blinded enemies cannot target the Warden.'}];
ORDER.edragon={pre:['fireball','breath','dive','buffet']};
MOVES.edragon=[{id:'crystals',kind:P,name:'END CRYSTALS',when:'On spawn & at half health',desc:'Summons End Crystals when it spawns and again at half health. Each crystal has 1 health and explodes when attacked, or on its own after a set time. While any crystal is active the Ender Dragon is invulnerable and untargetable, but it can still attack.'},
 {id:'regen',kind:P,name:'CRYSTAL REGEN',when:'Passive',desc:'The half-health crystals tether to it with glowing healing beams, rapidly restoring its health until they are destroyed.'},
 {id:'shield',kind:P,name:'PERCH SHIELD',when:'Passive',desc:'While perched it is completely immune to arrows and other ranged projectiles, deflecting them back in flames and forcing melee combat.'},
 {id:'terrain',kind:P,name:'TERRAIN DESTRUCTION',when:'Passive',desc:'Plows straight through hazards and cover in its way during its dive, obliterating enemy projectiles and zones on contact.'},
 {id:'fireball',name:'DRAGON FIREBALL',when:'Always',desc:'Spits volatile purple fireballs that detonate on impact, spreading a lingering cloud of toxic Dragon\'s Breath across the ground.'},
 {id:'breath',name:'DRAGON\'S BREATH',when:'Always',desc:'Lands at the centre of the arena and sweeps its head side to side, spewing a wide, sustained cone of purple acid clouds.'},
 {id:'buffet',name:'WING BUFFET',when:'Always',desc:'Slams its massive wings downward, launching nearby targets high into the air for heavy fall damage.'},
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
 {id:'pillars',name:'FLAME GEYSERS',when:'Always',desc:'Leaps into the air and slams his nail into the floor, erupting towering pillars of orange Infection flame across the arena with narrow gaps between them.'},
 {id:'spit',name:'SPIT BARRAGE',when:'Always',desc:'Tilts his head back and spews a chaotic, arcing fountain of glowing orange Infection blobs across the centre of the arena.'},
 {id:'volley',name:'INFECTION VOLLEY',when:'Always',desc:'Hovers mid-air and fires rapid, straight streams of orange orbs at the target, alternating the angle each stream.'},
 {id:'slam',name:'BOUNCING SLAM',when:'Always',desc:'Floats above the battlefield and slams repeatedly onto the ground like a heavy weight, scattering bouncing Infection globs on every impact.'}];
MOVES.pv=[{id:'triple',name:'SOUL TRIPLE SLASH',when:'Always',desc:'Sweeps forward with three massive, lightning-fast nail arcs covering half the arena with extended soul-blade range.'},
 {id:'lunge',name:'LUNGE THRUST',when:'Always',desc:'Teleports into position and rockets across the arena floor in a near-instantaneous horizontal nail thrust.'},
 {id:'parry',name:'PARRY & RIPOSTE',when:'Always',desc:'Raises its nail in a brief, silent guard stance. Hitting it negates the hit and unleashes an immediate, sweeping soul-enhanced counter-slash.'},
 {id:'daggers',name:'SOUL DAGGERS',when:'Always',desc:'Fans out a wide spread of glowing white soul daggers from its cloak, firing them rapidly in a tight, fan-shaped barrage across the screen.'},
 {id:'pillars',name:'SOUL PILLARS',when:'Always',desc:'Plunges down from midair to slam its nail into the floor, summoning rows of towering white soul blades that erupt vertically from the ground.'},
 {id:'focus',name:'FOCUS EXPLOSION',when:'Always',desc:'Channels soul energy into a massive, expanding white sphere around itself before detonating smaller secondary spheres randomly across the arena.'},
 {id:'tendril',name:'VOID TENDRILS',when:'Low health',desc:'At low health it opens its shell and lashes out a sweeping wave of writhing black Void tendrils horizontally across half the arena.'},
 {id:'blitz',name:'TELEPORTATION BLITZ',when:'Always',desc:'Vanishes and reappears in pure white flashes between every attack, chaining aerial dives, lunges and dagger volleys with almost zero downtime.'}];
const VERSION='V60.1';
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
function loadCfg(){if(window.__tourCfg)return window.__tourCfg;   /* V51: a tournament match supplies its own two-fighter setup (js/tournament.js) */
 try{return JSON.parse(localStorage.getItem(CFG))||null}catch(e){return null}}
function saveCfg(c){try{localStorage.setItem(CFG,JSON.stringify(c))}catch(e){}}

/* ---- Leaderboard (V24). A character's scores are wiped when its stats, move toggles or mechanics change. ---- */
const MECH={},MECHT={stick:1},LBX={tball:['tsp','tdamp']};   /* MECHT: same as MECH but only for Timer scores; LBX: stat keys that never reset a leaderboard */   /* bump a character's number here whenever its mechanics change in code (e.g. MECH.sans=2) */
const LBKEY='ballfights.lb.v1',LBKEYS={z:LBKEY,t:'ballfights.lbt.v1',e:'ballfights.lbe.v1'},LBM={z:'zombie',t:'tball',e:'egg'};   /* z = Zombies (waves), t = Timer (seconds), e = Eggs (seconds) */
function lbHash(str){let h=5381;for(let i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))|0;return (h>>>0).toString(36);}
function lbSig(id,ST,mv,k){k=k||'z';const s=ST[id]||{},m=ST[LBM[k]]||{};mv=mv||loadMv();return lbHash(JSON.stringify([id,MECH[id]||0,Object.keys(s).sort().map(q=>[q,s[q]]),mv[id]||{},Object.keys(m).filter(q=>!((LBX[LBM[k]]||[]).includes(q))).sort().map(q=>[q,m[q]])].concat(k==='t'&&MECHT[id]?[['mt',MECHT[id]]]:[])));}
function loadLb(k){try{return JSON.parse(localStorage.getItem(LBKEYS[k||'z']))||{}}catch(e){return{}}}
function saveLb(o,k){try{localStorage.setItem(LBKEYS[k||'z'],JSON.stringify(o))}catch(e){}}
/* drops every character whose signature no longer matches (the stats or mechanics changed since the runs) */
function lbClean(ST,k){const lb=loadLb(k);let ch=0;for(const id of Object.keys(lb)){if(!ST[id]||lb[id].sig!==lbSig(id,ST,null,k)){delete lb[id];ch=1;}}if(ch)saveLb(lb,k);return lb;}
function lbAdd(id,wave,dealt,ST,k){const lb=lbClean(ST,k),e=lb[id]=lb[id]||{sig:lbSig(id,ST,null,k),runs:[]};e.runs.push({w:wave,d:Math.round(dealt)});if(e.runs.length>200)e.runs.shift();saveLb(lb,k);}
