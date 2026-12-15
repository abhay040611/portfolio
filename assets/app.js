/* Abhay Yadav — Compact Portfolio JS (Zero dependencies, smooth animations) */
(() => {
  'use strict';

  const D = window.PORTFOLIO_DATA;
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');

  const ICON = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5l12 7-12 7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/></svg>',
    sndOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M23 9l-6 6M17 9l6 6"/></svg><span>Sound off</span>',
    sndOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/></svg><span>Sound on</span>'
  };

  document.documentElement.classList.add('js');

  /* ── Render 3 curated work cards with stagger ── */
  $('work-grid').innerHTML = D.projects
    .map(
      (p, i) => `
      <article class="proj-card rv" style="--st:${i * 90}ms" data-id="${p.id}">
        <button class="proj-open" type="button" data-open="${p.id}" aria-label="Compare before and after: ${esc(p.title)}">
          <span class="proj-before-bar">
            <img src="${p.rawPoster}" alt="Raw landscape frame for ${esc(p.title)}" width="640" height="360" loading="lazy">
            <span class="proj-before-info">
              <span class="badge">Before</span>
              <span class="tnum">Raw · ${p.rawFileSeconds} s</span>
            </span>
            <span class="proj-play-icon">${ICON.play}</span>
          </span>
          <span class="proj-poster">
            <img src="${p.finalPoster}" alt="Final vertical reel frame for ${esc(p.title)}" width="540" height="960" loading="lazy">
            <span class="badge badge-after">After</span>
          </span>
        </button>
        <div class="proj-body">
          <div class="proj-meta-top">
            <span class="tnum">${p.num} · ${esc(p.category)}</span>
            <span class="badge">Demo</span>
          </div>
          <h3>${esc(p.title)}</h3>
          <p class="proj-specs tnum">${p.selectedSeconds} s → <strong>${p.finalSeconds} s reel</strong></p>
          <div class="proj-actions">
            <button class="btn btn-primary btn-sm" type="button" data-open="${p.id}">Before / after</button>
            <a class="btn btn-sm" href="#case-${p.id}">Case study</a>
          </div>
        </div>
      </article>`
    )
    .join('');

  /* Hover muted video preview on desktop cards */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.proj-card').forEach((card) => {
      let vid = null;
      let timer = null;
      const stop = () => {
        clearTimeout(timer);
        if (vid) {
          const old = vid;
          vid = null;
          old.pause();
          old.remove();
        }
      };
      card.addEventListener('mouseenter', () => {
        timer = setTimeout(() => {
          if (dlg.open || document.body.classList.contains('case-open')) return;
          const nv = document.createElement('video');
          nv.className = 'pvvid';
          nv.src = `media/after_${card.dataset.id}.mp4`;
          nv.muted = true;
          nv.loop = true;
          nv.playsInline = true;
          nv.preload = 'auto';
          vid = nv;
          nv.addEventListener('canplay', () => { if (vid === nv) nv.classList.add('on'); }, { once: true });
          card.querySelector('.proj-poster').appendChild(nv);
          nv.play().catch(() => { if (vid === nv) stop(); });
        }, 150);
      });
      card.addEventListener('mouseleave', stop);
      card.addEventListener('click', stop);
    });
  }

  /* ── Synchronized Before / After pair player ── */
  const players = [];
  function createPairPlayer(host) {
    host.innerHTML = `
      <div class="pair-grid">
        <div>
          <div class="pv-head"><span class="badge">Before</span><span class="js-raw-label"></span></div>
          <div class="pv-box pv-box-raw"><video playsinline preload="none" loop aria-label="Before: raw footage"></video></div>
          <ul class="pv-tags"><li>16:9 landscape</li><li>No captions</li><li>Original pacing</li></ul>
        </div>
        <div class="pv-fin">
          <div class="pv-head"><span class="badge badge-after">After</span><span class="js-fin-label"></span></div>
          <div class="pv-box pv-box-fin"><video playsinline preload="none" loop aria-label="After: final reel"></video></div>
          <ul class="pv-tags js-fin-tags"></ul>
        </div>
      </div>
      <div class="pbar">
        <button class="btn btn-primary btn-sm js-play" type="button">${ICON.play}<span>Play both</span></button>
        <button class="btn btn-sm js-reset" type="button" aria-label="Restart both">${ICON.reset}</button>
        <span class="pbar-sp"></span>
        <span class="seg" role="group" aria-label="Audio source">
          <button type="button" data-audio="raw" aria-pressed="false">Hear before</button>
          <button type="button" data-audio="fin" aria-pressed="true">Hear after</button>
          <button type="button" data-audio="off" aria-pressed="false">Mute</button>
        </span>
      </div>
      <div class="prog-row">
        <div class="prog-item"><span class="seek-bar" role="slider" tabindex="0" aria-valuemin="0" aria-valuenow="0" aria-label="Seek raw footage"><i></i></span><span class="tnum js-time">Before 0:00 / 0:00</span></div>
        <div class="prog-item"><span class="seek-bar" role="slider" tabindex="0" aria-valuemin="0" aria-valuenow="0" aria-label="Seek final reel"><i></i></span><span class="tnum js-time">After 0:00 / 0:00</span></div>
      </div>`;

    const [vr, vf] = host.querySelectorAll('video');
    const playBtn = host.querySelector('.js-play');
    const sliders = host.querySelectorAll('.seek-bar');
    const fills = host.querySelectorAll('.seek-bar i');
    const times = host.querySelectorAll('.js-time');
    const state = { vr, vf, audio: 'fin', playing: false };

    const applyAudio = () => {
      vr.muted = state.audio !== 'raw';
      vf.muted = state.audio !== 'fin';
      host.querySelectorAll('[data-audio]').forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.audio === state.audio))
      );
    };
    const syncBtn = () => {
      playBtn.innerHTML = state.playing ? `${ICON.pause}<span>Pause</span>` : `${ICON.play}<span>Play both</span>`;
    };
    state.pause = () => { vr.pause(); vf.pause(); state.playing = false; syncBtn(); };
    state.play = async () => {
      players.forEach((p) => { if (p !== state && p.playing) p.pause(); });
      muteShowreel();
      applyAudio();
      state.playing = true;
      syncBtn();
      try { await Promise.all([vr.play(), vf.play()]); }
      catch {
        if (!state.playing) return;
        state.audio = 'off';
        applyAudio();
        try { await Promise.all([vr.play(), vf.play()]); }
        catch { state.playing = false; syncBtn(); }
      }
    };

    playBtn.addEventListener('click', () => (state.playing ? state.pause() : state.play()));
    host.querySelector('.js-reset').addEventListener('click', () => { vr.currentTime = 0; vf.currentTime = 0; state.play(); });
    host.querySelectorAll('[data-audio]').forEach((btn) =>
      btn.addEventListener('click', () => { state.audio = btn.dataset.audio; applyAudio(); })
    );

    [[vr, 0, 'Before'], [vf, 1, 'After']].forEach(([video, idx, label]) => {
      const update = () => {
        const dur = video.duration || 0;
        fills[idx].style.width = `${dur ? (video.currentTime / dur) * 100 : 0}%`;
        times[idx].textContent = `${label} ${fmt(video.currentTime)} / ${fmt(dur)}`;
        sliders[idx].setAttribute('aria-valuemax', String(Math.round(dur)));
        sliders[idx].setAttribute('aria-valuenow', String(Math.round(video.currentTime)));
      };
      video.addEventListener('timeupdate', update);
      video.addEventListener('loadedmetadata', update);
      video.addEventListener('error', () => {
        const box = video.parentNode;
        if (video.getAttribute('src') && !box.querySelector('.pv-msg')) {
          box.insertAdjacentHTML('beforeend', '<p class="pv-msg">Video could not load. Please refresh.</p>');
        }
      });
      sliders[idx].addEventListener('click', (e) => {
        if (!video.duration) return;
        const r = e.currentTarget.getBoundingClientRect();
        video.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * video.duration;
        update();
      });
      sliders[idx].addEventListener('keydown', (e) => {
        if (!video.duration) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); video.currentTime = Math.min(video.duration, video.currentTime + 3); update(); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); video.currentTime = Math.max(0, video.currentTime - 3); update(); }
      });
    });

    state.load = (p) => {
      state.pause();
      host.querySelectorAll('.pv-msg').forEach((n) => n.remove());
      vr.poster = p.rawPoster;
      vf.poster = p.finalPoster;
      vr.preload = vf.preload = 'metadata';
      vr.src = p.rawVideo;
      vf.src = p.finalVideo;
      host.querySelector('.js-raw-label').textContent = `Raw source · ${p.rawFileSeconds} s`;
      host.querySelector('.js-fin-label').textContent = `Final 9:16 · ${p.finalSeconds} s`;
      host.querySelector('.js-fin-tags').innerHTML = [p.styleLabel, 'Hinglish captions', '−14 LUFS']
        .map((t) => `<li>${esc(t)}</li>`).join('');
      fills.forEach((f) => { f.style.width = '0%'; });
      times[0].textContent = 'Before 0:00 / 0:00';
      times[1].textContent = 'After 0:00 / 0:00';
    };

    applyAudio();
    players.push(state);
    return state;
  }

  /* ── Showreel ── */
  const srVid = $('sr-vid');
  const srFrame = $('sr-frame');
  const srSound = $('sr-sound');
  let srUserPaused = false;

  function muteShowreel() {
    if (srVid && !srVid.muted) {
      srVid.muted = true;
      srSound.innerHTML = ICON.sndOff;
      srSound.setAttribute('aria-pressed', 'false');
    }
  }
  if (srVid) {
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (srUserPaused) return;
        if (entry.isIntersecting && !document.body.classList.contains('case-open') && !dlg.open) srVid.play().catch(() => {});
        else srVid.pause();
      });
    }, { threshold: 0.3 }).observe(srVid);
    srVid.addEventListener('click', () => {
      if (srVid.paused) { srUserPaused = false; srFrame.classList.remove('is-paused'); srVid.play().catch(() => {}); }
      else { srUserPaused = true; srVid.pause(); srFrame.classList.add('is-paused'); }
    });
    srSound.addEventListener('click', () => {
      srVid.muted = !srVid.muted;
      srSound.innerHTML = srVid.muted ? ICON.sndOff : ICON.sndOn;
      srSound.setAttribute('aria-pressed', String(!srVid.muted));
      if (!srVid.muted) { srUserPaused = false; srFrame.classList.remove('is-paused'); players.forEach((p) => { if (p.playing) p.pause(); }); srVid.play().catch(() => {}); }
    });
  }

  /* ── Comparison Modal ── */
  const dlg = $('dlg');
  const dlgPair = createPairPlayer($('dlg-pair'));
  let activeDlgId = null;

  function openDialog(id) {
    const p = D.projects.find((x) => x.id === id);
    if (!p) return;
    activeDlgId = p.id;
    dlgPair.load(p);
    $('dlg-meta').textContent = `${p.num} · ${p.category} · ${p.projectType}`;
    $('dlg-title').textContent = p.title;
    $('dlg-case').href = `#case-${p.id}`;
    if (!dlg.open) { if (srVid) srVid.pause(); dlg.showModal(); }
  }
  function stepDialog(dir) {
    const idx = D.projects.findIndex((x) => x.id === activeDlgId);
    openDialog(D.projects[(idx + dir + D.projects.length) % D.projects.length].id);
  }
  $('work-grid').addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openDialog(b.dataset.open); });
  $('dlg-close').addEventListener('click', () => dlg.close());
  $('dlg-prev').addEventListener('click', () => stepDialog(-1));
  $('dlg-next').addEventListener('click', () => stepDialog(1));
  $('dlg-case').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => dlgPair.pause());
  dlg.addEventListener('keydown', (e) => {
    if (e.target.closest('video, [role="slider"]')) return;
    if (e.key === 'ArrowRight') stepDialog(1);
    if (e.key === 'ArrowLeft') stepDialog(-1);
    if (e.key === ' ' && !e.target.closest('button, a, input, select, textarea')) {
      e.preventDefault();
      dlgPair.playing ? dlgPair.pause() : dlgPair.play();
    }
    if ((e.key === 'm' || e.key === 'M') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      dlg.querySelector(`[data-audio="${dlgPair.audio === 'fin' ? 'raw' : 'fin'}"]`)?.click();
    }
  });

  /* ── Case Study Router ── */
  const casePair = createPairPlayer($('case-pair'));
  function renderCaseStats(p) {
    const shortenPct = Math.round((1 - p.finalSeconds / p.selectedSeconds) * 100);
    const kpis = p.layoutMix
      ? [[`−${shortenPct}%`, 'Shorter than selected clip'], [`${p.maxStaticGap} s`, 'Max static gap'], [`${p.truePeak} dBTP`, 'True peak'], ['−14 LUFS', 'Loudness target']]
      : [[`${p.finalSeconds} s`, 'Reference-style reel'], ['9:16', 'Split editorial stage'], ['1080×1920', 'Delivery format'], ['−14 LUFS', 'Loudness target']];
    const mix = p.layoutMix
      ? `<div class="mix-box"><div class="mix-head"><strong>Three-layout time split</strong><span>Visual change pacing</span></div><div class="mix-bar">${p.layoutMix.map((v) => `<i style="flex:${v}"></i>`).join('')}</div><div class="mix-leg"><span><u style="background:var(--ink)"></u>Layout 1 · ${p.layoutMix[0]}%</span><span><u style="background:var(--accent)"></u>Layout 2 · ${p.layoutMix[1]}%</span><span><u style="background:#3E5961"></u>Layout 3 · ${p.layoutMix[2]}%</span></div></div>`
      : '';
    return `<div class="case-kpis">${kpis.map(([v, l], i) => `<div class="kpi-card" style="animation-delay:${i * 70}ms"><strong class="tnum">${esc(v)}</strong><span>${esc(l)}</span></div>`).join('')}</div>${mix}`;
  }
  function renderCaseSections(p) {
    const li = (a) => `<ul class="check-list">${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    const sec = (h, b) => `<section class="case-sec"><h3>${esc(h)}</h3>${b}</section>`;
    return [
      sec('Overview', `<p><strong>${esc(p.projectType)}.</strong> ${esc(p.summary)}</p>`),
      sec('Source footage', `<p>${esc(D.sourceEpisode)} Stretch: <span class="tnum">${esc(p.sourceRange)}</span> (${p.selectedSeconds} s moment, ${p.rawFileSeconds} s raw file).</p>`),
      sec('My contribution', li(p.contribution)),
      sec('Editing breakdown', li(p.breakdown)),
      sec('Tools', `<div class="case-tools">${p.tools.map((t) => `<span>${esc(t)}</span>`).join('')}</div>`)
    ].join('');
  }
  function handleRoute() {
    const match = location.hash.match(/^#case-(\d\d)$/);
    if (match) {
      const p = D.projects.find((x) => x.id === match[1]);
      if (!p) { location.hash = '#work'; return; }
      if (dlg.open) dlg.close();
      players.forEach((pl) => { if (pl.playing) pl.pause(); });
      if (srVid) srVid.pause();
      document.body.classList.add('case-open');
      $('case-kicker').textContent = `Case study · ${p.num} · ${p.category} · ${p.projectType}`;
      $('case-title').textContent = p.title;
      $('case-hook').textContent = p.hook;
      $('case-stats').innerHTML = renderCaseStats(p);
      $('case-sections').innerHTML = renderCaseSections(p);
      casePair.load(p);
      const i = D.projects.indexOf(p);
      $('case-prev').href = `#case-${D.projects[(i - 1 + D.projects.length) % D.projects.length].id}`;
      $('case-next').href = `#case-${D.projects[(i + 1) % D.projects.length].id}`;
      document.title = `${p.title} · Abhay Yadav`;
      scrollTo(0, 0);
      $('case-title').focus({ preventScroll: true });
      updateScrollUI();
    } else if (document.body.classList.contains('case-open')) {
      document.body.classList.remove('case-open');
      casePair.pause();
      document.title = 'Abhay Yadav · Video Editor, Motion Graphics & AI Workflows';
      let t = null;
      try { t = location.hash ? document.querySelector(location.hash) : null; } catch {}
      if (t) t.scrollIntoView();
      updateScrollUI();
    }
  }
  addEventListener('hashchange', handleRoute);
  handleRoute();

  /* ── Mobile Drawer ── */
  const menuBtn = $('menu-btn');
  const drawer = $('mobile-drawer');
  const setDrawer = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    drawer.hidden = !open;
  };
  menuBtn.addEventListener('click', () => setDrawer(drawer.hidden));
  drawer.addEventListener('click', (e) => { if (e.target.closest('a')) setDrawer(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !drawer.hidden) { setDrawer(false); menuBtn.focus(); } });

  /* ── Scroll Progress, Active Nav & Portrait Parallax ── */
  const nav = $('site-nav');
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const spyTargets = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function updateScrollUI() {
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    nav.style.setProperty('--sp', maxScroll > 0 ? String(Math.min(1, scrollY / maxScroll)) : '0');
    const abImg = document.querySelector('#about .portrait img');
    if (abImg && !document.body.classList.contains('case-open')) {
      const r = abImg.parentNode.getBoundingClientRect();
      abImg.style.setProperty('--py', `${Math.max(-16, Math.min(16, (innerHeight / 2 - (r.top + r.height / 2)) * 0.045)).toFixed(1)}px`);
    }
    if (document.body.classList.contains('case-open')) { navLinks.forEach((a) => a.removeAttribute('aria-current')); return; }
    let current = '';
    const y = scrollY + 130;
    spyTargets.forEach((sec) => { if (sec.offsetTop <= y) current = `#${sec.id}`; });
    navLinks.forEach((a) => {
      if (a.getAttribute('href') === current) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ── Scroll Reveal Observer ── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.rv').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in');
    else io.observe(el);
  });

  /* ── Validated Quick Inquiry Form ── */
  const form = $('inquiry-form');
  const fErr = $('f-err');
  const fOk = $('f-ok');
  let via = 'wa';
  form.querySelectorAll('[data-via]').forEach((b) => b.addEventListener('click', () => { via = b.dataset.via; }));

  function validate() {
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    if ($('f-hp').value.trim()) return { ok: false, spam: true };
    const name = $('f-name').value.trim();
    const email = $('f-email').value.trim();
    const desc = $('f-desc').value.trim();
    if (!name) { $('f-name').setAttribute('aria-invalid', 'true'); $('f-name').focus(); return { ok: false, msg: 'Please enter your name.' }; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('f-email').setAttribute('aria-invalid', 'true'); $('f-email').focus(); return { ok: false, msg: 'Please enter a valid email address.' }; }
    if (desc.length < 15) { $('f-desc').setAttribute('aria-invalid', 'true'); $('f-desc').focus(); return { ok: false, msg: 'Please add a short brief (15+ characters).' }; }
    return { ok: true };
  }
  function compose() {
    return [
      `Hi Abhay, I'm ${$('f-name').value.trim()}.`,
      `Email: ${$('f-email').value.trim()}`,
      `Project: ${$('f-type').value}`,
      `Budget: ${$('f-budget').value}`,
      '',
      $('f-desc').value.trim()
    ].join('\n');
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault(); fOk.textContent = '';
    const v = validate();
    if (!v.ok) { fErr.textContent = v.spam ? '' : v.msg; if (v.spam) fOk.textContent = 'Blocked by spam check.'; return; }
    fErr.textContent = '';
    const m = compose();
    const url = via === 'wa'
      ? `https://wa.me/${D.owner.whatsappNumber}?text=${encodeURIComponent(m)}`
      : `mailto:${D.owner.email}?subject=${encodeURIComponent(`Editing inquiry — ${$('f-name').value.trim()}`)}&body=${encodeURIComponent(m)}`;
    const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
    fOk.textContent = via === 'wa' ? 'WhatsApp opened with your brief ready to send.' : `Email draft opened for ${D.owner.email}.`;
  });
  $('f-copy').addEventListener('click', async () => {
    fOk.textContent = '';
    const v = validate();
    if (!v.ok) { fErr.textContent = v.spam ? '' : v.msg; return; }
    fErr.textContent = '';
    try { await navigator.clipboard.writeText(compose()); fOk.textContent = 'Brief copied to clipboard.'; }
    catch { fOk.textContent = 'Copy blocked — please use WhatsApp or email.'; }
  });
})();
