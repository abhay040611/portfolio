/* Abhay Yadav Portfolio — Zero-dependency accessible frontend logic */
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
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Synchronized Before / After pair player ── */
  const players = [];

  function createPairPlayer(host) {
    host.innerHTML = `
      <div class="pair-grid">
        <div class="pv-raw">
          <div class="pv-head"><span class="badge">Before</span><span class="js-raw-label"></span></div>
          <div class="pv-box pv-box-raw"><video playsinline preload="none" loop aria-label="Before: untouched raw podcast footage"></video></div>
          <ul class="pv-tags"><li>16:9 landscape</li><li>No captions</li><li>Original pacing</li></ul>
        </div>
        <div class="pv-fin">
          <div class="pv-head"><span class="badge badge-after">After</span><span class="js-fin-label"></span></div>
          <div class="pv-box pv-box-fin"><video playsinline preload="none" loop aria-label="After: final vertical edited reel"></video></div>
          <ul class="pv-tags js-fin-tags"></ul>
        </div>
      </div>
      <div class="pbar">
        <button class="btn btn-primary btn-sm js-play" type="button">${ICON.play}<span>Play both</span></button>
        <button class="btn btn-sm js-reset" type="button" aria-label="Restart both videos">${ICON.reset}</button>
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

    const syncPlayBtn = () => {
      playBtn.innerHTML = state.playing ? `${ICON.pause}<span>Pause</span>` : `${ICON.play}<span>Play both</span>`;
    };

    state.pause = () => {
      vr.pause();
      vf.pause();
      state.playing = false;
      syncPlayBtn();
    };

    state.play = async () => {
      players.forEach((p) => { if (p !== state && p.playing) p.pause(); });
      muteShowreel();
      applyAudio();
      state.playing = true;
      syncPlayBtn();
      try {
        await Promise.all([vr.play(), vf.play()]);
      } catch {
        if (!state.playing) return;
        state.audio = 'off';
        applyAudio();
        try {
          await Promise.all([vr.play(), vf.play()]);
        } catch {
          state.playing = false;
          syncPlayBtn();
        }
      }
    };

    playBtn.addEventListener('click', () => (state.playing ? state.pause() : state.play()));
    host.querySelector('.js-reset').addEventListener('click', () => {
      vr.currentTime = 0;
      vf.currentTime = 0;
      state.play();
    });
    host.querySelectorAll('[data-audio]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.audio = btn.dataset.audio;
        applyAudio();
      })
    );

    [[vr, 0, 'Before'], [vf, 1, 'After']].forEach(([video, idx, label]) => {
      const update = () => {
        const dur = video.duration || 0;
        const pct = dur ? (video.currentTime / dur) * 100 : 0;
        fills[idx].style.width = `${pct}%`;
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
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          video.currentTime = Math.min(video.duration, video.currentTime + 3);
          update();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          video.currentTime = Math.max(0, video.currentTime - 3);
          update();
        }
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
      host.querySelector('.js-raw-label').textContent = `Raw source clip · ${p.rawFileSeconds} s`;
      host.querySelector('.js-fin-label').textContent = `Final 9:16 edit · ${p.finalSeconds} s`;
      host.querySelector('.js-fin-tags').innerHTML = [p.styleLabel, 'Hinglish captions', '−14 LUFS']
        .map((t) => `<li>${esc(t)}</li>`)
        .join('');
      fills.forEach((f) => { f.style.width = '0%'; });
      times[0].textContent = 'Before 0:00 / 0:00';
      times[1].textContent = 'After 0:00 / 0:00';
      sliders.forEach((s) => { s.setAttribute('aria-valuenow', '0'); });
    };

    applyAudio();
    players.push(state);
    return state;
  }

  /* ── Showreel controls ── */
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

  if (srVid && srFrame && srSound) {
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (reduceMotion && srVid.muted) return;
          if (srUserPaused) return;
          if (entry.isIntersecting && !document.body.classList.contains('case-open') && !dlg.open) {
            srVid.play().catch(() => {});
          } else {
            srVid.pause();
          }
        });
      },
      { threshold: 0.3 }
    ).observe(srVid);

    srVid.addEventListener('click', () => {
      if (srVid.paused) {
        srUserPaused = false;
        srFrame.classList.remove('is-paused');
        srVid.play().catch(() => {});
      } else {
        srUserPaused = true;
        srVid.pause();
        srFrame.classList.add('is-paused');
      }
    });

    srSound.addEventListener('click', () => {
      srVid.muted = !srVid.muted;
      srSound.innerHTML = srVid.muted ? ICON.sndOff : ICON.sndOn;
      srSound.setAttribute('aria-pressed', String(!srVid.muted));
      if (!srVid.muted) {
        srUserPaused = false;
        srFrame.classList.remove('is-paused');
        players.forEach((p) => { if (p.playing) p.pause(); });
        srVid.play().catch(() => {});
      }
    });
  }

  /* ── Render Sections from data.js ── */
  $('work-grid').innerHTML = D.projects
    .map(
      (p) => `
      <article class="proj-card rv">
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
            <img src="${p.finalPoster}" alt="Final edited vertical frame for ${esc(p.title)}" width="540" height="960" loading="lazy">
            <span class="badge badge-after">After</span>
          </span>
        </button>
        <div class="proj-body">
          <div class="proj-meta-top">
            <span class="tnum">${p.num} · ${esc(p.category)}</span>
            <span class="badge">${esc(p.projectType)}</span>
          </div>
          <h3>${esc(p.title)}</h3>
          <p class="proj-desc">${esc(p.summary)}</p>
          <p class="proj-specs tnum">Selected ${p.selectedSeconds} s → <strong>Final ${p.finalSeconds} s</strong> · ${esc(p.styleLabel)}</p>
          <div class="proj-actions">
            <button class="btn btn-primary btn-sm" type="button" data-open="${p.id}">Before / after</button>
            <a class="btn btn-sm" href="#case-${p.id}">Case study</a>
          </div>
        </div>
      </article>`
    )
    .join('');

  /* Video editing showcase (inline tabbed player) */
  const showcaseTabs = $('showcase-tabs');
  const showcasePlayer = createPairPlayer($('showcase-pair'));

  function selectShowcase(id) {
    const p = D.projects.find((x) => x.id === id) || D.projects[0];
    showcaseTabs.querySelectorAll('button').forEach((b) =>
      b.setAttribute('aria-selected', String(b.dataset.id === p.id))
    );
    $('showcase-title').textContent = `${p.num} · ${p.title}`;
    $('showcase-sub').textContent = `${p.projectType} · ${p.styleLabel} · Source ${p.sourceRange}`;
    showcasePlayer.load(p);
  }

  showcaseTabs.innerHTML = D.projects
    .map(
      (p, i) =>
        `<button class="showcase-tab" type="button" role="tab" data-id="${p.id}" aria-selected="${i === 0}">${p.num} · ${esc(p.title)}</button>`
    )
    .join('');
  showcaseTabs.addEventListener('click', (e) => {
    const b = e.target.closest('[data-id]');
    if (b) selectShowcase(b.dataset.id);
  });
  selectShowcase(D.projects[0].id);

  /* Motion graphics showcase */
  $('motion-grid').innerHTML = D.motionPlates
    .map(
      (m) => `
      <article class="motion-card rv">
        <div class="motion-media">
          <img src="${m.image}" alt="${esc(m.label)} — ${esc(m.note)}" width="${m.width}" height="${m.height}" loading="lazy">
        </div>
        <div class="motion-body">
          <span class="badge">${esc(m.tool)}</span>
          <h3>${esc(m.label)}</h3>
          <p>${esc(m.note)}</p>
          <div class="motion-foot">
            <span style="font-size:12px;color:var(--paper-muted)">Demonstration frame</span>
            <a class="btn btn-sm" href="#case-${m.linkedProject}">View reel</a>
          </div>
        </div>
      </article>`
    )
    .join('');

  /* AI-assisted workflow */
  $('workflow-list').innerHTML = D.workflowStages
    .map(
      (s) => `
      <article class="wf-card rv">
        <div class="wf-top">
          <span class="wf-num">${s.num}</span>
          <span class="badge${s.kind === 'AI-assisted' ? ' badge-accent' : ''}">${esc(s.kind)}</span>
        </div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.detail)}</p>
      </article>`
    )
    .join('');

  /* Services */
  $('svc-grid').innerHTML = D.services
    .map(
      (s) => `
      <article class="svc-card rv">
        <span class="badge">${esc(s.tool)}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.detail)}</p>
        <p class="svc-deliv"><span>Deliverables</span>${esc(s.deliverables)}</p>
      </article>`
    )
    .join('');

  /* Process */
  $('process-row').innerHTML = D.process
    .map(
      (s) => `
      <div class="proc-step rv">
        <span>STEP ${s.num}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.detail)}</p>
      </div>`
    )
    .join('');

  /* FAQs */
  $('faq-list').innerHTML = D.faqs
    .map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
    .join('');

  /* ── Comparison Modal Dialog ── */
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
    if (!dlg.open) {
      if (srVid) srVid.pause();
      dlg.showModal();
    }
  }

  function stepDialog(dir) {
    const idx = D.projects.findIndex((x) => x.id === activeDlgId);
    const next = D.projects[(idx + dir + D.projects.length) % D.projects.length];
    openDialog(next.id);
  }

  $('work-grid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-open]');
    if (b) openDialog(b.dataset.open);
  });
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
      const targetAudio = dlgPair.audio === 'fin' ? 'raw' : 'fin';
      dlg.querySelector(`[data-audio="${targetAudio}"]`)?.click();
    }
  });

  /* ── Case Study Router ── */
  const casePair = createPairPlayer($('case-pair'));

  function renderCaseStats(p) {
    const shortenPct = Math.round((1 - p.finalSeconds / p.selectedSeconds) * 100);
    const kpis = p.layoutMix
      ? [
          [`−${shortenPct}%`, 'Shorter than selected clip'],
          [`${p.maxStaticGap} s`, 'Max static frame gap'],
          [`${p.truePeak} dBTP`, 'True peak loudness'],
          ['−14 LUFS', 'Delivery loudness target']
        ]
      : [
          [`${p.finalSeconds} s`, 'Reference-style vertical reel'],
          ['9:16', 'Split stage + speaker frame'],
          ['1080×1920', 'Delivery resolution'],
          ['−14 LUFS', 'Delivery loudness target']
        ];

    const mix = p.layoutMix
      ? `<div class="mix-box">
          <div class="mix-head"><strong>Three-layout time split</strong><span>Frequent visual reset pacing</span></div>
          <div class="mix-bar" role="img" aria-label="Layout time split: ${p.layoutMix[0]}%, ${p.layoutMix[1]}%, ${p.layoutMix[2]}%">
            ${p.layoutMix.map((v) => `<i style="flex:${v}"></i>`).join('')}
          </div>
          <div class="mix-leg">
            <span><u style="background:var(--ink)"></u>Layout 1 · ${p.layoutMix[0]}%</span>
            <span><u style="background:var(--accent)"></u>Layout 2 · ${p.layoutMix[1]}%</span>
            <span><u style="background:#3E5961"></u>Layout 3 · ${p.layoutMix[2]}%</span>
          </div>
        </div>`
      : '';

    return `<div class="case-kpis">${kpis
      .map(([v, l]) => `<div class="kpi-card"><strong class="tnum">${esc(v)}</strong><span>${esc(l)}</span></div>`)
      .join('')}</div>${mix}`;
  }

  function renderCaseSections(p) {
    const list = (items) => `<ul class="check-list">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    const sec = (title, body) => `<section class="case-sec"><h3>${esc(title)}</h3>${body}</section>`;

    return [
      sec('Classification & overview', `<p><strong>${esc(p.projectType)}.</strong> ${esc(p.summary)}</p>`),
      sec('Source footage', `<p>${esc(D.sourceEpisode)} Selected segment: <span class="tnum">${esc(p.sourceRange)}</span> (${p.selectedSeconds} s moment, ${p.rawFileSeconds} s raw preview file).</p>`),
      sec('Objective', `<p>${esc(p.objective)}</p>`),
      sec('My contribution', list(p.contribution)),
      sec('Editing breakdown', list(p.breakdown)),
      sec('Tools used', `<div class="case-tools">${p.tools.map((t) => `<span>${esc(t)}</span>`).join('')}</div>`)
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
      const idx = D.projects.indexOf(p);
      $('case-prev').href = `#case-${D.projects[(idx - 1 + D.projects.length) % D.projects.length].id}`;
      $('case-next').href = `#case-${D.projects[(idx + 1) % D.projects.length].id}`;
      document.title = `${p.title} · Case Study · Abhay Yadav`;
      scrollTo(0, 0);
      $('case-title').focus({ preventScroll: true });
      updateScrollUI();
    } else if (document.body.classList.contains('case-open')) {
      document.body.classList.remove('case-open');
      casePair.pause();
      document.title = 'Abhay Yadav · Video Editor, Motion Graphics Designer & AI Workflow Developer';
      let target = null;
      try { target = location.hash ? document.querySelector(location.hash) : null; } catch {}
      if (target) target.scrollIntoView();
      updateScrollUI();
    }
  }

  addEventListener('hashchange', handleRoute);
  handleRoute();

  /* ── Mobile Navigation Drawer ── */
  const menuBtn = $('menu-btn');
  const drawer = $('mobile-drawer');
  const setDrawer = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    drawer.hidden = !open;
  };
  menuBtn.addEventListener('click', () => setDrawer(drawer.hidden));
  drawer.addEventListener('click', (e) => { if (e.target.closest('a')) setDrawer(false); });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) {
      setDrawer(false);
      menuBtn.focus();
    }
  });

  /* ── Scroll Progress & Active Nav Highlight ── */
  const nav = $('site-nav');
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const spyTargets = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function updateScrollUI() {
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    nav.style.setProperty('--sp', maxScroll > 0 ? String(Math.min(1, scrollY / maxScroll)) : '0');
    if (document.body.classList.contains('case-open')) {
      navLinks.forEach((a) => a.removeAttribute('aria-current'));
      return;
    }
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

  /* ── Subtle Reveal on Scroll ── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -6% 0px' }
  );
  document.querySelectorAll('.rv').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight || reduceMotion) el.classList.add('in');
    else revealObserver.observe(el);
  });

  /* ── Validated Project Inquiry Form (Client-side draft handoff) ── */
  const form = $('inquiry-form');
  const fErr = $('f-err');
  const fOk = $('f-ok');
  let submitVia = 'wa';

  form.querySelectorAll('[data-via]').forEach((btn) =>
    btn.addEventListener('click', () => { submitVia = btn.dataset.via; })
  );

  function clearInvalid() {
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  }

  function validateForm() {
    clearInvalid();
    if ($('f-hp').value.trim()) {
      return { ok: false, spam: true };
    }
    const name = $('f-name').value.trim();
    const email = $('f-email').value.trim();
    const desc = $('f-desc').value.trim();

    if (!name) {
      $('f-name').setAttribute('aria-invalid', 'true');
      $('f-name').focus();
      return { ok: false, msg: 'Please enter your name.' };
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      $('f-email').setAttribute('aria-invalid', 'true');
      $('f-email').focus();
      return { ok: false, msg: 'Please enter a valid email address so Abhay can reply.' };
    }
    if (desc.length < 15) {
      $('f-desc').setAttribute('aria-invalid', 'true');
      $('f-desc').focus();
      return { ok: false, msg: 'Please add a short project description (at least 15 characters).' };
    }
    return { ok: true };
  }

  function composeMessage() {
    const deliverables = [...form.querySelectorAll('input[name="deliv"]:checked')]
      .map((cb) => cb.value)
      .join(', ') || 'Not specified';
    return [
      `Hi Abhay, I'm ${$('f-name').value.trim()}.`,
      `Email: ${$('f-email').value.trim()}`,
      $('f-brand').value.trim() ? `Brand / Channel: ${$('f-brand').value.trim()}` : null,
      `Project type: ${$('f-type').value}`,
      `Monthly volume: ${$('f-volume').value}`,
      `Expected deliverables: ${deliverables}`,
      `Budget range: ${$('f-budget').value}`,
      '',
      `Project details:\n${$('f-desc').value.trim()}`
    ]
      .filter((line) => line !== null)
      .join('\n');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    fOk.textContent = '';
    const check = validateForm();
    if (!check.ok) {
      if (check.spam) {
        fErr.textContent = '';
        fOk.textContent = 'Submission blocked by spam check.';
        return;
      }
      fErr.textContent = check.msg;
      return;
    }
    fErr.textContent = '';
    const message = composeMessage();
    const url =
      submitVia === 'wa'
        ? `https://wa.me/${D.owner.whatsappNumber}?text=${encodeURIComponent(message)}`
        : `mailto:${D.owner.email}?subject=${encodeURIComponent(`Video editing inquiry — ${$('f-name').value.trim()}`)}&body=${encodeURIComponent(message)}`;

    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();

    fOk.textContent =
      submitVia === 'wa'
        ? 'WhatsApp opened with your brief ready to send. This static site does not store or send your form automatically.'
        : `Your email app should open with your brief addressed to ${D.owner.email}. If not, click Copy brief and send it directly.`;
  });

  $('f-copy').addEventListener('click', async () => {
    fOk.textContent = '';
    const check = validateForm();
    if (!check.ok) {
      fErr.textContent = check.spam ? '' : check.msg;
      return;
    }
    fErr.textContent = '';
    try {
      await navigator.clipboard.writeText(composeMessage());
      fOk.textContent = 'Brief copied to clipboard. Paste it into WhatsApp, email, or Instagram DM.';
    } catch {
      fOk.textContent = 'Clipboard copy was blocked by your browser. Please use WhatsApp or email.';
    }
  });
})();
