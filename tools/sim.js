#!/usr/bin/env node
/* Headless Ball Fights simulator (no browser, no rendering, no waiting).
   Usage:
     node tools/sim.js match  <idA> <idB> [n=10] [arena=short|plus] [maxSec=240]   1v1 win rate of A
     node tools/sim.js field  <id> [n=1] [opponents=20]                           win rate of <id> vs each normal character (round robin)
     node tools/sim.js quick  <id> [n=8] [anchors=8]                             FAST estimate of the field win rate: a strength-stratified sample of the 20 opponents (every k-th by WINRATE), early stop on lopsided matchups, tier-border warning
     node tools/sim.js ffa    <id,id,id,...> [n=1] [maxSec=240]                    free-for-all, prints winners
     node tools/sim.js bench  [fighters=16] [seconds=30]                            speed benchmark (sim seconds per wall second)
   Add --set=<char>.<stat>=<value> (repeatable) to override a stat for the run, e.g. --set=speedy.contact=8.
   Add --profile to any command to print a V8 CPU profile summary of the hottest functions. */
const vm=require('vm'),fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..');
const args=process.argv.slice(2),PROF=args.includes('--profile'),A=args.filter(a=>a!=='--profile'&&!a.startsWith('--set=')),OVR={};for(const a of args)if(a.startsWith('--set=')){const [k,v]=a.slice(6).split('=');const [id,st]=k.split('.');(OVR[id]=OVR[id]||{})[st]=+v;}   /* --set=speedy.contact=8 overrides a stat for this run */
const mkStub=()=>{const cache=new Map(),store={};const mk=()=>{const f=function(){};return new Proxy(f,{get(t,k){if(k===Symbol.toPrimitive)return()=>0;if(k in store)return store[k];if(k==='length')return 0;if(k==='then')return undefined;if(!cache.has(k)){cache.set(k,mkChild());}return cache.get(k);},set(t,k,v){store[k]=v;return true;},apply(){return mkChild();},construct(){return mkChild();},has(){return true;}});};const mkChild=()=>{const s={};return new Proxy(function(){},{get(t,k){if(k===Symbol.toPrimitive)return()=>0;if(k in s)return s[k];if(k==='length')return 0;if(k==='then')return undefined;if(k==='getBoundingClientRect')return()=>({left:0,top:0,width:540,height:880,right:540,bottom:880});return mkChild();},set(t,k,v){s[k]=v;return true;},apply(){return mkChild();},construct(){return mkChild();}});};return mk();};
function load(cfg,seed,query){
  const ls=new Map([['ballfights.cfg.v2',JSON.stringify(cfg)],['ballfights.stats.v2',JSON.stringify(Object.assign({match:{seed}},OVR))]]);
  const sb={console,Math,JSON,Date,Object,Array,Set,Map,WeakMap,Promise,Symbol,Number,String,Boolean,RegExp,Error,Float32Array,Float64Array,Uint8Array,Int32Array,URLSearchParams,performance,isFinite,isNaN,parseFloat,parseInt,setTimeout:()=>0,clearTimeout:()=>0,setInterval:()=>0,clearInterval:()=>0};
  sb.window=sb;sb.self=sb;sb.globalThis=sb;
  sb.localStorage={getItem:k=>ls.has(k)?ls.get(k):null,setItem:(k,v)=>ls.set(k,String(v)),removeItem:k=>ls.delete(k)};
  sb.location={protocol:'file:',search:query||'',href:'http://sim/fight.html',pathname:'/fight.html'};
  const stub=()=>mkStub();
  sb.document=new Proxy({},{get:(t,k)=>k==='fonts'?undefined:k==='getElementById'||k==='querySelector'?()=>stub():k==='querySelectorAll'?()=>[]:k==='createElement'?()=>stub():k==='body'||k==='documentElement'||k==='head'?stub():stub(),set:()=>true});
  sb.fetch=()=>new Promise(()=>{});sb.requestAnimationFrame=()=>0;sb.cancelAnimationFrame=()=>0;sb.Image=function(){return stub();};sb.addEventListener=()=>{};sb.removeEventListener=()=>{};sb.navigator={userAgent:'node'};sb.innerWidth=1280;sb.innerHeight=800;sb.devicePixelRatio=1;
  const ctx=vm.createContext(sb);
  for(const f of ['js/data.js','js/sfx.js','js/engine.js','js/vfx.js','js/attacks.js'])vm.runInContext(fs.readFileSync(path.join(ROOT,f),'utf8'),ctx,{filename:f});
  return sb;
}
const DT=1/120;
function runMatch(roster,{arena='short',maxSec=240,seed=Math.floor(Math.random()*1e9),mode='ffa'}={}){
  const sb=load({arena,mode,roster},seed,'');const E=sb.E;let steps=0;const lim=maxSec/DT;
  while(!E.over()&&steps<lim){E.step(DT);steps++;}
  const S=E.state();
  /* the winner is the team still standing (as the game itself decides), NOT 'exactly one original': Mutant's mutated clones become originals of their own, so counting originals scored real Mutant wins as timeouts */
  const alive=S.F.filter(f=>!f.minion&&!f.dead&&f.hp>0&&!f.dying),tms=new Set(alive.map(f=>f.tm));
  const w=tms.size===1?(alive.find(f=>f.orig)||alive[0]):null;
  return {t:S.t,over:!!E.over(),winner:w?w.id:(tms.size?'timeout':'draw'),steps};
}
const NORMAL='gojo,sukuna,frieren,opm,flowery,knight,sonic,sans,lace,grimm,hk,mah,mario,wither,edragon,warden,dup,stick,sword,xbow'.split(',');
const cmd=A[0];
function main(){
 if(cmd==='match'){const [a,b]=[A[1],A[2]],n=+A[3]||10,arena=A[4]||'short',maxSec=+A[5]||240;let wa=0,wb=0,o=0;const t0=Date.now();
  for(let i=0;i<n;i++){const sw=i%2,r=runMatch(sw?[{id:b,team:1},{id:a,team:0}]:[{id:a,team:0},{id:b,team:1}],{arena,maxSec});if(r.winner===a)wa++;else if(r.winner===b)wb++;else o++;}
  console.log(`${a} vs ${b}: ${a} ${wa}  ${b} ${wb}  other ${o}   (${((Date.now()-t0)/1000).toFixed(1)}s for ${n} matches)`);}
 else if(cmd==='field'){const id=A[1],n=+A[2]||2,t0=Date.now();let w=0,tot=0;const rows=[];
  for(const o of NORMAL){if(o===id)continue;let wi=0;for(let i=0;i<n;i++){const sw=i%2,r=runMatch(sw?[{id:o,team:1},{id:id,team:0}]:[{id:id,team:0},{id:o,team:1}],{});if(r.winner===id){wi++;}tot++;}w+=wi;rows.push(`${o}:${wi}/${n}`);}
  console.log(rows.join('  '));console.log(`${id} win rate vs normal roster: ${(w/tot*100).toFixed(1)}%  (${tot} matches, ${((Date.now()-t0)/1000).toFixed(1)}s)`);}
 else if(cmd==='quick'){const id=A[1],n=+A[2]||8,K=+A[3]||8,t0=Date.now();
  const dsrc=fs.readFileSync(path.join(ROOT,'js/data.js'),'utf8'),WR={};{const m=dsrc.match(/const WINRATE=\{(.*?)\};/s);if(m)for(const [,k,v] of m[1].matchAll(/'(\w+)':([\d.]+)/g))WR[k]=+v;}
  const th=[...dsrc.matchAll(/\['(?:SS|S|A|B|C)','(?:High|Mid|Low)',([\d.]+)\]/g)].map(m=>+m[1]);
  const opp=NORMAL.filter(o=>o!==id).sort((a,b)=>(WR[b]??.5)-(WR[a]??.5));
  const anchors=[];for(let i=0;i<K;i++)anchors.push(opp[Math.min(opp.length-1,Math.floor((i+.5)*opp.length/K))]);   /* one anchor per strength stratum */
  let est=0,vv=0,games=0;const rows=[];
  for(const o of anchors){let wi=0,g2=0;for(let i=0;i<n;i++){const sw=i%2,r=runMatch(sw?[{id:o,team:1},{id:id,team:0}]:[{id:id,team:0},{id:o,team:1}],{});g2++;if(r.winner===id)wi++;if(g2>=4&&(wi===0||wi===g2))break;}   /* lopsided: stop early */
   const p=wi/g2;games+=g2;est+=p/K;vv+=p*(1-p)/g2/(K*K);rows.push(`${o}:${wi}/${g2}`);}
  const se=Math.sqrt(vv)*100,pc=est*100,near=th.filter(x=>Math.abs(x-pc)<Math.max(2,se*1.5));
  console.log(rows.join('  '));console.log(`${id} QUICK win rate: ${pc.toFixed(1)}% +/- ${se.toFixed(1)}  (${games} matches, ${((Date.now()-t0)/1000).toFixed(1)}s)${near.length?'  ** near tier border '+near.join('/')+': confirm with: field '+id+' 10':''}`);}
 else if(cmd==='ffa'){const ids=A[1].split(','),n=+A[2]||1,maxSec=+A[3]||240,tally={};const t0=Date.now();for(let i=0;i<n;i++){const r=runMatch(ids.map((id,k)=>({id,team:k})),{arena:ids.length>6?'plus':'short',maxSec});tally[r.winner]=(tally[r.winner]||0)+1;}console.log(JSON.stringify(tally),((Date.now()-t0)/1000).toFixed(1)+'s');}
 else if(cmd==='bench'){const k=+A[1]||16,sec=+A[2]||30,ids=[];for(let i=0;i<k;i++)ids.push(NORMAL[i%NORMAL.length]);const sb=load({arena:'plus',mode:'ffa',roster:ids.map((id,i)=>({id,team:i}))},12345,'');const t0=process.hrtime.bigint();let st=0;while(st<sec/DT&&!sb.E.over()){sb.E.step(DT);st++;}const ms=Number(process.hrtime.bigint()-t0)/1e6;console.log(`${k} fighters: ${(st*DT).toFixed(1)} sim-seconds in ${(ms/1000).toFixed(2)}s wall = ${(st*DT/(ms/1000)).toFixed(1)}x real time, ${(ms/st).toFixed(3)} ms/step`);}
 else{console.log(fs.readFileSync(__filename,'utf8').split('*/')[0]);}
}
if(PROF){const insp=require('inspector'),s=new insp.Session();s.connect();s.post('Profiler.enable',()=>s.post('Profiler.start',()=>{main();s.post('Profiler.stop',(e,{profile})=>{const self=new Map(),byId=new Map(profile.nodes.map(n=>[n.id,n]));const dt=profile.timeDeltas;profile.samples.forEach((id,i)=>{const n=byId.get(id),c=n.callFrame,key=c.functionName+' '+path.basename(c.url)+':'+c.lineNumber;self.set(key,(self.get(key)||0)+(dt[i]||0));});const tot=[...self.values()].reduce((a,b)=>a+b,0);console.log('\nTop self time:');[...self.entries()].sort((a,b)=>b[1]-a[1]).slice(0,25).forEach(([k,v])=>console.log((v/tot*100).toFixed(1).padStart(5)+'%  '+k));});}));}
else main();
