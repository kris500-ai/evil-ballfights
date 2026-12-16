/* V33.1: "Make video": replays the current match from the start and records it as a shortform (9:16) or longform (16:9) video. MP4 where the browser can record it, otherwise WebM. */
(function(){
if(new URLSearchParams(location.search).get('preview'))return;
const bar=document.querySelector('.bar'),cv=document.getElementById('c');if(!bar||!cv||!window.MediaRecorder||!cv.captureStream||!window.E||!E.ctl)return;
const btn=document.createElement('button'),note=document.createElement('span');btn.id='vid';btn.textContent='Make video';note.style.cssText='font:10px "Press Start 2P",monospace;color:#aaa;align-self:center';
const mk=(t,fn)=>{const b=document.createElement('button');b.textContent=t;b.onclick=fn;return b;};
const menu=document.createElement('span');menu.style.cssText='display:none;gap:8px;flex-wrap:wrap;justify-content:center';
menu.append(mk('Shortform (9:16)',()=>go(1080,1920,'short')),mk('Longform (16:9)',()=>go(1920,1080,'long')),mk('Cancel',()=>{menu.style.display='none';}));
const last=bar.lastElementChild;bar.insertBefore(btn,last);bar.insertBefore(menu,last);bar.insertBefore(note,last);
const TYPES=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
let rec=null;
btn.onclick=()=>{if(rec){rec.stop();return;}menu.style.display=menu.style.display==='flex'?'none':'flex';};
function go(W,H,tag){menu.style.display='none';const mime=TYPES.find(t=>MediaRecorder.isTypeSupported(t));if(!mime){note.textContent='This browser cannot record video.';return;}
 const ext=mime.startsWith('video/mp4')?'mp4':'webm',comp=document.createElement('canvas');comp.width=W;comp.height=H;const cg=comp.getContext('2d');
 const out=comp.captureStream(60);let dest=null;
 try{if(window.Sfx&&Sfx.ac&&Sfx.out){dest=Sfx.ac.createMediaStreamDestination();Sfx.out.connect(dest);dest.stream.getAudioTracks().forEach(t=>out.addTrack(t));}}catch(e){dest=null;}
 const chunks=[],mr=new MediaRecorder(out,{mimeType:mime,videoBitsPerSecond:tag==='short'?8e6:10e6});let live=true,endAt=0;
 mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
 mr.onstop=()=>{live=false;try{if(dest)Sfx.out.disconnect(dest);}catch(e){}rec=null;btn.textContent='Make video';btn.className='';
  const blob=new Blob(chunks,{type:mime.split(';')[0]}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ball-fights-'+tag+'form-'+new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')+'.'+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000);
  note.textContent=ext==='mp4'?'Saved as MP4.':'Saved as WebM (this browser cannot record MP4).';};
 const draw=()=>{if(!live)return;cg.fillStyle='#000';cg.fillRect(0,0,W,H);const s=Math.min(W/cv.width,H/cv.height),w=cv.width*s,h=cv.height*s;cg.imageSmoothingEnabled=false;cg.drawImage(cv,(W-w)/2,(H-h)/2,w,h);
  if(E.ctl.ended()&&!endAt)endAt=performance.now()+1200;if(endAt&&performance.now()>endAt&&mr.state==='recording')mr.stop();requestAnimationFrame(draw);};
 E.ctl.setSpeed(1);const sl=document.getElementById('spd');if(sl){sl.value=2;const v=document.getElementById('spdv');if(v)v.textContent='1x';}
 E.ctl.setPaused(false);E.ctl.reset();rec=mr;mr.start(500);btn.textContent='Stop & save';btn.className='pvr';note.textContent='Recording '+tag+'form from the start of the match...';requestAnimationFrame(draw);}
})();
