/* 馬場故事：全螢幕年代影像舞台、可拖曳雙馬場分屏、動態懸浮大賽索引（零卡片） */
(() => {
  'use strict';
  const { D, $, $$, esc, tickets, sfx } = window.MJPUI;
  const F=window.MJP_FLOWS,t=F.t,f=F.f;
  ['#eraBg','#eraRail','#eraTitle','#eraNote','#eraToggle','#splitLeft','#splitRight','#splitSpecs','#specToggle','#races','#raceFloat'].forEach(s=>$(s)?.setAttribute('data-no-i18n',''));
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

  // ---------- 1. 全螢幕年代切換舞台 ----------
  const eras = D.timeline || [];
  let eraIdx = 0;
  let noteOpen = true;

  $('#eraBg').innerHTML = eras.map((s, i) =>
    `<img src="${esc(s.img || '')}" alt="${esc(s.year)} ${esc(t(s.title))}" class="${i === 0 ? 'active' : ''} ${s.archival ? 'archival' : ''}">`
  ).join('');

  $('#eraRail').innerHTML = eras.map((s, i) =>
    `<button type="button" role="tab" data-i="${i}" tabindex="${i === 0 ? 0 : -1}" aria-selected="${i === 0}"><strong>${esc(s.year)}</strong><span>${esc(t(s.title))}</span></button>`
  ).join('');

  function showEra(i, animate = true) {
    const previous = eraIdx;
    eraIdx = (i + eras.length) % eras.length;
    const s = eras[eraIdx];
    $$('#eraBg img').forEach((img, idx) => img.classList.toggle('active', idx === eraIdx));
    $$('#eraRail button').forEach((b, idx) => {
      b.setAttribute('aria-selected', String(idx === eraIdx));
      b.tabIndex = idx === eraIdx ? 0 : -1;
    });
    $('#eraStage').style.setProperty('--era-progress', `${((eraIdx + 1) / eras.length) * 100}%`);
    $('#eraWatermark').textContent = s.year;
    $('#eraYr').textContent = `${String(eraIdx + 1).padStart(2, '0')} / ${String(eras.length).padStart(2, '0')} · ${s.year}`;
    $('#eraTitle').textContent = t(s.title);
    $('#eraNote').innerHTML = `<p style="margin:0 0 8px">${esc(t(s.text))}</p>
      <p class="note" style="margin:0">${s.verify ? `<span class="chip verify" style="margin-right:8px">${esc(t('年份待核實'))}</span>` : ''}${s.src ? esc(f('來源：{source}',{source:t(s.src)})) : ''}</p>`;
    if (animate && !reducedMotion.matches) {
      [$('#eraTitle'), $('#eraWatermark'), $('#eraNote')].forEach((el, n) => {
        el.getAnimations().forEach(animation => animation.cancel());
        el.animate([{ opacity: .3, transform: `translateY(${eraIdx >= previous ? 18 : -18}px)` }, { opacity: 1, transform: 'translateY(0)' }], { duration: 440, delay: n * 35, easing: 'cubic-bezier(.16,1,.3,1)' });
      });
    }
  }

  $$('#eraRail button').forEach(b => b.addEventListener('click', () => { sfx?.tick(); showEra(Number(b.dataset.i)); }));
  $('#eraRail').addEventListener('keydown', e => {
    const next = e.key === 'ArrowRight' ? eraIdx + 1 : e.key === 'ArrowLeft' ? eraIdx - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? eras.length - 1 : null;
    if (next === null) return;
    e.preventDefault();
    showEra(next);
    $$('#eraRail button')[eraIdx].focus();
  });
  $('#eraToggle').addEventListener('click', () => {
    noteOpen = !noteOpen;
    $('#eraNote').hidden = !noteOpen;
    $('#eraToggle').setAttribute('aria-expanded', String(noteOpen));
    $('#eraToggle').textContent = t(noteOpen ? '收起故事 −' : '展開故事 +');
  });
  $('#eraNote').hidden = false;
  $('#eraToggle').setAttribute('aria-expanded', 'true');
  $('#eraToggle').textContent = t('收起故事 −');
  showEra(0, false);

  // ---------- 2. 可拖曳左右分屏對比（跑馬地 vs 沙田） ----------
  const [hv, st] = D.courses || [];
  const renderCourses=()=>{
    if(!hv||!st)return;
    $('#splitLeft').innerHTML=`<img src="${esc(hv.img)}" alt="${esc(t('跑馬地夜馬'))}">`;
    $('#splitRight').innerHTML=`<img src="${esc(st.img)}" alt="${esc(t('沙田日馬'))}">`;
    $('#splitSpecs').innerHTML=[hv,st].map(c=>`<div><h4>${esc(t(c.name))} <span class="chip" style="margin-left:8px">${esc(t(c.tag))}</span></h4><dl>${c.rows.map(r=>`<div><dt>${esc(t(r[0]))}</dt><dd>${esc(t(r[1]))}</dd></div>`).join('')}</dl></div>`).join('');
    $('#specToggle').textContent=t($('#splitSpecs').hidden?'詳細對比 +':'收起對比 −');
  };
  if (hv && st) {
    renderCourses();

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
    stage.addEventListener('pointercancel', () => { dragging = false; });
    stage.addEventListener('lostpointercapture', () => { dragging = false; });
    stage.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); setSplit(pct - 6); }
      if (e.key === 'ArrowRight') { e.preventDefault(); setSplit(pct + 6); }
    });
    $('#specToggle').addEventListener('click', () => {
      const open = $('#splitSpecs').hidden;
      $('#splitSpecs').hidden = !open;
      $('#specToggle').setAttribute('aria-expanded', String(open));
      $('#specToggle').textContent = t(open ? '收起對比 −' : '詳細對比 +');
    });
  }

  // ---------- 3. 動態懸浮影像大賽索引（零卡片） ----------
  const floatEl = $('#raceFloat'), floatImg = floatEl.querySelector('img');
  $('#races').innerHTML = (D.races || []).map((r, i) => `<article class="race-row" data-idx="${i}">
    <button class="race-row-btn" type="button" aria-expanded="false">
      <span class="r-month">${esc(t(r.month))}</span>
      <span class="r-name">${esc(t(r.name))}</span>
      <span class="r-course">${esc(t(r.course))}</span>
      <span class="r-plus">+</span>
    </button>
    <div class="race-row-detail" hidden>
      ${r.img ? `<img src="${esc(r.img)}" alt="${esc(t(r.name))}" loading="lazy">` : ''}
      <div>
        <p style="margin:0 0 16px;font-size:16px">${esc(t(r.text))}</p>
        <div class="entry-actions" style="margin-top:0">
          <button class="btn btn-ghost btn-sm" type="button" data-race="${i}">${esc(t('儲入馬票簿'))}</button>
          <a class="btn btn-ghost btn-sm" href="stars.html">${esc(t('去馬場星空睇歷屆馬王血統 →'))}</a>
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
      if (!finePointer.matches || reducedMotion.matches || row.classList.contains('open') || !r.img) return;
      floatImg.src = r.img;
      floatImg.alt = t(r.name);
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
    tickets.add({ type: 'race', key: 'race-' + b.dataset.race, title: `${r.name}（${r.month} · ${r.course}）`, detail: r.text, link: 'story.html', metadata:{kind:'race',index:Number(b.dataset.race)} });
  }));
  function localize(){
    $('#eraRail').setAttribute('aria-label',t('歷史年代'));
    $$('#eraBg img').forEach((img,i)=>img.alt=`${eras[i].year} ${t(eras[i].title)}`);
    $$('#eraRail button').forEach((button,i)=>$('span',button).textContent=t(eras[i].title));
    $('#eraToggle').textContent=t(noteOpen?'收起故事 −':'展開故事 +');
    showEra(eraIdx,false);renderCourses();
    $$('.race-row').forEach((row,i)=>{
      const r=D.races[i];$('.r-month',row).textContent=t(r.month);$('.r-name',row).textContent=t(r.name);$('.r-course',row).textContent=t(r.course);
      const photo=$('.race-row-detail img',row);if(photo)photo.alt=t(r.name);
      $('.race-row-detail > div > p',row).textContent=t(r.text);
      $('[data-race]',row).textContent=t('儲入馬票簿');
      $('.entry-actions a',row).textContent=t('去馬場星空睇歷屆馬王血統 →');
    });
  }
  window.addEventListener('mjp:lang',localize);localize();
})();
