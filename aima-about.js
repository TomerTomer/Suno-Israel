/* "מי אנחנו" block near the end of every Hebrew page (Tomer's wording, Dec 4) */
(function(){
if(document.getElementById('aima-about'))return;
var css='.aima-about{background:#0b090c;color:#d9d1d6;border-top:1px solid rgba(255,255,255,.1);padding:56px 0 48px;direction:rtl;text-align:right;font-family:Assistant,Rubik,system-ui,sans-serif}.aima-about .aw{width:min(1120px,calc(100% - 40px));margin:0 auto}.aima-about .al{margin:0 0 10px;font:600 11px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.14em;color:#ff4b9a;direction:ltr;text-align:right}.aima-about h2{margin:0 0 18px;color:#fff;font-family:Rubik,Assistant,system-ui,sans-serif;font-weight:900;font-size:clamp(26px,5vw,38px);letter-spacing:-.02em}.aima-about p{margin:0 0 14px;max-width:760px;font-size:17px;line-height:1.75;color:#d9d1d6}.aima-about p:last-child{margin-bottom:0;color:#fff}';
function build(){
  var s=document.createElement('section');s.id='aima-about';s.className='aima-about';s.setAttribute('aria-labelledby','aimaAboutT');
  s.innerHTML='<style>'+css+'</style><div class="aw"><p class="al">ABOUT · מי אנחנו</p><h2 id="aimaAboutT">מי אנחנו:</h2>'+
  '<p>אנחנו קהילת אמני הבינה המוזיקלית הגדולה בישראל. הקהילה נוצרה מתוך תשוקה לאומנות חדשה, מלווה על ידי רדיו 106 קול נס ציונה בהובלת גיא רפאל בשידורים קבועים של שירי האמנים ובנוסף, מנגנת את להיטי האמנים ברדיו מיוזיק 24/7 - הקהילה פועלת ללא מטרות רווח ושואפת להפיץ מוזיקה וחומרי עזר בחינם.</p>'+
  '<p>הוקמה על ידי תומר יאיר זמל בשנת 2024.</p></div>';
  return s;
}
function place(){
  if(document.getElementById('aima-about'))return true;
  var f=document.querySelector('footer');
  if(!f)return false;
  f.parentNode.insertBefore(build(),f);return true;
}
function run(){if(!place()&&document.readyState==='complete'&&window.__aimaAboutTry>3){document.body.appendChild(build())}}
window.__aimaAboutTry=0;
run();
[300,900,1800,3500].forEach(function(ms){setTimeout(function(){window.__aimaAboutTry++;run()},ms)});
})();
