/* 馬場星空：24 顆香港賽馬星體自由拖曳縮放銀河關係網（Pan + Wheel Zoom + 深空視差＋完整檔案抽屜） */
(() => {
  'use strict';
  const { D, $, $$, esc, reduced, store, tickets, sfx, toast } = window.MJPUI;
  const { nodes, edges, routes } = D.stars;
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  const WORLD_W = 2280;
  const WORLD_H = 1220;
  const DEFAULT_VB = [0, 0, WORLD_W, WORLD_H];
  const MIN_W = 680;   // 最多放大至 ~3.3x
  const MAX_W = 2640;  // 最多縮小至 ~0.86x

  const EDGE_STYLE = {
    trains:  { color: '#F2C94C', label: '訓練',     dash: '0' },
    rides:   { color: '#24B865', label: '策騎',     dash: '8 6' },
    mentors: { color: '#3B6CFF', label: '傳承',     dash: '4 6' },
    career:  { color: '#E64652', label: '騎轉練',   dash: '6 5' },
    era:     { color: '#4EA8DE', label: '馬王星軌', dash: '3 9' },
  };
  const TYPE = {
    horse:   { label: '名駒',   color: '#F5F2EA', ring: '#F2C94C', r: 32 },
    trainer: { label: '練馬師', color: '#F2C94C', ring: '#F2C94C', r: 22 },
    jockey:  { label: '騎師',   color: '#24B865', ring: '#24B865', r: 22 },
  };

  const posOf = (n) => ({ x: n.x, y: n.y });
  const stage = $('#skyStage');
  const svg = $('#starmap');
  const drawer = $('#starDrawer');
  const routeNote = $('#routeNote');
  const zoomPctEl = $('#zoomPct');
  const progressEl = $('#skyProgress');

  // ---------- 1. 相機狀態（支援自由拖曳、滑鼠滾輪縮放、按鈕縮放與點擊平滑聚焦） ----------
  let curVB = [...DEFAULT_VB];
  let targetVB = [...DEFAULT_VB];
  let vbRaf = 0;

  function clampVB(vb) {
    const w = Math.max(MIN_W, Math.min(MAX_W, vb[2]));
    const h = (w * WORLD_H) / WORLD_W;
    const padX = w * 0.32;
    const padY = h * 0.32;
    const x = Math.max(-padX, Math.min(WORLD_W - w + padX, vb[0]));
    const y = Math.max(-padY, Math.min(WORLD_H - h + padY, vb[1]));
    return [x, y, w, h];
  }

  function applyVBNow() {
    svg.setAttribute('viewBox', curVB.map((v) => v.toFixed(1)).join(' '));
    const pct = Math.round((WORLD_W / curVB[2]) * 100);
    if (zoomPctEl) zoomPctEl.textContent = `${pct}%`;
  }

  function animateVB() {
    let moving = false;
    for (let i = 0; i < 4; i++) {
      const diff = targetVB[i] - curVB[i];
      if (Math.abs(diff) > 0.45) {
        curVB[i] += diff * 0.16;
        moving = true;
      } else {
        curVB[i] = targetVB[i];
      }
    }
    applyVBNow();
    if (moving) vbRaf = requestAnimationFrame(animateVB);
    else vbRaf = 0;
  }

  function panTo(vb, instant = false) {
    targetVB = clampVB(vb);
    if (instant || reduced) {
      curVB = [...targetVB];
      applyVBNow();
      return;
    }
    if (!vbRaf) vbRaf = requestAnimationFrame(animateVB);
  }

  function zoomBy(factor, clientX, clientY) {
    const rect = svg.getBoundingClientRect();
    const rx = clientX != null ? (clientX - rect.left) / rect.width : 0.5;
    const ry = clientY != null ? (clientY - rect.top) / rect.height : 0.5;
    const newW = Math.max(MIN_W, Math.min(MAX_W, targetVB[2] * factor));
    const newH = (newW * WORLD_H) / WORLD_W;
    const focusX = targetVB[0] + targetVB[2] * rx;
    const focusY = targetVB[1] + targetVB[3] * ry;
    panTo([focusX - newW * rx, focusY - newH * ry, newW, newH]);
  }

  // ---------- 2. 深空銀河＋320 顆多層視差星塵背景（隨鏡頭拖曳縮放同步移動！） ----------
  const dust = $('#skyDust');
  const dctx = dust.getContext('2d');
  let dustW = 1280, dustH = 720, mx = 0, my = 0, tmx = 0, tmy = 0;

  let seed = 42;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const starsBg = Array.from({ length: 320 }, (_, i) => ({
    x: rnd(),
    y: rnd(),
    z: 0.18 + rnd() * 0.82,
    r: rnd() > 0.92 ? 2.1 : (rnd() > 0.65 ? 1.3 : 0.8),
    phase: rnd() * Math.PI * 2,
    hue: i % 9 === 0 ? '#F2C94C' : (i % 6 === 0 ? '#9EC8FF' : (i % 13 === 0 ? '#FFBD9B' : '#F5F2EA')),
  }));

  function resizeDust() {
    const rect = stage.getBoundingClientRect();
    dustW = Math.max(320, Math.round(rect.width));
    dustH = Math.max(320, Math.round(rect.height));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    dust.width = Math.round(dustW * dpr);
    dust.height = Math.round(dustH * dpr);
    dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  new ResizeObserver(resizeDust).observe(stage);
  resizeDust();

  stage.addEventListener('pointermove', (e) => {
    const rect = stage.getBoundingClientRect();
    tmx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    tmy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  });

  function drawDust(now) {
    mx += (tmx - mx) * 0.05;
    my += (tmy - my) * 0.05;
    dctx.clearRect(0, 0, dustW, dustH);

    // 鏡頭拖曳偏移量（轉成柔和視差）
    const camShiftX = ((curVB[0] + curVB[2] * 0.5) / WORLD_W - 0.5) * 240;
    const camShiftY = ((curVB[1] + curVB[3] * 0.5) / WORLD_H - 0.5) * 140;

    // 斜向銀河微光帶
    dctx.save();
    dctx.translate(dustW * 0.5 - camShiftX * 0.25, dustH * 0.52 - camShiftY * 0.25);
    dctx.rotate(-0.18);
    const milky = dctx.createLinearGradient(0, -dustH * 0.34, 0, dustH * 0.34);
    milky.addColorStop(0, 'rgba(0,0,0,0)');
    milky.addColorStop(0.5, 'rgba(84, 132, 210, 0.075)');
    milky.addColorStop(1, 'rgba(0,0,0,0)');
    dctx.fillStyle = milky;
    dctx.fillRect(-dustW, -dustH * 0.34, dustW * 2, dustH * 0.68);
    dctx.restore();

    // 四個年代星雲團
    const nebulae = [
      [dustW * 0.16 - camShiftX * 0.45, dustH * 0.46 - camShiftY * 0.45, dustW * 0.24, 'rgba(242, 201, 76, 0.075)'],
      [dustW * 0.42 - camShiftX * 0.40, dustH * 0.52 - camShiftY * 0.40, dustW * 0.25, 'rgba(230, 70, 82, 0.055)'],
      [dustW * 0.66 - camShiftX * 0.45, dustH * 0.46 - camShiftY * 0.45, dustW * 0.26, 'rgba(36, 184, 101, 0.070)'],
      [dustW * 0.86 - camShiftX * 0.50, dustH * 0.56 - camShiftY * 0.50, dustW * 0.25, 'rgba(78, 168, 222, 0.090)'],
    ];
    for (const [nx, ny, nr, col] of nebulae) {
      const g = dctx.createRadialGradient(nx, ny, 0, nx, ny, nr);
      g.addColorStop(0, col);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      dctx.fillStyle = g;
      dctx.beginPath();
      dctx.arc(nx, ny, nr, 0, Math.PI * 2);
      dctx.fill();
    }

    // 320 顆視差星塵（自動循環包覆，無論拖幾遠都滿天星海！）
    for (const s of starsBg) {
      const rawX = s.x * dustW - (camShiftX * 0.75 + mx * 22) * s.z;
      const rawY = s.y * dustH - (camShiftY * 0.75 + my * 16) * s.z;
      const px = ((rawX % dustW) + dustW) % dustW;
      const py = ((rawY % dustH) + dustH) % dustH;
      const tw = reduced ? 0.58 : (0.30 + 0.65 * (0.5 + 0.5 * Math.sin(now * 0.0014 + s.phase)));
      dctx.globalAlpha = tw * (0.25 + 0.75 * s.z);
      dctx.fillStyle = s.hue;
      dctx.beginPath();
      dctx.arc(px, py, s.r, 0, Math.PI * 2);
      dctx.fill();
    }
    dctx.globalAlpha = 1;
    if (!reduced) requestAnimationFrame(drawDust);
  }
  requestAnimationFrame(drawDust);

  // ---------- 3. 構建 24 顆星體與 32+ 關係連線 SVG ----------
  const clips = nodes.map((n) => {
    const p = posOf(n), r = TYPE[n.type].r;
    return `<clipPath id="clip-${n.id}"><circle cx="${p.x}" cy="${p.y}" r="${r}"/></clipPath>`;
  }).join('');

  const eraLabels = [
    { x: 340,  y: 160, text: '1970–80s · 職業化奠基' },
    { x: 860,  y: 135, text: '1990–2000s · 三冠與連勝神話' },
    { x: 1490, y: 120, text: '2010s · 大摩王朝與雙雄' },
    { x: 1960, y: 155, text: '2020s · 本地傳奇與揚威海外' },
  ].map((e) => `<text class="sky-era-lbl" x="${e.x}" y="${e.y}" text-anchor="middle">${e.text}</text>`).join('');

  // 柔和星座格線（真實星象圖赤經／赤緯細線）
  const gridLines = `
    <g class="sky-grid" opacity="0.065" stroke="#9EC8FF" stroke-width="1" fill="none">
      <circle cx="1140" cy="610" r="320" stroke-dasharray="4 8"/>
      <circle cx="1140" cy="610" r="640" stroke-dasharray="4 10"/>
      <circle cx="1140" cy="610" r="960" stroke-dasharray="4 12"/>
      <line x1="0" y1="610" x2="${WORLD_W}" y2="610" stroke-dasharray="6 10"/>
      <line x1="1140" y1="0" x2="1140" y2="${WORLD_H}" stroke-dasharray="6 10"/>
    </g>`;

  const edgeMarkup = edges.map(([a, b, t], i) => {
    if (!byId[a] || !byId[b]) return '';
    const pa = posOf(byId[a]), pb = posOf(byId[b]), st = EDGE_STYLE[t] || EDGE_STYLE.trains;
    const isArc = t === 'era' || t === 'career' || t === 'mentors';
    const dx = pb.x - pa.x, dy = pb.y - pa.y;
    const dist = Math.hypot(dx, dy) || 1;
    // 垂直法向微彎，避免弧線互撞
    const bend = t === 'era' ? -0.14 : (t === 'career' ? -0.20 : (t === 'mentors' ? 0.16 : 0));
    const ctrlX = (pa.x + pb.x) / 2 - dy * bend;
    const ctrlY = (pa.y + pb.y) / 2 + dx * bend;
    const midX = isArc ? ((pa.x + 2 * ctrlX + pb.x) / 4) : (pa.x + dx * 0.48);
    const midY = isArc ? ((pa.y + 2 * ctrlY + pb.y) / 4) : (pa.y + dy * 0.48);
    const d = isArc
      ? `M ${pa.x} ${pa.y} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${pb.x} ${pb.y}`
      : `M ${pa.x} ${pa.y} L ${pb.x} ${pb.y}`;
    const tagW = st.label.length >= 4 ? 62 : (st.label.length === 3 ? 52 : 44);
    const showPulse = !reduced && dist > 110 && (t === 'trains' || t === 'rides');
    return `<g class="edge-grp ${isArc ? 'is-era' : ''}" data-a="${a}" data-b="${b}" data-type="${t}">
      <path id="ep-${i}" class="edge" d="${d}" fill="none" stroke="${st.color}" stroke-width="${isArc ? 1.8 : 2.3}" stroke-opacity="${isArc ? 0.36 : 0.65}" stroke-dasharray="${st.dash}"/>
      ${showPulse ? `<circle r="2.8" fill="${st.color}" class="edge-pulse"><animateMotion dur="${3.4 + (i % 4) * 0.65}s" repeatCount="indefinite"><mpath href="#ep-${i}"/></animateMotion></circle>` : ''}
      <g class="edge-tag" transform="translate(${Math.round(midX)}, ${Math.round(midY)})">
        <rect x="${-tagW / 2}" y="-11" width="${tagW}" height="21" rx="10" fill="#0A0D16" stroke="${st.color}" stroke-opacity="0.78"/>
        <text y="3.5" text-anchor="middle" fill="${st.color}" font-size="11.5" font-weight="700">${st.label}</text>
      </g>
    </g>`;
  }).join('');

  /** 無參考相片嘅星體以發光四角星芒＋身份徽章呈現，令整個夜空真真正正像星空！ */
  function starCoreSvg(n, p, r, meta) {
    if (n.img) {
      return `<image href="${esc(n.img)}" x="${p.x - r}" y="${p.y - r}" width="${r * 2}" height="${r * 2}" preserveAspectRatio="xMidYMin slice" clip-path="url(#clip-${n.id})"/>`;
    }
    const char = n.type === 'horse' ? '馬' : (n.type === 'trainer' ? '練' : '騎');
    const flare = r + 11;
    return `
      <circle cx="${p.x}" cy="${p.y}" r="${r}" fill="url(#core-${n.type})"/>
      <path d="M ${p.x} ${p.y - flare} L ${p.x + 3} ${p.y - 3} L ${p.x + flare} ${p.y} L ${p.x + 3} ${p.y + 3} L ${p.x} ${p.y + flare} L ${p.x - 3} ${p.y + 3} L ${p.x - flare} ${p.y} L ${p.x - 3} ${p.y - 3} Z" fill="${meta.color}" opacity="0.28"/>
      <text x="${p.x}" y="${p.y + 6}" text-anchor="middle" fill="${meta.color}" font-family="Noto Serif TC, serif" font-size="${n.type === 'horse' ? 18 : 14}" font-weight="900">${char}</text>`;
  }

  const nodeMarkup = nodes.map((n) => {
    const meta = TYPE[n.type], p = posOf(n), r = meta.r;
    const isHorse = n.type === 'horse';
    return `<g class="node ${isHorse ? 'is-horse' : ''}" data-id="${n.id}" data-role="${n.type}" tabindex="0" role="button" aria-label="${esc(meta.label)}：${esc(n.name)}">
      <circle class="node-aura" cx="${p.x}" cy="${p.y}" r="${r + 22}" fill="${meta.ring}" opacity="${isHorse ? 0.15 : 0.10}"/>
      ${isHorse ? `<circle class="node-orbit" cx="${p.x}" cy="${p.y}" r="${r + 11}" fill="none" stroke="${meta.ring}" stroke-width="1.3" stroke-dasharray="5 7" opacity=".55"/>` : ''}
      ${starCoreSvg(n, p, r, meta)}
      <circle class="node-ring" cx="${p.x}" cy="${p.y}" r="${r}" fill="none" stroke="${meta.color}" stroke-width="${isHorse ? 2.8 : 2.2}"/>
      <text class="node-name" x="${p.x}" y="${p.y + r + 26}" text-anchor="middle">${esc(n.name)}</text>
      <text class="role" x="${p.x}" y="${p.y + r + 45}" text-anchor="middle">${esc(meta.label)}${n.era ? ' · ' + esc(n.era.split(' · ')[0]) : ''}</text>
    </g>`;
  }).join('');

  svg.innerHTML = `<defs>
    <radialGradient id="core-horse"><stop offset="0%" stop-color="#3B311B"/><stop offset="100%" stop-color="#11131D"/></radialGradient>
    <radialGradient id="core-trainer"><stop offset="0%" stop-color="#362A14"/><stop offset="100%" stop-color="#10131C"/></radialGradient>
    <radialGradient id="core-jockey"><stop offset="0%" stop-color="#123424"/><stop offset="100%" stop-color="#0E141B"/></radialGradient>
    ${clips}
  </defs>${gridLines}${eraLabels}${edgeMarkup}${nodeMarkup}`;

  // ---------- 4. 拖曳平移（Pan）＋ 滑鼠滾輪縮放（Zoom） ----------
  let dragging = false, moved = false, dragStartX = 0, dragStartY = 0, dragStartVB = null;

  svg.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true;
    moved = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragStartVB = [...curVB];
    svg.classList.add('grabbing');
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dxPx = e.clientX - dragStartX;
    const dyPx = e.clientY - dragStartY;
    if (Math.hypot(dxPx, dyPx) > 6) moved = true;
    if (!moved) return;
    const rect = svg.getBoundingClientRect();
    const scaleX = dragStartVB[2] / Math.max(1, rect.width);
    const scaleY = dragStartVB[3] / Math.max(1, rect.height);
    const next = clampVB([
      dragStartVB[0] - dxPx * scaleX,
      dragStartVB[1] - dyPx * scaleY,
      dragStartVB[2],
      dragStartVB[3],
    ]);
    curVB = next;
    targetVB = [...next];
    applyVBNow();
  });

  window.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    svg.classList.remove('grabbing');
  });

  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 1.14 : 0.88;
    zoomBy(factor, e.clientX, e.clientY);
  }, { passive: false });

  $('#zoomIn').addEventListener('click', () => zoomBy(0.78));
  $('#zoomOut').addEventListener('click', () => zoomBy(1.28));

  // ---------- 5. 星體互動聚焦、探索進度與完整檔案抽屜 ----------
  let activeId = null;
  let activeRole = 'all';

  function updateProgress(seenId) {
    const seen = new Set(store.get('starsSeen', []));
    const wasComplete = seen.size >= nodes.length;
    if (seenId) {
      seen.add(seenId);
      store.set('starsSeen', [...seen]);
      if (!wasComplete && seen.size >= nodes.length) toast(`已探索全部 ${nodes.length} 顆香港馬場星體！`);
    }
    if (progressEl) progressEl.textContent = `已探索 ${seen.size} / ${nodes.length} 顆星`;
  }
  updateProgress();

  function applyHighlight(focusId) {
    if (!focusId) {
      $$('.node', svg).forEach((g) => {
        g.classList.remove('active');
        g.classList.toggle('dim', activeRole !== 'all' && g.dataset.role !== activeRole);
      });
      $$('.edge-grp', svg).forEach((el) => {
        el.classList.remove('lit');
        el.classList.toggle('dim', activeRole !== 'all');
      });
      return;
    }
    const linked = new Set([focusId]);
    edges.forEach(([a, b]) => {
      if (a === focusId) linked.add(b);
      if (b === focusId) linked.add(a);
    });
    $$('.node', svg).forEach((g) => {
      g.classList.toggle('active', g.dataset.id === focusId);
      g.classList.toggle('dim', !linked.has(g.dataset.id));
    });
    $$('.edge-grp', svg).forEach((el) => {
      const hit = el.dataset.a === focusId || el.dataset.b === focusId;
      el.classList.toggle('lit', hit);
      el.classList.toggle('dim', !hit);
    });
  }

  function focus(id) {
    activeId = id;
    updateProgress(id);
    const nodeIdx = nodes.findIndex((x) => x.id === id);
    sfx?.star(nodeIdx >= 0 ? nodeIdx : 0);
    applyHighlight(id);

    // 鏡頭平滑置中飛往該星體
    const p = posOf(byId[id]);
    const zoomW = 1080;
    const zoomH = (zoomW * WORLD_H) / WORLD_W;
    panTo([p.x - zoomW * 0.5, p.y - zoomH * 0.5, zoomW, zoomH]);

    const n = byId[id], meta = TYPE[n.type];
    const statsHtml = n.stats?.length
      ? `<div class="sky-stats">${n.stats.map(([v, l]) => `<div class="sky-stat"><strong>${esc(v)}</strong><span>${esc(l)}</span></div>`).join('')}</div>`
      : '';
    const ped = n.pedigree;
    const pedigreeHtml = ped
      ? `<div class="sky-pedigree">
          <div class="sky-ped-head">
            <span>血統譜系 · PEDIGREE</span>
            <span>${esc(ped.origin)} · ${esc(ped.coat)} · ${esc(ped.foaled)} 年生</span>
          </div>
          <div class="sky-ped-tree">
            <div class="sky-ped-self">
              <b>${esc(n.name)}</b>
              <small>${esc(ped.style)}</small>
            </div>
            <div class="sky-ped-branch">
              <div class="sky-ped-node sire"><em>父系 Sire</em><strong>${esc(ped.sire)}</strong></div>
              <div class="sky-ped-node dam"><em>母系 Dam</em><strong>${esc(ped.dam)}</strong><span>外祖父：${esc(ped.damsire)}</span></div>
            </div>
          </div>
        </div>`
      : '';
    const msHtml = n.milestones?.length
      ? `<div class="sky-sec-lbl">重要里程碑</div><ol class="sky-timeline">${n.milestones.map(([yr, txt]) => `<li><b>${esc(yr)}</b><span>${esc(txt)}</span></li>`).join('')}</ol>`
      : '';
    const factHtml = n.fact
      ? `<div class="sky-fact"><b>幕後故事與冷知識</b><p>${esc(n.fact)}</p></div>`
      : '';
    const rel = edges.filter((e) => e[0] === id || e[1] === id).map(([a, b, t]) => {
      const o = byId[a === id ? b : a];
      if (!o) return '';
      const st = EDGE_STYLE[t] || EDGE_STYLE.trains;
      return `<li><button type="button" class="sky-jump-btn" data-jump="${o.id}" style="border-color:${st.color}55"><i style="background:${st.color}"></i>${st.label} · ${esc(o.name)} →</button></li>`;
    }).join('');

    const avatarHtml = n.img
      ? `<div class="sky-modal-photo"><img src="${esc(n.img)}" alt="${esc(n.name)}"></div>`
      : `<div class="sky-modal-photo sky-emblem-avatar" style="border-color:${meta.color}">${n.type === 'horse' ? '馬' : n.type === 'trainer' ? '練' : '騎'}</div>`;

    const routeBarHtml = route
      ? `<div class="sky-modal-route">
          <span>導讀路線：<b>${esc(route.name)}</b>（${step + 1} / ${route.steps.length}）</span>
          <button class="btn btn-sm" type="button" id="modalRouteNext">${step < route.steps.length - 1 ? '下一顆星 →' : '完成導讀'}</button>
        </div>`
      : '';

    $('#profile').innerHTML = `
      <div class="sky-modal-grid">
        <div class="sky-modal-left">
          <div class="sky-modal-hero">
            ${avatarHtml}
            <div>
              <p class="kicker" style="margin:0"><span class="saddle">${n.type === 'horse' ? '馬' : n.type === 'trainer' ? '練' : '騎'}</span>${esc(meta.label)}</p>
              <h2 class="sky-modal-name">${esc(n.name)}</h2>
              <p class="muted" style="margin:2px 0 0;font-size:13.5px">${esc(n.en)}${n.era ? ' · ' + esc(n.era) : ''}</p>
              ${n.imgCredit ? `<p class="note" style="margin:4px 0 0;font-size:10.5px">參考：${esc(n.imgCredit)}</p>` : ''}
            </div>
          </div>
          ${statsHtml}
          ${pedigreeHtml}
          ${rel ? `<div class="sky-sec-lbl">相關星體連線（點選跳轉）</div><ul class="sky-rel-list">${rel}</ul>` : ''}
        </div>
        <div class="sky-modal-right">
          <div class="sky-sec-lbl" style="margin-top:0">${n.type === 'horse' ? '名駒故事' : '人物故事'}</div>
          <p class="sky-bio">${esc(n.bio)}</p>
          ${msHtml}
          ${factHtml}
          ${n.src ? `<p class="sky-src">資料來源：${esc(n.src)}</p>` : ''}
          <div class="entry-actions" style="margin-top:16px">
            <button class="btn btn-sm" type="button" id="savePerson">儲入馬票簿</button>
            ${n.type === 'horse' ? `<a class="btn btn-ghost btn-sm" href="play.html">去落場體驗賽馬 →</a>` : ''}
          </div>
        </div>
      </div>
      ${routeBarHtml}`;

    $('#savePerson').addEventListener('click', () => {
      tickets.add({ type: 'person', key: 'person-' + id, title: `${meta.label}：${n.name}`, detail: n.bio, link: 'stars.html' });
    });
    $$('[data-jump]', $('#profile')).forEach((b) => b.addEventListener('click', () => focus(b.dataset.jump)));
    $('#modalRouteNext')?.addEventListener('click', () => {
      if (step < route.steps.length - 1) { step++; showStep(); }
      else { route = null; routeNote.hidden = true; $$('#routes button').forEach((x) => x.classList.remove('active')); clearFocus(true); }
    });
    drawer.hidden = false;
    drawer.classList.add('open');
  }

  function clearFocus(resetCamera = false) {
    activeId = null;
    drawer.classList.remove('open');
    drawer.hidden = true;
    if (resetCamera) panTo(DEFAULT_VB);
    applyHighlight(null);
  }

  $('#closeStar').addEventListener('click', () => clearFocus(false));
  drawer.addEventListener('click', (e) => { if (e.target === drawer) clearFocus(false); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !drawer.hidden) clearFocus(false); });
  $('#resetView').addEventListener('click', () => {
    route = null;
    routeNote.hidden = true;
    $$('#routes button').forEach((x) => x.classList.remove('active'));
    clearFocus(true);
  });
  svg.addEventListener('click', (e) => {
    if (moved) return;
    if (!e.target.closest('.node')) clearFocus(false);
  });

  $$('.node', svg).forEach((g) => {
    g.addEventListener('click', (e) => {
      if (moved) { e.stopPropagation(); return; }
      focus(g.dataset.id);
    });
    g.addEventListener('mouseenter', () => { if (!activeId && !dragging) applyHighlight(g.dataset.id); });
    g.addEventListener('mouseleave', () => { if (!activeId && !dragging) applyHighlight(null); });
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); focus(g.dataset.id); } });
  });

  // 導讀路線
  let route = null, step = 0;
  $('#routes').innerHTML = routes.map((r, i) => `<button type="button" data-r="${i}">${esc(r.name)}</button>`).join('');
  $$('#routes button').forEach((b) => b.addEventListener('click', () => {
    const isSame = b.classList.contains('active');
    $$('#routes button').forEach((x) => x.classList.remove('active'));
    if (isSame) { route = null; routeNote.hidden = true; clearFocus(true); return; }
    b.classList.add('active');
    route = routes[Number(b.dataset.r)];
    step = 0;
    showStep();
  }));

  function showStep() {
    focus(route.steps[step]);
    routeNote.hidden = false;
    routeNote.innerHTML = `<div class="sky-route-kicker">${esc(route.name)} · ${step + 1} / ${route.steps.length}</div>
      <p class="sky-route-copy">${esc(route.note)}</p>
      <button class="btn btn-sm" type="button" id="stepNext">${step < route.steps.length - 1 ? '下一顆星 →' : '完成導讀'}</button>`;
    $('#stepNext').addEventListener('click', () => {
      if (step < route.steps.length - 1) { step++; showStep(); }
      else { route = null; routeNote.hidden = true; $$('#routes button').forEach((x) => x.classList.remove('active')); clearFocus(true); }
    });
  }

  // 身份篩選
  $$('#roleFilter button').forEach((b) => b.addEventListener('click', () => {
    activeRole = b.dataset.role;
    $$('#roleFilter button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (activeId) clearFocus(false);
    else applyHighlight(null);
  }));

  // 即時搜尋 24 顆星體（輸入精準命中單一星體時可自動聚焦）
  $('#search').addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) { applyHighlight(activeId); return; }
    const hits = nodes.filter((n) => (n.name + n.en + (n.era || '')).toLowerCase().includes(q));
    const hitSet = new Set(hits.map((n) => n.id));
    $$('.node', svg).forEach((g) => g.classList.toggle('dim', !hitSet.has(g.dataset.id)));
    $$('.edge-grp', svg).forEach((l) => l.classList.toggle('dim', !(hitSet.has(l.dataset.a) || hitSet.has(l.dataset.b))));
    if (hits.length === 1) {
      const p = posOf(hits[0]);
      panTo([p.x - 520, p.y - 280, 1040, (1040 * WORLD_H) / WORLD_W]);
    }
  });

  applyVBNow();
})();
