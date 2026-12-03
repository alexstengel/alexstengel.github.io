// Mobile nav
const toggle=document.querySelector('.nav-toggle');
const links=document.getElementById('nav-links');
const scrim=document.querySelector('.nav-scrim');
const setMenu=open=>{
  links.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',open);
  toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
  document.body.classList.toggle('menu-open',open);
  if(scrim){
    scrim.classList.toggle('is-on',open);
    scrim.hidden=!open;
  }
};
toggle.addEventListener('click',()=>setMenu(!links.classList.contains('open')));
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
if(scrim) scrim.addEventListener('click',()=>setMenu(false));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&links.classList.contains('open')){setMenu(false);toggle.focus();}
});

// Move keyboard focus to main when the skip link is used
const main=document.getElementById('main');
document.querySelector('.skip')?.addEventListener('click',e=>{
  if(!main) return;
  // Allow the hash update, then focus without scrolling again
  setTimeout(()=>main.focus({preventScroll:true}),0);
});

// Footer year
document.getElementById('year').textContent=new Date().getFullYear();

// Scroll reveal (content is visible by default if JS/observer is unavailable)
const targets=document.querySelectorAll('.section h2, .prose, .journey, .stat, .win, .tl-item, .lab-card, .otc, .photo, .contact-card');
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window && !reduce){
  targets.forEach(t=>t.classList.add('reveal'));
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:.12});
  targets.forEach(t=>io.observe(t));

  // Count-up for numeric stats
  const counters=document.querySelectorAll('.stat-num[data-count]');
  const co=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      const el=e.target, end=+el.dataset.count, pre=el.dataset.prefix||'', suf=el.dataset.suffix||'';
      const t0=performance.now(), dur=1200;
      const step=now=>{
        const p=Math.min((now-t0)/dur,1), v=Math.round(end*(1-Math.pow(1-p,3)));
        el.textContent=pre+v+suf;
        if(p<1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step); co.unobserve(el);
    });
  },{threshold:.6});
  counters.forEach(c=>co.observe(c));
}

// One-click email copy
const copyBtn=document.querySelector('[data-copy-email]');
const copyStatus=document.getElementById('copy-status');
if(copyBtn){
  let resetTimer;
  copyBtn.addEventListener('click',async()=>{
    const email=copyBtn.dataset.copyEmail;
    const label=copyBtn.querySelector('.copy-label');
    try{
      await navigator.clipboard.writeText(email);
      copyBtn.classList.add('copied');
      if(label) label.textContent='Copied!';
      if(copyStatus) copyStatus.textContent='Email address copied to clipboard.';
      clearTimeout(resetTimer);
      resetTimer=setTimeout(()=>{
        copyBtn.classList.remove('copied');
        if(label) label.textContent='Copy email';
        if(copyStatus) copyStatus.textContent='';
      },2200);
    }catch{
      window.location.href='mailto:'+email;
    }
  });
}
