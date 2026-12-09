/* 每日一貼：全幅香港馬場撕頁日曆（真實拖曳撕裂＋漸進揭曉操作＋精裝分享圖與桌布） */
(() => {
  'use strict';
  const { D, $, $$, esc, store, params, iconSVG, toast, tickets, sfx, wrapText, drawHorse, shareOrDownload, siteUrl, downloadBlob } = window.MJPUI;
  const tips = D.dailyTips, N = tips.length;

  const hkToday = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Hong_Kong' }));
  const dayIndex = () => {
    const t = hkToday(), s = new Date(D.dailyStart + 'T00:00:00');
    const diff = Math.floor((new Date(t.getFullYear(), t.getMonth(), t.getDate()) - s) / 86400000);
    return ((diff % N) + N) % N;
  };
  const todayIdx = dayIndex();
  let idx = params.has('card') ? Math.min(N - 1, Math.max(0, Number(params.get('card')) - 1)) : todayIdx;
  if (Number.isNaN(idx)) idx = todayIdx;

  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const weekdays = ['星期日', '星期一', '星期二', '星期三 · 夜馬', '星期四', '星期五', '星期六'];
  const dateFor = (i) => { const s = new Date(D.dailyStart + 'T00:00:00'); s.setDate(s.getDate() + i); return s; };

  const stageEl = $('#almStage');
  const shareMenu = $('#shareMenu');
  const shareToggle = $('#shareToggle');

  function closeShare() {
    shareMenu.hidden = true;
    shareToggle.setAttribute('aria-expanded', 'false');
  }

  function setTorn(isTorn) {
    stageEl.dataset.torn = String(isTorn);
    $('#tearBtn').hidden = isTorn;
    $('#postActs').hidden = !isTorn;
    if (!isTorn) closeShare();
  }

  function render() {
    const t = tips[idx], d = dateFor(idx);
    const numStr = String(idx + 1).padStart(3, '0');
    $('#almCounter').textContent = `No. ${numStr} / ${String(N).padStart(3, '0')}`;
    setTorn(false);

    const draftBadge = t.draft ? '<span class="chip verify">草稿待核對</span>' : '';
    const answerHtml = t.status === 'ready'
      ? `<p class="alm-ans-q">${esc(t.q)}</p>
         <p class="alm-ans-body">${esc(t.a)}</p>
         <p class="alm-ans-src">來源：${esc(t.src)} ${draftBadge}</p>`
      : `<p class="alm-ans-q">${esc(t.q)}</p>
         <p class="alm-ans-body">答案整理中：研究組查證之後會補上。</p>`;

    $('#tearWrap').innerHTML = `
      <div class="alm-answer">
        <div class="alm-ans-kicker"><span>ANSWER · 揭曉</span><span>No. ${numStr}</span></div>
        ${answerHtml}
      </div>
      <div class="alm-sheet" id="front" tabindex="0" role="button" aria-label="第 ${idx + 1} 張卡：${esc(t.q)}。向下拉或按 Enter 撕開睇答案">
        <div class="alm-perf" aria-hidden="true"></div>
        <div class="alm-sheet-head">
          <div class="alm-date-block">
            <span class="alm-day">${String(d.getDate()).padStart(2, '0')}</span>
            <div>
              <div class="alm-mon">${months[d.getMonth()]}</div>
              <div class="alm-wk">${weekdays[d.getDay()]}</div>
            </div>
          </div>
          <div class="alm-no-pill">No. ${numStr}</div>
        </div>
        <div class="alm-art">${iconSVG(t.art)}</div>
        <h1 class="alm-question">${esc(t.q)}</h1>
        <div class="alm-pull-hint">
          <span>↓ 向下拉動撕開睇答案</span>
          ${idx === todayIdx ? '<span class="alm-today-tag">今日一貼</span>' : ''}
        </div>
      </div>`;

    const front = $('#front');
    const tear = () => {
      if (front.classList.contains('torn')) return;
      sfx?.tear();
      front.style.transition = '';
      front.style.transform = '';
      front.classList.add('torn');
      setTorn(true);
      markSeen();
    };

    let y0 = null, x0 = null;
    front.addEventListener('pointerdown', (e) => {
      y0 = e.clientY;
      x0 = e.clientX;
      front.setPointerCapture(e.pointerId);
      front.style.transition = 'none';
    });
    front.addEventListener('pointermove', (e) => {
      if (y0 === null) return;
      const dy = Math.max(0, e.clientY - y0);
      const dx = (e.clientX - x0) * 0.25;
      const rot = -dy / 26 + dx / 40;
      const pull = Math.min(1, dy / 90);
      front.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg)`;
      front.style.boxShadow = `0 ${18 + pull * 24}px ${40 + pull * 30}px rgba(0,0,0,${0.5 + pull * 0.25})`;
    });
    front.addEventListener('pointerup', (e) => {
      if (y0 === null) return;
      const dy = e.clientY - y0;
      y0 = null;
      x0 = null;
      front.style.transition = '';
      front.style.transform = '';
      front.style.boxShadow = '';
      if (dy > 75 || Math.abs(dy) < 6) tear();
    });
    front.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tear(); }
    });

    $('#tearBtn').onclick = tear;
    $('#reTear').onclick = () => render();
    renderWall();
    renderCollect();
    try { history.replaceState(null, '', `daily.html?card=${idx + 1}${params.has('embed') ? '&embed' : ''}`); } catch { /* file:// safe */ }
  }

  function markSeen() {
    const s = new Set(store.get('dailySeen', []));
    const wasBelow7 = s.size < 7;
    s.add(idx);
    store.set('dailySeen', [...s]);
    if (wasBelow7 && s.size >= 7) toast('集齊七張！已解鎖專屬手機桌布');
    renderWall();
    renderCollect();
  }

  function renderWall() {
    const seen = new Set(store.get('dailySeen', []));
    $('#wall').innerHTML = tips.map((t, i) => `
      <button type="button" class="alm-day-btn ${seen.has(i) ? 'seen' : ''} ${i === todayIdx ? 'today' : ''}" data-i="${i}" aria-selected="${i === idx}" aria-label="第 ${i + 1} 張${seen.has(i) ? '（已撕）' : ''}${i === todayIdx ? '，今日' : ''}">
        <span>${String(i + 1).padStart(2, '0')}</span>
      </button>`).join('');
    $$('#wall button').forEach((b) => b.addEventListener('click', () => {
      idx = Number(b.dataset.i);
      render();
    }));
  }

  function renderCollect() {
    const n = Math.min(7, store.get('dailySeen', []).length);
    $('#collect').innerHTML = Array.from({ length: 7 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
    $('#collectLabel').textContent = n >= 7 ? '已集齊 7 / 7' : `集卡 ${n} / 7`;
    $('#wallpaper').hidden = n < 7;
  }

  // 上一張 / 下一張導覽
  const stepCard = (delta) => { idx = (idx + delta + N) % N; render(); };
  $('#prevCard').addEventListener('click', () => stepCard(-1));
  $('#nextCard').addEventListener('click', () => stepCard(1));
  $('#nextAfterTear').addEventListener('click', () => stepCard(1));

  // 分享彈出選單
  shareToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = shareMenu.hidden;
    shareMenu.hidden = !open;
    shareToggle.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.alm-share-wrap')) closeShare();
  });

  // ---------- 精緻編輯感分享圖與獎勵桌布 ----------
  async function makeImage(w, h) {
    await document.fonts.ready;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'), t = tips[idx], d = dateFor(idx);
    x.fillStyle = '#090A0D'; x.fillRect(0, 0, w, h);

    // 內頁卡片感框線
    const pad = Math.round(w * 0.065);
    x.fillStyle = '#F5F0E3';
    x.fillRect(pad, pad, w - pad * 2, h - pad * 2);

    // 頂部香港紅金報頭
    const band = Math.round(h * 0.17);
    x.fillStyle = '#C62835';
    x.fillRect(pad, pad, w - pad * 2, band);
    x.fillStyle = '#F2C94C';
    x.fillRect(pad, pad + band - 8, w - pad * 2, 8);

    x.fillStyle = '#FFFDF7';
    x.font = `900 ${Math.round(w * 0.10)}px "Space Grotesk", sans-serif`;
    x.fillText(`${String(d.getDate()).padStart(2, '0')} ${months[d.getMonth()]}`, pad + w * 0.06, pad + band * 0.58);
    x.font = `700 ${Math.round(w * 0.036)}px "Space Grotesk", sans-serif`;
    x.fillStyle = '#F2C94C';
    x.fillText(`DAILY ALMANAC · No.${String(idx + 1).padStart(3, '0')}`, pad + w * 0.06, pad + band * 0.82);

    // 問題主體
    x.fillStyle = '#14151B';
    x.font = `900 ${Math.round(w * 0.068)}px "Noto Serif TC", serif`;
    const y = wrapText(x, t.q, pad + w * 0.06, pad + band + h * 0.13, w - pad * 2 - w * 0.12, w * 0.095, 5);

    x.fillStyle = '#6B665C';
    x.font = `600 ${Math.round(w * 0.036)}px "Noto Sans TC", sans-serif`;
    x.fillText('答案？上「馬照跑」撕開先知 →', pad + w * 0.06, y + w * 0.06);

    // 底部品牌簽名
    x.fillStyle = '#14151B';
    x.fillRect(pad, h - pad - h * 0.09, w - pad * 2, h * 0.09);
    x.fillStyle = '#F5F2EA';
    x.font = `900 ${Math.round(w * 0.045)}px "Noto Serif TC", serif`;
    x.fillText('馬照跑 · 香港跑馬文化互動網站', pad + w * 0.06, h - pad - h * 0.032);
    return new Promise((r) => c.toBlob(r, 'image/png'));
  }

  $('#shareStory').addEventListener('click', async () => { closeShare(); shareOrDownload(await makeImage(1080, 1920), `majiupao-daily-${idx + 1}-story.png`, '馬照跑 每日一貼'); });
  $('#sharePost').addEventListener('click', async () => { closeShare(); shareOrDownload(await makeImage(1080, 1350), `majiupao-daily-${idx + 1}-post.png`, '馬照跑 每日一貼'); });
  $('#copyLink').addEventListener('click', async () => {
    closeShare();
    const url = siteUrl(`daily.html?card=${idx + 1}`);
    try { await navigator.clipboard.writeText(url); toast('已複製連結'); } catch { prompt('複製呢條連結：', url); }
  });
  $('#saveCard').addEventListener('click', () => {
    tickets.add({
      type: 'daily',
      key: 'daily-' + idx,
      title: `每日一貼 No.${idx + 1}：${tips[idx].q}`,
      detail: tips[idx].a,
      link: `daily.html?card=${idx + 1}`,
    });
  });

  $('#wallpaper').addEventListener('click', async () => {
    await document.fonts.ready;
    const w = 1080, h = 2340, c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#070910');
    g.addColorStop(0.55, '#111A28');
    g.addColorStop(1, '#0C2B17');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#24B865'; x.fillRect(0, h * 0.72, w, 14);
    x.strokeStyle = 'rgba(245,242,234,0.85)'; x.lineWidth = 8; x.strokeRect(w * 0.45, h * 0.6, w * 0.5, h * 0.12);
    for (let i = 1; i < 6; i++) x.fillRect(w * 0.45 + i * w * 0.5 / 6, h * 0.6, 8, h * 0.12);
    drawHorse(x, w * 0.12, h * 0.6 + h * 0.12 - 78 * 3.2, 3.2, { silk: '#F2C94C', cap: '#E64652' });
    x.fillStyle = '#F5F2EA'; x.font = '900 180px "Noto Serif TC", serif'; x.fillText('馬照跑', w * 0.08, h * 0.28);
    x.fillStyle = '#F2C94C'; x.font = '700 44px "Space Grotesk", "Noto Sans TC", sans-serif'; x.fillText('DAILY ALMANAC · 集齊七張專屬桌布', w * 0.08, h * 0.34);
    c.toBlob((b) => downloadBlob(b, 'majiupao-wallpaper.png'), 'image/png');
  });

  render();
})();
