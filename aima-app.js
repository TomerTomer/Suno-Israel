(function(){
'use strict';
var A=window.AIMA=window.AIMA||{};
var R=A.R=document.documentElement.getAttribute('data-root')||'./';
var $=A.$=function(s,r){return (r||document).querySelector(s)};
var $$=A.$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var el=A.el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
A.safe=function(u){return /^https?:\/\//i.test(u||'')?u:'#'};
A.rnd=function(a){return a[Math.random()*a.length|0]};
A.shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a};
A.store=function(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
A.copy=function(t){if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t);var a=el('textarea');a.value=t;document.body.append(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();return Promise.resolve()};
A.calm=function(){return matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a11y-motion')};
A.getJSON=function(u,fb,opt){return fetch(u,opt||{headers:{accept:'application/json'}}).then(function(r){return r.ok?r.json():fb}).catch(function(){return fb})};
A.track=function(n,p){if(window.gtag)try{gtag('event',n,p||{})}catch(e){}};
/* content guard, same behavior as the rest of the site (prompt text stays copyable) */
var __ed=function(t){return t instanceof Element&&t.closest('input,textarea,select,[contenteditable="true"],.allow-copy,pre.prompt')};
document.addEventListener('copy',function(e){if(!__ed(e.target))e.preventDefault()});
document.addEventListener('contextmenu',function(e){if(!__ed(e.target))e.preventDefault()});
A.share=function(title,url,btn){if(navigator.share){navigator.share({title:title,url:url}).catch(function(){})}else A.copy(url).then(function(){if(btn){var o=btn.textContent;btn.textContent='הקישור הועתק ✓';setTimeout(function(){btn.textContent=o},1800)}})};
A.FB='https://www.facebook.com/groups/1601365750504814';
A.WA='https://chat.whatsapp.com/Fszh7OgvNE082s4bOLvMuI?s=sh&p=i&iam=2';
A.ZIK='https://zikairadio.com/'; A.PLAY ='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>';
A.EQ='<span class="eqm" aria-hidden="true"><i></i><i></i><i></i></span>';
A.MONTHS=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
A.fmtDate=function(d){var p=String(d||'').slice(0,10).split('-');return p.length===3?p[2]+'.'+p[1]+'.'+p[0]:''};
A.readSecs=function(it){var w=[it.title,it.summary,it.impact,it.action].join(' ').split(/\s+/).filter(Boolean).length;return Math.max(45,Math.round(w/180*60))};
A.mmss=function(s){return (s/60|0)+':'+String(s%60).padStart(2,'0')};

/* artists */
A.IMG={};
A.artLink=function(x){return A.safe(x.spotify|| x.youtube ||x.suno||x.instagram||x.facebook||x.tiktok||x.soundcloud||x.other||x.href)};
A.initials=function(n){return String(n||'').replace(/[^\p{L}\s]/gu,'').split(/\s+/).filter(Boolean).slice(0,2).map(function(s){return s[0]}).join('').toUpperCase()||'♪'};
A.imgFor=function(name){return A.IMG[String(name||'').toLowerCase()]||''};
A.avatarInto=function(box,name){box.textContent='';var im=A.imgFor(name);if(im){var i=el('img');i.src=im;i.alt='';i.loading='lazy';box.append(i)}else box.textContent=A.initials(name)};
A.loadArtists=function(){if(!A._p)A._p=Promise.all([
A.getJSON(R+'content/community-overrides.json',{},{cache:'no-store'}),
A.getJSON(R+'content/artists.json',[]),
A.getJSON('/api/public/artist-images',{items:[]},{cache:'no-store'})
]).then(function(r){((r[2]||{}).items||[]).forEach(function(i){if(i&&i.artistName)A.IMG[String(i.artistName).toLowerCase()]=i.image});
return{ov:r[0]||{},art:(Array.isArray(r[1])?r[1]:[]).filter(function(x){return x&& x.name })}});return A._p};

/* shared chrome: footer, mini player, a11y panel, cookie banner */
var I={prev:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 4v16L9 12zM5 4h2v16H5z"/></svg>',next:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 4v16l10-8zM17 4h2v16h-2z"/></svg>',a11y:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="4.5" r="1.6"/><path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M9 21l3-6.5 3 6.5"/></svg>',knob:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 12l4-4" stroke-linecap="round"/></svg>'};
document.body.insertAdjacentHTML('beforeend',
'<footer><div class="shell"><div class="liner">'+
'<div><h4>LINER NOTES</h4><a href="'+R+'story/">הסיפורים מאחורי האמנים</a><a href="'+R+'artists/">הליינאפ</a><a href="'+R+'news/">ארכיון PULSE</a></div>'+
'<div><h4>LEARN</h4><a href="'+R+'guides.html">מדריכים</a><a href="'+R+'prompts/">Prompt Lab</a><a href="'+R+'resources/">הארגז</a><a href="'+R+'tips/">הטיפים</a></div>'+
'<div><h4>LISTEN</h4><a href="'+A.ZIK+'" target="_blank" rel="noreferrer">MUzik Radio</a><a href="'+R+'radio/">106FM</a><a href="https://open.spotify.com/playlist/4gUqKPnJOkbHm9edItaR88" target="_blank" rel="noreferrer">Spotify</a></div>'+
'<div><h4>COMMUNITY</h4><a href="'+A.WA+'" target="_blank" rel="noreferrer">WhatsApp</a><a href="'+A.FB+'" target="_blank" rel="noreferrer">Facebook</a><a href="https://links.payboxapp.com/W1pcrEOf5Zb" target="_blank" rel="noreferrer">תמיכה בקהילה</a></div>'+
'</div><div class="fb"><span>© 2026 A.I.M.A · נבנה באהבה לקהילת המוזיקה החדשה בישראל</span><span>מייסד הקהילה: תומר יאיר</span><a href="mailto:tomeryairz1@gmail.com">יצירת קשר</a><a href="'+R+'privacy/">פרטיות ועוגיות</a><a href="'+R+'accessibility/">הצהרת נגישות</a><button class="linkbtn" type="button" id="pref">העדפות פרטיות</button></div></div></footer>'+
'<div class="mini" id="mini" role="region" aria-label="נגן אמנים"><span class="mprog" aria-hidden="true"><i id="mprog"></i></span><span class="mav" id="mav" aria-hidden="true">♪</span><span class="mmeta"><small>NOW PLAYING · מהליינאפ</small><b id="mname">A.I.M.A</b><span id="msub">טוענים אמנים…</span></span><span class="ctrls">'+
'<button class="mbtn hide-s" type="button" id="mPrev" aria-label="האמן הקודם">'+I.prev+'</button><a class="mbtn go" id="mGo" href="'+R+'artists/" target="_blank" rel="noreferrer" aria-label="להאזנה">'+ A.PLAY +'</a><button class="mbtn" type="button" id="mNext" aria-label="אמן הבא">'+I.next+'</button><a class="mbtn hide-s" href="'+R+'#mood" aria-label="מה בא לי היום">'+I.knob+'</a><button class="mbtn" type="button" id="a11yBtn" aria-expanded="false" aria-controls="a11y" aria-label="נגישות">'+I.a11y+'</button></span></div>'+
'<button class="a11yfab" type="button" id="a11yFab" aria-expanded="false" aria-controls="a11y">'+I.a11y+'<span>נגישות</span></button>'+
'<div id="a11y" hidden role="region" aria-label="התאמות נגישות"><button class="x" type="button" id="a11yClose" aria-label="סגירת תפריט נגישות">×</button><h2>התאימו את האתר אליכם</h2><div class="aopts"><button type="button" data-a="largeText" aria-pressed="false">A+ טקסט מוגדל</button><button type="button" data-a="contrast" aria-pressed="false">◐ ניגודיות גבוהה</button><button type="button" data-a="links" aria-pressed="false">_ הדגשת קישורים</button><button type="button" data-a="motion" aria-pressed="false">Ⅱ עצירת אנימציות</button></div><button class="linkbtn" type="button" id="a11yReset">איפוס התאמות</button> · <a href="'+R+'accessibility/">הצהרת הנגישות</a></div>'+
'<div id="cb" role="dialog" aria-label="העדפות פרטיות"><p>אפשר להפעיל סטטיסטיקה אנונימית כדי שנבין מה לשפר. בלי הסכמה לא נטען שום כלי מעקב. <a href="'+R+'privacy/">פרטים</a></p><button class="btn sm" type="button" id="yes">מאשר/ת</button><button class="btn line sm" type="button" id="no">לא, תודה</button></div>');

/* consent + GA */
var CKEY='aima-cookie-consent-v1';
function loadGA(){var id=(window.AIMA_TRACKING_CONFIG||{}).gaMeasurementId;if(!/^G-[A-Z0-9]+$/i.test(id||'')||document.querySelector('script[data-aima-ga]'))return;
var s=el('script');s.async=true;s.dataset.aimaGa=id;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(s) ;
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',id,{anonymize_ip:true})}
function setConsent(a){A.store(CKEY,{analytics:a,marketing:false,version:1,decidedAt:new Date().toISOString()});$('#cb').classList.remove('on');if(a)loadGA()}
var c=A.store(CKEY);if(!c)$('#cb').classList.add('on');else if(c.analytics===true)loadGA();
$('#yes').onclick=function(){setConsent(true)};$('#no').onclick=function(){setConsent(false)};$('#pref').onclick=function(){$('#cb').classList.add('on')};

/* accessibility */
var AKEY='aima-accessibility-v1',ADEF={largeText:false,contrast:false,links:false,motion:false},aS=Object.assign({},ADEF,A.store(AKEY)||{});
function aApply(){var h=document.documentElement;h.classList.toggle('a11y-large',!!aS.largeText);h.classList.toggle('a11y-contrast',!!aS.contrast);h.classList.toggle('a11y-links',!!aS.links);h.classList.toggle('a11y-motion',!!aS.motion);
$$('[data-a]').forEach(function(b){b.setAttribute('aria-pressed',aS[b.dataset.a]?'true':'false')})}
$$('[data-a]').forEach(function(b){b.onclick=function(){aS[b.dataset.a]=!aS[b.dataset.a];A.store(AKEY,aS);aApply()}});
$('#a11yReset').onclick=function(){aS=Object.assign({},ADEF);try{localStorage.removeItem(AKEY)}catch(e){}aApply()};
function a11yToggle(o){$('#a11y').hidden=!o;$('#a11yBtn').setAttribute('aria-expanded',o?'true':'false');var f=$('#a11yFab');if(f)f.setAttribute('aria-expanded',o?'true':'false')}
$('#a11yBtn').onclick=function(){a11yToggle($('#a11y').hidden)};$('#a11yFab').onclick=function(){a11yToggle($('#a11y').hidden)};$('#a11yClose').onclick=function(){a11yToggle(false);$('#a11yBtn').focus()};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('#a11y').hidden){a11yToggle(false);$('#a11yBtn').focus()}});
aApply();

/* mini player */
var Q=[],qi=0,nowSet=false;
A.setNow=function(a){if(!a)return;nowSet=true;A.avatarInto($('#mav'), a.name );$('#mname').textContent= a.name ;$('#msub').textContent=String(a.genres||a.genre||'יוצר/ת מהקהילה').replace(/,\s*$/,'');
var g=$('#mGo');g.href=A.artLink(a);g.setAttribute('aria-label','להאזנה ל'+ a.name );var m=$('#mini');m.classList.remove('bump');void m.offsetWidth;m.classList.add('bump')};
A.play=function(a){if(!a)return;Q.splice(qi+1,0,a);qi=Q.length>1?qi+1:0;A.setNow(a);A.track('artist_play',{artist: a.name })};
function step(d){if(!Q.length)return;qi=(qi+d+Q.length)%Q.length;A.setNow(Q[qi]);A.track('artist_skip')}
$('#mNext').onclick=function(){step(1)};$('#mPrev').onclick=function(){step(-1)};
A.loadArtists().then(function(d){Q=A.shuffle(d.art.filter(function(x){return A.artLink(x)!=='#'}));var m=d.ov.monthlyArtist;if(m&& m.name )Q.unshift({name: m.name ,genres:m.genre,href:m.href});if(!nowSet&&Q.length){qi=0;A.setNow(Q[0])}});
/* one play control in view: tuck the mini player while the homepage hero transport is visible */
var heroEl=document.querySelector('.hero');
if(heroEl&&'IntersectionObserver' in window){var miniEl=$('#mini');new IntersectionObserver(function(en){miniEl.classList.toggle('tucked',en[0].isIntersecting)},{threshold:.12}).observe(heroEl)}
var tk=false;function prog(){tk=false;var max=document.documentElement.scrollHeight-innerHeight,p=max>0?Math.min(1,Math.max(0,scrollY/max)):0;$('#mprog').style.width=(p*100).toFixed(1)+'%'}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(prog)}},{passive:true});prog();
})();
