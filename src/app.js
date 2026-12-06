(function(){
  var KEY='lang', D=window.I18N, reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var btn=document.getElementById('music'), ctx=null, master=null, timer=null, playing=false, muted=false, step=0;
  function cur(){return document.documentElement.lang||'en';}
  function updMusic(){var s=btn.querySelector('[data-i18n]'),k=playing?'music_off':'music_on',t=D[cur()][k];
    s.setAttribute('data-i18n',k);s.textContent=t;btn.setAttribute('aria-label',t);btn.title=t;btn.setAttribute('aria-pressed',playing);btn.classList.toggle('on',playing);}
  function setLang(l){ if(!D[l]) l='en';
    document.documentElement.lang=l; document.title=D[l].title;
    document.querySelectorAll('[data-i18n]').forEach(function(e){var k=e.getAttribute('data-i18n'); if(D[l][k]) e.textContent=D[l][k];});
    var av=document.querySelector('[data-i18n-alt]'); if(av) av.setAttribute('aria-label',D[l].avatar_alt);
    document.querySelectorAll('[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===l);});
    try{localStorage.setItem(KEY,l);}catch(e){} updMusic();
  }
  document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.lang);});});
  var mb=document.querySelector('[data-testid=menu]'), nav=document.getElementById('nav');
  mb.addEventListener('click',function(){var o=nav.classList.toggle('open'); mb.setAttribute('aria-expanded',o);});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded',false);}});
  // reveal + active nav
  var links=[].slice.call(nav.querySelectorAll('a'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('shown');io.unobserve(x.target);}});},{threshold:.08});
    document.querySelectorAll('.reveal').forEach(function(e){io.observe(e);});
    var so=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+x.target.id);});}});},{rootMargin:'-45% 0px -50% 0px'});
    links.forEach(function(a){var t=document.querySelector(a.getAttribute('href'));if(t)so.observe(t);});
  } else document.querySelectorAll('.reveal').forEach(function(e){e.classList.add('shown');});
  // parallax
  var layers=[].slice.call(document.querySelectorAll('[data-depth]')), mx=0, my=0;
  function para(){var y=window.scrollY;layers.forEach(function(l){var d=+l.dataset.depth;l.style.transform='translate('+(mx*d*40)+'px,'+(y*d*0.6+my*d*20)+'px)';});}
  if(!reduce){window.addEventListener('scroll',para,{passive:true});window.addEventListener('mousemove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;para();},{passive:true});}
  // particles: dandelion seeds / fireflies
  var cv=document.getElementById('fx'), g=cv.getContext&&cv.getContext('2d'), P=[];
  function rs(){cv.width=innerWidth;cv.height=innerHeight;}
  if(g&&!reduce){rs();addEventListener('resize',rs);
    for(var i=0;i<(innerWidth<600?18:36);i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:1+Math.random()*2.2,vx:.15+Math.random()*.4,vy:-.1-Math.random()*.25,p:Math.random()*6});
    (function loop(){g.clearRect(0,0,cv.width,cv.height);var night=scrollY/(document.body.scrollHeight-innerHeight||1);
      P.forEach(function(o){o.x+=o.vx;o.y+=o.vy+Math.sin(o.p+=.02)*.3;if(o.x>cv.width+10)o.x=-10;if(o.y<-10)o.y=cv.height+10;
        g.beginPath();g.arc(o.x,o.y,o.r,0,7);g.fillStyle=night>.7?'rgba(255,230,140,'+(.5+.5*Math.sin(o.p*3))+')':'rgba(255,255,255,.75)';g.shadowBlur=night>.7?10:4;g.shadowColor='#fff3b0';g.fill();});
      requestAnimationFrame(loop);})();}
  // Original calm ambient music generated with the Web Audio API (no audio files)
  var chords=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]];
  function hz(m){return 440*Math.pow(2,(m-69)/12);}
  function note(m,t,dur,vol,type){var o=ctx.createOscillator(),gn=ctx.createGain();o.type=type;o.frequency.value=hz(m);
    gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(vol,t+.08);gn.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(gn);gn.connect(master);o.start(t);o.stop(t+dur+.1);}
  function bar(){var t=ctx.currentTime+.05,c=chords[step%4];c.forEach(function(m){note(m-12,t,3.8,.05,'sine');});
    for(var i=0;i<4;i++)note(c[(i*2+step)%4]+12,t+i*.5+(i%2)*.25,1.6,.07,'triangle');step++;}
  function init(){if(ctx)return;var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();master=ctx.createGain();master.gain.value=0;
    var d=ctx.createDelay();d.delayTime.value=.35;var fb=ctx.createGain();fb.gain.value=.3;master.connect(d);d.connect(fb);fb.connect(d);d.connect(ctx.destination);master.connect(ctx.destination);}
  function start(){if(muted||playing)return;init();if(!ctx)return;ctx.resume().then(function(){if(ctx.state!=='running'||playing||muted)return;
      playing=true;master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setValueAtTime(master.gain.value,ctx.currentTime);master.gain.linearRampToValueAtTime(.6,ctx.currentTime+4);
      bar();timer=setInterval(bar,4000);updMusic();}).catch(function(){});}
  function stop(){if(!playing)return;playing=false;clearInterval(timer);master.gain.linearRampToValueAtTime(0,ctx.currentTime+.5);setTimeout(function(){if(!playing)ctx.suspend();},600);updMusic();}
  btn.addEventListener('click',function(e){e.stopPropagation();if(playing){muted=true;stop();}else{muted=false;start();}});
  var evs=['pointerdown','keydown','touchstart','wheel','scroll'];
  function first(e){if(e&&e.target&&btn.contains(e.target))return;start();if(playing||muted)evs.forEach(function(n){removeEventListener(n,first,true);});}
  evs.forEach(function(n){addEventListener(n,first,{capture:true,passive:true});});
  var saved=null; try{saved=localStorage.getItem(KEY);}catch(e){}
  setLang(saved||'en');
  start(); // try autoplay on load (browsers may block until first interaction)
})();
