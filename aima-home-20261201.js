/* Home page sections. Waits for React hydration before touching the DOM, then injects one block after the mobile nav.
   Old home sections are hidden by CSS only while the block exists. Data comes from static JSON and the public news API. No backend writes. */
(() => {
  'use strict';
  if (location.pathname.replace(/index\.html$/, '') !== '/') return;
  const WA = 'https://chat.whatsapp.com/Fszh7OgvNE082s4bOLvMuI?s=sh&p=i&iam=2';
  const FB = 'https://www.facebook.com/groups/1601365750504814';
  const ZIK = 'https://zikairadio.com/';
  const LIVE = 'https://sunoisrael.com/hg-Y-vraj-i/?live=ldRN9L5tS';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bdi = (h) => h.replace(/(>[^<]*)/g, (t) => t.replace(/\b(A\.I\.M\.A|Suno|ZIK|106FM|PULSE)\b/g, '<bdi dir="ltr">$1</bdi>'));
  const safe = (u) => { try { const x = new URL(u, location.href); return /^https?:$/.test(x.protocol) ? x.href : '#'; } catch (e) { return '#'; } };
  const eq = '<span class="ph-eq" aria-hidden="true">' + '<i></i>'.repeat(20) + '</span>';

  const STATIC = bdi(`<div class="ph" dir="rtl">
<section class="ph-hero"><div class="ph-wrap ph-hero-grid">
 <div class="ph-hero-copy"><h1>קהילת יוצרי הבינה המוזיקלית <em>הגדולה בישראל</em></h1>
 <p class="ph-lede">מאות יוצרים, אלפי חברי קהילה, תחרויות, תמיכה, דחיפה, ומכלול שלם של קסם שנוצר מאנשים אמיתיים שיוצרים משהו חדש ומרגש.</p>
 <div class="ph-btns"><a class="ph-btn ph-b1" href="/community/">הצטרפו לקהילה</a><a class="ph-btn ph-b2" href="/artists/">הכירו יוצרים</a></div></div>
 <a class="ph-air" href="${ZIK}" rel="noreferrer" target="_blank" aria-label="MUzik Radio בשידור חי"><span class="ph-live-dot">MUzik Radio · 24/7</span><strong>MUzik Radio</strong><span class="ph-air-t">יוצרי הקהילה מנגנים מסביב לשעון</span>${eq}<span class="ph-play"><i>▶</i> להאזנה בשידור חי</span></a>
</div>
<div class="ph-wrap"><div class="ph-art" id="ph-art"></div><div class="ph-row ph-art-row"><span class="ph-art-t"><span data-n="artists">116</span> אמנים בספרייה · רדיו 24/7 · וואטסאפ ופייסבוק</span><button type="button" class="ph-link" id="ph-surprise">תפתיעו אותי</button><a class="ph-link" href="/artists/">לכולם ←</a></div></div></section>

<div class="ph-marq" aria-hidden="true"><div class="ph-track" id="ph-track"></div></div>

<section class="ph-s ph-startsec"><div class="ph-wrap"><div class="ph-start"><div><span class="ph-badge">למתחילים</span><h2>מתחילים עם Suno</h2><p>שיר ראשון בעברית: רעיון, פרומפט, מבנה ועריכה. מדריך אחד, צעד אחרי צעד.</p>
<div class="ph-btns"><a class="ph-btn ph-b4" href="/guides.html">למדריך לצעדים הראשונים</a><a class="ph-link" href="/resources/">עוד מדריכים ופרומפטים ←</a></div></div>
<ol class="ph-steps"><li><b>1</b>רעיון</li><li><b>2</b>פרומפט</li><li><b>3</b>שיר ראשון</li></ol></div></div></section>

<section class="ph-s ph-newsec" id="ph-newssec" hidden><div class="ph-wrap"><div class="ph-newshead"><div><span class="ph-pulse">PULSE</span><h2>המגזין של A.I.M.A</h2><p class="ph-sub2">חדשות Suno ומוזיקת AI, בעברית, עם הסבר קצר מה זה אומר לכם.</p><p class="ph-upd" id="ph-upd"></p></div><div class="ph-btns"><a class="ph-btn ph-b4" href="/news/">לכל העדכונים</a><a class="ph-link" href="/magazine/">למגזין ←</a></div></div><div class="ph-newsrow" id="ph-news"></div></div></section>

<section class="ph-s"><div class="ph-wrap"><h2>מה בא לכם היום?</h2><div class="ph-doors">
 <a class="ph-door d1" href="/radio/"><b>להאזין</b><span>MUzik Radio ותוכניות A.I.M.A ב-106FM</span><i>←</i></a>
 <a class="ph-door d2" href="/artists/"><b>להכיר יוצרים</b><span>כל היוצרים במקום אחד</span><i>←</i></a>
 <a class="ph-door d3" href="/resources/"><b>ללמוד</b><span>מדריכים, כלים ופרומפטים</span><i>←</i></a>
 <a class="ph-door d4" href="/news/"><b>להתעדכן בכותרות</b><span>PULSE: חדשות Suno ו-AI במוזיקה</span><i>←</i></a>
 <a class="ph-door d5" href="/community/"><b>להצטרף</b><span>פייסבוק, וואטסאפ וטיקטוק</span><i>←</i></a>
</div></div></section>

 <section class="ph-s"><div class="ph-wrap"><div class="ph-cookie"><div><h2>עוגיית מזל מוזיקלית</h2><p>שברו עוגייה וגלו מה השיר הבא אומר עליכם.</p></div><div class="ph-ckbox"><button type="button" class="ph-ck" id="ph-ck"><span class="ph-ck-i" aria-hidden="true"><svg viewBox="0 0 64 44" width="64" height="44" aria-hidden="true"><path d="M4 30C4 12 22 4 40 8c14 3 20 14 20 24 0 4-4 6-8 6H12C7 38 4 35 4 30z" fill="#e84c88" stroke="#151213" stroke-width="3" stroke-linejoin="round"/><path d="M20 38c4-10 10-18 22-24" fill="none" stroke="#151213" stroke-width="3" stroke-linecap="round"/></svg></span><span class="ph-ck-t">לחצו כדי לשבור</span></button><div class="ph-ck-out" id="ph-ckout" aria-live="polite" hidden><p class="ph-ck-f" id="ph-ckf"></p><div class="ph-ck-idea" id="ph-ckidea" hidden></div><div class="ph-ck-acts"><a class="ph-btn ph-b1" id="ph-ckgo" href="/radio/">להאזין</a><button type="button" class="ph-btn ph-b2" id="ph-ckin">השראה לשיר</button><button type="button" class="ph-btn ph-b2" id="ph-ckag">עוגייה נוספת</button></div></div></div></div></div></section>
<section class="ph-s"><div class="ph-wrap"><h2>השבוע אצלנו</h2><div class="ph-week" id="ph-week"></div></div></section>

<section class="ph-s"><div class="ph-wrap"><div class="ph-sub" data-aima-sub="1"><div><h2>לא מפספסים עדכון</h2><p>מייל קצר עם חדשות Suno, אמנים חדשים ואירועי הקהילה. בלי ספאם, ואפשר לבקש הסרה בכל עת.</p></div>
<form novalidate><input type="email" required autocomplete="email" dir="ltr" placeholder="המייל שלך" aria-label="כתובת מייל"><input class="ph-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button type="submit" class="ph-btn ph-b1">להרשמה ←</button>
<label class="ph-consent"><input type="checkbox"><span>אני מאשר/ת קבלת עדכונים במייל מ-A.I.M.A. המייל ישמש רק לשליחת עדכונים ואפשר להסיר אותו בכל עת. <a href="/privacy/">פרטיות ועוגיות</a></span></label><p class="ph-msg" role="status" aria-live="polite"></p></form></div></div></section>

<section class="ph-s ph-last"><div class="ph-wrap"><div class="ph-join"><h2>הקהילה שמנגנת את העתיד</h2><p>דיונים בפייסבוק, קבוצות וואטסאפ ומפגש שבועי חי בטיקטוק.</p><div class="ph-btns"><a class="ph-btn ph-b4" href="${FB}" rel="noreferrer" target="_blank">לקבוצת הפייסבוק</a><a class="ph-btn ph-b4" href="/community/">לקבוצות הוואטסאפ</a></div><p class="ph-add"><a class="ph-link" href="https://docs.google.com/forms/d/e/1FAIpQLSfzCzlnnUf7rre6cR0HmpHOFyJypyrF_117DPCcn8c_nqKLoA/viewform" rel="noreferrer" target="_blank">יוצרים עם Suno? להוסיף אותי לספרייה ↗</a></p></div></div></section>
</div>`);

  let artists = [], shown = [], active = 'all';
  const GROUPS = [['all', 'הכל', null], ['rock', 'Rock', /rock/i], ['pop', 'Pop', /\bpop\b|פופ/i], ['hip', 'Hip-Hop', /hip|rap|היפ/i], ['elec', 'Electronic', /edm|electronic|trance|house|techno/i], ['blues', 'Blues', /blues|soul/i], ['metal', 'Metal', /metal/i]];
  const link = (a) => safe(a.spotify || a.youtube || a.suno || a.soundcloud || a.instagram || a.tiktok || a.facebook || a.other || '/artists/');
  const initials = (n) => (String(n).trim().split(/\s+/).map((w) => w[0]).join('').slice(0, 2) || '?').toUpperCase();
  const card = (a, i) => `<a class="ph-ac" href="${esc(link(a))}" rel="noreferrer" target="_blank"><i class="g${i % 4}">${esc(initials(a.name))}</i><h3><bdi>${esc(a.name)}</bdi></h3><p dir="auto">${esc(a.genres || '')}</p></a>`;
  const matches = (a) => { const g = GROUPS.find((x) => x[0] === active); return !g || !g[2] || g[2].test(a.genres || ''); };
  const paint = (list) => { shown = list; const el = document.getElementById('ph-art'); if (el) el.innerHTML = list.map(card).join(''); };
  const FEAT = ['malkai', 'darktova', 'the ai dj', 'lianss'];
  const pick = () => {
    if (active === 'all') {
      const f = FEAT.map((k) => artists.find((a) => String(a.name).toLowerCase().includes(k))).filter(Boolean);
      return f.length === 4 ? f : artists.slice(0, 4);
    }
    return artists.filter(matches).sort(() => Math.random() - .5).slice(0, 4);
  };
  const chips = () => {
    const el = document.getElementById('ph-chips'); if (!el) return;
    el.innerHTML = GROUPS.map((g) => `<button type="button" class="ph-chip" data-g="${g[0]}" aria-pressed="${g[0] === active}">${esc(g[1])}</button>`).join('');
  };
  const ytId = (u) => ((String(u || '').match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/)) || [])[1];

  const countdown = () => {
    const el = document.getElementById('ph-cd'); if (!el) return;
    const t = Date.parse(el.dataset.at); if (!t) return;
    const tick = () => {
      const ms = t - Date.now();
      if (ms <= 0) { el.textContent = ms > -36e5 ? 'משדרים עכשיו' : ''; return; }
      const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
      el.textContent = 'בעוד ' + (d ? d + ' ימים, ' : '') + h + ' שעות ו-' + m + ' דקות';
    };
    tick(); setInterval(tick, 30000);
  };
  const marquee = () => {
    const tr = document.getElementById('ph-track'); if (!tr || !artists.length) return;
    const names = artists.map((a) => String(a.name || '').trim()).filter(Boolean).sort(() => Math.random() - .5);
    const row = names.map((n) => '<span>' + esc(n) + '</span>').join('');
    tr.innerHTML = row + row;
  };
  const reveal = () => {
    const root = document.querySelector('.ph'); if (!root || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = root.querySelectorAll('.ph-s'); root.classList.add('ph-anim');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08 });
    els.forEach((el) => io.observe(el)); setTimeout(() => els.forEach((el) => el.classList.add('in')), 4000);
  };
  const fill = (ov) => {
    const n = artists.length; document.querySelectorAll('.ph [data-n="artists"]').forEach((e) => { e.textContent = n; });
    paint(pick()); marquee();
    const wk = document.getElementById('ph-week');
    if (wk) {
      const m = ov && ov.monthlyArtist, songs = (ov && ov.weeklySongs) || [];
      const today = new Date().toISOString().slice(0, 10);
      const up = ((ov && ov.events) || []).filter((e) => !e.expires || e.expires >= today)[0];
      const week = Math.floor((Date.now() - Date.UTC(2026, 0, 4)) / (7 * 864e5));
      const s = songs.length ? songs[((week % songs.length) + songs.length) % songs.length] : null;
      const id = s && ytId(s.href);
      let h = `<div class="ph-wlive"><span class="ph-badge">כל חמישי בטיקטוק</span><h3>הלייב השבועי של קהילת A.I.M.A</h3>${up && up.date ? `<p dir="auto">${esc(up.date)}</p>${up.at ? '<p class="ph-cd" id="ph-cd" data-at="' + esc(up.at) + '"></p>' : ''}` : '<p>מאזינים יחד לשירים של חברי הקהילה.</p>'}<a class="ph-btn ph-b4" href="${LIVE}" rel="noreferrer" target="_blank">שלחו שיר ללייב</a></div>`;
      if (s) h += `<div class="ph-wcard"><small>שיר השבוע</small><h3><bdi>${esc(s.title)}</bdi></h3><p class="ph-g"><bdi>${esc(s.artist)}</bdi></p>${id ? `<div class="ph-yt" data-id="${esc(id)}"><button type="button" aria-label="ניגון: ${esc(s.title)}"><img alt="" loading="lazy" src="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg"><span>▶</span></button></div>` : `<a class="ph-link" href="${esc(safe(s.href))}" rel="noreferrer" target="_blank">להאזנה ←</a>`}</div>`;
      if (m) h += `<div class="ph-wcard"><small>אמן החודש</small><h3><bdi>${esc(m.name)}</bdi></h3><p class="ph-g" dir="auto">${esc(String(m.genre || '').split(/\s*,\s*/).filter(Boolean).map((x) => x.charAt(0).toUpperCase() + x.slice(1)).join(', '))}</p><p>${esc(m.description)}</p></div>`;
      wk.innerHTML = bdi(h); countdown();
    }
  };
  const news = () => {
    const el = document.getElementById('ph-news'), sec = document.getElementById('ph-newssec'); if (!el || !sec) return;
    const dt = (v) => { const m = String(v || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}.${m[2]}.${m[1]}` : String(v || ''); };
    const render = (items) => {
      let L = items.filter((x) => x && x.title && x.url).slice(0, 3); if (!L.length) return;
      const age = (Date.now() - Date.parse(L[0].publishedAt)) / 864e5;
      const stale = !(age <= 10);
      if (stale) L = L.slice(0, 1);
      const upd = document.getElementById('ph-upd'); if (upd) upd.textContent = 'עודכן ' + dt(L[0].publishedAt);
      const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
      el.innerHTML = L.map((x, i) => `<a class="ph-nc c${i % 3}" href="${esc(safe(x.url))}" rel="noreferrer" target="_blank"><span class="ph-cov" aria-hidden="true"><em>PULSE</em><b>${String(i + 1).padStart(2, '0')}</b><u>${esc(host(x.url))}</u></span><span class="ph-nb"><small>${esc(dt(x.publishedAt))}${x.label ? ' · ' + esc(x.label) : ''}</small><h3 dir="auto">${esc(x.title)}</h3>${x.summary ? `<p dir="auto">${esc(String(x.summary).slice(0, 130))}${String(x.summary).length > 130 ? '…' : ''}</p>` : ''}<span class="ph-more">לקריאה ↗</span></span></a>`).join('');
      sec.hidden = false;
    };
    fetch('/api/public/content?type=news&limit=3', { headers: { accept: 'application/json' } }).then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => { if (!d.items || !d.items.length) throw 0; render(d.items); })
      .catch(() => fetch('/magazine/archive.json').then((r) => r.json()).then((d) => render(d.items || [])).catch(() => {}));
  };
  const wire = () => {
    const root = document.querySelector('.ph'); if (!root || root.dataset.aimaEnhanced) return;
    root.dataset.aimaEnhanced = 'true';
    root.addEventListener('submit', (e) => {
      const form = e.target.closest('.ph-sub form'); if (!form) return; e.preventDefault();
      const msg = form.querySelector('.ph-msg'), btn = form.querySelector('button'), email = form.querySelector('input[type=email]').value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = 'כתובת המייל לא נראית תקינה.'; return; }
      if (!form.querySelector('input[type=checkbox]').checked) { msg.textContent = 'צריך לאשר קבלת עדכונים כדי להירשם.'; return; }
      btn.disabled = true; msg.textContent = 'שולחים…';
      fetch('/api/public/subscribe', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: email, consent: true, source: 'home', website: form.querySelector('.ph-hp').value }) })
        .then((r) => r.json().catch(() => ({})).then((d) => ({ ok: r.ok, d })))
        .then((x) => { if (x.ok) { msg.textContent = 'נרשמתם. תודה שהצטרפתם!'; form.reset(); } else { msg.textContent = x.d.message || 'משהו השתבש. אפשר לנסות שוב בעוד רגע.'; btn.disabled = false; } })
        .catch(() => { msg.textContent = 'אין חיבור כרגע. אפשר לנסות שוב בעוד רגע.'; btn.disabled = false; });
    });
    root.addEventListener('click', (e) => {
      const chip = e.target.closest('.ph-chip');
      if (chip) { active = chip.dataset.g; paint(pick()); return; }
      if (e.target.closest('#ph-surprise')) {
        const pool = artists.filter((a) => !shown.includes(a)); const a = pool[Math.floor(Math.random() * pool.length)];
        if (a) { const rest = shown.slice(0, 3); paint([a].concat(rest)); const first = document.querySelector('#ph-art .ph-ac'); if (first) { first.classList.add('ph-spot'); setTimeout(() => first.classList.remove('ph-spot'), 2400); } }
        return;
      }
      const yt = e.target.closest('.ph-yt button');
      if (yt) { const box = yt.parentNode; box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(box.dataset.id)}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen title="נגן YouTube"></iframe>`; }
    });
  };
  const put = () => {
    if (document.querySelector('.ph')) return;
    const nav = document.querySelector('nav.mobile-nav'); if (!nav) return;
    nav.insertAdjacentHTML('afterend', STATIC);
    document.documentElement.classList.add('ph-on');
    document.title = 'A.I.M.A | קהילת יוצרי הבינה המוזיקלית הגדולה בישראל: אמנים, רדיו, מגזין ומשאבים';
    wire(); news(); reveal();
    Promise.all([fetch('/content/artists.json').then((r) => r.json()).catch(() => []), fetch('/content/community-overrides.json', { cache: 'no-store' }).then((r) => r.json()).catch(() => null)])
      .then(([a, ov]) => { artists = Array.isArray(a) ? a : []; fill(ov); });
  };
  const hydrated = () => { const el = document.querySelector('main'); if (!el) return false; for (const k in el) { if (k.indexOf('__reactFiber$') === 0 || k.indexOf('__reactProps$') === 0) return true; } return false; };
  const start = () => { put(); [1000, 3000, 8000].forEach((ms) => setTimeout(put, ms)); };
  const needsWait = !!document.getElementById('_R_');
  const go = () => {
    if (!needsWait || hydrated()) return start();
    const t0 = Date.now(); const iv = setInterval(() => { if (hydrated() || Date.now() - t0 > 60000) { clearInterval(iv); start(); } }, 40);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

(function(){var w=0,iv=setInterval(function(){var b=document.getElementById('ph-ck');if(++w>100)clearInterval(iv);if(!b)return;clearInterval(iv);if(b.dataset.on)return;b.dataset.on=1;
var R=['/radio/','האזנה ברדיו'],A=['/artists/','להכיר יוצרים'],G=['/guides.html','למדריך הראשון'],N=['/news/','להתעדכן בכותרות'],J=['/community/','להצטרף לקהילה'];
var F=[['הפרומפט הבא שלכם יוציא בית שלא תכננתם. תנו לו לקרות.',G],['שיר שנשמע לכם מוזר היום יהיה האהוב עליכם בעוד שנה.',R],['היום טוב לכתוב בית אחד בלי למחוק אותו.',G],['מישהו בקהילה מחכה בדיוק לשיר שאתם מפחדים לפרסם.',J],['גרסה שנייה של השיר תהיה טובה יותר. גרסה שלישית תהיה מפתיעה.',G],['ביט קטן, מילה אחת, והשיר כבר מתחיל לדבר.',R],['אל תתנצלו על הסגנון. מישהו שם מחפש דווקא אותו.',A],['הפזמון הכי טוב שלכם מסתתר בהערה שכתבתם בטלפון.',G],['שימו אוזניות, סגרו את הדלת, ותנו לסאונד לעשות את העבודה.',R],['שיר שהתחלתם ועזבתם מתגעגע אליכם. תחזרו אליו.',G],['היום מותר לשיר לצאת קצת עקום. ככה נולדים להיטים אישיים.',A],['שתפו שיר בקהילה. תשובה חמה כבר בדרך.',J],['הפסקת קפה ושלוש שורות טקסט הן תכנית עבודה מצוינת.',G],['שיר חדש מתחיל בדרך כלל בשאלה: מה אם?',N],['תנו לשיר שם מצחיק. לפעמים זה כל מה שהוא צריך.',A],['לא כל שיר חייב להיות מושלם. חלקם רק צריכים להיות שלכם.',J],['העולם של המוזיקה זז מהר. שווה להציץ מה חדש היום.',N],['אחרי השיר הזה תרצו עוד אחד. זה בסדר, זה קורה.',R],['קצב אחד, כמה מילים טובות, והשיר שלכם כבר בדרך.',G],['היום מתאים להכיר מישהו שעושה משהו שאתם לא מבינים. זה הכיף.',A]];
var I=[['"שעת הזהב במרפסת"','נוסטלגי ושקט','פופ-פולק עם גיטרה אקוסטית ותופים רכים'],['"רקדנית בלי מוזיקה"','מרגש ושמח','אלקטרו-פופ עם בס עגול וקול חם'],['"הלילה של העיר"','מסתורי ומהיר','סינת\'ווייב עם סינתיסייזרים רחבים'],['"קפה שחור, לב פתוח"','אינטימי','ג\'אז רך עם פסנתר וקול נמוך'],['"מכתב לעצמי בגיל שבע"','תמים ומתוק','אינדי-פופ עם קסילופון ומחיאות כפיים'],['"גשם של דצמבר"','מלנכולי ומחבק','בלדה קולנועית עם כלי מיתר'],['"כולם רוקדים בסלון"','שמח ופרוע','דיסקו-פאנק עם קטעי כלי נשיפה'],['"הרדיו של סבא"','נוסטלגי וחם','מזרחית ישנה בשילוב ביט היפ-הופ קליל'],['"עוד דקה ואני יוצא"','מתח ואנרגיה','רוק אלטרנטיבי עם גיטרה חשמלית רחבה'],['"עננים בצבעי פסטל"','חלומי','דרים-פופ עם קולות אווריריים'],['"המרוץ אל הים"','חופשי ומהיר','טראנס מלודי עם פזמון נוסע'],['"שיר ערש לרובוט"','עדין ומצחיק קצת','לו-פיי עם קופסת נגינה']];
var o=document.getElementById('ph-ckout'),f=document.getElementById('ph-ckf'),d=document.getElementById('ph-ckidea'),go=document.getElementById('ph-ckgo'),t=b.querySelector('.ph-ck-t'),ic=b.querySelector('.ph-ck-i'),n=-1,m=-1;
function crack(){var k;do{k=Math.floor(Math.random()*F.length)}while(k===n);n=k;b.classList.remove('crack');void b.offsetWidth;b.classList.add('crack','open');t.textContent='נשברה!';f.textContent=F[k][0];go.href=F[k][1][0];go.textContent=F[k][1][1];d.hidden=true;o.hidden=false}
function idea(){var k;do{k=Math.floor(Math.random()*I.length)}while(k===m);m=k;var x=I[k];d.replaceChildren();[['שם: ',x[0]],['מצב רוח: ',x[1]],['סגנון: ',x[2]]].forEach(function(r){var e=document.createElement('div'),s=document.createElement('b');s.textContent=r[0];e.appendChild(s);e.appendChild(document.createTextNode(r[1]));d.appendChild(e)});d.hidden=false}
b.addEventListener('click',crack);document.getElementById('ph-ckag').addEventListener('click',crack);document.getElementById('ph-ckin').addEventListener('click',idea);
},100)})();
