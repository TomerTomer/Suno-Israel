/* PULSE, issue 2 weekend edition. The older edition does not load this file. */
(function (d) {
  'use strict';
  if (!d || !d.issue || d.issue.number !== 2) return;
  d.cover.img = 'img/weekend-studio.webp';
  d.cover.alt = 'קונסולת מיקס עם פיידרים ומסכים בתאורה כחולה';
  d.cover.credit = 'צילום להמחשה: Ayanangshu Biswas · לא ממשק של Suno';
  d.cover.creditUrl = 'https://unsplash.com/photos/a-professional-audio-mixing-console-with-blue-lighting-fYheZxcB3nM';
  d.cover.license = 'Unsplash';
  d.cover.licenseUrl = 'https://unsplash.com/license';
  d.cover.kicker = 'כתבת השער · מגזין הסופ״ש';
  d.cover.head = 'Suno v6.1: מתי כדאי לעבור ל-wild?';
  d.cover.body = 'ב-14 בדצמבר Suno החלה להפיץ את v6.1 ואת v6.1-wild למנויים. לפי החברה, בשניהם השירה אמורה להיות ברורה יותר ויש פחות זליגה בין ערוצים. ההבדל ביניהם הוא כמה שליטה אתם רוצים: v6.1 מיועד לעבודה לפי הנחיות ברורות, ו-wild נועד לתת יותר כיוונים גם אם כל ניסיון נשמע אחרת.';
  d.cover.detail = 'הריצו אותו פרומפט בשני המודלים. השוו את הפזמון הראשון ואת הסיום, ואז האזינו לערוץ השירה בנפרד. אם יש לכם מלודיה ב-MIDI, בדקו איזו גרסה שומרת עליה טוב יותר. זו הצעה לניסוי, לא תוצאה של מבחן שערכנו.';
  d.stories.forEach(function (s) {
    if (s.id === 'youtube') {
      s.detail = 'חשוב להפריד בין שני ספים: YouTube אומרת שהיא מסמנת שירים ש-AI מילא בהם תפקיד משמעותי, אבל ההחרגה מחלוקת תשלומי המנויים מתייחסת לרצועות שסווגו כאילו נוצרו כולן ב-AI. תגית כשלעצמה לא אומרת שההכנסה ממנויים הופסקה.';
      s.mean = 'אם יש פער בתשלומים, התחילו מהמפיץ: בקשו את סיבת הסיווג של הרצועה ואת התקופה שנפגעה. שמרו סקיצות, ערוצי שירה, קובצי פרויקט ומילים מקוריות. זה תיעוד שימושי, לא הבטחה לשינוי הסיווג.';
    }
    if (s.id === 'taylor-swift-ai') {
      s.detail = 'סוויפט דיברה על כמה סוגים שונים של הטעיה באותה נשימה: תמונה מזויפת, דברים שמייחסים לה מבלי שאמרה אותם, ושירים שנוצרו על בסיס המוזיקה שלה. היא לא הכריזה על כלל חדש או על הליך משפטי בראיון.';
      s.moreSrc = 'https://musically.com/2026/12/03/taylor-swift-talks-ai-music-we-still-need-guardrails-and-gatekeeping/';
      s.moreSite = 'Music Ally';
    }
    if (s.id === 'lyria-4') {
      s.lead = 3;
      s.head = 'מהזמזום לערוץ כלי: מה אפשר לערוך ב-Lyria 4';
      s.body = 'ב-Google Flow Music, לפי Google, אפשר להתחיל מרעיון מוקלט: זמזום, ריף, לופ תופים או קטע שירה. ההקלטה משמשת נקודת ייחוס למלודיה, לקולות או לסגנון. אחר כך אפשר לערוך חלק מהשיר או ערוץ מסוים, במקום לייצר את הכול מחדש.';
      s.detail = 'Google מתארת גם אפשרות לתרגם מילים תוך שמירה על המלודיה. בדוגמה שהיא מביאה מהעבודה עם צמד הדיג׳יים Mathame, הקלטת הרעיון שימשה נקודת פתיחה לסקיצה שאפשר לשנות באולפן.';
      s.mean = 'לניסוי קטן, התחילו מארבע תיבות שהקלטתם בעצמכם. נסו לשנות רק את הכלי, ובדקו אם הקצב והמרווחים שחשובים לכם נשמרים.';
    }
  });
  // Dec 20 editorial follow-up. Keep the approved cover and the three main stories in place.
  d.stories.push(
    {
      id: 'suno-spin-dec17', kind: 'text', tag: 'חדש באולפן', date: '17.12.2026', iso: '2026-12-17',
      head: 'Suno Spin: משנים את הסאונד תוך כדי האזנה',
      body: 'ב-Spin בוחרים נקודת פתיחה ומשנים מרכיבים כמו סגנון, קצב, כלי נגינה או שירה מתוך הנגן. לפי Suno, השינויים משפיעים על השירים הבאים ברצף, לא על השיר שמתנגן כרגע. אפשר לחזור לשילוב קודם דרך ההיסטוריה.',
      mean: 'חפשו Start a Spin במסך הבית באפליקציית Suno (גרסה 1.101 ומעלה, ב-iOS או ב-Android). נסו לשנות רק מרכיב אחד כדי לשמוע מה הוא עושה. ל-Spin יש מכסה חודשית נפרדת מהקרדיטים הרגילים.',
      src: 'https://suno.com/blog/start-a-spin-a-new-way-to-create-on-suno', site: 'Suno',
      moreSrc: 'https://help.suno.com/en/articles/15345601', moreSite: 'מרכז העזרה של Suno',
      urls: ['https://suno.com/blog/start-a-spin-a-new-way-to-create-on-suno', 'https://help.suno.com/en/articles/15345601', 'https://musically.com/2026/12/18/suno-launches-spin-feature-and-rolls-out-v6-1-model-updates/']
    },
    {
      id: 'spotify-remix-royalties-dec17', kind: 'text', tag: 'רישוי ותמלוגים', date: '17.12.2026', iso: '2026-12-17',
      head: 'איך Spotify עשויה לשלם על רמיקסים ב-AI?',
      body: 'לפי דיווח של Billboard, התוכנית לכלי הרמיקסים העתידי כוללת שלושה מסלולי תשלום לכותבי שירים: על שימוש ביצירה לאימון, על יצירת רמיקס או קאבר שמסתמך עליה, ועל השמעות של הגרסה החדשה. זו תוכנית שדווחה, לא תעריפים רשמיים או תשלום שאפשר לקבל כיום מהכלי.',
      mean: 'לפי אותו דיווח, Kobalt ו-Peermusic הודיעו לכותבים שלהן על מנגנון שההשתתפות בו היא ברירת המחדל, אלא אם מבקשים לצאת. זה לא כלל לכל היוצרים: אם קיבלתם הודעה, בדקו אצל המו״ל מה היא כוללת ואם צריך להשיב.',
      src: 'https://www.billboard.com/pro/how-payments-from-spotify-ai-remixing-will-work/', site: 'Billboard',
      moreSrc: 'https://musically.com/2026/12/17/report-spotify-ai-remix-tool-will-pay-royalties-in-three-ways/', moreSite: 'Music Ally',
      urls: ['https://www.billboard.com/pro/how-payments-from-spotify-ai-remixing-will-work/', 'https://musically.com/2026/12/17/report-spotify-ai-remix-tool-will-pay-royalties-in-three-ways/']
    }
  );
  d.weekend = [
    {
      id: 'bbc-chart', tag: 'רדיו ומצעדים', date: '14.12.2026',
      head: 'מקום 20 בבריטניה, בלי השמעה בתוכנית המצעד',
      body: 'שיר המחאה שנוצר ב-AI, Touched by the BBC של Crewkerne Gazette, הגיע למקום ה-20 במצעד הסינגלים הבריטי. לפי Music Ally, ה-BBC בחרה שלא להשמיע אותו בתוכנית המצעד השבועית שלה.',
      detail: 'השיר עצמו נשאר במצעד הרשמי. במקרה הזה, החלטת העריכה של תחנת רדיו לא שינתה את הדירוג.',
      img: 'img/weekend-radio.webp', alt: 'בניין New Broadcasting House של ה-BBC בלונדון',
      credit: 'צילום: Fred Romero · BBC בלונדון · תצוגה חתוכה',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:London_-_New_BBC_Broadcasting_House.jpg', license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      src: 'https://www.officialcharts.com/songs/crewkerne-gazette-touched-by-the-bbc/', site: 'Official Charts',
      moreSrc: 'https://musically.com/2026/12/14/bbcs-chart-show-wont-play-ai-protest-song-touched-by-the-bbc/', moreSite: 'Music Ally',
      urls: ['https://www.officialcharts.com/songs/crewkerne-gazette-touched-by-the-bbc/', 'https://musically.com/2026/12/14/bbcs-chart-show-wont-play-ai-protest-song-touched-by-the-bbc/']
    },
    {
      id: 'vaelis', tag: 'על שולחן העבודה', date: '13.12.2026',
      head: 'Vaelis: לקחת סאונד קיים ולהפוך אותו לכלי',
      body: 'הסמפלר של Tensorpunk מעבד דגימות שכבר בחרתם ומאפשר לנגן את התוצאה במקלדת MIDI. אפשר גם לסמן אזור בהקלטה וליצור מחדש רק אותו, או לפצל את התוצאה לערוצי שירה, תופים ובס.',
      detail: 'העיבוד מתבצע במחשב שלכם, לא בתור בענן. הכלי עובד עצמאית או כתוסף, אבל בדקו את דרישות החומרה: במק יש תמיכה ב-Apple Silicon בלבד.',
      steps: ['בחרו דגימה', 'עצבו מחדש את הקטע', 'נגנו או ייצאו אודיו'],
      src: 'https://tensorpunk.com/product/vaelis/', site: 'Tensorpunk',
      moreSrc: 'https://www.synthtopia.com/content/2026/12/13/tensorpunk-releases-vaelis-neural-resampler-for-sound-design-dj-performance/', moreSite: 'Synthtopia',
      urls: ['https://tensorpunk.com/product/vaelis/', 'https://www.synthtopia.com/content/2026/12/13/tensorpunk-releases-vaelis-neural-resampler-for-sound-design-dj-performance/']
    },
    {
      id: 'sweden-labels', tag: 'מספר השבוע', date: '09.12.2026',
      head: '80% בסקר שוודי רוצים סימון לשירים שנוצרו כולם ב-AI',
      body: 'בסקר של IFPI Sweden, ארבעה מתוך חמישה נשאלים רצו שמוזיקה שנוצרה כולה ב-AI תסומן בבירור, לעומת 65% ב-2023. 75% התנגדו לשימוש במוזיקה או בקול של אמנים לאימון AI בלי רשות.',
      detail: 'הסקר נערך באוקטובר בקרב 1,600 נשאלים בני 13 עד 64 בשוודיה. זו עמדת הנשאלים, לא חוק חדש ולא כלל לסימון כל שיר שנעזר ב-AI.',
      img: 'img/weekend-label.webp', alt: 'מחט פטיפון מנגנת תקליט שחור עם תווית בהירה',
      credit: 'צילום להמחשה: Brett Jordan', creditUrl: 'https://unsplash.com/photos/black-and-white-vinyl-record-O1MOqcicWhA',
      license: 'Unsplash', licenseUrl: 'https://unsplash.com/license',
      src: 'https://www.ifpi.se/2026/12/09/four-in-five-swedes-want-fully-ai-generated-music-to-be-clearly-labelled/', site: 'IFPI Sweden',
      moreSrc: 'https://www.digitalmusicnews.com/2026/12/09/ifpi-sweden-ai-music-labels-study/', moreSite: 'Digital Music News',
      urls: ['https://www.ifpi.se/2026/12/09/four-in-five-swedes-want-fully-ai-generated-music-to-be-clearly-labelled/', 'https://www.digitalmusicnews.com/2026/12/09/ifpi-sweden-ai-music-labels-study/']
    }
  ];
})(window.AIMA_MAG);
