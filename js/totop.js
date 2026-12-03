/* Back-to-top button (Stats, Moves and Settings pages): appears once the page is scrolled past the header */
(()=>{const b=document.createElement('button');b.id='totop';b.type='button';b.title='Back to top';b.setAttribute('aria-label','Back to top');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 4 13h5v7h6v-7h5z"/></svg>';document.body.appendChild(b);
 const h=()=>{const e=document.querySelector('header');return e?e.offsetHeight:120;};
 const on=()=>b.classList.toggle('on',(window.scrollY||document.documentElement.scrollTop)>h());
 addEventListener('scroll',on,{passive:true});on();
 b.onclick=()=>{try{window.scrollTo({top:0,behavior:'smooth'});}catch(e){window.scrollTo(0,0);}};})();
