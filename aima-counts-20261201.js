/* One source of truth for artist counts on the home pages. Reads the same artists.json the directory uses.
   No polling, no observer: two bounded passes after hydration. Only replaces digits inside existing text nodes. */
(() => {
  'use strict';
  fetch('/content/artists.json', { headers: { accept: 'application/json' } })
    .then(r => (r.ok ? r.json() : []))
    .then(list => {
      const total = Array.isArray(list) ? list.length : 0;
      if (!total) return;
      const rest = Math.max(0, total - 4);
      const patterns = [
        [/^(\s*)\d+(\s*אמנים בספרייה)/, `$1${total}$2`],
        [/^(\s*)\d+(\s*artists in the library)/, `$1${total}$2`],
        [/^(\s*ועוד\s+)\d+(\s+בספרייה)/, `$1${rest}$2`],
        [/^(\s*And\s+)\d+(\s+more in the library)/, `$1${rest}$2`]
      ];
      const apply = () => {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const hits = [];
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          const t = n.nodeValue;
          if (t.length > 80 || !/\d/.test(t)) continue;
          hits.push(n);
        }
        hits.forEach(n => {
          let v = n.nodeValue;
          for (const [re, rep] of patterns) v = v.replace(re, rep);
          if (v !== n.nodeValue) n.nodeValue = v;
        });
        // "116" in <strong> followed by sibling text " אמנים בספרייה ..." / " artists in the library ..."
        document.querySelectorAll('strong').forEach(s => {
          const next = s.nextSibling && s.nextSibling.nodeValue;
          if (/^\d+$/.test(s.textContent.trim()) && next && /(אמנים בספרייה|artists in the library)/.test(next) && s.textContent !== String(total)) s.textContent = String(total);
        });
      };
      apply();
      [1200, 3500].forEach(ms => setTimeout(apply, ms));
    })
    .catch(() => {});
})();
