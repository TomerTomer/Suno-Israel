(function(){
'use strict';
if(document.querySelector('.lang,.lang-toggle'))return;
var he=document.documentElement.lang!=='en';
var a=document.createElement('a');a.className='lang';a.href=he?'/en/':'/';a.hreflang=he?'en':'he';a.lang=he?'en':'he';a.textContent=he?'EN':'עברית';a.setAttribute('aria-label',he?'English version':'גרסה בעברית');
a.style.cssText='display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:0 14px;border-radius:999px;border:1px solid #3a313b;color:inherit;font-size:13px;font-weight:800;text-decoration:none;direction:ltr;flex:none;margin-inline-end:8px';
var box=document.querySelector('.top .bar');
if(box){var join=box.querySelector('a.btn');box.insertBefore(a,join||null);return;}
var ha=document.querySelector('.site-header .header-actions');
if(ha){a.style.cssText='font-size:13px;font-weight:800;border:1px solid currentColor;border-radius:999px;padding:6px 12px;text-decoration:none;direction:ltr';ha.prepend(a);}
})();
