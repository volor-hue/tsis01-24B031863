(function(){
  var root=document.documentElement; root.classList.add('gx-js');
  function lang(){return root.getAttribute('lang')||(window.localStorage&&localStorage.getItem('lang'))||'en';}
  function apply(){
    var D=window.I18N; if(!D)return; var l=lang(); if(!D[l])l='en';
    document.querySelectorAll('.gx-wrap [data-i18n]').forEach(function(e){var v=D[l][e.getAttribute('data-i18n')]; if(v) e.textContent=v;});
    document.querySelectorAll('.gx-wrap [data-i18n-alt]').forEach(function(e){var v=D[l][e.getAttribute('data-i18n-alt')]; if(v) e.setAttribute('alt',v);});
    document.querySelectorAll('.gx-wrap [data-i18n-aria]').forEach(function(e){var v=D[l][e.getAttribute('data-i18n-aria')]; if(v) e.setAttribute('aria-label',v);});
  }
  function init(){
    apply();
    new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:['lang']});
    document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[id^="lang-"],[data-lang],.lang button'))setTimeout(apply,60);});
    var items=document.querySelectorAll('.gx-polaroid,.gx-track,.gx-book,.gx-stop,.gx-player');
    items.forEach(function(e,i){e.classList.add('gx-rv');e.style.transitionDelay=((i%4)*90)+'ms';});
    if(!('IntersectionObserver' in window)){items.forEach(function(e){e.classList.add('gx-in');});return;}
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('gx-in');io.unobserve(x.target);}});},{threshold:.15});
    items.forEach(function(e){io.observe(e);});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
