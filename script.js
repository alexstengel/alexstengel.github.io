// Alex-Stengel.com · Field Notes
(function(){
  // Mobile menu
  var toggle=document.querySelector('.nav-toggle'), nav=document.getElementById('nav');
  function setMenu(open){
    nav.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.textContent=open?'Close':'Menu';
  }
  if(toggle&&nav){
    toggle.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
    nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);toggle.focus()}
    });
    document.addEventListener('click',function(e){
      if(nav.classList.contains('open')&&!nav.contains(e.target)&&!toggle.contains(e.target))setMenu(false);
    });
  }

  // Skip link: move focus into main without a second scroll
  var main=document.getElementById('main'), skip=document.querySelector('.skip');
  if(skip&&main)skip.addEventListener('click',function(){setTimeout(function(){main.focus({preventScroll:true})},0)});

  // Footer year
  var y=document.getElementById('year'); if(y)y.textContent=new Date().getFullYear();

  // Copy email
  var btn=document.querySelector('[data-copy]'), status=document.getElementById('copy-status'), timer;
  if(btn)btn.addEventListener('click',function(){
    var label=btn.querySelector('.copy-label'), email=btn.getAttribute('data-copy');
    function done(text,msg){label.textContent=text;if(status)status.textContent=msg;clearTimeout(timer);
      timer=setTimeout(function(){label.textContent='Copy email';if(status)status.textContent=''},2200)}
    if(navigator.clipboard&&window.isSecureContext){
      navigator.clipboard.writeText(email).then(function(){done('Copied','Email address copied to clipboard.')},function(){done(email,'Copy failed. The email address is '+email+'.')});
    }else{done(email,'The email address is '+email+'.')}
  });

  // Reveal on scroll (content stays visible without JS, observer, or with reduced motion)
  var items=document.querySelectorAll('.reveal');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!('IntersectionObserver' in window)){items.forEach(function(el){el.classList.add('in')});return}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:.08,rootMargin:'0px 0px -5% 0px'});
  items.forEach(function(el){io.observe(el)});
})();
