(function(){
'use strict';
var STREAM='https://stream.zikairadio.com/zikair.mp3?src=aimawebsite';
var NOW_URL='https://live.zikairadio.com/now-playing.json';
var audio=document.getElementById('zikair-audio'),btn=document.getElementById('zikair-play'),
nowEl=document.getElementById('zikair-now-text'),msg=document.getElementById('zikair-msg');
if(!audio||!btn)return;
var nowData=null,pollTimer=null,renderTimer=null,lastTry=0;
function setMsg(t){msg.textContent=t||'';}
function stop(){audio.pause();audio.removeAttribute('src');audio.load();btn.setAttribute('aria-pressed','false');btn.setAttribute('aria-label','נגן את רדיו ZIK.AIR');}
function start(){
 var now=Date.now();
 if(lastTry&&now-lastTry<60000&&btn.dataset.failed==='1'){setMsg('ZIK.AIR לא זמין כאן כרגע. אפשר להאזין ישירות ב-zikairadio.com');return;}
 lastTry=now;setMsg('מתחבר…');
 audio.src=STREAM;audio.load();
 var p=audio.play();
 btn.setAttribute('aria-pressed','true');btn.setAttribute('aria-label','עצור את רדיו ZIK.AIR');
 if(p&&p.catch)p.catch(function(){fail();});
}
function fail(){btn.dataset.failed='1';stop();setMsg('ZIK.AIR לא זמין כאן כרגע. אפשר להאזין ישירות ב-zikairadio.com');}
btn.addEventListener('click',function(){
 if(audio.paused&&btn.getAttribute('aria-pressed')!=='true'){btn.dataset.failed='0';start();}else stop();
});
audio.addEventListener('playing',function(){setMsg('');btn.dataset.failed='0';startNow();});
audio.addEventListener('error',function(){if(audio.getAttribute('src'))fail();});
audio.addEventListener('stalled',function(){});
async function poll(){
 try{var r=await fetch(NOW_URL);if(r.ok)nowData=await r.json();}catch(e){}
}
function current(d,now){
 if(!d||!d.program)return null;
 if(d.stale_after&&now>Date.parse(d.stale_after))return null;
 var c=null;
 for(var i=0;i<d.items.length;i++){var it=d.items[i];if(Date.parse(it.start_at)>now)break;c=it;}
 if(c&&c.kind==='short'&&now>=Date.parse(c.end_at)){
  c=d.items.filter(function(i){return i.kind!=='short'&&Date.parse(i.start_at)<=now;}).pop()||null;}
 return c;
}
function render(){
 var it=current(nowData,Date.now());
 nowEl.textContent='';
 if(!it){nowEl.textContent='ZIK.AIR רדיו חי';return;}
 var by=it.kind==='track'?it.artist:it.speaker;
 nowEl.append(it.title||'');
 if(!by)return;
 nowEl.append(' · ');
 if(it.kind==='track'&&it.artist_url&&/^https:\/\/zikairadio\.com\//.test(it.artist_url)){
  var a=document.createElement('a');a.href=it.artist_url;a.target='_blank';a.rel='noopener';a.textContent=by;nowEl.append(a);
 }else nowEl.append(by);
}
function startNow(){}
// poll only while the page is visible; at most every 15s
function loop(){poll().then(render);}
loop();
pollTimer=setInterval(function(){if(!document.hidden)poll();},15000);
renderTimer=setInterval(render,5000);
var hero=document.getElementById('heroPlay');
if(hero){
 hero.addEventListener('click',function(){btn.click();});
 new MutationObserver(function(){var on=btn.getAttribute('aria-pressed');hero.setAttribute('aria-pressed',on);hero.setAttribute('aria-label',on==='true'?'עצור את רדיו ZIK.AIR':'נגן את רדיו ZIK.AIR');}).observe(btn,{attributes:true,attributeFilter:['aria-pressed']});
}
})();
