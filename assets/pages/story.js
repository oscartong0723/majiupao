/* 馬場故事：全螢幕年代影像舞台、可拖曳雙馬場分屏、動態懸浮大賽索引（零卡片） */
(() => {
  'use strict';
  const { D, $, $$, esc, tickets, sfx } = window.MJPUI;

  // ---------- 1. 全螢幕年代切換舞台 ----------
  const eras = D.timeline || [];
  let eraIdx = 0;
  let noteOpen = true;

  $('#eraBg').innerHTML = eras.map((s, i) =>
    `<img src="${esc(s.img || '')}" alt="${esc(s.year)} ${esc(s.title)}" class="${i === 0 ? 'active' : ''} ${s.archival ? 'archival' : ''}">`
  ).join('');

  $('#eraRail').innerHTML = eras.map((s, i) =>
    `<button type="button" role="tab" data-i="${i}" aria-selected="${i === 0}"><strong>${esc(s.year)}</strong><span>${esc(s.title)}</span></button>`
  ).join('');

  function showEra(i) {
    eraIdx = (i + eras.length) % eras.length;
    const s = eras[eraIdx];
    $$('#eraBg img').forEach((img, idx) => img.classList.toggle('active', idx === eraIdx));
    $$('#eraRail button').forEach((b, idx) => b.setAttribute('aria-selected', String(idx === eraIdx)));
    $('#eraWatermark').textContent = s.year;
    $('#eraYr').textContent = `${String(eraIdx + 1).padStart(2, '0')} / ${String(eras.length).padStart(2, '0')} · ${s.year}`;
    $('#eraTitle').textContent = s.title;
    $('#eraNote').innerHTML = `<p style="margin:0 0 8px">${esc(s.text)}</p>
      <p class="note" style="margin:0">${s.verify ? '<span class="chip verify" style="margin-right:8px">年份待核實</span>' : ''}${s.src ? `來源：${esc(s.src)}` : ''}</p>`;
  }

  $$('#eraRail button').forEach(b => b.addEventListener('click', () => { sfx?.tick(); showEra(Number(b.dataset.i)); }));
  $('#eraToggle').addEventListener('click', () => {
    noteOpen = !noteOpen;
    $('#eraNote').hidden = !noteOpen;
    $('#eraToggle').setAttribute('aria-expanded', String(noteOpen));
    $('#eraToggle').textContent = noteOpen ? '收起故事 −' : '展開故事 +';
  });
  $('#eraNote').hidden = false;
  $('#eraToggle').setAttribute('aria-expanded', 'true');
  $('#eraToggle').textContent = '收起故事 −';
  showEra(0);

  // ---------- 2. 可拖曳左右分屏對比（跑馬地 vs 沙田） ----------
  const [hv, st] = D.courses || [];
  if (hv && st) {
    $('#splitLeft').innerHTML = `<img src="${esc(hv.img)}" alt="跑馬地夜馬">`;
    $('#splitRight').innerHTML = `<img src="${esc(st.img)}" alt="沙田日馬">`;
    $('#splitSpecs').innerHTML = [hv, st].map(c => `<div><h4>${esc(c.name)} <span class="chip" style="margin-left:8px">${esc(c.tag)}</span></h4>
      <dl>${c.rows.map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl></div>`).join('');

    const stage = $('#splitStage');
    let pct = 50, dragging = false, lastDetent = 2;
    const setSplit = p => {
      pct = Math.max(10, Math.min(90, p));
      const detent = Math.round(pct / 25);
      if (detent !== lastDetent) { lastDetent = detent; sfx?.tick(); }
      stage.style.setProperty('--split', pct.toFixed(1) + '%');
      stage.setAttribute('aria-valuenow', String(Math.round(pct)));
    };
    const updateFromClientX = cx => {
      const r = stage.getBoundingClientRect();
      setSplit(((cx - r.left) / r.width) * 100);
    };
    stage.addEventListener('pointerdown', e => {
      if (e.target.closest('button')) return;
      dragging = true; stage.setPointerCapture(e.pointerId); updateFromClientX(e.clientX);
    });
    stage.addEventListener('pointermove', e => { if (dragging) updateFromClientX(e.clientX); });
    stage.addEventListener('pointerup', () => { dragging = false; });
    stage.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); setSplit(pct - 6); }
      if (e.key === 'ArrowRight') { e.preventDefault(); setSplit(pct + 6); }
    });
    $('#specToggle').addEventListener('click', () => {
      const open = $('#splitSpecs').hidden;
      $('#splitSpecs').hidden = !open;
      $('#specToggle').setAttribute('aria-expanded', String(open));
      $('#specToggle').textContent = open ? '收起對比 −' : '詳細對比 +';
    });
  }

  // ---------- 3. 動態懸浮影像大賽索引（零卡片） ----------
  const floatEl = $('#raceFloat'), floatImg = floatEl.querySelector('img');
  $('#races').innerHTML = (D.races || []).map((r, i) => `<article class="race-row" data-idx="${i}">
    <button class="race-row-btn" type="button" aria-expanded="false">
      <span class="r-month">${esc(r.month)}</span>
      <span class="r-name">${esc(r.name)}</span>
      <span class="r-course">${esc(r.course)}</span>
      <span class="r-plus">+</span>
    </button>
    <div class="race-row-detail" hidden>
      ${r.img ? `<img src="${esc(r.img)}" alt="${esc(r.name)}" loading="lazy">` : ''}
      <div>
        <p style="margin:0 0 16px;font-size:16px">${esc(r.text)}</p>
        <div class="entry-actions" style="margin-top:0">
          <button class="btn btn-ghost btn-sm" type="button" data-race="${i}">儲入馬票簿</button>
          <a class="btn btn-ghost btn-sm" href="stars.html">去馬場星空睇歷屆馬王血統 →</a>
        </div>
      </div>
    </div>
  </article>`).join('');

  $$('.race-row').forEach(row => {
    const idx = Number(row.dataset.idx);
    const r = D.races[idx];
    const btn = $('.race-row-btn', row);
    const detail = $('.race-row-detail', row);

    btn.addEventListener('click', () => {
      const open = !row.classList.contains('open');
      $$('.race-row.open').forEach(o => { o.classList.remove('open'); $('.race-row-btn', o).setAttribute('aria-expanded', 'false'); $('.race-row-detail', o).hidden = true; });
      row.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      detail.hidden = !open;
      if (open) floatEl.classList.remove('show');
    });

    row.addEventListener('mouseenter', () => {
      if (row.classList.contains('open') || !r.img) return;
      floatImg.src = r.img;
      floatEl.classList.add('show');
    });
    row.addEventListener('mousemove', e => {
      if (!floatEl.classList.contains('show')) return;
      const x = Math.min(window.innerWidth - 320, e.clientX + 26);
      const y = Math.max(80, Math.min(window.innerHeight - 210, e.clientY - 90));
      floatEl.style.left = x + 'px';
      floatEl.style.top = y + 'px';
    });
    row.addEventListener('mouseleave', () => floatEl.classList.remove('show'));
  });

  $$('[data-race]').forEach(b => b.addEventListener('click', () => {
    const r = D.races[Number(b.dataset.race)];
    tickets.add({ type: 'race', key: 'race-' + b.dataset.race, title: `${r.name}（${r.month} · ${r.course}）`, detail: r.text, link: 'story.html' });
  }));
})();
