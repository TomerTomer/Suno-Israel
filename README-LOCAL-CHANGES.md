# A.I.M.A site: full source with local changes (not live)

Base: live repo TomerTomer/Suno-Israel at commit c1635ef (what is live today).
This zip = that base + 10 local commits, head 72bff8d. Nothing here was pushed or published.

## Local changes on top of the live site
- Fix notes: counts script (aima-counts-20261201.js), genre normalizer (scripts/normalize-genres.mjs, wired into scripts/sync-artists.mjs), 11 missing canonical tags, duplicate home canonical removed, trailing-slash links in 24 files, bidi fix on /artists.
- New home (injected after the page loads): aima-home-20261201.js + aima-home-20261201.css, linked from index.html. All styles are scoped to the home (class .ph / html.ph-on). Delete those two lines in index.html to get the old home back.
- Sections: hero + ON AIR ZIK card, creator tiles, name marquee, "start with Suno" band, PULSE headlines (reads /api/public/content?type=news&limit=3, hidden if empty), 5 "what do you feel like" rows, this week (live countdown, song of the week, artist of the month), subscribe block, join block with the tagline.
- Fortune cookie: client-side only, 20 Hebrew fortunes and 12 song ideas inside aima-home-20261201.js. No API.
- content/community-overrides.json: Thursday weekly TikTok live entry (Dec 3, 18:45, expires Dec 4).
- Current look = palette C, sleek/minimal pass (Tomer did not accept it; it is the last iteration, not a final design).

## Not live / not tested
- Not deployed, not pushed. Only checked in headless Chrome at 1280px and 420px. Not tested on real phones, tablets, or Safari.
- Subscribe form was never submitted with a real email (posts to /api/public/subscribe).
- /en home is still the old one. Song-of-the-week thumbnail and the "add me to library" Google Form link are unchanged from the live site.
- The ZIK card links to zikairadio.com (no stream URL exists).
- The home depends on the existing Worker, /api/* and R2, which were not touched.

## Not included
No secrets, keys, tokens or .git history. Publishing needs the GitHub key held by Tomer, not part of this zip.
