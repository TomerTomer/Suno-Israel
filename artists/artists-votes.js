/* Wires the lineup vote buttons to the existing Worker endpoint. No Worker changes.
   Same contract as the old explorer: GET /api/public/artist-votes -> {items:[{artistName,votes}]},
   POST /api/public/artist-votes {artistName}. One vote per artist per day per device is also
   remembered locally, like the old page did. */
window.AIMA_VOTES = (function () {
  'use strict';
  var KEY = 'aima-artist-votes-' + new Date().toISOString().slice(0, 10);
  function readSet() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? new Set(v) : new Set(); }
    catch (e) { return new Set(); }
  }
  return {
    get: function () {
      return fetch('/api/public/artist-votes?fresh=' + Date.now(), { cache: 'no-store', headers: { accept: 'application/json' } })
        .then(function (r) { return r.ok ? r.json() : {}; })
        .then(function (d) {
          var out = {};
          ((d && d.items) || []).forEach(function (it) { if (it && typeof it.artistName === 'string') out[it.artistName] = it.votes || 0; });
          return out;
        });
    },
    cast: function (name) {
      var done = readSet();
      if (done.has(name)) return Promise.resolve({ ok: false, message: 'כבר הצבעתם למייצג הזה היום' });
      return fetch('/api/public/artist-votes', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ artistName: name })
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (r.ok) { done.add(name); try { localStorage.setItem(KEY, JSON.stringify(Array.from(done))); } catch (e) {} }
          return { ok: r.ok, count: j.votes != null ? j.votes : j.count, message: j.message };
        });
      });
    }
  };
})();
