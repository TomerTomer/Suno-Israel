/* Events page: when no upcoming event is visible, lead with past events. */
(function(){
if(!/\/events\/?(index\.html)?$/.test(location.pathname))return;
function run(){
  var wrap=document.querySelector('.events-wrap'),arch=document.querySelector('.aima-events-archive');
  if(!wrap||!arch)return;
  var grid=wrap.querySelector(':scope > .event-grid');if(!grid)return;
  Array.prototype.forEach.call(grid.querySelectorAll('.event-card'),function(c){
    var b=c.querySelector('b'),t=b?b.textContent:'';
    if(/הסתיימ|הסתיים/.test(t)&&!c.closest('.aima-events-archive')){c.classList.remove('aima-audit-hidden');arch.querySelector('.event-grid').appendChild(c)}
  });
  var live=grid.querySelectorAll('.event-card:not(.aima-audit-hidden)').length;
  var h=wrap.querySelector('.events-head');
  if(live>0){
    var note=h&&h.nextElementSibling;
    if(note&&note.classList.contains('ev-note'))note.remove();
    if(h&&h.dataset.noUp){
      delete h.dataset.noUp;
      var title=h.querySelector('h2');
      if(title&&title.textContent==='האירוע הבא יפורסם בקרוב')title.textContent='האירועים הקרובים';
    }
    if(grid.style.display==='none')grid.style.removeProperty('display');
  }else{
    if(h&&!h.dataset.noUp){h.dataset.noUp='1';
      var e=h.querySelector('.eyebrow'),t=h.querySelector('h2');
      if(e)e.textContent='UP NEXT';if(t)t.textContent='האירוע הבא יפורסם בקרוב';
      var p=document.createElement('p');p.className='ev-note';p.textContent='כרגע אין אירוע קרוב. הנה מה שכבר קרה בקהילה:';
      h.insertAdjacentElement('afterend',p);grid.style.display='none';
      wrap.insertAdjacentElement('afterend',arch);
    }
  }
}
run();
// Overrides load asynchronously and can add an upcoming card after the empty state.
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
[800,2000,4500].forEach(function(ms){setTimeout(run,ms)});
})();
