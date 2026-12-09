/* 首頁：四幕電影俯衝滾動（高空鳥瞰 → 快活谷實景 → 賽事拆解 → 即刻落場）＋ 四扇全幅手風琴導覽 */
(() => {
  'use strict';
  const { D, $, $$, esc, store, reduced, horseSVG, sfx } = window.MJPUI;

  // ---------- 1. 四幕背景視覺層（奔騰賽馬 → 沙田黃昏實拍影片 → 快活谷夜色 → 沙田終點衝線實拍） ----------
  const layers = [
    { src: 'media/preview/race-ijc.jpg', origin: '58% 42%', zoomFrom: 1.04, zoomTo: 1.18 },
    { src: 'media/shatin/shatin-sunset-wide.jpg', video: 'media/shatin/sunset-loop.mp4', poster: 'media/shatin/shatin-sunset-wide.jpg', origin: '50% 52%', zoomFrom: 1.03, zoomTo: 1.14 },
    { src: D.config.heroImage || 'media/preview/hv-night-wide.jpg', video: D.config.heroVideo, poster: D.config.heroPoster, origin: '50% 52%', zoomFrom: 1.12, zoomTo: 1.0 },
    { src: 'media/shatin/finish-arch-gallop.jpg', origin: '50% 45%', zoomFrom: 1.08, zoomTo: 1.0 }
  ];

  $('#cineLayers').innerHTML = layers.map((l, i) => {
    const inner = l.video
      ? `<video src="${esc(l.video)}" ${l.poster ? `poster="${esc(l.poster)}"` : ''} muted loop playsinline ${reduced ? '' : 'autoplay'}></video>`
      : `<img src="${esc(l.src)}" alt="" style="transform-origin:${l.origin}">`;
    return `<div class="cine-layer ${i === 0 ? 'active' : ''}" data-layer="${i}">${inner}</div>`;
  }).join('');

  // 微型奔跑賽馬進度標記
  $('#cineHorse').innerHTML = horseSVG({ silk: '#F2C94C', cap: '#E64652', cls: 'f0', frame: 0 })
    + horseSVG({ silk: '#F2C94C', cap: '#E64652', cls: 'f1', frame: 1 });

  // 排行榜
  const lb = store.get('leaderboard', []).sort((a, b) => b.chips - a.chips).slice(0, 4);
  $('#leaderboard').innerHTML = lb.length
    ? lb.map(e => `<li>${esc(e.name)}　${e.chips}</li>`).join('')
    : '<li class="muted">未有紀錄：落場跑一場即上榜</li>';

  // ---------- 2. 四扇全幅手風琴全景畫廊 ----------
  $('#groupCards').innerHTML = D.groups.map((g, i) => `<article class="pano-slice ${i === 0 ? 'active' : ''}" data-slice="${i}">
    ${g.img ? `<div class="slice-bg"><img src="${esc(g.img)}" alt="" loading="lazy"></div>` : ''}
    <div class="slice-inner">
      <span class="slice-en">0${i + 1} · ${esc(g.en)}</span>
      <div class="slice-char">${esc(g.label)}</div>
      <div class="slice-links">${g.pages.map(p => `<a href="${p[0]}.html"><span>${esc(p[1])}</span><small>${esc(p[2])} →</small></a>`).join('')}</div>
    </div>
  </article>`).join('');

  const slices = $$('.pano-slice');
  slices.forEach(s => {
    const activate = () => slices.forEach(o => o.classList.toggle('active', o === s));
    s.addEventListener('mouseenter', activate);
    s.addEventListener('click', e => { if (!e.target.closest('a')) activate(); });
  });

  // ---------- 3. 滾動鏡頭編排 ----------
  if (reduced) return;

  const section = $('#cineScroll');
  const layerEls = $$('.cine-layer');
  const actEls = $$('.cine-act');
  const railBtns = $$('#cineRail button');
  const progEl = $('#cineProg');
  const fillEl = $('#cineFill');
  const horseEl = $('#cineHorse');

  // 四幕起止區間（p ∈ [0, 1]）
  const BREAKS = [0, 0.27, 0.56, 0.80, 1.01];
  const TARGETS = [0, 0.34, 0.64, 0.94];
  let currentAct = -1;
  let metricsRolled = false;
  let ticking = false;

  // Tote-Board 電子顯示屏跳數進場（第 2 幕）
  function rollMetrics() {
    if (metricsRolled) return;
    metricsRolled = true;
    const targets = [
      { el: $$('.cine-metric b')[0], from: 0, to: 171.7, fmt: v => `${v.toFixed(1)} 萬`, dur: 650 },
      { el: $$('.cine-metric b')[1], from: 0, to: 10, fmt: v => `HK$${Math.round(v)}`, dur: 480 },
      { el: $$('.cine-metric b')[2], from: 1790, to: 1846, fmt: v => String(Math.round(v)), dur: 580 }
    ];
    const t0 = performance.now();
    const step = now => {
      let more = false;
      for (const m of targets) {
        if (!m.el) continue;
        const u = Math.min(1, (now - t0) / m.dur);
        const eased = 1 - Math.pow(1 - u, 3);
        m.el.textContent = m.fmt(m.from + (m.to - m.from) * eased);
        if (u < 1) more = true;
      }
      if (more) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function update() {
    ticking = false;
    const rect = section.getBoundingClientRect();
    const span = Math.max(1, section.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, -rect.top / span));

    const pct = (p * 100).toFixed(2) + '%';
    progEl.style.width = pct;
    fillEl.style.width = pct;
    horseEl.style.left = `${(2 + p * 96).toFixed(2)}%`;
    horseEl.classList.toggle('alt', Math.floor(window.scrollY / 38) % 2 === 1);

    let act = 3;
    for (let i = 0; i < 4; i++) {
      if (p >= BREAKS[i] && p < BREAKS[i + 1]) { act = i; break; }
    }

    if (act !== currentAct) {
      if (currentAct !== -1) sfx?.tick();
      currentAct = act;
      layerEls.forEach((el, i) => el.classList.toggle('active', i === act));
      actEls.forEach((el, i) => el.classList.toggle('active', i === act));
      railBtns.forEach((b, i) => b.setAttribute('aria-selected', String(i === act)));
      if (act === 1) rollMetrics();
    }

    // 該幕鏡頭平滑推拉＋微幅垂直文字視差
    const lo = BREAKS[act], hi = Math.min(1, BREAKS[act + 1]);
    const localU = Math.min(1, Math.max(0, (p - lo) / Math.max(0.01, hi - lo)));
    const spec = layers[act];
    const mediaEl = layerEls[act]?.querySelector('img, video');
    if (mediaEl) {
      const z = spec.zoomFrom + (spec.zoomTo - spec.zoomFrom) * localU;
      mediaEl.style.transform = `scale(${z.toFixed(4)})`;
    }
    const activeActEl = actEls[act];
    if (activeActEl) {
      const drift = (0.5 - localU) * 18;
      activeActEl.style.transform = `translateY(${drift.toFixed(1)}px)`;
    }
  }

  // 點按底部任一幕直接平滑跳轉
  railBtns.forEach(b => b.addEventListener('click', () => {
    const idx = Number(b.dataset.goto);
    const span = Math.max(1, section.offsetHeight - window.innerHeight);
    const top = section.offsetTop + span * TARGETS[idx];
    window.scrollTo({ top, behavior: 'smooth' });
  }));

  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
