/* 馬照跑 · 全站共用：頁首頁尾、馬票簿、提示、像素圖 */
(() => {
  'use strict';
  const D = window.MJP || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem('mjp.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('mjp.' + k, JSON.stringify(v)); } catch { /* storage blocked: keep working without saving */ } }
  };
  const params = new URLSearchParams(location.search);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) document.body.classList.add('reduced');
  if (params.has('embed')) document.body.classList.add('embed');
  const page = document.body.dataset.page || 'home';

  // ---------- sleek editorial vector emblems ----------
  function horseSVG({ silk = '#E64652', cap = '#F2C94C', body = '#F5F2EA', frame = 0, label = '', cls = '' } = {}) {
    const a11y = label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true" focusable="false"';
    const legs = frame
      ? `<path d="M29 51 L22 65 L26 67 L34 54 M38 51 L41 67 L45 66 L43 52 M62 49 L57 65 L61 66 L67 51 M71 48 L80 62 L84 60 L75 45" fill="${body}"/>`
      : `<path d="M28 50 L16 64 L20 66 L33 53 M37 51 L33 67 L37 68 L42 52 M63 49 L76 63 L80 60 L68 46 M70 47 L88 57 L90 53 L75 43" fill="${body}"/>`;
    return `<svg class="px-horse ${cls}" viewBox="0 0 112 76" ${a11y}>
      <path d="M18 40 C10 38 6 44 4 50 C11 49 16 46 22 45 Z" fill="${body}" opacity=".85"/>
      ${legs}
      <path d="M22 42 C24 34 36 32 56 32 C66 32 73 25 81 17 C83 14 86 12 89 13 L92 10 L93 15 L103 20 C104 22 102 25 99 25 L90 24 C86 30 82 39 76 46 C71 52 58 53 42 53 C31 53 22 49 22 42 Z" fill="${body}"/>
      <path d="M40 31 L62 31 L59 42 L39 42 Z" fill="#121316" opacity=".28"/>
      <path d="M42 29 C46 21 56 18 66 21 L72 25 L67 29 L55 29 L50 38 L42 36 Z" fill="${silk}"/>
      <path d="M62 15 C64 11 71 11 73 16 L75 18 L63 18 Z" fill="${cap}"/>
      <circle cx="67" cy="19" r="3" fill="#F2C9A5"/>
    </svg>`;
  }
  const ICONS = {
    gate: `<svg viewBox="0 0 64 64" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="8" y="16" width="48" height="34" rx="4" stroke="#F5F2EA"/>
      <path d="M20 16v34M32 16v34M44 16v34M8 26h48" stroke="#F5F2EA" opacity=".7"/>
      <path d="M13 21h2M25 21h2M37 21h2M49 21h2" stroke="#F2C94C" stroke-width="3"/>
      <path d="M6 54h52" stroke="#24B865" stroke-width="3.5"/>
    </svg>`,
    ticket: `<svg viewBox="0 0 64 64" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 18h44v9a5 5 0 0 0 0 10v9H10v-9a5 5 0 0 0 0-10z" stroke="#F2C94C" fill="rgba(242,201,76,0.08)"/>
      <path d="M24 18v28" stroke="#F2C94C" stroke-dasharray="3 4"/>
      <path d="M31 28h15M31 36h10" stroke="#F5F2EA"/>
    </svg>`,
    moon: `<svg viewBox="0 0 64 64" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M40 14a18 18 0 1 0 12 28A14 14 0 0 1 40 14z" stroke="#F2C94C" fill="rgba(242,201,76,0.12)"/>
      <circle cx="44" cy="18" r="2" fill="#F5F2EA"/><circle cx="50" cy="26" r="1.5" fill="#F2C94C"/>
    </svg>`,
    fire: `<svg viewBox="0 0 64 64" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M33 10c2 10-8 14-8 24a11 11 0 0 0 22 0c0-8-5-14-8-18-1 4-4 6-6 6 2-4 2-8 0-12z" stroke="#E64652" fill="rgba(230,70,82,0.16)"/>
      <path d="M32 32c-3 3-4 6-4 9a6 6 0 0 0 12 0c0-4-3-7-8-9z" fill="#F2C94C" stroke="none"/>
    </svg>`,
    silks: `<svg viewBox="0 0 64 64" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M22 14l10 5 10-5 12 10-6 9-6-4v22H22V29l-6 4-6-9z" stroke="#F5F2EA" fill="rgba(230,70,82,0.2)"/>
      <path d="M22 33h20M22 41h20" stroke="#F2C94C" stroke-width="3"/>
    </svg>`
  };
  function iconSVG(name) {
    if (!ICONS[name]) return horseSVG({});
    return ICONS[name];
  }

  // ---------- header / footer ----------
  const groups = D.groups || [];
  const groupOf = id => groups.find(g => g.pages.some(p => p[0] === id));
  function header() {
    const cur = groupOf(page);
    const items = groups.map(g => {
      if (g.pages.length === 1) {
        const p = g.pages[0];
        return `<li class="nav-item"><a class="nav-top" href="${p[0]}.html" ${cur === g ? 'aria-current="true"' : ''}>${g.label}<small>${g.en}</small></a></li>`;
      }
      const links = g.pages.map(p => `<a href="${p[0]}.html" ${p[0] === page ? 'aria-current="page"' : ''}><strong>${esc(p[1])}</strong><span>${esc(p[2])}</span></a>`).join('');
      return `<li class="nav-item"><button class="nav-top" type="button" aria-expanded="false" aria-controls="panel-${g.id}" ${cur === g ? 'aria-current="true"' : ''}>${g.label}<small>${g.en}</small></button><div class="nav-panel" id="panel-${g.id}">${links}</div></li>`;
    }).join('');
    const el = document.createElement('header');
    el.className = 'site-header';
    el.innerHTML = `<div class="wrap"><a class="logo" href="index.html" aria-label="馬照跑 首頁"><img class="brand-racer" src="assets/racer.svg" width="42" height="25" alt="">馬照跑</a>
      <button class="tool-btn menu-btn" type="button" aria-expanded="false" aria-controls="siteNav">選單</button>
      <nav class="nav" id="siteNav" aria-label="主選單"><ul>${items}</ul>
        <div class="tools"><a class="tool-btn" href="tickets.html">馬票簿 <span class="count" id="ticketCount">0</span></a>
        <button class="tool-btn" type="button" id="soundBtn" aria-pressed="false">聲音 關</button></div></nav></div>`;
    document.body.prepend(el);
    const skip = document.createElement('a'); skip.className = 'skip'; skip.href = '#main'; skip.textContent = '跳到主要內容';
    document.body.prepend(skip);
    // dropdowns
    $$('.nav-item > button', el).forEach(btn => btn.addEventListener('click', () => {
      const li = btn.parentElement, open = !li.classList.contains('open');
      $$('.nav-item.open', el).forEach(o => { o.classList.remove('open'); $('button', o).setAttribute('aria-expanded', 'false'); });
      li.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open));
    }));
    document.addEventListener('click', e => { if (!e.target.closest('.nav-item')) $$('.nav-item.open', el).forEach(o => { o.classList.remove('open'); $('button', o).setAttribute('aria-expanded', 'false'); }); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { $$('.nav-item.open', el).forEach(o => { o.classList.remove('open'); const b = $('button', o); b.setAttribute('aria-expanded', 'false'); b.focus(); }); } });
    const menuBtn = $('.menu-btn', el), nav = $('#siteNav', el);
    menuBtn.addEventListener('click', () => { const open = !nav.classList.contains('open'); nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); });
  }
  function footer() {
    const el = document.createElement('footer');
    el.className = 'site-footer';
    el.innerHTML = `<div class="wrap"><div><div class="logo"><img class="brand-racer" src="assets/racer.svg" width="42" height="25" alt="">馬照跑</div></div>
      <nav aria-label="頁尾"><a href="tickets.html">我的馬票簿</a><a href="credits.html">幕後與來源</a><a href="about.html">關於我們</a></nav>
      <p class="responsible"><b>18+</b>本網站介紹香港跑馬文化，唔提供任何投注服務；遊戲只用虛擬籌碼。理性娛樂。</p></div>`;
    document.body.append(el);
  }

  // ---------- toast ----------
  let toastEl, toastTimer;
  function toast(msg, opts = {}) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.append(toastEl); }
    toastEl.classList.toggle('ticket-print', Boolean(opts.ticket));
    toastEl.textContent = window.MJP_I18N?.t(msg) ?? msg; toastEl.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // ---------- ticket book ----------
  const TYPES = { result: ['結果卡', '#24B865'], daily: ['冷知識卡', '#F2C94C'], person: ['人物卡', '#3B6CFF'], entry: ['入場卡', '#F2C94C'], race: ['賽事卡', '#E64652'] };
  const tickets = {
    all: () => store.get('tickets', []),
    add(t) {
      const list = tickets.all();
      if (t.key && list.some(x => x.key === t.key)) { toast('馬票簿已經有呢張'); return; }
      list.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), savedAt: new Date().toISOString(), ...t });
      store.set('tickets', list.slice(0, 200)); updateCount();
      sfx.ticket();
      toast('已印出並儲入馬票簿', { ticket: true });
    },
    remove(id) { store.set('tickets', tickets.all().filter(t => t.id !== id)); updateCount(); },
    types: TYPES
  };
  function updateCount() { const c = $('#ticketCount'); if (c) c.textContent = tickets.all().length; }

  // ---------- sound & tactile micro-SFX (off by default) ----------
  let actx, soundOn = false;
  function getCtx() {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume().catch(() => {});
    return actx;
  }
  const sfx = {
    enabled: () => soundOn,
    tick() {
      if (!soundOn) return;
      try {
        const c = getCtx(), o = c.createOscillator(), g = c.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(620, c.currentTime);
        o.frequency.exponentialRampToValueAtTime(280, c.currentTime + 0.032);
        g.gain.setValueAtTime(0.045, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0008, c.currentTime + 0.035);
        o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.04);
      } catch { /* ignore */ }
    },
    star(i = 0) {
      if (!soundOn) return;
      try {
        const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
        const freq = notes[Math.abs(i) % notes.length];
        const c = getCtx(), o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = freq;
        g.gain.setValueAtTime(0.001, c.currentTime);
        g.gain.linearRampToValueAtTime(0.075, c.currentTime + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0008, c.currentTime + 0.42);
        o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.45);
      } catch { /* ignore */ }
    },
    tear() {
      if (!soundOn) return;
      try {
        const c = getCtx(), dur = 0.24, len = Math.floor(c.sampleRate * dur);
        const buf = c.createBuffer(1, len, c.sampleRate), data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          const env = Math.sin((i / len) * Math.PI);
          data[i] = (Math.random() * 2 - 1) * env * (0.6 + 0.4 * Math.sin(i * 0.12));
        }
        const src = c.createBufferSource(), flt = c.createBiquadFilter(), g = c.createGain();
        src.buffer = buf; flt.type = 'bandpass'; flt.frequency.setValueAtTime(1400, c.currentTime);
        flt.frequency.exponentialRampToValueAtTime(3200, c.currentTime + dur); flt.Q.value = 1.4;
        g.gain.setValueAtTime(0.14, c.currentTime); g.gain.exponentialRampToValueAtTime(0.002, c.currentTime + dur);
        src.connect(flt); flt.connect(g); g.connect(c.destination); src.start();
      } catch { /* ignore */ }
    },
    ticket() {
      if (!soundOn) return;
      try {
        const c = getCtx();
        [740, 987.77].forEach((f, idx) => {
          const o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + idx * 0.065;
          o.type = 'triangle'; o.frequency.value = f;
          g.gain.setValueAtTime(0.06, t0); g.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.14);
          o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + 0.16);
        });
      } catch { /* ignore */ }
    }
  };
  function setupSound() {
    const btn = $('#soundBtn'); if (!btn) return;
    const url = D.config?.ambience;
    const volume = 0.13;
    let buffer, loading, source, gain, localAudio;
    let preview = false, offset = 0, startedAt = 0;
    try { offset = Number(sessionStorage.getItem('mjp.ambienceTime')) || 0; } catch {}

    function stop(immediate) {
      if (!source && (!localAudio || localAudio.paused)) return;
      if (localAudio) {
        localAudio.pause();
        offset = localAudio.currentTime;
      }
      if (source) {
        const now = actx.currentTime;
        offset = (offset + now - startedAt) % buffer.duration;
        const fade = immediate ? 0 : 0.12;
        const current = gain.gain.value;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(current, now);
        gain.gain.linearRampToValueAtTime(0, now + fade);
        source.stop(now + fade);
        source = null;
      }
      try { sessionStorage.setItem('mjp.ambienceTime', String(offset)); } catch {}
    }
    function failed() {
      if (!soundOn || preview || document.hidden) return;
      apply(false);
      toast('未能播放環境聲，請再試。');
    }
    function sync() {
      if (!url) return;
      if (!soundOn || document.hidden || preview) { stop(document.hidden); return; }
      if (source || loading) return;
      // Local file previews cannot fetch neighbouring files in most browsers.
      if (location.protocol === 'file:' || !(window.AudioContext || window.webkitAudioContext)) {
        if (!localAudio) {
          localAudio = new Audio(url);
          localAudio.loop = true;
          localAudio.volume = volume;
          localAudio.currentTime = offset;
        }
        localAudio.play().catch(e => { if (e.name !== 'AbortError') failed(); });
        return;
      }
      const c = getCtx();
      if (!buffer) {
        loading = fetch(url).then(r => {
          if (!r.ok) throw new Error('Ambience unavailable');
          return r.arrayBuffer();
        }).then(data => c.decodeAudioData(data)).then(decoded => {
          buffer = decoded;
          loading = null;
          sync();
        }).catch(() => { loading = null; failed(); });
        return;
      }
      // Loop the decoded samples, avoiding a media seek at each crossfaded seam.
      source = c.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      gain = c.createGain();
      source.connect(gain).connect(c.destination);
      startedAt = c.currentTime;
      gain.gain.setValueAtTime(0, startedAt);
      gain.gain.linearRampToValueAtTime(volume, startedAt + 0.8);
      source.start(startedAt, offset % buffer.duration);
    }
    function apply(on) {
      soundOn = on;
      try { sessionStorage.setItem('mjp.sound', on ? '1' : '0'); } catch {}
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = on ? '聲音 開' : '聲音 關';
      sync();
      window.dispatchEvent(new CustomEvent('mjp:sound', { detail: { on } }));
    }
    btn.addEventListener('click', () => apply(!soundOn));
    window.addEventListener('mjp:voice', e => { preview = e.detail.playing; sync(); });
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pagehide', () => stop(true));
    window.addEventListener('pageshow', e => { if (e.persisted) sync(); });
    // Some mobile browsers require a fresh gesture after cross-page navigation.
    const unlock = () => { if (soundOn && actx?.state === 'suspended') getCtx(); };
    document.addEventListener('pointerdown', unlock);
    document.addEventListener('keydown', unlock);
    // Remember choice across pages within same session (starts muted on first visit)
    try { if (!params.has('embed') && sessionStorage.getItem('mjp.sound') === '1') apply(true); } catch {}
  }

  // ---------- helpers for pages ----------
  function downloadBlob(blob, name) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  function wrapText(ctx, text, x, y, maxW, lineH, maxLines = 99) {
    let line = '', lines = 0;
    for (const ch of [...text]) {
      if (ctx.measureText(line + ch).width > maxW && line) { ctx.fillText(line, x, y); y += lineH; line = ''; if (++lines >= maxLines) return y; }
      line += ch;
    }
    if (line) { ctx.fillText(line, x, y); y += lineH; }
    return y;
  }
  function drawHorse(ctx, x, y, k, { silk = '#E63946', cap = '#2F5DFF', body = '#F3F0E6' } = {}) {
    const b = [[300, 176, 64, 24], [356, 160, 16, 24], [364, 152, 20, 12], [288, 176, 12, 8], [280, 184, 8, 12], [304, 200, 8, 28], [320, 200, 8, 20], [340, 200, 8, 28], [352, 200, 8, 20]];
    ctx.fillStyle = body; b.forEach(r => ctx.fillRect(x + (r[0] - 280) * k, y + (r[1] - 150) * k, r[2] * k, r[3] * k));
    ctx.fillStyle = silk; ctx.fillRect(x + 40 * k, y + 10 * k, 20 * k, 16 * k);
    ctx.fillStyle = cap; ctx.fillRect(x + 44 * k, y, 12 * k, 10 * k);
  }
  async function shareOrDownload(blob, name, title) {
    const file = new File([blob], name, { type: blob.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    downloadBlob(blob, name); toast('已下載圖片');
  }
  function siteUrl(path) { const base = D.config?.siteUrl || location.href.replace(/[^/]*([?#].*)?$/, ''); return base.replace(/\/?$/, '/') + path; }
  // Tell a parent page (e.g. Wix Velo) about events, so it can save them to a shared database
  function notifyParent(type, data) { if (window.parent !== window) window.parent.postMessage({ type: 'mjp:' + type, ...data }, '*'); }

  window.MJPUI = { D, $, $$, esc, store, params, reduced, horseSVG, iconSVG, toast, tickets, sfx, downloadBlob, wrapText, drawHorse, shareOrDownload, siteUrl, notifyParent };

  header(); footer(); updateCount(); setupSound();
})();
