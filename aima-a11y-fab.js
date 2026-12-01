/* A.I.M.A - standalone accessibility FAB for the magazine-style pages.
   Same storage key and <html> classes as the main site (aima-app.js):
   localStorage 'aima-accessibility-v1' = {largeText,contrast,links,motion}. */
(function(){
"use strict";
if(document.getElementById('a11yFab'))return;
var KEY='aima-accessibility-v1',DEF={largeText:false,contrast:false,links:false,motion:false},S={};
try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=Object.assign({},DEF)}
function apply(){
  var h=document.documentElement;
  h.classList.toggle('a11y-large',!!S.largeText);
  h.classList.toggle('a11y-contrast',!!S.contrast);
  h.classList.toggle('a11y-links',!!S.links);
  h.classList.toggle('a11y-motion',!!S.motion);
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  var map={largeText:'aLarge',contrast:'aContrast',links:'aLinks',motion:'aMotion'};
  for(var k in map){var b=document.getElementById(map[k]);if(b)b.setAttribute('aria-pressed',S[k]?'true':'false')}
}
function toggle(id,key){S[key]=!S[key];apply()}
var root='/';
var icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="4.5" r="1.6"/><path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M9 21l3-6.5 3 6.5"/></svg>';
var fab=document.createElement('button');
fab.className='a11yfab';fab.id='a11yFab';fab.type='button';
fab.setAttribute('aria-expanded','false');fab.setAttribute('aria-controls','a11y');
fab.innerHTML=icon+'<span>נגישות</span>';
var panel=document.createElement('div');
panel.id='a11y';panel.hidden=true;panel.setAttribute('role','region');panel.setAttribute('aria-label','התאמות נגישות');
panel.innerHTML='<button class="x" type="button" id="a11yClose" aria-label="סגירת תפריט נגישות">×</button><h2>התאימו את האתר אליכם</h2><div class="aopts">'+
'<button type="button" id="aLarge" aria-pressed="false">A+ טקסט מוגדל</button>'+
'<button type="button" id="aContrast" aria-pressed="false">◐ ניגודיות גבוהה</button>'+
'<button type="button" id="aLinks" aria-pressed="false">_ הדגשת קישורים</button>'+
'<button type="button" id="aMotion" aria-pressed="false">Ⅱ עצירת אנימציות</button></div>'+
'<button class="linkbtn" type="button" id="a11yReset">איפוס התאמות</button> · <a href="'+root+'accessibility/">הצהרת הנגישות</a>';
document.body.appendChild(fab);document.body.appendChild(panel);
function open(o){panel.hidden=!o;fab.setAttribute('aria-expanded',o?'true':'false')}
fab.onclick=function(){open(panel.hidden)};
panel.querySelector('#a11yClose').onclick=function(){open(false);fab.focus()};
panel.querySelector('#a11yReset').onclick=function(){S=Object.assign({},DEF);try{localStorage.removeItem(KEY)}catch(e){}apply()};
panel.querySelector('#aLarge').onclick=function(){toggle(0,'largeText')};
panel.querySelector('#aContrast').onclick=function(){toggle(0,'contrast')};
panel.querySelector('#aLinks').onclick=function(){toggle(0,'links')};
panel.querySelector('#aMotion').onclick=function(){toggle(0,'motion')};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden){open(false);fab.focus()}});
apply();
})();

/* header nav: same destinations as the new pages (adds PULSE, magazine, guides when missing) */
(function(){
var items=[['/news/','PULSE'],['/magazine/','מגזין'],['/guides.html','מדריכים']];
function fix(){
  document.querySelectorAll('.main-nav,.mobile-nav').forEach(function(nav){
    var last=null;
    items.forEach(function(it){
      var has=Array.prototype.some.call(nav.querySelectorAll('a'),function(a){return (a.getAttribute('href')||'').replace(/^(\.\.\/|\.\/)+/,'/').indexOf(it[0])===0||a.getAttribute('href')===it[0]});
      if(!has){var a=document.createElement('a');a.href=it[0];a.textContent=it[1];a.className=nav.querySelector('a')?nav.querySelector('a').className.replace('active',''):'';nav.appendChild(a)}
    });
  });
}
fix();[600,1500,3500,7000].forEach(function(ms){setTimeout(fix,ms)});
})();
