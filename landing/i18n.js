/* PaperScout Landingpage – Sprachumschalter (Deutsch / Englisch).
   Deutsch steht direkt im HTML. Elemente mit data-i18n="schlüssel" bekommen auf Englisch den Text aus EN.
   Die Wahl wird unter „ps_lang“ gespeichert, denselben Schlüssel nutzt die PaperScout-App. */
(function(){
  var SUP = ['de', 'en'], l = null;
  try{
    var q = new URLSearchParams(location.search).get('lang');
    if(SUP.indexOf(q) >= 0){ l = q; localStorage.setItem('ps_lang', q); }
  }catch(e){}
  if(!l){
    try{ var s = localStorage.getItem('ps_lang'); if(s) l = SUP.indexOf(s) >= 0 ? s : 'en'; }catch(e){}
  }
  if(!l) l = /^de\b/i.test(navigator.language || '') ? 'de' : 'en';
  window.PS_LANG = l;
  // Kommt die Seite gerade von einem Sprachwechsel? Dann Stelle und Wisch-Richtung merken (motion.js)
  try{
    var sw = JSON.parse(sessionStorage.getItem('ps_lang_swipe') || 'null');
    if(sw){ sessionStorage.removeItem('ps_lang_swipe'); if('scrollRestoration' in history) history.scrollRestoration = 'manual'; window.PS_LANG_SWIPE = sw; }
  }catch(e){}
  document.documentElement.lang = l;

  var EN = {
    _title: 'PaperScout – Save time, trust your sources',
    nav4b: 'Try PaperScout', cta2b: 'Try it free now →', fin4b: 'Or try it for free right now →', ft2b: 'Try PaperScout',
    q1b: '<summary>Can I use PaperScout already?</summary><p>Yes, you can use a first version for free: set up your thesis, get a plan, find and check sources. Everything stays saved in your browser. PaperScout is still in development; the official launch is in <span data-lp="launch"></span>.</p>',
    nav1: 'Features', nav2: 'Pricing', nav3: 'FAQ', nav4: 'Try the prototype',
    topcta: 'Waitlist',
    tag: 'In development', tag2: 'Launch',
    h1: 'Save time. Trust your sources. <em>Aim for a better grade.</em>',
    lead: 'PaperScout is your thesis companion, from the first source to your defence.',
    cta1: 'Join the waitlist for free', cta2: 'See features ↓',
    note: 'Early-bird price <b data-lp="early"></b> instead of <span data-lp="regular"></span> per month · pay nothing now',
    v1: '<h2>Papers in minutes</h2><p>Describe your topic. You get matching papers and know what comes next.</p>',
    v2: '<h2>Every source checked</h2><p>Score 1–10 based on source quality. Retracted and questionable papers are filtered out.</p>',
    v3: '<h2>Ready for every phase</h2><p>Plan, check before you hand in and practise your defence.</p>',
    refs: 'Data from',
    s1: '<b>250 M</b><span>scholarly works to search</span>',
    s2: '<b>1–10</b><span>score for every paper, based on the quality of its sources</span>',
    s3: '<b>5 phases</b><span>from registration to defence</span>',
    s4: '<b>4 rankings</b><span>for journals: SJR, VHB, ABDC, JUFO</span>',
    fhead: '<p class="kicker">Features</p><h2>Everything your thesis needs</h2><p class="sub">Real screens from the prototype. Click through.</p>',
    t1: '<i>1</i>Find and rate sources', t1p: 'Enter your topic, get matching papers. Each with a score, ranking and reasons.',
    t2: '<i>2</i>Plan your thesis', t2p: 'Phases, deadlines and your next task, matched to your due date.',
    t3: '<i>3</i>Check before you hand in <span class="beta">Beta</span>', t3p: 'Upload your thesis and check length, structure and citations.',
    t4: '<i>4</i>Practise your defence', t4p: 'Talk outline, question trainer and a timed rehearsal.',
    quotes: 'What students say',
    pk: 'Pricing', ph: 'Everything for your thesis. One monthly price.',
    ps: 'Join the waitlist now and pay the early-bird price at launch.',
    pc1: 'PaperScout · Early bird',
    pc2: '<strong data-lp="early"></strong><s>instead of <span data-lp="regular"></span></s>',
    pl: '<li>Search and rate sources as often as you like</li><li>Check your reference list</li><li>Plan with phases, deadlines and checklists</li><li>Submission check before you hand in</li><li>Preparation for your defence</li>',
    pbtn: 'Save your spot, pay nothing now',
    faq: 'Questions and answers',
    q1: '<summary>Is PaperScout available yet?</summary><p>Not quite. PaperScout is in development and launches in <span data-lp="launch"></span>. You can already try a prototype with a sample thesis.</p>',
    q2: '<summary>Will PaperScout write my thesis?</summary><p>No. It helps you find and rate sources, plan, and prepare for your exam. The writing is up to you.</p>',
    q3: '<summary>Why not just use ChatGPT?</summary><p>Chatbots sometimes make up sources. PaperScout only shows papers that really exist and explains why a source is strong or weak.</p>',
    q4: '<summary>Is the submission check AI?</summary><p>Right now it checks with fixed rules: length, structure, citations and style. A content review by AI is in preparation.</p>',
    q5: '<summary>What happens to my data?</summary><p>Your thesis data stays in your browser. For the waitlist we only store what you enter in the form.</p>',
    fin1: 'Ready for a calmer thesis?',
    fin2: 'Lock in the early-bird price of <span data-lp="early"></span> per month.',
    fin3: 'Join the waitlist', fin4: 'Or try the prototype first →',
    ft1: 'A student project · in development', ft2: 'Try the prototype',
    dh: 'Privacy',
    d1: 'When you sign up, we store your email, your answers and where you heard about PaperScout. The data is kept in a Google Form (Google Ireland Ltd.). We only use it to tell you when we launch and to find out whether PaperScout is needed. We delete it no later than six months after launch, or right away if you write to us.',
    d2: 'This page sets no cookies and uses no tracking. Your browser only remembers your language choice. The page is hosted on GitHub Pages (GitHub Inc.), which keeps technically necessary server logs.',
    kh: 'Contact',
    mh: 'Join the waitlist',
    mp: 'Get <b data-lp="early"></b> instead of <span data-lp="regular"></span> per month. You pay nothing now.'
  };

  if(l === 'en'){
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var v = EN[el.getAttribute('data-i18n')]; if(v != null) el.innerHTML = v;
    });
    document.title = EN._title;
    // Bilder der App auf Englisch
    document.querySelectorAll('img[src*="img/app-"]').forEach(function(im){ im.src = im.getAttribute('src').replace('img/app-', 'img/en/app-'); });
    document.querySelectorAll('[data-img*="img/app-"]').forEach(function(b){ b.setAttribute('data-img', b.getAttribute('data-img').replace('img/app-', 'img/en/app-')); });
  }

  if(window.PS_LANG_SWIPE) window.scrollTo(0, window.PS_LANG_SWIPE.y || 0);

  // Seite in der neuen Sprache laden, an derselben Stelle
  function go(code){
    try{
      localStorage.setItem('ps_lang', code);
      sessionStorage.setItem('ps_lang_swipe', JSON.stringify({y: window.scrollY, dir: code === 'en' ? 'r' : 'l'}));
    }catch(e){}
    var u = new URL(location.href); u.searchParams.delete('lang');
    location.replace(u.toString());
  }
  window.PS_goLang = go;

  document.querySelectorAll('[data-setlang]').forEach(function(b){
    var code = b.getAttribute('data-setlang');
    b.setAttribute('aria-pressed', code === l ? 'true' : 'false');
    b.addEventListener('click', function(){
      if(code === l) return;
      if(window.PS_langSwitch) window.PS_langSwitch(code, go); else go(code);
    });
  });
})();
