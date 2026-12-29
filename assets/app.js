/* Abhay Yadav — portfolio JS (no dependencies). Content lives in assets/data.js. */
(() => {
  'use strict';

  const D = window.PORTFOLIO_DATA;
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* One rounding rule everywhere, so card labels, case studies and players always agree. */
  const secs = (s) => Math.round(Number(s) || 0);
  const fmt = (s) => {
    const r = isFinite(s) ? Math.round(s) : 0;
    return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`;
  };
  const canHover = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOME_TITLE = document.title;

  const ICON = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5l12 7-12 7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/></svg>',
    muted: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M23 9l-6 6M17 9l6 6"/></svg>',
    loud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>'
  };

  document.documentElement.classList.add('js');

  /* ── Length bars: raw vs final on one scale ── */
  const LONGEST = Math.max(...D.projects.map((p) => p.rawSeconds || p.finalSeconds));
  const bars = (p) => `
    <span class="len" aria-label="Raw ${secs(p.rawSeconds)} seconds, final ${secs(p.finalSeconds)} seconds">
      <span class="len-raw" style="width:${(p.rawSeconds / LONGEST) * 100}%"></span><b class="tnum">${secs(p.rawSeconds)} s raw</b>
      <span class="len-fin" style="width:${(p.finalSeconds / LONGEST) * 100}%"></span><b class="tnum">${secs(p.finalSeconds)} s final</b>
    </span>`;

  /* ── Episode timeline: where each reel was cut from ── */
  const toSec = (t) => t.split(':').reduce((n, x) => n * 60 + Number(x), 0);
  const EP = D.episodeMinutes * 60;
  const moments = D.projects
    .filter((p) => p.sourceStart && p.onTimeline !== false)
    .sort((x, y) => toSec(x.sourceStart) - toSec(y.sourceStart));
  $('ep-bar').innerHTML = moments
    .map((p) => `<i data-m="${esc(p.id)}" style="left:${(toSec(p.sourceStart) / EP) * 100}%;width:${(p.rawSeconds / EP) * 100}%"></i>`)
    .join('');
  $('ep-reels').innerHTML = moments
    .map(
      (p) => `
      <button type="button" class="ep-reel" data-open="${esc(p.id)}" data-id="${esc(p.id)}" aria-label="Play before and after: ${esc(p.title)}, from ${esc(p.sourceStart)} in the episode">
        <span class="proj-poster"><img src="${esc(p.finalPoster)}" alt="" width="540" height="960" decoding="async"></span>
        <b class="tnum">${esc(p.sourceStart)}</b>
        <span class="ep-name">${esc(p.title)}</span>
      </button>`
    )
    .join('');
  const wires = $('ep-wires');
  function drawWires() {
    const box = wires.getBoundingClientRect();
    if (!box.width || !box.height) return;
    wires.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    wires.innerHTML = [...document.querySelectorAll('.ep-reel')]
      .map((el) => {
        const r = el.getBoundingClientRect();
        const p = moments.find((m) => m.id === el.dataset.id);
        const x1 = ((toSec(p.sourceStart) + p.rawSeconds / 2) / EP) * box.width;
        const x2 = r.left - box.left + r.width / 2;
        const h = box.height;
        return `<path data-m="${esc(p.id)}" d="M${x1} 0C${x1} ${h * 0.6} ${x2} ${h * 0.4} ${x2} ${h}"/>`;
      })
      .join('');
  }
  new ResizeObserver(drawWires).observe(wires);
  document.querySelectorAll('.ep-reel').forEach((el) => {
    const set = (on) => document.querySelectorAll(`[data-m="${el.dataset.id}"]`).forEach((n) => n.classList.toggle('on', on));
    ['mouseenter', 'focus'].forEach((e) => el.addEventListener(e, () => set(true)));
    ['mouseleave', 'blur'].forEach((e) => el.addEventListener(e, () => set(false)));
  });

  /* ── Featured cards ── */
  $('work-grid').innerHTML = D.projects
    .filter((p) => p.featured)
    .map(
      (p) => `
      <article class="proj-card" data-id="${esc(p.id)}">
        <button class="proj-open" type="button" data-open="${esc(p.id)}" aria-label="Play before and after: ${esc(p.title)}">
          ${p.rawVideo ? `<img class="proj-raw" src="${esc(p.rawPoster)}" alt="" loading="lazy" decoding="async">` : ''}
          <span class="proj-poster"><img src="${esc(p.finalPoster)}" alt="Frame from the finished reel: ${esc(p.title)}" width="540" height="960" loading="lazy" decoding="async"></span>
          <span class="proj-play">${ICON.play}</span>
        </button>
        <div class="proj-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          ${p.rawVideo ? bars(p) : ''}
          <a class="link" href="#case-${esc(p.id)}">Read the breakdown</a>
        </div>
      </article>`
    )
    .join('');

  /* Hover = muted preview on desktop. On touch screens a tap opens the before/after player. */
  if (canHover) {
    document.querySelectorAll('.proj-card, .ep-reel').forEach((card) => {
      const p = D.projects.find((x) => x.id === card.dataset.id);
      let vid = null;
      let timer = null;
      const stop = () => {
        clearTimeout(timer);
        if (vid) {
          const old = vid;
          vid = null;
          old.pause();
          old.removeAttribute('src');
          old.load();
          old.remove();
        }
      };
      card.addEventListener('mouseenter', () => {
        timer = setTimeout(() => {
          if (dlg.open || document.body.classList.contains('case-open')) return;
          const nv = document.createElement('video');
          nv.className = 'pvvid';
          nv.src = p.finalVideo;
          nv.muted = true;
          nv.loop = true;
          nv.playsInline = true;
          nv.preload = 'auto';
          nv.setAttribute('aria-hidden', 'true');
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

  /* ── Synchronised before / after player ── */
  const players = [];
  function createPairPlayer(host) {
    host.innerHTML = `
      <div class="pair-grid">
        <div class="pv-raw">
          <div class="pv-head"><span class="badge">Before</span><span class="js-raw-label"></span></div>
          <div class="pv-box pv-box-raw"><video playsinline preload="none" loop aria-label="Before: raw footage"></video></div>
          <ul class="pv-tags js-raw-tags"></ul>
        </div>
        <div class="pv-fin">
          <div class="pv-head"><span class="badge badge-after">After</span><span class="js-fin-label"></span></div>
          <div class="pv-box pv-box-fin"><video playsinline preload="none" loop aria-label="After: final reel"></video></div>
          <ul class="pv-tags js-fin-tags"></ul>
        </div>
      </div>
      <div class="pbar">
        <button class="btn btn-primary btn-sm js-play" type="button">${ICON.play}<span>Play both</span></button>
        <button class="btn btn-sm js-reset" type="button" aria-label="Restart">${ICON.reset}</button>
        <span class="pbar-sp"></span>
        <span class="seg js-seg" role="group" aria-label="Audio source">
          <button type="button" data-audio="raw" aria-pressed="false">Hear before</button>
          <button type="button" data-audio="fin" aria-pressed="true">Hear after</button>
          <button type="button" data-audio="off" aria-pressed="false">Mute</button>
        </span>
      </div>
      <div class="prog-row">
        <div class="prog-item prog-raw"><span class="seek-bar" role="slider" tabindex="0" aria-valuemin="0" aria-valuenow="0" aria-label="Seek raw footage"><i></i></span><span class="tnum js-time">Before 0:00 / 0:00</span></div>
        <div class="prog-item"><span class="seek-bar" role="slider" tabindex="0" aria-valuemin="0" aria-valuenow="0" aria-label="Seek final reel"><i></i></span><span class="tnum js-time">After 0:00 / 0:00</span></div>
      </div>`;

    const [vr, vf] = host.querySelectorAll('video');
    const playBtn = host.querySelector('.js-play');
    const sliders = host.querySelectorAll('.seek-bar');
    const fills = host.querySelectorAll('.seek-bar i');
    const times = host.querySelectorAll('.js-time');
    const state = { vr, vf, audio: 'fin', playing: false, hasRaw: true };
    const active = () => (state.hasRaw ? [vr, vf] : [vf]);

    const applyAudio = () => {
      vr.muted = state.audio !== 'raw';
      vf.muted = state.audio !== 'fin';
      host.querySelectorAll('[data-audio]').forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.audio === state.audio))
      );
    };
    const playLabel = () => (state.hasRaw ? 'Play both' : 'Play');
    const syncBtn = () => {
      playBtn.innerHTML = state.playing ? `${ICON.pause}<span>Pause</span>` : `${ICON.play}<span>${playLabel()}</span>`;
    };
    state.pause = () => { vr.pause(); vf.pause(); state.playing = false; syncBtn(); };
    state.play = async () => {
      players.forEach((p) => { if (p !== state && p.playing) p.pause(); });
      muteShowreel();
      applyAudio();
      state.playing = true;
      syncBtn();
      try { await Promise.all(active().map((v) => v.play())); }
      catch {
        if (!state.playing) return;
        state.audio = 'off';
        applyAudio();
        try { await Promise.all(active().map((v) => v.play())); }
        catch { state.playing = false; syncBtn(); }
      }
    };

    [vr, vf].forEach((v) => v.addEventListener('click', () => (state.playing ? state.pause() : state.play())));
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
        sliders[idx].setAttribute('aria-valuetext', `${fmt(video.currentTime)} of ${fmt(dur)}`);
      };
      video.addEventListener('timeupdate', update);
      video.addEventListener('loadedmetadata', () => {
        update();
        /* Guard: warn in the console if a label in data.js doesn't match the real file. */
        const p = state.current;
        const want = p && (idx ? p.finalSeconds : p.rawSeconds);
        if (want && Math.abs(video.duration - want) > 0.6) {
          console.warn(`[portfolio] ${p.id} ${label.toLowerCase()} label says ${want}s but file is ${video.duration.toFixed(1)}s`);
        }
      });
      video.addEventListener('error', () => {
        const box = video.parentNode;
        if (video.getAttribute('src') && !box.querySelector('.pv-msg')) {
          box.insertAdjacentHTML('beforeend', '<p class="pv-msg">Video could not load. Please refresh.</p>');
        }
      });
      const seekTo = (t) => { video.currentTime = Math.max(0, Math.min(video.duration, t)); update(); };
      sliders[idx].addEventListener('click', (e) => {
        if (!video.duration) return;
        const r = e.currentTarget.getBoundingClientRect();
        seekTo(((e.clientX - r.left) / r.width) * video.duration);
      });
      sliders[idx].addEventListener('keydown', (e) => {
        if (!video.duration) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); seekTo(video.currentTime + 3); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); seekTo(video.currentTime - 3); }
      });
    });

    state.load = (p) => {
      state.pause();
      state.current = p;
      state.hasRaw = Boolean(p.rawVideo);
      host.classList.toggle('no-raw', !state.hasRaw);
      host.querySelectorAll('.pv-msg').forEach((n) => n.remove());
      if (!state.hasRaw && state.audio === 'raw') state.audio = 'fin';
      vf.poster = p.finalPoster;
      vf.preload = 'metadata';
      vf.src = p.finalVideo;
      if (state.hasRaw) {
        vr.poster = p.rawPoster;
        vr.preload = 'metadata';
        vr.src = p.rawVideo;
        host.querySelector('.pv-box-raw').style.aspectRatio = p.rawAspect || '16 / 9';
        host.querySelector('.js-raw-label').textContent = `Raw · ${secs(p.rawSeconds)} s`;
        host.querySelector('.js-raw-tags').innerHTML = [p.rawFormat || 'Raw footage', 'No captions', 'Original pacing']
          .map((t) => `<li>${esc(t)}</li>`).join('');
      } else {
        vr.removeAttribute('src');
        vr.removeAttribute('poster');
      }
      host.querySelector('.js-fin-label').textContent = `Final 9:16 · ${secs(p.finalSeconds)} s`;
      host.querySelector('.js-fin-tags').innerHTML = [p.styleLabel, p.loudness ? `${p.loudness} (measured)` : null]
        .filter(Boolean).map((t) => `<li>${esc(t)}</li>`).join('');
      fills.forEach((f) => { f.style.width = '0%'; });
      times[0].textContent = `Before 0:00 / ${fmt(p.rawSeconds)}`;
      times[1].textContent = `After 0:00 / ${fmt(p.finalSeconds)}`;
      syncBtn();
    };

    applyAudio();
    players.push(state);
    return state;
  }

  /* ── Showreel ── */
  const srVid = $('sr-vid');
  const srRaw = $('sr-raw');
  const srFrame = $('sr-frame');
  const srSound = $('sr-sound');
  let srUserPaused = false;

  const setSoundBtn = () => {
    srSound.innerHTML = srVid.muted
      ? `${ICON.muted}<span>Sound on</span>`
      : `${ICON.loud}<span>Sound off</span>`;
  };
  function muteShowreel() {
    if (srVid && !srVid.muted) { srVid.muted = true; setSoundBtn(); }
  }
  if (srVid) {
    /* The raw clip simply follows the finished reel. */
    srVid.addEventListener('play', () => srRaw.play().catch(() => {}));
    srVid.addEventListener('pause', () => srRaw.pause());
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (srUserPaused) return;
        if (entry.isIntersecting && !reduceMotion && !document.body.classList.contains('case-open') && !dlg.open) srVid.play().catch(() => {});
        else srVid.pause();
      });
    }, { threshold: 0.3 }).observe(srVid);
    if (reduceMotion) { srUserPaused = true; srFrame.classList.add('is-paused'); }
    srVid.addEventListener('click', () => {
      if (srVid.paused) { srUserPaused = false; srFrame.classList.remove('is-paused'); srVid.play().catch(() => {}); }
      else { srUserPaused = true; srVid.pause(); srFrame.classList.add('is-paused'); }
    });
    srSound.addEventListener('click', () => {
      srVid.muted = !srVid.muted;
      setSoundBtn();
      if (!srVid.muted) {
        srUserPaused = false;
        srFrame.classList.remove('is-paused');
        players.forEach((p) => { if (p.playing) p.pause(); });
        srVid.play().catch(() => {});
      }
    });
  }

  /* ── Before / after dialog ── */
  const dlg = $('dlg');
  const dlgPair = createPairPlayer($('dlg-pair'));
  let activeDlgId = null;

  function openDialog(id) {
    const p = D.projects.find((x) => x.id === id);
    if (!p) return;
    activeDlgId = p.id;
    dlgPair.load(p);
    $('dlg-meta').textContent = [p.sourceStart && `From ${p.sourceStart} in the episode`, p.styleLabel].filter(Boolean).join(' · ');
    $('dlg-title').textContent = p.title;
    $('dlg-case').href = `#case-${p.id}`;
    if (!dlg.open) { if (srVid) srVid.pause(); dlg.showModal(); }
    dlgPair.play();
  }
  function stepDialog(dir) {
    const idx = D.projects.findIndex((x) => x.id === activeDlgId);
    openDialog(D.projects[(idx + dir + D.projects.length) % D.projects.length].id);
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openDialog(b.dataset.open); });
  $('dlg-close').addEventListener('click', () => dlg.close());
  $('dlg-prev').addEventListener('click', () => stepDialog(-1));
  $('dlg-next').addEventListener('click', () => stepDialog(1));
  $('dlg-case').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => {
    dlgPair.pause();
    if (srVid && !srUserPaused && !document.body.classList.contains('case-open')) srVid.play().catch(() => {});
  });
  dlg.addEventListener('keydown', (e) => {
    if (e.target.closest('video, [role="slider"]')) return;
    if (e.key === 'ArrowRight') stepDialog(1);
    if (e.key === 'ArrowLeft') stepDialog(-1);
    if (e.key === ' ' && !e.target.closest('button, a, input, select, textarea')) {
      e.preventDefault();
      dlgPair.playing ? dlgPair.pause() : dlgPair.play();
    }
    if ((e.key === 'm' || e.key === 'M') && !e.ctrlKey && !e.metaKey && !e.altKey && dlgPair.hasRaw) {
      dlg.querySelector(`[data-audio="${dlgPair.audio === 'fin' ? 'raw' : 'fin'}"]`)?.click();
    }
  });

  /* ── Case studies: #case-01, #case-02, #case-03 … ── */
  /* Old links that were shared before the IDs were fixed keep working. */
  const LEGACY = { '00': '02' };
  const casePair = createPairPlayer($('case-pair'));

  function renderCaseStats(p) {
    const raw = secs(p.rawSeconds);
    const fin = secs(p.finalSeconds);
    const pct = raw ? Math.round((1 - p.finalSeconds / p.rawSeconds) * 100) : 0;
    const kpis = [];
    if (p.rawVideo) kpis.push([`${raw} s → ${fin} s`, 'Raw clip → final reel']);
    else kpis.push([`${fin} s`, 'Final reel']);
    if (p.rawVideo) kpis.push(pct >= 5 ? [`−${pct}%`, 'Shorter than the raw clip'] : ['Same length', 'Design-led edit, not a trim']);
    if (p.loudness) kpis.push([p.loudness, 'Measured loudness']);
    const mix = p.layoutMix
      ? `<div class="mix-box"><div class="mix-head"><strong>Time spent in each layout</strong><span>Share of the final reel</span></div><div class="mix-bar">${p.layoutMix.map((v) => `<i style="flex:${v}"></i>`).join('')}</div><div class="mix-leg"><span><u style="background:var(--ink)"></u>Graphics + speaker · ${p.layoutMix[0]}%</span><span><u style="background:var(--hot)"></u>Full-screen speaker · ${p.layoutMix[1]}%</span><span><u style="background:var(--hi)"></u>Full-screen type · ${p.layoutMix[2]}%</span></div></div>`
      : '';
    return `<div class="case-kpis">${kpis.map(([v, l], i) => `<div class="kpi-card" style="animation-delay:${i * 70}ms"><strong class="tnum">${esc(v)}</strong><span>${esc(l)}</span></div>`).join('')}</div>${mix}`;
  }
  function renderCaseSections(p) {
    const li = (a) => `<ul class="check-list">${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    const sec = (h, b) => `<section class="case-sec"><h3>${esc(h)}</h3>${b}</section>`;
    const source = p.sourceStart
      ? `${esc(D.sourceEpisode)} The moment starts around <span class="tnum">${esc(p.sourceStart)}</span>. Raw clip: <span class="tnum">${secs(p.rawSeconds)} s</span> → final reel: <span class="tnum">${secs(p.finalSeconds)} s</span>.`
      : `Raw clip: <span class="tnum">${secs(p.rawSeconds)} s</span> → final reel: <span class="tnum">${secs(p.finalSeconds)} s</span>.`;
    return [
      sec('Overview', `<p><strong>${esc(p.projectType)}.</strong> ${esc(p.summary)}</p>`),
      sec('Goal', `<p>${esc(p.objective)}</p>`),
      sec('Source footage', `<p>${source}</p>`),
      p.contribution.length ? sec('What I did', li(p.contribution)) : '',
      sec('Edit breakdown', li(p.breakdown)),
      p.tools.length ? sec('Tools', `<div class="case-tools">${p.tools.map((t) => `<span>${esc(t)}</span>`).join('')}</div>`) : ''
    ].join('');
  }
  function handleRoute(isFirst = false) {
    const match = location.hash.match(/^#case-([\w-]+)$/);
    if (match && LEGACY[match[1]]) {
      history.replaceState(null, '', `#case-${LEGACY[match[1]]}`);
      return handleRoute(isFirst);
    }
    if (match) {
      const p = D.projects.find((x) => x.id === match[1]);
      if (!p) { history.replaceState(null, '', '#work'); return handleRoute(isFirst); }
      if (dlg.open) dlg.close();
      players.forEach((pl) => { if (pl.playing) pl.pause(); });
      if (srVid) srVid.pause();
      document.body.classList.add('case-open');
      $('case-kicker').textContent = `${p.projectType} · ${p.styleLabel}`;
      $('case-title').textContent = p.title;
      $('case-hook').textContent = p.hook;
      $('case-share-ok').textContent = '';
      $('case-stats').innerHTML = renderCaseStats(p);
      $('case-sections').innerHTML = renderCaseSections(p);
      casePair.load(p);
      const i = D.projects.indexOf(p);
      $('case-prev').href = `#case-${D.projects[(i - 1 + D.projects.length) % D.projects.length].id}`;
      $('case-next').href = `#case-${D.projects[(i + 1) % D.projects.length].id}`;
      document.title = `${p.title} · Case study · Abhay Yadav`;
      scrollTo(0, 0);
      $('case-title').focus({ preventScroll: true });
      updateScrollUI();
    } else if (document.body.classList.contains('case-open')) {
      document.body.classList.remove('case-open');
      casePair.pause();
      document.title = HOME_TITLE;
      let t = null;
      try { t = location.hash ? document.querySelector(location.hash) : null; } catch {}
      if (t) t.scrollIntoView();
      updateScrollUI();
    } else if (isFirst && location.hash) {
      /* Direct link to a section (e.g. shared …/portfolio/#packages): make sure we land on it
         after the work cards have been rendered and the layout has settled. */
      let t = null;
      try { t = document.querySelector(location.hash); } catch {}
      if (t) requestAnimationFrame(() => t.scrollIntoView());
    }
  }

  $('case-share').addEventListener('click', async () => {
    const url = `${D.owner.siteUrl}${location.hash}`;
    const ok = $('case-share-ok');
    try {
      if (navigator.share && !canHover) { await navigator.share({ title: document.title, url }); return; }
      await navigator.clipboard.writeText(url);
      ok.textContent = `Link copied: ${url}`;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      ok.textContent = `Copy this link: ${url}`;
    }
  });

  /* ── Mobile drawer ── */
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

  /* ── Scroll progress, active nav, portrait parallax ── */
  const nav = $('site-nav');
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const spyTargets = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function updateScrollUI() {
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    nav.style.setProperty('--sp', maxScroll > 0 ? String(Math.min(1, scrollY / maxScroll)) : '0');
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

  /* ── Price estimate ── */
  const PK = {
    normal: { name: 'Normal Reel', price: 700, min: 1 },
    motion: { name: 'Motion Graphics Reel', price: 800, min: 1 },
    podcast: { name: 'Podcast Pack', price: 500, min: 8 }
  };
  const inr = (n) => `₹${n.toLocaleString('en-IN')}`;
  const estN = $('est-n');
  function estimate() {
    const k = PK[document.querySelector('[name="est-p"]:checked').value];
    estN.min = k.min;
    const n = Math.max(k.min, Number(estN.value));
    estN.value = n;
    $('est-count').textContent = `${n} ${n === 1 ? 'reel' : 'reels'}`;
    $('est-total').textContent = inr(n * k.price);
    $('est-math').textContent = `${n} × ${inr(k.price)}${k.min > 1 ? `, minimum ${k.min} reels from one episode` : ', up to 60 s each'}`;
    $('est-go').href = `https://wa.me/${D.owner.whatsappNumber}?text=${encodeURIComponent(`Hi Abhay, I'd like ${n} × ${k.name} (${inr(n * k.price)}). Here's my footage link and a style reference:`)}`;
  }
  $('est').addEventListener('input', estimate);
  estimate();

  addEventListener('hashchange', () => handleRoute(false));
  handleRoute(true);
  updateScrollUI();

  /* ── Quick inquiry form ── */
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
    if ((via === 'mail' || email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('f-email').setAttribute('aria-invalid', 'true'); $('f-email').focus(); return { ok: false, msg: 'Please enter a valid email address.' }; }
    if (desc.length < 5) { $('f-desc').setAttribute('aria-invalid', 'true'); $('f-desc').focus(); return { ok: false, msg: 'Please add a line about your project.' }; }
    return { ok: true };
  }
  function compose() {
    return [
      `Hi Abhay, I'm ${$('f-name').value.trim()}.`,
      $('f-email').value.trim() && `Email: ${$('f-email').value.trim()}`,
      `Project: ${$('f-type').value}`,
      `Package: ${$('f-budget').value}`,
      '',
      $('f-desc').value.trim()
    ].filter((x, i) => i !== 1 || x).join('\n');
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault(); fOk.textContent = '';
    const v = validate();
    if (!v.ok) { fErr.textContent = v.spam ? '' : v.msg; if (v.spam) fOk.textContent = 'Blocked by spam check.'; return; }
    fErr.textContent = '';
    const m = compose();
    const url = via === 'wa'
      ? `https://wa.me/${D.owner.whatsappNumber}?text=${encodeURIComponent(m)}`
      : `mailto:${D.owner.email}?subject=${encodeURIComponent(`Editing inquiry: ${$('f-name').value.trim()}`)}&body=${encodeURIComponent(m)}`;
    const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
    fOk.textContent = via === 'wa' ? 'WhatsApp opened with your brief ready to send.' : `Email draft opened for ${D.owner.email}.`;
  });
  $('f-copy').addEventListener('click', async () => {
    via = 'copy';
    fOk.textContent = '';
    const v = validate();
    if (!v.ok) { fErr.textContent = v.spam ? '' : v.msg; return; }
    fErr.textContent = '';
    try { await navigator.clipboard.writeText(compose()); fOk.textContent = 'Brief copied to clipboard.'; }
    catch { fOk.textContent = 'Copy blocked. Please use WhatsApp or email.'; }
  });
})();
