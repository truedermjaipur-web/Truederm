/* Truederm Jaipur — shared site script */
(function(){
  var h=document.querySelector('.hdr');
  if(h){var t=false;addEventListener('scroll',function(){if(t)return;t=true;requestAnimationFrame(function(){h.classList.toggle('sc',scrollY>10);t=false;});},{passive:true});}
  var p=document.getElementById('mpanel');
  document.querySelectorAll('[data-open-menu]').forEach(function(b){b.addEventListener('click',function(){p.classList.add('open');document.body.style.overflow='hidden';});});
  document.querySelectorAll('[data-close-menu]').forEach(function(b){b.addEventListener('click',function(){p.classList.remove('open');document.body.style.overflow='';});});
  if(p)p.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){p.classList.remove('open');document.body.style.overflow='';});});
  /* mark current page in nav */
  var path=location.pathname.replace(/\/index\.html$/,'/');
  document.querySelectorAll('.mnav a[href]').forEach(function(a){var u=a.getAttribute('href');if(u===path||(path==='/'&&u==='/')){a.classList.add('on');}});
  /* reveal on scroll */
  if('IntersectionObserver' in window){
    var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    document.querySelectorAll('.rv').forEach(function(el){o.observe(el);});
  }else{document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in');});}
  /* horizontal carousels with arrow buttons */
  document.querySelectorAll('[data-scroll]').forEach(function(b){
    b.addEventListener('click',function(){var t=document.getElementById(b.getAttribute('data-scroll'));if(!t)return;var d=b.getAttribute('data-dir')==='prev'?-1:1;t.scrollBy({left:d*Math.max(280,t.clientWidth*.8),behavior:'smooth'});});
  });
  /* lazy map iframes */
  var maps=document.querySelectorAll('iframe[data-src]');
  if(maps.length&&'IntersectionObserver' in window){
    var mo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.src=e.target.getAttribute('data-src');mo.unobserve(e.target);}});},{rootMargin:'300px'});
    maps.forEach(function(m){mo.observe(m);});
  }else maps.forEach(function(m){m.src=m.getAttribute('data-src');});
})();
