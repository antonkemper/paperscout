/* PaperScout Landingpage – Motion Design (Variante C und v5):
   - Funktionen: Klick oder Wischen (Finger/Maus), Bilder gleiten wie ein Karussell, Markierung gleitet mit
   - Sprache: Regler gleitet und lässt sich ziehen, die Seite wischt beim Wechsel heraus und herein
   - Einblenden beim Scrollen, Zähler, Schatten der Kopfzeile
   Bei „Bewegung reduzieren“ funktioniert alles, nur ohne Animationen. */
(function(){
  const html = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motion = html.classList.contains('motion') && !reduced;
  const EN = window.PS_LANG === 'en';
  window.PS_MOTION = true;

  /* ---------- Funktionen: Tabs + Wisch-Karussell ---------- */
  const tabs = [...document.querySelectorAll('.tablist .tab')];
  const panel = document.getElementById('pnl');
  if(tabs.length && panel){
    const SIZE = {'app-results':[1200,853], 'app-home':[1200,750], 'app-check':[1200,1159], 'app-defense':[1200,797]};
    const list = tabs[0].parentElement;
    const ind = document.createElement('span'); ind.className = 'tab-ind'; ind.setAttribute('aria-hidden', 'true');
    list.prepend(ind); list.classList.add('has-ind');

    const track = document.createElement('div'); track.className = 'ptrack';
    const slides = tabs.map((t, i)=>{
      const im = new Image(), key = (t.dataset.img.match(/app-[a-z]+/) || [''])[0], sz = SIZE[key] || [1200, 800];
      im.width = sz[0]; im.height = sz[1]; im.alt = t.dataset.alt || ''; im.draggable = false; im.decoding = 'async';
      im.loading = i === 0 ? 'eager' : 'lazy'; im.src = t.dataset.img;
      track.appendChild(im); return im;
    });
    panel.textContent = ''; panel.appendChild(track); panel.classList.add('carousel');

    const dots = document.createElement('div'); dots.className = 'pdots';
    tabs.forEach((t, i)=>{
      const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1;
      b.setAttribute('aria-label', (t.querySelector('h3') || t).textContent.trim());
      b.addEventListener('click', e=>{ e.stopPropagation(); sel(i); }); dots.appendChild(b);
    });
    const hint = document.createElement('span'); hint.textContent = EN ? '← swipe →' : '← wischen →'; hint.setAttribute('aria-hidden', 'true');
    dots.appendChild(hint);
    panel.appendChild(dots);

    let cur = Math.max(0, tabs.findIndex(t=>t.getAttribute('aria-selected') === 'true'));
    function place(animate){
      const t = tabs[cur], els = [ind, track, panel];
      if(!animate) els.forEach(x=>x.style.transition = 'none');
      ind.style.height = t.offsetHeight + 'px';
      ind.style.transform = 'translateY(' + t.offsetTop + 'px)';
      track.style.transform = 'translateX(' + (-cur * 100) + '%)';
      panel.style.height = slides[cur].offsetHeight + 'px';
      if(!animate){ void panel.offsetHeight; els.forEach(x=>x.style.transition = ''); }
    }
    function sel(i, focus){
      cur = Math.max(0, Math.min(tabs.length - 1, i));
      tabs.forEach((x, j)=>{ const on = j === cur; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
      slides[cur].loading = 'eager';
      slides.forEach((s, j)=>{ if(j === cur) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true'); });
      [...dots.querySelectorAll('button')].forEach((d, j)=>d.classList.toggle('on', j === cur));
      place(true);
      if(focus) tabs[cur].focus();
    }
    tabs.forEach((t, i)=>{
      t.addEventListener('click', ()=>sel(i));
      t.addEventListener('keydown', e=>{
        if(e.key === 'ArrowDown' || e.key === 'ArrowRight'){ e.preventDefault(); sel((i + 1) % tabs.length, true); }
        if(e.key === 'ArrowUp' || e.key === 'ArrowLeft'){ e.preventDefault(); sel((i - 1 + tabs.length) % tabs.length, true); }
      });
    });
    sel(cur); place(false);
    addEventListener('resize', ()=>place(false));
    addEventListener('load', ()=>place(false));

    // Wischen mit Finger oder Maus
    let down = false, drag = false, sx = 0, sy = 0, dx = 0, w = 1, t0 = 0;
    panel.addEventListener('pointerdown', e=>{
      if(e.button !== 0 || e.target.closest('.pdots')) return;
      down = true; drag = false; sx = e.clientX; sy = e.clientY; dx = 0; w = panel.offsetWidth; t0 = performance.now();
    });
    panel.addEventListener('pointermove', e=>{
      if(!down) return;
      const mx = e.clientX - sx, my = e.clientY - sy;
      if(!drag){
        if(Math.abs(mx) > 8 && Math.abs(mx) > Math.abs(my)){ drag = true; t0 = performance.now(); panel.setPointerCapture(e.pointerId); panel.classList.add('dragging'); }
        else if(Math.abs(my) > 10) down = false;
        return;
      }
      dx = mx;
      if((cur === 0 && dx > 0) || (cur === tabs.length - 1 && dx < 0)) dx *= .3;   // Widerstand am Rand
      track.style.transform = 'translateX(calc(' + (-cur * 100) + '% + ' + dx + 'px))';
    });
    function end(){
      if(!down) return; down = false;
      if(!drag) return;
      panel.classList.remove('dragging'); hint.remove();
      const v = dx / Math.max(1, performance.now() - t0);
      let n = cur;
      if(dx < -w * .16 || v < -.45) n = cur + 1;
      else if(dx > w * .16 || v > .45) n = cur - 1;
      sel(n);
    }
    panel.addEventListener('pointerup', end);
    panel.addEventListener('pointercancel', end);

    // Beim ersten Sichtbarwerden: alle Bilder laden und kurz „anstupsen“, damit man das Wischen sieht
    const pio = new IntersectionObserver(es=>{
      if(!es.some(x=>x.isIntersecting)) return;
      pio.disconnect();
      slides.forEach(s=>s.loading = 'eager');
      if(motion && track.animate){
        const base = 'translateX(' + (-cur * 100) + '%)';
        track.animate([{transform:base}, {transform:'translateX(calc(' + (-cur * 100) + '% - 56px))'}, {transform:base}],
                      {duration:1100, delay:700, easing:'cubic-bezier(.45,0,.2,1)'});
      }
    }, {threshold:.6});
    pio.observe(panel);
  }

  /* ---------- Sprachumschalter: gleitender, ziehbarer Regler ---------- */
  const lang = document.querySelector('.lang');
  if(lang){
    const btns = [...lang.querySelectorAll('[data-setlang]')];
    const cur = window.PS_LANG || 'de';
    const btnOf = c=>btns.find(b=>b.dataset.setlang === c) || btns[0];
    const thumb = document.createElement('span'); thumb.className = 'lang-thumb'; thumb.setAttribute('aria-hidden', 'true');
    lang.prepend(thumb); lang.classList.add('has-thumb');
    function thumbTo(b, animate){
      if(!animate) thumb.style.transition = 'none';
      thumb.style.width = b.offsetWidth + 'px'; thumb.style.transform = 'translateX(' + b.offsetLeft + 'px)';
      if(!animate){ void thumb.offsetWidth; thumb.style.transition = ''; }
    }
    thumbTo(btnOf(cur), false);
    addEventListener('resize', ()=>thumbTo(btnOf(cur), false));
    const press = c=>btns.forEach(b=>b.setAttribute('aria-pressed', b.dataset.setlang === c ? 'true' : 'false'));

    // wird von i18n.js beim Klick aufgerufen; go() lädt die Seite in der neuen Sprache
    window.PS_langSwitch = function(code, go){
      if(code === cur) return;
      press(code); thumbTo(btnOf(code), true);
      if(!motion){ setTimeout(()=>go(code), 180); return; }
      html.classList.add(btns.indexOf(btnOf(code)) > btns.indexOf(btnOf(cur)) ? 'lp-out-l' : 'lp-out-r');
      setTimeout(()=>go(code), 340);
    };

    // Regler ziehen
    let down = false, drag = false, sx = 0, x0 = 0, x = 0, suppress = false;
    const minX = ()=>btns[0].offsetLeft, maxX = ()=>btns[btns.length - 1].offsetLeft;
    lang.addEventListener('pointerdown', e=>{ if(e.button !== 0) return; down = true; drag = false; sx = e.clientX; x0 = x = btnOf(cur).offsetLeft; });
    lang.addEventListener('pointermove', e=>{
      if(!down) return;
      const d = e.clientX - sx;
      if(!drag){ if(Math.abs(d) < 5) return; drag = true; lang.setPointerCapture(e.pointerId); lang.classList.add('dragging'); thumb.style.transition = 'none'; }
      x = Math.max(minX(), Math.min(maxX(), x0 + d));
      thumb.style.transform = 'translateX(' + x + 'px)';
    });
    function up(){
      if(!down) return; down = false;
      if(!drag) return;
      lang.classList.remove('dragging'); thumb.style.transition = '';
      suppress = true; setTimeout(()=>suppress = false, 400);
      const target = (x > (minX() + maxX()) / 2 ? btns[btns.length - 1] : btns[0]).dataset.setlang;
      if(target === cur || !window.PS_goLang) thumbTo(btnOf(cur), true);
      else window.PS_langSwitch(target, window.PS_goLang);
    }
    lang.addEventListener('pointerup', up);
    lang.addEventListener('pointercancel', up);
    lang.addEventListener('click', e=>{ if(suppress){ e.stopPropagation(); e.preventDefault(); } }, true);
  }

  /* ---------- Kopfzeile: Schatten beim Scrollen ---------- */
  const top = document.querySelector('.top');
  if(top){ const f = ()=>top.classList.toggle('scrolled', scrollY > 8); addEventListener('scroll', f, {passive:true}); f(); }

  /* ---------- Nach dem Sprachwechsel an derselben Stelle bleiben ---------- */
  if(window.PS_LANG_SWIPE) scrollTo(0, window.PS_LANG_SWIPE.y || 0);

  /* ---------- Einblenden beim Scrollen + Zähler ---------- */
  const RV = '.hero .tag,.hero h1,.hero .lead,.hero-cta,.hero-note,.val,.stage,.refs .wrap,.stat,.kicker,.sec h2,.sec .sub,.tab,.panel,.pcard,.faq details,.final > *';
  const items = [...document.querySelectorAll(RV)];
  function count(el){
    const b = el.querySelector('b'); if(!b) return;
    const m = b.textContent.match(/^(\d+)([\s\S]*)$/); if(!m) return;
    const n = +m[1], rest = m[2]; if(n < 3 || /^[–-]/.test(rest)) return;
    const t0 = performance.now(), D = 1200;
    (function f(t){ const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3); b.textContent = Math.round(n * e) + rest; if(p < 1) requestAnimationFrame(f); })(t0);
  }
  if(!motion || !('IntersectionObserver' in window)){
    items.forEach(el=>el.classList.add('rvon'));
  } else {
    if(html.classList.contains('lp-in-l') || html.classList.contains('lp-in-r')){
      // Nach dem Sprachwechsel: was schon sichtbar ist, sofort zeigen (die Seite wischt als Ganzes herein)
      html.classList.add('rv-instant');
      items.forEach(el=>{ const r = el.getBoundingClientRect(); if(r.top < innerHeight && r.bottom > 0) el.classList.add('rvon'); });
      requestAnimationFrame(()=>requestAnimationFrame(()=>html.classList.remove('rv-instant')));
      setTimeout(()=>html.classList.remove('lp-in-l', 'lp-in-r'), 800);
    }
    const io = new IntersectionObserver(es=>{
      let k = 0;
      es.forEach(en=>{
        if(!en.isIntersecting) return;
        const el = en.target; io.unobserve(el);
        el.style.setProperty('--d', Math.min(k++ * .08, .56) + 's');
        el.classList.add('rvon');
        if(el.classList.contains('stat')) count(el);
      });
    }, {rootMargin:'0px 0px -6% 0px', threshold:.12});
    items.forEach(el=>{ if(!el.classList.contains('rvon')) io.observe(el); });
  }
})();
