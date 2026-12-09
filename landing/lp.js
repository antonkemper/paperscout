/* PaperScout Landingpage – gemeinsame Logik für alle Varianten:
   Preise einsetzen, Anmeldeformular, Kanal-Tracking (?ch=…), Versand an Google Formulare. */
(function(){
  const C = window.PS_LP || {}, EN = window.PS_LANG === 'en';
  const P = Object.assign({}, C.price || {}, EN && C.price && C.price.en || {});
  const LAUNCH = EN && C.launchEn || C.launch;
  const variant = document.documentElement.dataset.variant || '?';
  const qs = new URLSearchParams(location.search);
  const ch = (qs.get('ch') || qs.get('utm_source') || sessionStorage.getItem('ps_lp_ch') || 'direkt').slice(0, 60);
  sessionStorage.setItem('ps_lp_ch', ch);
  const esc = s=>String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // Google Formular: aus dem vorausgefüllten Link die Feld-IDs lesen
  function formCfg(){
    const u = C.form && C.form.prefill; if(!u) return null;
    try{
      const x = new URL(u), m = x.pathname.match(/\/forms\/d\/e\/([^/]+)\//), map = {};
      x.searchParams.forEach((v, k)=>{ if(k.startsWith('entry.')) map[v.trim().toUpperCase()] = k; });
      return m && map.EMAIL ? {action:'https://docs.google.com/forms/d/e/' + m[1] + '/formResponse', map} : null;
    }catch(e){ return null; }
  }
  const FORM = formCfg();

  // Eigenes Google Formular (form.url): Buttons führen direkt dorthin, Kanal wird vorausgewählt
  const FURL = C.form && C.form.url;
  function formLink(){
    try{
      const u = new URL(FURL), F = C.form, k = ch.toLowerCase().split(/[-_ .]/)[0], v = F.channelMap && F.channelMap[k];
      if(v && F.channelEntry){ u.searchParams.set('usp', 'pp_url'); u.searchParams.set(F.channelEntry, v); }
      return u.toString();
    }catch(e){ return FURL; }
  }

  // Texte aus der Konfiguration einsetzen
  const vals = {early:P.early, regular:P.regular, unit:P.unit, scope:P.scope, access:P.access, earlyFor:P.earlyFor, launch:LAUNCH};
  document.querySelectorAll('[data-lp]').forEach(el=>{ const v = vals[el.dataset.lp]; if(v != null) el.textContent = v; });
  document.querySelectorAll('[data-lp-demo]').forEach(a=>{ a.href = C.demo || '../../v4-demo/'; });
  document.querySelectorAll('[data-lp-contact]').forEach(el=>{
    el.innerHTML = C.contact ? `<a href="mailto:${esc(C.contact)}">${esc(C.contact)}</a>` : (EN ? 'to follow' : 'folgt');
  });

  // Echte Zitate (nur wenn vorhanden)
  document.querySelectorAll('[data-lp-quotes]').forEach(box=>{
    const q = (C.quotes || []).filter(x=>x && x.text);
    const sec = box.closest('[data-lp-quotes-sec]') || box;
    if(!q.length){ sec.hidden = true; return; }
    box.innerHTML = q.map(x=>`<figure class="lpq"><blockquote>„${esc(x.text)}“</blockquote><figcaption>${esc(x.who || '')}</figcaption></figure>`).join('');
  });

  // Anmeldeformular
  const PRICE_OPTS = ['Passt, würde ich zahlen', 'Zu teuer', 'Günstig, würde auch mehr zahlen', 'Würde nichts dafür zahlen'];
  let n = 0;
  function formHTML(){
    const id = 'f' + (++n);
    return `
      <div class="lpf-row"><label for="${id}e">E-Mail</label>
        <input id="${id}e" name="email" type="email" required autocomplete="email" placeholder="name@uni.de"></div>
      <div class="lpf-row"><label for="${id}u">Wofür würdest du PaperScout nutzen?</label>
        <input id="${id}u" name="use" type="text" maxlength="300" placeholder="z. B. Bachelorarbeit in BWL, Abgabe im März"></div>
      <fieldset class="lpf-price"><legend>Frühbucherpreis: <b>${esc(P.early)}</b> ${esc(P.unit)}. Wie findest du das?</legend>
        ${PRICE_OPTS.map((o, i)=>`<label class="lpf-opt"><input type="radio" name="price" value="${esc(o)}" ${i===0?'required':''}><span>${esc(o)}</span></label>`).join('')}
      </fieldset>
      <div class="lpf-row lpf-pay"><label for="${id}p">Was wäre es dir wert? <span class="lpf-opt-l">(optional)</span></label>
        <input id="${id}p" name="pay" type="text" inputmode="decimal" maxlength="40" placeholder="z. B. 10 €"></div>
      <label class="lpf-ok"><input type="checkbox" name="ok" required><span>Ich möchte zum Start per E-Mail informiert werden. Abmelden geht jederzeit (<a href="#datenschutz">Datenschutz</a>).</span></label>
      <button class="lpf-btn" type="submit">Auf die Warteliste</button>
      <p class="lpf-note">Kostenlos und unverbindlich. Du zahlst jetzt nichts.</p>
      <p class="lpf-err" role="alert" hidden></p>`;
  }
  function doneHTML(){
    return `<div class="lpf-done" role="status" tabindex="-1">
      <div class="lpf-done-ic" aria-hidden="true">✓</div>
      <p class="lpf-done-h">Du stehst auf der Warteliste.</p>
      <p>Wir melden uns zum Start im ${esc(C.launch || '')}. Dein Frühbucherpreis von ${esc(P.early)} ist dir sicher.</p>
      <p>Kennst du jemanden, der gerade an der Thesis sitzt?</p>
      <button type="button" class="lpf-btn lpf-share">Link teilen</button>
    </div>`;
  }
  function shareLink(){ return new URL('../../start/?ch=empfehlung', location.href).toString(); }
  function wireDone(box){
    box.querySelector('.lpf-share').addEventListener('click', async e=>{
      const url = shareLink(), b = e.currentTarget;
      if(navigator.share){ try{ await navigator.share({title:'PaperScout', text:'Der Begleiter für deine Thesis', url}); return; }catch(_){ } }
      try{ await navigator.clipboard.writeText(url); b.textContent = 'Link kopiert'; }catch(_){ prompt('Link kopieren:', url); }
    });
  }
  function showDone(form){ form.innerHTML = doneHTML(); form.classList.add('is-done'); wireDone(form); }

  document.querySelectorAll('[data-lp-form]').forEach(form=>{
    form.noValidate = false;
    if(FURL){
      form.innerHTML = `<p class="lpf-gf">${EN ? 'You sign up with a short Google Form (about 2 minutes). Free and with no obligation.' : 'Die Anmeldung läuft über ein kurzes Google Formular (rund 2 Minuten, auf Englisch). Kostenlos und unverbindlich.'}</p>
        <a class="lpf-btn lpf-link" href="${esc(formLink())}" target="_blank" rel="noopener">${EN ? 'Sign up' : 'Zur Anmeldung'} ↗</a>
        <p class="lpf-note">${EN ? 'You pay nothing now.' : 'Du zahlst jetzt nichts.'}</p>`;
      return;
    }
    if(localStorage.getItem('ps_lp_joined')){ showDone(form); return; }
    form.innerHTML = formHTML();
    form.addEventListener('submit', async e=>{
      e.preventDefault();
      const f = new FormData(form), btn = form.querySelector('.lpf-btn'), err = form.querySelector('.lpf-err');
      const data = {EMAIL:f.get('email').trim(), NUTZUNG:(f.get('use')||'').trim(), PREIS:f.get('price')||'', ZAHLEN:(f.get('pay')||'').trim(), KANAL:ch, VARIANTE:variant};
      btn.disabled = true; btn.textContent = 'Wird gesendet …'; err.hidden = true;
      try{
        if(FORM){
          const body = new URLSearchParams();
          Object.entries(data).forEach(([k, v])=>{ if(FORM.map[k]) body.append(FORM.map[k], v); });
          await fetch(FORM.action, {method:'POST', mode:'no-cors', body});
        } else {
          console.warn('[PaperScout] Formular nicht verbunden. Diese Anmeldung wurde NICHT gespeichert:', data);
          await new Promise(r=>setTimeout(r, 500));
        }
        localStorage.setItem('ps_lp_joined', '1');
        document.querySelectorAll('[data-lp-form]').forEach(showDone);
        const d = form.querySelector('.lpf-done'); d && d.focus();
      }catch(x){
        btn.disabled = false; btn.textContent = 'Auf die Warteliste';
        err.textContent = 'Das hat nicht geklappt. Prüf deine Verbindung und versuch es noch einmal.'; err.hidden = false;
      }
    });
  });

  // Call to Action: zum Formular springen oder Dialog öffnen
  const modal = document.getElementById('lpModal');
  function openForm(){
    if(modal){
      modal.hidden = false; document.body.classList.add('lp-lock');
      setTimeout(()=>{ (modal.querySelector('input[type=email]') || modal.querySelector('.lpf-done'))?.focus(); }, 30);
      return;
    }
    const t = document.getElementById('anmelden'); if(!t) return;
    t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'center'});
    setTimeout(()=>{ const i = t.querySelector('input[type=email]'); i && i.focus({preventScroll:true}); }, 450);
  }
  function closeForm(){ if(!modal) return; modal.hidden = true; document.body.classList.remove('lp-lock'); }
  if(FURL){
    const link = formLink();
    document.querySelectorAll('[data-cta]').forEach(b=>{ b.href = link; b.target = '_blank'; b.rel = 'noopener'; });
  } else {
    document.querySelectorAll('[data-cta]').forEach(b=>b.addEventListener('click', e=>{ e.preventDefault(); openForm(); }));
  }
  if(modal){
    modal.addEventListener('click', e=>{ if(e.target === modal || e.target.closest('[data-close]')) closeForm(); });
    document.addEventListener('keydown', e=>{ if(e.key === 'Escape' && !modal.hidden) closeForm(); });
  }

  // Hinweis fürs Team, solange das Formular nicht verbunden ist
  if(!FORM && !FURL){
    const b = document.createElement('div');
    b.className = 'lp-setup';
    b.innerHTML = 'Testmodus: Das Anmeldeformular ist noch nicht verbunden. Anmeldungen werden nicht gespeichert. <a href="../#formular">Jetzt verbinden</a>';
    document.body.prepend(b);
  }
})();
