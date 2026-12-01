/* Events page: when no upcoming event is visible, lead with past events. */
(function(){
if(!/\/events\/?(index\.html)?$/.test(location.pathname))return;
function run(){
  var wrap=document.querySelector('.events-wrap'),arch=document.querySelector('.aima-events-archive');
  if(!wrap||!arch)return;
  var grid=wrap.querySelector('.event-grid');if(!grid)return;
  Array.prototype.forEach.call(grid.querySelectorAll('.event-card'),function(c){
    var b=c.querySelector('b'),t=b?b.textContent:'';
    if(/הסתיימ|הסתיים/.test(t)&&!c.closest('.aima-events-archive')){c.classList.remove('aima-audit-hidden');arch.querySelector('.event-grid').appendChild(c)}
  });
  var live=grid.querySelectorAll('.event-card:not(.aima-audit-hidden)').length;
  if(live===0){
    var h=wrap.querySelector('.events-head');
    if(h&&!h.dataset.noUp){h.dataset.noUp='1';
      var e=h.querySelector('.eyebrow'),t=h.querySelector('h2');
      if(e)e.textContent='UP NEXT';if(t)t.textContent='האירוע הבא יפורסם בקרוב';
      var p=document.createElement('p');p.className='ev-note';p.textContent='כרגע אין אירוע קרוב. הנה מה שכבר קרה בקהילה:';
      h.insertAdjacentElement('afterend',p);grid.style.display='none';
      wrap.insertAdjacentElement('afterend',arch);
    }
  }
}
run();[800,2000,4500].forEach(function(ms){setTimeout(run,ms)});
})();
