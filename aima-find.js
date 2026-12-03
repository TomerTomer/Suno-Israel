(function(){
'use strict';
var EN=document.documentElement.lang==='en';
var q=document.getElementById('findQ'),res=document.getElementById('findRes'),rnd=document.getElementById('findRand');
if(!q||!res)return;
var all=[];
function safe(u){return /^https:\/\//.test(u||'')?u:'';}
function link(x){return safe(x.spotify)||safe(x.youtube)||safe(x.suno)||safe(x.soundcloud)||safe(x.instagram)||safe(x.tiktok)||safe(x.facebook)||safe(x.other)||'/artists/';}
function ini(n){var p=String(n||'').trim().split(/\s+/);return ((p[0]||'')[0]||'♪')+((p[1]||'')[0]||'');}
function card(x){
 var li=document.createElement('li'),a=document.createElement('a');a.href=link(x);a.target='_blank';a.rel='noopener noreferrer';
 var av=document.createElement('span');av.className='fav';av.setAttribute('aria-hidden','true');
 if(x.image&&/^https:\/\//.test(x.image)){var im=document.createElement('img');im.src=x.image;im.alt='';im.loading='lazy';av.append(im);}else av.textContent=ini(x.name).toUpperCase();
 var d=document.createElement('span'),b=document.createElement('b'),s=document.createElement('small');
 b.textContent=x.name;b.dir='auto';s.textContent=String(x.genres||(EN?'Community creator':'יוצר/ת מהקהילה')).replace(/,\s*$/,'');s.dir='auto';
 d.append(b,s);a.append(av,d);li.append(a);return li;}
function show(list,empty){res.textContent='';
 if(!list.length){var li=document.createElement('li');li.className='none';li.textContent=empty;res.append(li);return;}
 list.forEach(function(x){res.append(card(x));});}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function run(){var v=q.value.trim().toLowerCase();
 if(!v){show(shuffle(all).slice(0,6),'');return;}
 var m=all.filter(function(x){return (x.name+' '+(x.genres||'')).toLowerCase().indexOf(v)>-1;});
 show(m.slice(0,24),(EN?'No matching artist. Try another name or genre.':'לא נמצא אמן שמתאים. נסו שם או ז׳אנר אחר.'));}
q.addEventListener('input',run);
rnd.addEventListener('click',function(){q.value='';if(all.length)show([all[Math.floor(Math.random()*all.length)]],'');});
fetch('/content/artists.json').then(function(r){return r.ok?r.json():[];}).then(function(a){all=(a||[]).filter(function(x){return x&&x.name;});run();}).catch(function(){});
})();
