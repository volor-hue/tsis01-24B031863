(function(){
  var KEY='lang', D=window.I18N;
  function setLang(l){ if(!D[l]) l='en';
    document.documentElement.lang=l; document.title=D[l].title;
    document.querySelectorAll('[data-i18n]').forEach(function(e){var k=e.getAttribute('data-i18n'); if(D[l][k]) e.textContent=D[l][k];});
    var av=document.querySelector('[data-i18n-alt]'); if(av) av.setAttribute('aria-label',D[l].avatar_alt);
    document.querySelectorAll('[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===l);});
    try{localStorage.setItem(KEY,l);}catch(e){} updMusic(l);
  }
  var cur=function(){return document.documentElement.lang||'en';};
  document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.lang);});});
  var mb=document.querySelector('[data-testid=menu]'), nav=document.getElementById('nav');
  mb.addEventListener('click',function(){var o=nav.classList.toggle('open'); mb.setAttribute('aria-expanded',o);});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded',false);}});
  var io='IntersectionObserver' in window ? new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('shown');io.unobserve(x.target);}});},{threshold:.1}) : null;
  document.querySelectorAll('.reveal').forEach(function(e){io?io.observe(e):e.classList.add('shown');});
  // Original calm ambient music generated with the Web Audio API (no audio files)
  var ctx=null, playing=false, timer=null, master=null, btn=document.getElementById('music');
  var chords=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]], step=0;
  function hz(m){return 440*Math.pow(2,(m-69)/12);}
  function note(m,t,dur,vol,type){var o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=hz(m);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.08);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.1);}
  function bar(){var t=ctx.currentTime+.05,c=chords[step%4];
    c.forEach(function(m){note(m-12,t,3.8,.05,'sine');});
    for(var i=0;i<4;i++){note(c[(i*2+step)%4]+12,t+i*.5+(i%2)*.25,1.6,.07,'triangle');}
    step++;}
  function updMusic(l){if(!btn)return;var s=btn.querySelector('[data-i18n]');var k=playing?'music_off':'music_on';s.setAttribute('data-i18n',k);s.textContent=D[l||cur()][k];btn.setAttribute('aria-pressed',playing);}
  btn.addEventListener('click',function(){
    if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=.6;
      var d=ctx.createDelay();d.delayTime.value=.35;var fb=ctx.createGain();fb.gain.value=.3;master.connect(d);d.connect(fb);fb.connect(d);d.connect(ctx.destination);master.connect(ctx.destination);}
    if(playing){clearInterval(timer);playing=false;ctx.suspend();}
    else{ctx.resume();bar();timer=setInterval(bar,4000);playing=true;}
    updMusic();});
  var saved=null; try{saved=localStorage.getItem(KEY);}catch(e){}
  setLang(saved||'en');
})();
