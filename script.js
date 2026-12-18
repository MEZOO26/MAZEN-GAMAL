(()=>{
  const root=document.documentElement,body=document.body,langBtn=document.getElementById('language');let english=false;
  function setLanguage(next){english=next;root.lang=english?'en':'ar';root.dir=english?'ltr':'rtl';body.dir=root.dir;document.querySelectorAll('[data-ar]').forEach(el=>{const value=english?el.dataset.en:el.dataset.ar;if(value!==undefined)el.textContent=value});if(langBtn)langBtn.textContent=english?'🌐 العربية':'🌐 English';}
  langBtn?.addEventListener('click',()=>setLanguage(!english));
  const menu=document.getElementById('mainNav'),toggle=document.getElementById('menuToggle');
  function closeMenu(){menu?.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}
  toggle?.addEventListener('click',()=>{const open=!menu.classList.contains('open');menu.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));});
  menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('click',e=>{if(menu?.classList.contains('open')&&!menu.contains(e.target)&&!toggle?.contains(e.target))closeMenu();});
  const progress=document.getElementById('scrollProgress'),topBtn=document.getElementById('backToTop');
  function onScroll(){const max=document.documentElement.scrollHeight-innerHeight; if(progress)progress.style.width=(max>0?scrollY/max*100:0)+'%';topBtn?.classList.toggle('visible',scrollY>500);}
  addEventListener('scroll',onScroll,{passive:true});onScroll();topBtn?.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
  const observer=('IntersectionObserver' in window)?new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}}),{threshold:.12}):null;
  document.querySelectorAll('.reveal').forEach(el=>observer?observer.observe(el):el.classList.add('in-view'));
  const lb=document.getElementById('lightbox'),lbImg=document.getElementById('lightboxImage');
  document.querySelectorAll('[data-cert]').forEach(card=>card.addEventListener('click',()=>{if(!lb||!lbImg)return;lbImg.src=card.dataset.cert;lb.classList.add('show');body.classList.add('modal-open');document.getElementById('closeLightbox')?.focus();}));
  function closeLb(){lb?.classList.remove('show');body.classList.remove('modal-open');if(lbImg)lbImg.src='';}
  document.getElementById('closeLightbox')?.addEventListener('click',closeLb);lb?.addEventListener('click',e=>{if(e.target===lb)closeLb()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeLb();closeMenu()}});
})();