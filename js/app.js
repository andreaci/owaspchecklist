(function(){
function E(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var main=document.getElementById('main');
var UI={cur:{},en:{}};
var LANGS={en:'data.json',it:'data.it.json'},LK='owasp-scg-lang',LANG='en';
(function(){var l=null;try{l=new URLSearchParams(location.search).get('lang');if(LANGS[l])localStorage.setItem(LK,l);else l=localStorage.getItem(LK)}catch(e){}if(!LANGS[l])l=/^it/i.test(navigator.language||'')?'it':'en';LANG=l})();
document.documentElement.lang=LANG;
function T(k){var s=UI.cur[k];if(s==null)s=UI.en[k];if(s==null)return k;for(var i=1;i<arguments.length;i++)s=s.split('{'+(i-1)+'}').join(arguments[i]);return s}
function applyStatic(){
[].forEach.call(document.querySelectorAll('[data-i]'),function(e){e.textContent=T(e.dataset.i)});
[].forEach.call(document.querySelectorAll('[data-ip]'),function(e){e.placeholder=T(e.dataset.ip)});
[].forEach.call(document.querySelectorAll('[data-it]'),function(e){e.title=T(e.dataset.it)});
[].forEach.call(document.querySelectorAll('[data-ia]'),function(e){e.setAttribute('aria-label',T(e.dataset.ia))});
[].forEach.call(document.querySelectorAll('#langsw button'),function(b){b.classList.toggle('on',b.dataset.l===LANG)});
}
function curKey(){var ps=[].filter.call(main.querySelectorAll('.slide,.pg'),function(p){return !p.hidden}),c=null,lim=innerHeight*.45;ps.forEach(function(p){if(p.getBoundingClientRect().top<=lim)c=p});if(!c)return '';var k=c.querySelector('.cat[id]');return (k||c).id}
document.getElementById('langsw').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.dataset.l===LANG)return;try{localStorage.setItem(LK,b.dataset.l)}catch(x){}var key=curKey();var tg=location.pathname+(key?'#'+key:'');if(location.search)location.replace(tg);else{location.replace(tg);location.reload()}});
function getJSON(u){return fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(u+': HTTP '+r.status);return r.json()})}
Promise.all([getJSON('i18n/'+LANG+'.json'),LANG==='en'?null:getJSON('i18n/en.json'),getJSON(LANGS[LANG])]).then(function(r){
 UI.cur=r[0];UI.en=r[1]||r[0];applyStatic();build(r[2])
}).catch(function(err){
 main.innerHTML='<div class="doc"><h2>'+E(UI.en.loadErr?T('loadErr',LANGS[LANG]):'Could not load the page data')+'</h2><p>'+(UI.en.loadBody?T('loadBody',LANGS[LANG]):'This page builds itself from JSON files (<code>'+LANGS[LANG]+'</code>, <code>i18n/*.json</code>) in the same folder. Serve the folder over http(s), e.g. <code>python -m http.server</code>.')+'</p><p>'+E(err.message)+'</p></div>'});

function intro(q){
  if(location.hash)return;
  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,ws=q.text.split(' '),em=q.emphasis.split(' '),first=-1;
  for(var i=0;i<ws.length;i++){if(ws[i].replace(/[^\w]/g,'')===em[0]&&first<0)first=i}
  var o=document.createElement('div');o.id='intro';o.setAttribute('role','dialog');o.setAttribute('aria-label',T('quoteAria'));
  var step=.07,t=0,words=ws.map(function(w,i){var c='w'+(i>=first&&first>=0&&i<first+em.length?' em':'');return '<span class="'+c+'" style="animation-delay:'+(.5+i*step).toFixed(2)+'s">'+E(w)+'</span>'}).join(' ');
  var tEnd=.5+ws.length*step,hold=rm?2.5:tEnd+3.6;
  o.innerHTML='<div class="qmark" aria-hidden="true">&ldquo;</div><blockquote class="q"><p>'+words+'</p>'
   +'<footer class="sig" style="animation-delay:'+(tEnd+.4).toFixed(2)+'s"><svg viewBox="0 0 260 16" aria-hidden="true"><path d="M2 10 C 40 2, 70 16, 110 8 S 190 4, 258 9" pathLength="1"/></svg><span class="sn">'+E(q.author)+'</span><span class="ss">'+E(q.source)+'</span></footer></blockquote>'
   +'<button id="skip">'+E(T('skip'))+'</button><i class="pbar" style="animation-duration:'+hold.toFixed(1)+'s"></i>';
  document.body.appendChild(o);document.body.classList.add('introing');
  var done=false;function close(){if(done)return;done=true;o.classList.add('out');document.body.classList.remove('introing');removeEventListener('keydown',key);setTimeout(function(){o.remove()},1200)}
  function key(e){if(e.key==='Escape'||e.key==='Enter'||e.key===' ')close()}
  o.addEventListener('click',close);addEventListener('keydown',key);setTimeout(close,hold*1000);
}
var D0=null;
function preSlide(D){var p=D.pre,q=D.meta,h=p.hue||340;
 var tri=p.triad.map(function(c){return '<article class="tri" style="--h:'+c.hue+'"><div class="tri-h"><span class="tile">'+c.icon+'</span><div><h4>'+c.title+'</h4><p class="tag2">'+c.tagline+'</p></div></div><p>'+c.definition+'</p><h5>'+E(T('examples'))+'</h5><ul class="exs">'+c.examples.map(function(x,j){return '<li'+(j?'':' class="on"')+'>'+x+'</li>'}).join('')+'</ul><div class="exdots" aria-hidden="true">'+c.examples.map(function(x,j){return '<i'+(j?'':' class="on"')+'></i>'}).join('')+'</div><div class="breaks"><b>'+E(T('whenBreaks'))+'</b> '+c.breaks+'</div></article>'}).join('');
 return '<section class="slide fit pre" id="'+p.id+'" data-h="'+h+'" data-title="'+E(p.nav)+'"><div class="strip"><span>'+E(q.kicker)+' \u00B7 '+E(q.title)+' \u00B7 '+E(q.subtitle)+'</span><span class="lvl">'+E(T('prePill'))+'</span></div>'
  +'<section class="cat intro-cat" style="--h:'+h+'"><aside class="hero-card"><div class="in"><div class="tile">'+p.icon+'</div><p class="cn">'+E(T('prePill'))+'</p><h3>'+p.title+'</h3><div class="cia" aria-hidden="true">'+p.triad.map(function(c){return '<span>'+c.letter+'</span>'}).join('')+'</div><button id="pre-go" class="cta">'+E(T('continue'))+' <span aria-hidden="true">&darr;</span></button></div></aside>'
  +'<div class="ibody"><div class="itext">'+p.lead+'</div><h3 class="trih">'+p.triadTitle+'</h3><div class="itext">'+p.triadIntro+'</div><div class="tris">'+tri+'</div><div class="itext trifoot">'+p.outro+'</div></div></section></section>'}
function build(D){D0=D;
  if(D.meta.quote)intro(D.meta.quote);
  document.title=D.meta.pageTitle;document.getElementById('brand').textContent=D.meta.title;
  var cats=D.checklist.categories,total=0,nav='',h='';
  var gl=null;D.appendices.forEach(function(a){if(a.kind==='glossary')gl=a});
  var N=cats.length,AH={'appendix-a':160,'appendix-b':280,'appendix-c':20};

  nav+='<ul>'+(D.pre?'<li><a href="#'+D.pre.id+'"><b>0</b>'+E(D.pre.nav)+'</a></li>':'')+'<li><a href="#'+D.intro.id+'"><b>1</b>'+E(D.intro.title)+'</a></li><li><a href="#'+D.checklist.id+'"><b>2</b>'+E(T('navChecklist'))+'</a></li><li><ul class="sub">';
  cats.forEach(function(c,i){
    total+=c.items.length;var n=i+1,hue=(n*47+200)%360;
    nav+='<li><a href="#'+c.id+'"><b>2.'+n+'</b>'+c.title+'</a></li>';
    h+='<section class="slide fit cs"'+(i===0?' id="'+D.checklist.id+'"':'')+' data-h="'+hue+'" data-title="'+E(c.title)+'"><div class="strip"><span>'+D.checklist.title+'</span><span class="lvl">'+T('level',n)+' <small>/ '+N+'</small></span></div>'
      +'<section class="cat" id="'+c.id+'" data-cat style="--h:'+hue+'"><aside class="hero-card"><div class="in"><div class="tile">'+c.icon+'</div><p class="cn">'+T('section','2.'+n)+'</p><h3>'+c.title+'</h3>'
      +'<div class="ring"><svg viewBox="0 0 80 80"><circle class="bg" cx="40" cy="40" r="34"/><circle class="fg" cx="40" cy="40" r="34"/></svg><b class="prog">0/'+c.items.length+'</b></div>'
      +'<div class="stars" aria-hidden="true"><i>&#9733;</i><i>&#9733;</i><i>&#9733;</i></div><p class="rank">Not started</p><p class="xp">+0 XP</p></div></aside><ul class="checks">'
      +c.items.map(function(x,j){return '<li><label><input type="checkbox" data-k="'+c.id+'-'+j+'"><span>'+x+'</span></label></li>'}).join('')+'</ul></section></section>';
  });
  var qt=D.meta.quote||{text:'',emphasis:'',author:'',source:''},FTR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3"/></svg>';
  var qh=E(qt.text).replace(E(qt.emphasis),function(m){return '<span class="em">'+m+'</span>'});
  var rows=cats.map(function(c,i){return '<button class="frow" style="--h:'+((i+1)*47+200)%360+'" title="'+E(T('goLevel',i+1))+'"><span class="fi">'+c.icon+'</span><span class="fn">'+c.title+'</span><span class="fb"><i></i></span><span class="fc">0/'+c.items.length+'</span><span class="fst" aria-hidden="true"><i>&#9733;</i><i>&#9733;</i><i>&#9733;</i></span></button>'}).join('');
  var statsHTML='<div class="fstats"><div class="fs"><b data-s="checks">0</b><span>'+T('sChecks')+'</span></div><div class="fs"><b data-s="sections">0</b><span>'+T('sSections')+'</span></div><div class="fs"><b data-s="xp">0</b><span>'+T('sXp')+'</span></div><div class="fs"><b data-s="lv">1</b><span>'+T('sLevel')+'</span></div><div class="fs"><b data-s="ach">0</b><span>'+T('sAch')+'</span></div></div>';
  var FLAG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>';
  var introHTML='<section class="slide fit" id="'+D.intro.id+'" data-h="215" data-title="'+E(D.intro.title)+'"><div class="strip"><span>'+E(D.meta.kicker)+' \u00B7 '+E(D.meta.title)+' \u00B7 '+E(D.meta.subtitle)+'</span><span class="lvl">'+T('start')+'</span></div>'
   +'<section class="cat intro-cat" style="--h:215"><aside class="hero-card"><div class="in"><div class="tile">'+FLAG+'</div><p class="cn">'+T('startHere')+'</p><h3>'+D.intro.title+'</h3>'
   +'<div class="ring"><svg viewBox="0 0 80 80"><circle class="bg" cx="40" cy="40" r="34"/><circle class="fg" cx="40" cy="40" r="34"/></svg><b class="prog">0/'+total+'</b></div>'
   +'<div class="stars" aria-hidden="true"><i>&#9733;</i><i>&#9733;</i><i>&#9733;</i></div><p class="rank">Ready to start</p><p class="xp">+0 XP</p><button id="start" class="cta">'+T('begin')+' <span aria-hidden="true">&darr;</span></button></div></aside>'
   +'<div class="ibody"><div class="itext">'+D.intro.html+'</div><div class="fsec isum"><div><h3>'+T('secBySec')+'</h3><p>'+T('progressHint')+'</p></div>'+statsHTML+'<div class="frows">'+rows+'</div></div></div></section></section>';
  h=introHTML+h;
  if(D.pre)h=preSlide(D)+h;
  h+='<section class="slide fit fin" id="final" data-h="45" data-title="'+E(T('final'))+'"><div class="strip"><span>'+D.checklist.title+'</span><span class="lvl">'+T('final')+'</span></div>'
   +'<section class="doc scrollcard finbox"><div class="fcol left"><div class="fhead"><div class="trophy">'+FTR+'</div><div><h2 id="fin-h">'+T('finalStep')+'</h2><p id="fin-s"></p></div></div>'
   +'<blockquote class="fq"><p>'+qh+'</p><footer class="fsig"><span class="sn">'+E(qt.author)+'</span><span class="ss">'+E(qt.source)+'</span></footer></blockquote>'
   +statsHTML
   +'<div class="startrow"><button id="fin-back" class="cta alt" hidden>'+T('backUnfinished')+'</button><button id="fin-go" class="cta">'+T('continueApp')+' <span aria-hidden="true">&darr;</span></button></div></div>'
   +'<div class="fcol right fsec"><div><h3>'+T('secBySec')+'</h3><p>'+T('clickHint')+'</p></div><div class="frows">'+rows+'</div></div></section></section>';
  nav+='</ul></li><li><a href="#final"><b>&#9733;</b>'+E(T('final'))+'</a></li></ul><p class="grp">'+E(T('navApp'))+'</p><ul>';
  D.appendices.forEach(function(a){
    nav+='<li><a href="#'+a.id+'"><b>'+a.letter+'</b>'+E(a.nav)+'</a></li>';
    h+='<section id="'+a.id+'" class="doc pg" data-h="'+(AH[a.id]||215)+'" data-title="'+E(a.nav)+'"><h2><span class="num">'+a.letter+'</span> '+a.title.replace(/^(?:Appendix|Appendice) [A-Z]:\s*/,'')+'</h2>';
    if(a.kind==='glossary'){var seen={},az='';a.terms.forEach(function(t){var L=t.name.charAt(0).toUpperCase();if(!seen[L]){seen[L]=1;az+='<a href="#g-'+t.slug+'">'+L+'</a>'}});
h+='<nav class="az" aria-label="'+E(T('azAria'))+'">'+az+'</nav><div class="terms">'+a.terms.map(function(t){return '<article class="term'+(t.extended?' ext':'')+'" id="g-'+t.slug+'" data-term><h4>'+t.name+'</h4>'+(t.extended?'<span class="tag">'+E(T('extended'))+'</span>':'')+t.html+'</article>'}).join('')+'</div>'}
    else h+=a.html;
    h+='</section>';
  });
  nav+='</ul>';
  document.getElementById('nav').innerHTML=nav;
  main.innerHTML=h+'<p id="none" hidden>'+E(T('none'))+'</p>';
  main.querySelectorAll('a[href^="http"]').forEach(function(a){a.target='_blank';a.rel='noopener noreferrer'});
  // glossary terms -> hover words
  var TM=[];if(gl)gl.terms.forEach(function(t){if(t.match.length)TM.push({slug:t.slug,re:new RegExp('(?<![\\w-])(?:'+t.match.join('|')+')(?![\\w-])','i')})});
  main.querySelectorAll('.checks label>span').forEach(function(el){linkTerms(el,TM)});
  document.getElementById('cnt').textContent='0 / '+total;
  init();
}
function linkTerms(el,T){
  var used={},w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[],n;
  while(n=w.nextNode())if(!n.parentNode.closest('a'))ns.push(n);
  ns.forEach(function(t){for(;;){var best=null;
    T.forEach(function(x){if(used[x.slug])return;var m=x.re.exec(t.nodeValue);if(m&&(!best||m.index<best.m.index||(m.index===best.m.index&&m[0].length>best.m[0].length)))best={x:x,m:m}});
    if(!best)break;used[best.x.slug]=1;
    var mid=t.splitText(best.m.index),after=mid.splitText(best.m[0].length),sp=document.createElement('span');
    sp.className='gl';sp.dataset.g=best.x.slug;sp.tabIndex=0;mid.parentNode.replaceChild(sp,mid);sp.appendChild(mid);t=after}})
}

function init(){
var K='owasp-scg-checks',st={};try{st=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
var boxes=[].slice.call(document.querySelectorAll('.checks input'));
function save(){try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}}
var XP=10,PER=200,ranks=[T('rank0'),T('rank1'),T('rank2'),T('rank3'),T('rank4')];
var hudUpdate=function(){},lastLv=0,stats={t:0,cleared:0},A={};try{A=JSON.parse(localStorage.getItem('owasp-scg-ach')||'{}')}catch(e){}
function burst(c){var h=c.querySelector('.hero-card'),e=['⭐','✨','🎉','🛡️','🔥'];
for(var i=0;i<18;i++){var s=document.createElement('span');s.className='burst';s.textContent=e[i%5];var a=Math.random()*6.28,r=60+Math.random()*80;
s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+'px');s.style.setProperty('--r',(Math.random()*360)+'deg');h.appendChild(s);setTimeout(function(n){n.remove()},1000,s)}}
function upd(fromUser,changed){var t=0,cleared=0;document.querySelectorAll('[data-cat]').forEach(function(c){var b=c.querySelectorAll('input'),d=0;b.forEach(function(x){if(x.checked)d++});t+=d;
var f=d/b.length,was=c.classList.contains('done'),k=d==b.length?4:f>=2/3?3:f>=1/3?2:d?1:0;
c.querySelector('.prog').textContent=d+'/'+b.length;c.querySelector('.fg').style.strokeDashoffset=213.6*(1-f);
c.querySelectorAll('.stars i').forEach(function(s,i){s.classList.toggle('on',f>=(i+1)/3-1e-9)});
c.querySelector('.rank').textContent=ranks[k];c.querySelector('.xp').textContent='+'+(d*XP)+' XP';c.classList.toggle('done',k==4);if(k==4)cleared++;c.__f=f;
if(fromUser&&k==4&&!was&&changed===c){if(!matchMedia('(prefers-reduced-motion:reduce)').matches)burst(c);levelCleared(c)}});
var xp=t*XP,lv=Math.floor(xp/PER)+1;
document.getElementById('lv').textContent=T('lv',lv);document.getElementById('xp').textContent=xp+' XP';
document.querySelector('.lvbar i').style.width=(100*(xp%PER)/PER)+'%';document.getElementById('cnt').textContent=t+' / '+boxes.length;stats={t:t,cleared:cleared};if(fromUser)achieve(t,cleared,lv,false);lastLv=lv;hudUpdate()}
boxes.forEach(function(b){b.checked=!!st[b.dataset.k];b.addEventListener('change',function(){if(b.checked)st[b.dataset.k]=1;else delete st[b.dataset.k];save();upd(true,b.closest('[data-cat]'))})});
document.getElementById('reset').onclick=function(){if(confirm(T('clearConfirm'))){st={};save();boxes.forEach(function(b){b.checked=false});upd()}};
upd();
var nav=document.getElementById('nav'),mb=document.getElementById('menu'),PK='owasp-scg-nav',mob=matchMedia('(max-width:900px)');
function navState(){return mob.matches?nav.classList.contains('open'):document.body.classList.contains('navopen')}
function sync(){mb.setAttribute('aria-expanded',navState())}
try{if(localStorage.getItem(PK)==='1')document.body.classList.add('navopen')}catch(e){}
mb.onclick=function(){if(mob.matches)nav.classList.toggle('open');else{var o=document.body.classList.toggle('navopen');try{localStorage.setItem(PK,o?'1':'0')}catch(e){}}sync()};
mob.addEventListener('change',sync);sync();
nav.addEventListener('click',function(e){if(e.target.closest('a'))nav.classList.remove('open')});
var q=document.getElementById('q'),items=[].slice.call(document.querySelectorAll('.checks li,.term'));
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
q.addEventListener('input',function(){var v=q.value.trim().toLowerCase(),any=false;
document.querySelectorAll('mark').forEach(function(m){m.replaceWith(document.createTextNode(m.textContent))});
document.body.normalize();
items.forEach(function(el){var m=!v||el.textContent.toLowerCase().indexOf(v)>-1;el.hidden=!m;if(m)any=true});
document.querySelectorAll('[data-cat]').forEach(function(c){var hd=!!v&&!c.querySelector('li:not([hidden])');c.hidden=hd;c.closest('.slide').hidden=hd});hudUpdate();
document.getElementById('none').hidden=!v||any;
if(v){var re=new RegExp(esc(v),'gi');document.querySelectorAll('.checks li:not([hidden]) label>span,.term:not([hidden])').forEach(function(el){
var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[],n;while(n=w.nextNode())ns.push(n);
ns.forEach(function(t){var s=t.nodeValue,i=0,m,f=document.createDocumentFragment();re.lastIndex=0;
while(m=re.exec(s)){f.appendChild(document.createTextNode(s.slice(i,m.index)));var k=document.createElement('mark');k.textContent=m[0];f.appendChild(k);i=m.index+m[0].length}
if(i){f.appendChild(document.createTextNode(s.slice(i)));t.replaceWith(f)}})})}});
var tip=document.createElement('div');tip.id='tip';tip.hidden=true;document.body.appendChild(tip);var cur=null,ht;
function hideTip(){tip.hidden=true;cur=null}
function showTip(el){var c=document.getElementById('g-'+el.dataset.g);if(!c)return;cur=el;tip.innerHTML=c.innerHTML+'<a class="more" href="#g-'+el.dataset.g+'">'+E(T('openGloss'))+'</a>';tip.hidden=false;
var r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight,x=Math.max(8,Math.min(r.left,innerWidth-w-8)),y=r.bottom+4;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-4);tip.style.left=x+'px';tip.style.top=y+'px'}
document.addEventListener('mouseover',function(e){clearTimeout(ht);var g=e.target.closest&&e.target.closest('.gl');if(g)showTip(g);else if(!e.target.closest('#tip')&&!tip.hidden)ht=setTimeout(hideTip,250)});
document.addEventListener('focusin',function(e){var g=e.target.closest&&e.target.closest('.gl');if(g)showTip(g)});
document.addEventListener('focusout',function(e){if(e.target.closest&&e.target.closest('.gl'))hideTip()});
document.addEventListener('click',function(e){var g=e.target.closest&&e.target.closest('.gl');if(g){e.preventDefault();cur===g?hideTip():showTip(g)}else if(e.target.closest('#tip a'))hideTip();else if(!e.target.closest('#tip'))hideTip()});
addEventListener('scroll',hideTip,{passive:true});document.addEventListener('keydown',function(e){if(e.key==='Escape')hideTip()});
var TROPHY='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3"/></svg>';
var toasts=document.createElement('div');toasts.id='toasts';document.body.appendChild(toasts);
function toast(title,sub,btn,cb){var t=document.createElement('div');t.className='toast';t.innerHTML=TROPHY+'<div><b>'+E(title)+'</b><small>'+E(sub)+'</small></div>'+(btn?'<button>'+E(btn)+'</button>':'');
 var to=setTimeout(kill,btn?7500:4500);function kill(){clearTimeout(to);t.classList.add('out');setTimeout(function(){t.remove()},350)}
 var x=t.querySelector('button');if(x)x.onclick=function(){cb();kill()};toasts.appendChild(t)}
function confetti(n){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;var e=['\u2B50','\u2728','\uD83C\uDF89','\uD83D\uDEE1\uFE0F','\uD83D\uDD25','\uD83C\uDFC6'];
 for(var i=0;i<n;i++){var s=document.createElement('span');s.className='conf';s.textContent=e[i%e.length];s.style.left=(Math.random()*100)+'vw';s.style.setProperty('--dx',(Math.random()*240-120)+'px');s.style.setProperty('--r',(Math.random()*720-360)+'deg');s.style.animationDelay=(Math.random()*.8)+'s';document.body.appendChild(s);setTimeout(function(x){x.remove()},3600,s)}}
var pages=[].slice.call(main.querySelectorAll('.slide,.pg')),cs=[].slice.call(main.querySelectorAll('.cs')),fin=main.querySelector('.fin'),finShown=false,started=false,seenP=false,preEl=main.querySelector('.slide.pre'),introEl=document.getElementById(D0.intro.id);
function vis(){return pages.filter(function(p){return !p.hidden})}
function curIdx(){var vp=vis(),c=0,lim=innerHeight*.45;vp.forEach(function(p,i){if(p.getBoundingClientRect().top<=lim)c=i});return c}
function go(d){var vp=vis(),i=Math.max(0,Math.min(vp.length-1,curIdx()+d));vp[i].scrollIntoView({behavior:'smooth',block:'start'})}
function goTo(p){p.scrollIntoView({behavior:'smooth',block:'start'})}
function levelCleared(c){var sl=c.closest('.slide'),vp=vis(),nx=vp[vp.indexOf(sl)+1],xp=c.querySelectorAll('input').length*XP;
 toast(T('lvlCleared'),c.querySelector('h3').textContent+' \u00B7 +'+xp+' XP',nx?T('nextLevel'):null,function(){goTo(nx)});confetti(26)}
function A4(id,c,arg){var x=(UI.cur.ach&&UI.cur.ach[id])||UI.en.ach[id];return [id,x[0],x[1].split('{0}').join(arg),c]}
function achieve(t,cleared,lv,silent){var half=Math.ceil(boxes.length/2),L=[A4('first',t>=1),A4('ten',t>=10),A4('half',t>=half,half),A4('one',cleared>=1),A4('seven',cleared>=7),A4('all',cleared>=cs.length)],changed=false;
 L.forEach(function(a){if(a[3]&&!A[a[0]]){A[a[0]]=1;changed=true;if(!silent){toast(T('achievement',a[1]),a[2]);if(a[0]==='all')confetti(70)}}});
 if(!silent&&lastLv&&lv>lastLv)toast(T('levelUp'),T('reached',lv));
 if(changed)try{localStorage.setItem('owasp-scg-ach',JSON.stringify(A))}catch(e){}}
function finUpdate(cur){var done=stats.cleared>=cs.length,al=Object.keys(A).length;
 fin.classList.toggle('complete',done);
 document.getElementById('fin-h').textContent=done?T('quest'):T('finalStep');
 document.getElementById('fin-s').textContent=done?T('finDone'):T('finPart',stats.cleared,cs.length);
 function setS(k,v){main.querySelectorAll('[data-s="'+k+'"]').forEach(function(e){e.textContent=v})}setS('checks',stats.t+' / '+boxes.length);setS('sections',stats.cleared+' / '+cs.length);
 setS('xp',stats.t*XP);setS('lv',Math.floor(stats.t*XP/PER)+1);setS('ach',al+' / 6');
 var ih=main.querySelector('#introduction .hero-card'),fr=boxes.length?stats.t/boxes.length:0,rk=done?4:fr>=2/3?3:fr>=1/3?2:stats.t?1:0;
 ih.querySelector('.fg').style.strokeDashoffset=213.6*(1-fr);ih.querySelector('.prog').textContent=stats.t+'/'+boxes.length;ih.querySelector('.xp').textContent='+'+(stats.t*XP)+' XP';
 ih.querySelector('.rank').textContent=[T('rank0b'),T('rank1'),T('rank2'),T('rank3'),T('quest')][rk];
 ih.querySelectorAll('.stars i').forEach(function(st,k){st.classList.toggle('on',fr>=(k+1)/3-1e-9)});
 document.getElementById('fin-back').hidden=done;
 main.querySelectorAll('.frow').forEach(function(r,i){var c=cs[i%cs.length].querySelector('.cat'),f=c.__f||0,n=c.querySelectorAll('input').length;
  r.querySelector('.fb i').style.width=(f*100)+'%';r.querySelector('.fc').textContent=Math.round(f*n)+'/'+n;r.classList.toggle('done',c.classList.contains('done'));
  r.querySelectorAll('.fst i').forEach(function(st,k){st.classList.toggle('on',f>=(k+1)/3-1e-9)})});
 if(cur===fin&&done&&!finShown){finShown=true;confetti(50)}}
var hud=document.createElement('div');hud.id='hud';
hud.innerHTML='<button id="prev" aria-label="'+E(T('prevAria'))+'" title="'+E(T('prevTitle'))+'">&lsaquo;</button><div id="map">'+(preEl?'<button class="dot pre" data-p="'+pages.indexOf(preEl)+'" style="--h:'+preEl.dataset.h+'" title="'+E(preEl.dataset.title)+'"><span>'+D0.pre.icon+'</span></button>':'')+'<button class="dot intro" data-p="'+pages.indexOf(introEl)+'" style="--h:215" title="'+E(T('startTitle',D0.intro.title))+'"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg></span></button>'+cs.map(function(s,i){return '<button class="dot" data-p="'+pages.indexOf(s)+'" style="--h:'+s.dataset.h+'" title="'+(i+1)+'. '+E(s.dataset.title)+'"><span>'+(i+1)+'</span></button>'}).join('')+'<button class="dot fin" data-p="'+pages.indexOf(fin)+'" style="--h:45" title="'+E(T('final'))+'"><span>&#9733;</span></button></div><span id="mapc"></span><button id="next" title="'+E(T('nextTitle'))+'"></button>';
document.body.appendChild(hud);
var dotI=hud.querySelector('.dot.intro'),dotP=hud.querySelector('.dot.pre'),dots=[].slice.call(hud.querySelectorAll('.dot:not(.intro):not(.pre)')),nb=document.getElementById('next'),mc=document.getElementById('mapc');
dots.forEach(function(d){d.onclick=function(){goTo(pages[+d.dataset.p])}});dotI.onclick=function(){goTo(introEl)};if(dotP)dotP.onclick=function(){goTo(preEl)};var pg=document.getElementById('pre-go');if(pg)pg.onclick=function(){go(1)};
document.getElementById('prev').onclick=function(){go(-1)};nb.onclick=function(){go(1)};
document.getElementById('start').onclick=function(){go(1)};
document.getElementById('fin-go').onclick=function(){go(1)};
main.querySelectorAll('.frow').forEach(function(r,i){r.onclick=function(){goTo(cs[i%cs.length])}});
document.getElementById('fin-back').onclick=function(){var u=cs.filter(function(c){return !c.querySelector('.cat').classList.contains('done')})[0];if(u)goTo(u)};
var links=[].slice.call(nav.querySelectorAll('a'));
hudUpdate=function(){var vp=vis(),ci=curIdx(),cur=vp[ci];if(!cur)return;
 document.documentElement.style.setProperty('--h',cur.dataset.h||215);document.body.classList.toggle('at-intro',cur===introEl||cur===preEl);
 dots.forEach(function(d,i){if(i>=cs.length){d.classList.toggle('cur',fin===cur);d.classList.toggle('done',stats.cleared>=cs.length);d.style.setProperty('--p',Math.round(100*stats.cleared/cs.length));return}var c=cs[i].querySelector('.cat');d.style.setProperty('--p',Math.round((c.__f||0)*100));d.classList.toggle('done',c.classList.contains('done'));d.classList.toggle('cur',cs[i]===cur)});
 var nx=vp[ci+1],ready=cs.indexOf(cur)>-1&&cur.querySelector('.cat').classList.contains('done');
 nb.hidden=!nx;nb.textContent=nx?(ready?T('readyNext'):T('nextTo',nx.dataset.title)):'';nb.classList.toggle('ready',!!ready);
 var k=cs.indexOf(cur);mc.textContent=k>-1?T('level',k+1)+' / '+cs.length:(cur===fin?T('final'):'');finUpdate(cur);if(cur!==introEl&&cur!==preEl)started=true;if(cur!==preEl)seenP=true;dotI.classList.toggle('cur',cur===introEl);dotI.classList.toggle('done',started);if(dotP){dotP.classList.toggle('cur',cur===preEl);dotP.classList.toggle('done',seenP)}
 links.forEach(function(a){var t=document.getElementById(a.getAttribute('href').slice(1));a.classList.toggle('on',!!t&&t.closest('.slide,.pg')===cur&&a.getAttribute('href')!=='#checklist')})};
var raf=0;addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;hudUpdate()})},{passive:true});addEventListener('resize',hudUpdate);
addEventListener('keydown',function(e){if(document.body.classList.contains('introing')||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;
 if(e.key==='ArrowRight'||e.key==='n'){e.preventDefault();go(1)}else if(e.key==='ArrowLeft'||e.key==='p'){e.preventDefault();go(-1)}});
var lockT=0,innerT=0;
function canScroll(el,dir){return dir>0?el.scrollTop+el.clientHeight<el.scrollHeight-2:el.scrollTop>2}
addEventListener('wheel',function(e){
 if(document.body.classList.contains('introing')||e.ctrlKey||Math.abs(e.deltaY)<4||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 if(e.target.closest&&e.target.closest('#nav,#tip,#hud,#toasts,input'))return;
 var vp=vis(),i=curIdx(),cur=vp[i];if(!cur||!(cur===preEl||cur===introEl||cs.indexOf(cur)>-1||cur===fin))return;
 var dir=e.deltaY>0?1:-1,sc=e.target.closest&&e.target.closest('.checks,.scrollcard,.ibody,.fcol');
 if(sc&&canScroll(sc,dir)){innerT=Date.now();return}
 e.preventDefault();var now=Date.now();
 if(now<lockT||now-innerT<350||(dir<0&&i===0))return;
 lockT=now+900;go(dir)},{passive:false});
[].forEach.call(document.querySelectorAll('.tri'),function(t,k){
 var li=t.querySelectorAll('.exs li'),dt=t.querySelectorAll('.exdots i'),n=li.length,i=0,paused=false;
 if(n<2||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 function show(j){li[i].classList.remove('on');dt[i].classList.remove('on');i=j;li[i].classList.add('on');dt[i].classList.add('on')}
 t.addEventListener('mouseenter',function(){paused=true});t.addEventListener('mouseleave',function(){paused=false});
 [].forEach.call(dt,function(d,j){d.onclick=function(){show(j)}});
 setTimeout(function(){setInterval(function(){if(!paused&&!document.hidden)show((i+1)%n)},4800)},k*1600);
});
achieve(stats.t,stats.cleared,0,true);hudUpdate();
if(location.hash){var t=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(t)t.scrollIntoView({behavior:'instant',block:'start'})}
}
})();
