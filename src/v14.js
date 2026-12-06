(function(){
var L=function(){var l=document.documentElement.lang;return l==='ru'||l==='kk'?l:'en';};
var T={
cam:{en:'📷 View photos',ru:'📷 Смотреть фото',kk:'📷 Фотоларды көру'},
close:{en:'Close',ru:'Закрыть',kk:'Жабу'},prev:{en:'‹ Previous',ru:'‹ Назад',kk:'‹ Алдыңғы'},next:{en:'Next ›',ru:'Далее ›',kk:'Келесі ›'},
books:{en:'Bookshelf',ru:'Книжная полка',kk:'Кітап сөресі'},films:{en:'Cinema in the forest',ru:'Кинотеатр в лесу',kk:'Ормандағы кинотеатр'}};
var G={
s1:[{src:'img/school_abai.jpg',cap:{en:'Primary school years — School No. 1 named after Abai, Taldykorgan',ru:'Годы начальной школы — школа №1 имени Абая, Талдыкорган',kk:'Бастауыш сынып жылдары — Абай атындағы №1 мектеп, Талдықорған'},alt:{en:'Six primary school boys in white shirts and blue ties in a school hallway',ru:'Шестеро учеников начальной школы в белых рубашках и синих галстуках в школьном коридоре',kk:'Ақ көйлек пен көк галстук киген алты бастауыш сынып оқушысы мектеп дәлізінде'},cr:{en:'Photo provided by Nurbek Lashbayev',ru:'Фото предоставил Нурбек Лашбаев',kk:'Фотоны Нұрбек Лашбаев ұсынды'}}],
s2:[{src:'img/lyceum20.jpg',cap:{en:'Graduation of class 11 «B», Lyceum No. 20, 2024',ru:'Выпуск 11 «Б» класса, лицей №20, 2024',kk:'№20 лицейдің 11 «Б» сыныбының түлектері, 2024'},alt:{en:'Graduating class of Lyceum No. 20 posing in front of the school with a 2024 class banner',ru:'Выпускники лицея №20 у школы на фоне баннера выпуска 2024 года',kk:'№20 лицей түлектері 2024 жылғы баннердің алдында'},cr:{en:'Photo provided by Nurbek Lashbayev',ru:'Фото предоставил Нурбек Лашбаев',kk:'Фотоны Нұрбек Лашбаев ұсынды'}}],
s3:[{src:'img/kbtu_own.jpg',cap:{en:'KBTU building in the snow — my own photo',ru:'Здание КБТУ в снегопад — моё фото',kk:'Қар астындағы ҚБТУ ғимараты — өзім түсірген фото'},alt:{en:'Corner of the KBTU stone building with the flag of Kazakhstan during snowfall',ru:'Угол каменного здания КБТУ с флагом Казахстана во время снегопада',kk:'Қар жауған кездегі Қазақстан туы бар ҚБТУ ғимаратының бұрышы'},cr:{en:'Photo: Nurbek Lashbayev',ru:'Фото: Нурбек Лашбаев',kk:'Фото: Нұрбек Лашбаев'}},
{src:'img/kbtu_blume.jpg',cap:{en:'KBTU main building on Tole Bi Street, Almaty (2024)',ru:'Главное здание КБТУ на улице Толе би, Алматы (2024)',kk:'Төле би көшесіндегі ҚБТУ-дың бас ғимараты, Алматы (2024)'},alt:{en:'Front facade of the Kazakh-British Technical University with tall columns',ru:'Фасад Казахстанско-Британского технического университета с колоннами',kk:'Бағаналары бар ҚБТУ ғимаратының қасбеті'},cr:'Matti Blume · CC BY-SA 4.0 · Wikimedia Commons'},
{src:'img/kbtu_bulykin.jpg',cap:{en:'KBTU building in summer (2026)',ru:'Здание КБТУ летом (2026)',kk:'Жазғы ҚБТУ ғимараты (2026)'},alt:{en:'KBTU building behind green trees along a wide street',ru:'Здание КБТУ за зелёными деревьями у широкой улицы',kk:'Жасыл ағаштар арасындағы ҚБТУ ғимараты'},cr:'Nikolai Bulykin · CC BY-SA 4.0 · Wikimedia Commons'},
{src:'img/kbtu_tyl.jpg',cap:{en:'KBTU main building (2018)',ru:'Главное здание КБТУ (2018)',kk:'ҚБТУ-дың бас ғимараты (2018)'},alt:{en:'Columned entrance of the KBTU building under a blue sky',ru:'Вход с колоннами в здание КБТУ под голубым небом',kk:'Көк аспан астындағы ҚБТУ ғимаратының бағаналы кіреберісі'},cr:'t_y_l · CC BY-SA 2.0 · Wikimedia Commons'},
{src:'img/kbtu_spier.jpg',cap:{en:'The building on Tole Bi Street in 2007',ru:'Здание на улице Толе би в 2007 году',kk:'Төле би көшесіндегі ғимарат, 2007 жыл'},alt:{en:'Older view of the KBTU building with a trolleybus and cars on the street',ru:'Старый вид здания КБТУ с троллейбусом и машинами на улице',kk:'Көшеде троллейбус пен көліктер бар ҚБТУ ғимаратының ескі көрінісі'},cr:'Brian Harrington Spier · CC BY-SA 2.0 · Wikimedia Commons'}],
s4:[{src:'img/epam_szeged.jpg',cap:{en:'EPAM Systems office in Szeged, Hungary (illustrative photo)',ru:'Офис EPAM Systems в Сегеде, Венгрия (иллюстрация)',kk:'EPAM Systems кеңсесі, Сегед, Венгрия (иллюстрация)'},alt:{en:'Modern white EPAM Systems office building',ru:'Современное белое офисное здание EPAM Systems',kk:'EPAM Systems компаниясының заманауи ақ кеңсе ғимараты'},cr:'Aron96 · CC BY-SA 4.0 · Wikimedia Commons'}]};
function tx(v){return typeof v==='string'?v:v[L()];}
// modal
var m=document.createElement('div');m.className='v14-modal';m.hidden=true;
m.innerHTML='<div class="v14-card" role="dialog" aria-modal="true" aria-labelledby="v14-t" tabindex="-1"><button class="v14-x" type="button">×</button><img alt="Photo" id="v14-img"><h3 id="v14-t"></h3><p id="v14-c"></p><p class="cr" id="v14-cr"></p><div class="v14-nav"><button type="button" id="v14-p"></button><button type="button" id="v14-n"></button></div></div>';
document.body.appendChild(m);
var cur=null,idx=0,last=null,card=m.querySelector('.v14-card');
function render(){if(!cur)return;var g=cur.items[idx];var im=m.querySelector('#v14-img');im.src=g.src;im.alt=tx(g.alt);
m.querySelector('#v14-t').textContent=cur.title;m.querySelector('#v14-c').textContent=tx(g.cap);m.querySelector('#v14-cr').textContent=tx(g.cr);
var x=m.querySelector('.v14-x');x.setAttribute('aria-label',T.close[L()]);x.title=T.close[L()];
m.querySelector('#v14-p').textContent=T.prev[L()];m.querySelector('#v14-n').textContent=T.next[L()];
m.querySelector('.v14-nav').style.display=cur.items.length>1?'flex':'none';}
function open(items,title,from){cur={items:items,title:title};idx=0;last=from;m.hidden=false;card.style.animation='none';card.offsetWidth;card.style.animation='';render();card.focus();}
function close(){m.hidden=true;cur=null;if(last)last.focus();}
m.addEventListener('click',function(e){if(e.target===m||e.target.classList.contains('v14-x'))close();});
m.querySelector('#v14-p').onclick=function(){idx=(idx-1+cur.items.length)%cur.items.length;render();};
m.querySelector('#v14-n').onclick=function(){idx=(idx+1)%cur.items.length;render();};
document.addEventListener('keydown',function(e){if(m.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')m.querySelector('#v14-n').click();if(e.key==='ArrowLeft')m.querySelector('#v14-p').click();});
['s1','s2','s3','s4'].forEach(function(k){var st=document.querySelector('.gx-'+k);if(!st)return;
st.setAttribute('tabindex','0');st.setAttribute('role','button');
var c=document.createElement('span');c.className='v14-cam';st.querySelector('.gx-stopcard').appendChild(c);
function go(){open(G[k],st.querySelector('b').textContent,st);}
st.addEventListener('click',go);st.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});});
// flowers
var cols=['#f6a6b2','#ffd36e','#a7c7f2','#c9a7f0','#ff9f7a','#9ed9b0','#f7c6e0'];
var sk=document.querySelector('#skills .chips');
if(sk){sk.className='v14-flowers';[].forEach.call(sk.children,function(li,i){var n=5+(i%4),c=cols[i%cols.length],p='';
for(var j=0;j<n;j++)p+='<ellipse cx="32" cy="17" rx="7" ry="13" fill="'+c+'" transform="rotate('+(360/n*j)+' 32 30)"/>';
li.className='v14-flower';var name=li.textContent;li.setAttribute('tabindex','0');
li.innerHTML='<svg viewBox="0 0 64 84" aria-hidden="true"><path d="M32 40 Q30 62 32 84" stroke="#4f8a4c" stroke-width="3" fill="none"/><ellipse cx="24" cy="64" rx="8" ry="4" fill="#78ac62" transform="rotate(-30 24 64)"/><g class="pet">'+p+'<circle cx="32" cy="30" r="7" fill="#f2b33d"/></g></svg><span>'+name+'</span>';
li.addEventListener('click',function(){li.classList.toggle('bloom');});});}
// covers
var act=document.querySelector('#activities');
if(act){var B=[['book_hobbit.jpg',{en:'The Hobbit — J. R. R. Tolkien',ru:'«Хоббит» — Дж. Р. Р. Толкин',kk:'«Хоббит» — Дж. Р. Р. Толкин'}],['book_1984.jpg',{en:'1984 — George Orwell',ru:'«1984» — Джордж Оруэлл',kk:'«1984» — Джордж Оруэлл'}],['book_unknown_hitler.jpg',{en:'The Unknown Hitler (original German edition cover)',ru:'«Неизвестный Гитлер» (обложка немецкого оригинала)',kk:'«Белгісіз Гитлер» (неміс түпнұсқасының мұқабасы)'}]];
var F=[['film_avatar.jpg',{en:'Avatar (2009)',ru:'«Аватар» (2009)',kk:'«Аватар» (2009)'}],['film_interstellar.jpg',{en:'Interstellar (2014)',ru:'«Интерстеллар» (2014)',kk:'«Интерстеллар» (2014)'}],['film_spiderman.jpg',{en:'Spider-Man (2002)',ru:'«Человек-паук» (2002)',kk:'«Өрмекші адам» (2002)'}]];
function blk(cls,key,arr,pre){var d=document.createElement('div');d.className=cls;d.innerHTML='<h3 data-v14="'+key+'"></h3><div class="v14-covers">'+arr.map(function(a,i){return '<figure><img loading="lazy" src="img/'+a[0]+'" data-v14i="'+pre+i+'" alt=""><figcaption data-v14c="'+pre+i+'"></figcaption></figure>';}).join('')+'</div>';act.appendChild(d);}
blk('v14-shelf','books',B,'b');blk('v14-cinema','films',F,'f');
var cap={};B.forEach(function(a,i){cap['b'+i]=a[1];});F.forEach(function(a,i){cap['f'+i]=a[1];});}
function apply(){document.querySelectorAll('.v14-cam').forEach(function(e){e.textContent=T.cam[L()];});
document.querySelectorAll('[data-v14]').forEach(function(e){e.textContent=T[e.dataset.v14][L()];});
document.querySelectorAll('[data-v14c]').forEach(function(e){e.textContent=cap[e.dataset.v14c][L()];});
document.querySelectorAll('[data-v14i]').forEach(function(e){var k=e.dataset.v14i;e.alt=(k[0]==='b'?{en:'Book cover: ',ru:'Обложка книги: ',kk:'Кітап мұқабасы: '}:{en:'Film poster: ',ru:'Постер фильма: ',kk:'Фильм постері: '})[L()]+cap[k][L()];});
render();}
apply();new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
