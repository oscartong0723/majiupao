/* 落場：香港電視台三幕式互動賽馬舞台（pick → race → result） */
(() => {
  'use strict';
  const { D, $, $$, esc, store, params, reduced, horseSVG, toast, tickets, notifyParent } = window.MJPUI;
  const lessons = D.lessons;
  const FREE = { id: 'free', no: '★', name: '自由賽' };
  const CHAMPS = [
    { name: '精英大師', silk: '#E63946', cap: '#2F5DFF', pattern: 'sash' },
    { name: '金鎗六十', silk: '#2F5DFF', cap: '#FFD23F', pattern: 'stars' },
    { name: '浪漫勇士', silk: '#22B45A', cap: '#E63946', pattern: 'chevron' },
  ];
  const PATTERNS = ['sash', 'stripes', 'hoops', 'chevron', 'diamonds', 'halves', 'stars', 'solid'];
  const FORM_POOL = [
    { style: 'nige',   label: '領放', tip: '出閘敏捷・擅長前領帶放' },
    { style: 'senkou', label: '前置', tip: '守好位・彎位轉向流暢' },
    { style: 'senkou', label: '前置', tip: '狀態穩定・緊咬領放馬' },
    { style: 'sashi',  label: '居中', tip: '中段留力・入直路望空加速' },
    { style: 'sashi',  label: '居中', tip: '長力充足・步幅均勻穩健' },
    { style: 'oikomi', label: '後上', tip: '末段爆發力強・最啱大直路追擊' },
    { style: 'nige',   label: '領放', tip: '快活谷合腳法・貼內欄慳位' },
    { style: 'oikomi', label: '後上', tip: '冷門黑馬・最後 200 米有驚喜' },
  ];
  let raceForm = new Map();

  function rollRaceForm() {
    const shuffledForm = [...FORM_POOL].sort(() => Math.random() - 0.5);
    raceForm = new Map();
    for (let i = 0; i < 8; i++) {
      raceForm.set(i + 1, shuffledForm[i]);
    }
  }
  rollRaceForm();

  let done = store.get('lessonsDone', []);
  let chips = store.get('chips', D.startChips);
  const unlocked = () => lessons.every(l => done.includes(l.id));
  const requested = params.get('lesson');
  const allowed = id => lessons.some(l => l.id === id) || (id === 'free' && unlocked());
  let tab = requested === 'tierce' ? 'trio' : allowed(requested) ? requested : lessons.find(l => !done.includes(l.id))?.id || 'win';
  let freeBet = 'win', ordered = requested === 'tierce', picks = [], stake = chips < 50 ? 10 : 50, act = 'pick';
  let track = store.get('raceTrack', '') === 'shatin' ? 'shatin' : 'happy-valley';
  let raceSpeed = store.get('raceSpeed', 1) === 2 ? 2 : 1;
  // Returning players keep their progress, including visits before this guide existed.
  const replayRequested = params.get('tour') === '1';
  let coaching = replayRequested || (!done.length && !store.get('playOnboarded', false));
  let choseStake = false;

  const stageEl = $('#bcStage');
  const resultEl = $('#result');
  const lessonOf = (id) => lessons.find((l) => l.id === id);
  const bet = () => (tab === 'free' ? lessonOf(freeBet) : lessonOf(tab));
  const betKey = () => (bet().id === 'trio' && ordered ? 'tierce' : bet().id);
  const betName = () => (betKey() === 'tierce' ? '三重彩' : bet().id === 'trio' ? '單 T' : bet().name);
  const lessonRule = () => bet().id === 'trio' ? (ordered ? '順序揀出第一、第二、第三名。' : '揀中頭三名，唔理次序。') : bet().rule;
  const takeaways = {
    win: '這場只看第一名；馬號是馬匹的編號，不是預測名次。',
    place: '這場有八匹馬，本課以頭三名為準。',
    q: '兩匹都要在頭兩名；交換先後仍算同一組。',
    pq: '在頭三名裡找你選的兩匹；其中一匹第四就不符合。',
    trio: '三匹都在頭三名就符合，先後次序不影響結果。',
    tierce: '第一、第二、第三名要逐一對上；馬匹相同但次序不同仍不符合。'
  };
  const runners = () => {
    const base = tab === 'free' ? D.runners.map((r, i) => (i < 3 ? { ...r, ...CHAMPS[i] } : r)) : D.runners;
    const silks = tab === 'free' ? store.get('silks', null) : null;
    return base.map((r) => ({ ...r, ...(raceForm.get(r.no) || {}),
      ...(silks && r.no === picks[0] ? { silk: silks.c1 || r.silk, cap: silks.c2 || r.cap, pattern: silks.pattern || r.pattern } : {})
    }));
  };

  function setAct(next) {
    act = next;
    stageEl.dataset.act = next;
    resultEl.hidden = next !== 'result';
    // A hidden finished broadcast must not remain in the keyboard/reader order.
    $('#stageBody').inert = next === 'result';
    if (next === 'race') {
      $('#raceBetName').textContent = betName();
      $('#racePicks').textContent = picks.map(n => String(n).padStart(2, '0')).join(ordered ? ' → ' : ' + ');
      $('#raceStake').textContent = stake;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() => {
      if (act !== next) return;
      const target = next === 'race' ? '#speedBtn' : next === 'result' ? '#resultTitle' : '#runnerPick button';
      $(target)?.focus({ preventScroll: true });
    });
  }

  /** 與電視直播走位列完全統一嘅迷你騎師綵衣 SVG */
  function miniSilkSVG(r) {
    const silk = r.silk || '#E64652';
    const cap = r.cap || '#F2C94C';
    const pat = r.pattern || PATTERNS[(r.no ?? 1) % PATTERNS.length];
    const sleeve = r.no % 2 === 0 ? cap : silk;
    let patMarkup = '';
    if (pat === 'sash') patMarkup = `<path d="M12 16 L24 34 L20 34 L10 18 Z" fill="${cap}"/>`;
    else if (pat === 'stripes') patMarkup = `<rect x="13" y="16" width="3" height="19" fill="${cap}"/><rect x="19" y="16" width="3" height="19" fill="${cap}"/>`;
    else if (pat === 'hoops') patMarkup = `<rect x="10" y="20" width="14" height="3.5" fill="${cap}"/><rect x="10" y="27" width="14" height="3.5" fill="${cap}"/>`;
    else if (pat === 'chevron') patMarkup = `<path d="M10 21 L17 27 L24 21 L24 25 L17 31 L10 25 Z" fill="${cap}"/>`;
    else if (pat === 'diamonds') patMarkup = `<polygon points="17,18 21,23 17,28 13,23" fill="${cap}"/>`;
    else if (pat === 'halves') patMarkup = `<rect x="17" y="16" width="7" height="19" fill="${cap}"/>`;
    else if (pat === 'stars') patMarkup = `<polygon points="17,19 18.4,23 22.5,23 19.2,25.5 20.5,29.5 17,27 13.5,29.5 14.8,25.5 11.5,23 15.6,23" fill="${cap}"/>`;
    return `<svg class="bc-silk-svg" viewBox="0 0 34 40" aria-hidden="true">
      <path d="M11 11 C11 5.5, 23 5.5, 23 11 Z" fill="${cap}" stroke="#121318" stroke-width="1.3"/>
      <rect x="10" y="10.5" width="15" height="2.2" rx="1" fill="#121318"/>
      <path d="M10 16 L4 29 L8.5 31 L11.5 22 Z" fill="${sleeve}" stroke="#121318" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M24 16 L30 29 L25.5 31 L22.5 22 Z" fill="${sleeve}" stroke="#121318" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M10 16 L24 16 L24 35 L10 35 Z" fill="${silk}" stroke="#121318" stroke-width="1.3" stroke-linejoin="round"/>
      ${patMarkup}
      <path d="M14 15.5 L17 19 L20 15.5 Z" fill="#F5F2EA"/>
    </svg>`;
  }

  // ---------- race engines ----------
  const placeholderEngine = {
    mount(el) {
      el.innerHTML = `<div class="lanes">${runners().map((r) => `<div class="lane" data-no="${r.no}"><span class="lane-no">${r.no}</span><div class="lane-run">${horseSVG({ silk: r.silk, cap: r.cap, label: `${r.no} 號 ${r.name}` })}</div></div>`).join('')}</div>`;
    },
    preview() {},
    run(list) {
      const times = list.map((r) => ({ no: r.no, t: 5 + Math.random() * 2.6 }));
      const order = [...times].sort((x, y) => x.t - y.t).map((x) => x.no);
      const horses = new Map(list.map((r) => [r.no, $(`.lane[data-no="${r.no}"] .px-horse`)]));
      const place = (no, p) => { const h = horses.get(no); if (h) h.style.left = `calc(${p * 100}% - ${p * 46}px)`; };
      if (reduced) { times.forEach((x) => place(x.no, 1)); return Promise.resolve(order); }
      return new Promise((resolve) => {
        const t0 = performance.now();
        const step = (now) => {
          const s = (now - t0) / 1000; let all = true;
          times.forEach((x) => { const p = Math.min(1, s / x.t); if (p < 1) all = false; place(x.no, Math.round(p * 60) / 60); });
          if (all) resolve(order); else requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    },
  };

  function iframeEngine(url) {
    let frame = null, origin = '', ready = false, pendingPreview = null, pendingStart = null;
    const currentLang = () => window.MJP_I18N?.getLang() || document.documentElement.dataset.lang || 'zh-HK';
    const isFile = location.protocol === 'file:';
    const post = (msg) => {
      if (!frame?.contentWindow) return;
      const target = (isFile || !origin || origin === 'null' || origin === 'file://') ? '*' : origin;
      frame.contentWindow.postMessage(msg, target);
    };
    const isAllowed = (e) => {
      if (!frame || e.source !== frame.contentWindow) return false;
      if (isFile || !origin || origin === 'null' || origin === 'file://') return true;
      return e.origin === origin;
    };
    addEventListener('message', (e) => {
      if (!isAllowed(e)) return;
      const d = e.data || {};
      if (d.type === 'mjp:pick' && act === 'pick' && !howTo.open && D.runners.some(r => r.no === d.no)) {
        toggleRunner(d.no);
      }
      if (d.type === 'mjp:ready') {
        ready = true;
        post({ type: 'mjp:lang', lang: currentLang() });
        post({ type: 'mjp:sfx', enabled: Boolean(window.MJPUI.sfx?.enabled()) });
        if (pendingPreview) { post(pendingPreview); pendingPreview = null; }
        if (pendingStart) { post(pendingStart); pendingStart = null; }
      }
      if (d.type === 'mjp:silks' && d.silk) store.set('silks', d);
    });
    return {
      mount(el) {
        if (frame && el.contains(frame)) return;
        try { origin = new URL(url, location.href).origin; } catch { origin = 'null'; }
        ready = false;
        el.innerHTML = `<iframe class="bc-frame" src="${esc(url)}" title="像素賽馬實況" allow="autoplay; fullscreen"></iframe>`;
        frame = el.querySelector('iframe');
        frame.addEventListener('load', () => {
          post({ type: 'mjp:lang', lang: currentLang() });
          if (!ready) {
            ready = true;
            post({ type: 'mjp:sfx', enabled: Boolean(window.MJPUI.sfx?.enabled()) });
            if (pendingPreview) { post(pendingPreview); pendingPreview = null; }
            if (pendingStart) { post(pendingStart); pendingStart = null; }
          }
        });
      },
      setSfx(enabled) {
        if (ready) post({ type: 'mjp:sfx', enabled: Boolean(enabled) });
      },
      setLanguage(lang) {
        post({ type: 'mjp:lang', lang });
      },
      setSpeed(rate) {
        if (ready) post({ type: 'mjp:speed', rate });
      },
      skip() {
        if (ready) post({ type: 'mjp:skip' });
      },
      preview(info) {
        const msg = { type: 'mjp:preview', ...info, lang: currentLang() };
        if (ready) post(msg); else pendingPreview = msg;
      },
      run(list, betInfo, extra = {}) {
        return new Promise((resolve, reject) => {
          const onMsg = (e) => {
            if (!isAllowed(e)) return;
            const d = e.data || {};
            if (d.type === 'mjp:result' && Array.isArray(d.order)) {
              cleanup();
              resolve({ order: d.order.map(Number), marginLabel: d.marginLabel || '', winnerTime: d.winnerTime || '' });
            }
            if (d.type === 'mjp:silks' && d.silk) store.set('silks', d);
          };
          const timer = setTimeout(() => { cleanup(); reject(new Error('遊戲冇回應')); }, 180000);
          const cleanup = () => { removeEventListener('message', onMsg); clearTimeout(timer); };
          addEventListener('message', onMsg);
          const msg = { type: 'mjp:start', runners: list, bet: betInfo, sfx: Boolean(window.MJPUI.sfx?.enabled()), ...extra, lang: currentLang() };
          if (ready) post(msg); else pendingStart = msg;
        });
      },
    };
  }
  const engine = D.config.gameUrl ? iframeEngine(D.config.gameUrl) : placeholderEngine;
  window.addEventListener('mjp:sound', (e) => { engine.setSfx?.(Boolean(e.detail?.on)); });
  window.addEventListener('mjp:lang', () => engine.setLanguage?.(window.MJP_I18N?.getLang() || 'zh-HK'));

  // ---------- rendering ----------
  const menu = [...lessons, FREE];
  const pad = n => String(n).padStart(2, '0');
  function switchLesson(id) {
    if (act !== 'pick' || tab === id || !allowed(id)) return;
    tab = id;
    ordered = false;
    picks = [];
    render();
  }
  const lock = '<svg class="course-lock" viewBox="0 0 20 22" aria-hidden="true"><path d="M5 10V7a5 5 0 0 1 10 0v3M3 10h14v10H3z"/></svg>';
  function renderTabs() {
    const tabs = $('#lessonTabs');
    const select = $('#lessonSelect');
    const label = l => l.id === 'trio' && tab === l.id ? betName() : l.name.split('／')[0];
    tabs.innerHTML = menu.map(l => {
      const locked = l.id === 'free' && !unlocked();
      const mark = done.includes(l.id) ? '✓' : l.id === 'free' ? '★' : pad(l.no);
      return `<button type="button" data-id="${l.id}" aria-pressed="${l.id === tab}" ${locked ? 'disabled title="完成五課後解鎖"' : ''}>
        <span class="course-index" data-no-i18n>${locked ? lock : mark}</span><span>${esc(label(l))}</span>
      </button>`;
    }).join('');
    select.innerHTML = menu.map(l => `<option value="${l.id}" ${l.id === 'free' && !unlocked() ? 'disabled' : ''}>${esc(label(l))}</option>`).join('');
    select.value = tab;
  }
  $('#lessonTabs').addEventListener('click', e => {
    const button = e.target.closest('button[data-id]');
    if (!button) return;
    switchLesson(button.dataset.id);
    $('#lessonTabs [aria-pressed="true"]').focus({ preventScroll:true });
  });
  $('#lessonSelect').addEventListener('change', e => switchLesson(e.target.value));

  function renderGuide() {
    const l = bet();
    const rule = lessonRule();
    $('#lessonNumber').textContent = tab === 'free' ? '★' : pad(l.no);
    $('#lessonTitle').textContent = betName();
    $('#pickHint').textContent = rule;
    $('#guide').textContent = rule;
    $('#exampleReturn').textContent = (ordered ? l.payoutOrdered : l.payout) + '×';
    const mt = $('#modeToggle');
    mt.hidden = tab !== 'free' && l.id !== 'trio';
    const bets = tab === 'free' ? lessons.map(x => `<button type="button" data-bet="${x.id}" aria-pressed="${x.id === freeBet}">${esc(x.name.split('／')[0])}</button>`).join('') : '';
    const modes = l.id === 'trio' ? `<span class="race-order"><button type="button" data-o="0" aria-pressed="${!ordered}">單 T</button><button type="button" data-o="1" aria-pressed="${ordered}">三重彩</button></span>` : '';
    mt.innerHTML = bets + modes;
  }
  $('#modeToggle').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || b.getAttribute('aria-pressed') === 'true') return;
    const attr = b.hasAttribute('data-o') ? 'data-o' : 'data-bet';
    if (attr === 'data-o') ordered = b.dataset.o === '1';
    else { freeBet = b.dataset.bet; ordered = false; }
    picks = [];
    render();
    $(`#modeToggle [${attr}][aria-pressed="true"]`)?.focus({ preventScroll:true });
  });

  const styleExplanations = { nige:'早段帶頭', senkou:'緊貼前列', sashi:'中段留力', oikomi:'末段加速' };
  function renderPick() {
    $('#runnerPick').innerHTML = runners().map(r => `<button class="runner-row" type="button" data-no="${r.no}" aria-pressed="false">
      <span class="silk-no" data-no-i18n>${pad(r.no)}</span>
      ${miniSilkSVG(r)}
      <strong>${esc(r.name)}</strong>
      <span class="runner-style"><b>${esc(r.label)}</b><span>${styleExplanations[r.style]}</span></span>
      <span class="pick-mark" aria-hidden="true" data-no-i18n></span>
      <span class="pick-position sr-only"></span>
    </button>`).join('');
  }
  function updatePicks() {
    $$('#runnerPick button').forEach(b => {
      const position = picks.indexOf(Number(b.dataset.no));
      b.setAttribute('aria-pressed', String(position >= 0));
      $('.pick-mark', b).textContent = position < 0 ? '' : ordered ? position + 1 : '✓';
      $('.pick-position', b).textContent = ordered && position >= 0 ? `第 ${position + 1} 名` : '';
      if (tab === 'free') {
        const runner = runners().find(r => r.no === Number(b.dataset.no));
        $('.bc-silk-svg', b).outerHTML = miniSilkSVG(runner);
      }
    });
    $('#clearPicks').hidden = !picks.length;
    $('#pickCount').textContent = picks.length + ' / ' + bet().picks;
    $('#selectedSummary').innerHTML = picks.map((n, i) => `${i ? `<i aria-hidden="true">${ordered ? '→' : '+'}</i>` : ''}<b>${pad(n)}</b>`).join('');
    delete $('#actionPanel').dataset.notice;
    renderStart();
    syncPreview();
  }
  function toggleRunner(no) {
    const index = picks.indexOf(no);
    if (index >= 0) picks.splice(index, 1);
    else if (bet().picks === 1) picks = [no];
    else if (picks.length < bet().picks) picks.push(no);
    else {
      $('#stepCue').textContent = '已揀滿，請先取消其中一匹。';
      $('#actionPanel').dataset.notice = 'full';
      return;
    }
    updatePicks();
  }
  $('#runnerPick').addEventListener('click', e => {
    const button = e.target.closest('button[data-no]');
    if (act === 'pick' && button) toggleRunner(Number(button.dataset.no));
  });
  $('#clearPicks').addEventListener('click', () => {
    picks = [];
    updatePicks();
    $('#runnerPick button').focus({ preventScroll:true });
  });
  function syncPreview() {
    engine.preview?.({ track, runners: runners(), picks: [...picks], freeMode: tab === 'free' });
  }
  function renderTrackSwitch() {
    $('#trackSwitch').hidden = !D.config.gameUrl;
    $$('#trackSwitch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.track === track)));
    $('#raceDistance').textContent = track === 'shatin' ? '1,600 M' : '1,200 M';
    stageEl.dataset.track = track;
  }
  $$('#trackSwitch button').forEach(b => b.addEventListener('click', () => {
    if (act !== 'pick' || b.dataset.track === track) return;
    track = b.dataset.track;
    store.set('raceTrack', track);
    renderTrackSwitch();
    syncPreview();
  }));

  function renderStake() {
    $$('#stake button').forEach(b => {
      b.setAttribute('aria-pressed', String(Number(b.dataset.v) === stake));
      b.disabled = Number(b.dataset.v) > chips;
    });
    $('#chips').textContent = window.MJP_I18N?.formatNumber(chips) || chips.toLocaleString('en-HK');
  }
  $$('#stake button').forEach(b => b.addEventListener('click', () => {
    stake = Number(b.dataset.v);
    choseStake = true;
    renderStake();
    renderStart();
  }));

  // The guide follows real picks and chip choices. The default stake is always playable.
  const spotlight = $('#coachSpotlight');
  let spotlightFrame = 0;
  let spotlightStep = '';
  let spotlightScrollPasses = 0;
  function updateSpotlight() {
    spotlightFrame = 0;
    const panel = $('#actionPanel');
    const step = panel.dataset.step;
    const visible = coaching && act === 'pick' && !$('#howTo').open && Boolean(step);
    spotlight.hidden = !visible;
    if (!visible) { spotlightStep = ''; spotlightScrollPasses = 0; return; }
    const target = $(step === '1' ? '#runnerPick' : step === '2' ? '#stake' : '#startBtn');
    const rect = target.getBoundingClientRect();
    // On a first visit, reveal the entire racecard above the sticky guide.
    // Do this once per step so scrolling and changing a pick stay under user control.
    if (spotlightStep !== step) {
      spotlightStep = step;
      spotlightScrollPasses = step === '1' ? 3 : 0;
    }
    if (spotlightScrollPasses > 0) {
        spotlightScrollPasses--;
        const bottom = panel.getBoundingClientRect().top;
        const nav = parseFloat(getComputedStyle(document.body).getPropertyValue('--nav-height')) || 0;
        const shift = rect.bottom > bottom + 1 ? Math.min(rect.bottom - bottom + 12, Math.max(0, rect.top - nav - 12))
          : rect.top < nav ? rect.top - nav - 12 : 0;
        if (Math.abs(shift) > 1) {
          window.scrollBy({ top:shift, behavior:'instant' });
          queueSpotlight();
          return;
        }
    }
    const top = Math.max(0, rect.top - 5), left = Math.max(5, rect.left - 5);
    Object.assign(spotlight.style, {
      top: `${top}px`, left: `${left}px`,
      width: `${Math.min(innerWidth - left - 5, rect.width + 10)}px`,
      height: `${Math.max(0, Math.min(innerHeight - top - 5, rect.bottom - top + 5))}px`
    });
  }
  function queueSpotlight() {
    if (!spotlightFrame) spotlightFrame = requestAnimationFrame(updateSpotlight);
  }
  addEventListener('scroll', queueSpotlight, { passive:true });
  addEventListener('resize', queueSpotlight);
  addEventListener('mjp:lang', queueSpotlight);
  document.fonts?.ready.then(queueSpotlight);
  new ResizeObserver(queueSpotlight).observe($('#bcSlip'));
  $('#howTo').addEventListener('close', queueSpotlight);
  function renderCoach(remaining, short) {
    const panel = $('#actionPanel');
    $('#coachHeading').hidden = $('#skipCoach').hidden = !coaching;
    queueSpotlight();
    if (!coaching) {
      delete panel.dataset.step;
      return;
    }
    const step = short ? 2 : remaining ? 1 : choseStake ? 3 : 2;
    panel.dataset.step = step;
    $('#coachProgress').textContent = step + ' / 3';
    if (short || (remaining && picks.length)) return;
    if (step === 1) return betKey() === 'win'
      ? '估吓邊匹跑第一，點馬名或者賽道上嘅馬。'
      : '點馬名或者賽道上嘅馬，揀出你嘅心水。';
    return step === 2 ? '揀個虛擬籌碼數目，或者直接用預設值起跑。'
      : '按「開閘起跑」，跟住黃色馬號睇比賽。';
  }

  function renderStart() {
    const remaining = bet().picks - picks.length;
    const short = chips < stake;
    const btn = $('#startBtn');
    btn.disabled = remaining !== 0 || short || act !== 'pick';
    $('span', btn).textContent = short ? '籌碼不足' : '開閘起跑';
    $('#topUp').hidden = !short;
    const cue = $('#stepCue');
    const instruction = renderCoach(remaining, short);
    if (instruction) cue.textContent = instruction;
    else if (short) cue.textContent = chips >= 10 ? '請減少投入或重置籌碼。' : '籌碼不足';
    else if (!remaining) cue.textContent = ordered ? '已按名次排好，可以起跑。' : '已選好心水馬，按「開閘起跑」。';
    else cue.textContent = picks.length ? `請再選 ${remaining} 匹心水馬。` : `請選 ${remaining} 匹心水馬。`;
  }
  function render() {
    renderTabs();
    renderGuide();
    renderPick();
    renderStake();
    renderTrackSwitch();
    engine.mount($('#stageBody'));
    updatePicks();
  }

  // ---------- judging ----------
  function judge(key, p, order) {
    const pos = (n) => order.indexOf(n) + 1, inTop = (n, k) => pos(n) >= 1 && pos(n) <= k;
    const [a, b, c] = order;
    switch (key) {
      case 'win': return pos(p[0]) === 1 ? [true, `${p[0]} 號跑第一，獨贏中！`] : [false, `${p[0]} 號跑第 ${pos(p[0])}。獨贏只計第一，想第二、第三都有着數？下一課學位置。`];
      case 'place': return inTop(p[0], 3) ? [true, `${p[0]} 號跑第 ${pos(p[0])}，入咗頭三，位置中！`] : [false, `${p[0]} 號跑第 ${pos(p[0])}，唔入頭三，所以唔中。`];
      case 'q': { const miss = p.filter((n) => !inTop(n, 2)); return miss.length ? [false, `頭兩名係 ${a} 同 ${b} 號。${miss.map((n) => `${n} 號跑第 ${pos(n)}`).join('，')}。`] : [true, `頭兩名係 ${a} 同 ${b} 號，連贏唔理次序，中！`]; }
      case 'pq': { const miss = p.filter((n) => !inTop(n, 3)); return miss.length ? [false, `${miss.map((n) => `${n} 號跑第 ${pos(n)}`).join('，')}，兩隻都要入頭三先計。`] : [true, `${p.join(' 同 ')} 號都入咗頭三，位置 Q 中！`]; }
      case 'trio': { const miss = p.filter((n) => !inTop(n, 3)); return miss.length ? [false, `頭三名係 ${a}、${b}、${c} 號。${miss.map((n) => `${n} 號跑第 ${pos(n)}`).join('，')}。`] : [true, `三隻都係頭三名，單 T 唔理次序，中！`]; }
      case 'tierce': {
        if (p[0] === a && p[1] === b && p[2] === c) return [true, `${a}-${b}-${c}，次序全中，三重彩中！`];
        const allIn = p.every((n) => inTop(n, 3));
        return [false, allIn ? `三隻都啱，但次序錯咗（正確係 ${a}-${b}-${c}），三重彩唔中；買單 T 就中。` : `正確次序係 ${a}-${b}-${c}，三重彩要三隻同次序都啱。`];
      }
    }
    return [false, ''];
  }

  function truthLine(key) {
    const rate = D.takeout[key];
    if (rate == null) {
      return `<b>睇穿個局：</b>如果用真錢，每投注 100 元，扣除抽水之後長遠平均只會攞返 ＿＿ 元。<span class="chip verify">抽水率待核實</span>`;
    }
    const back = (100 - rate).toFixed(1).replace(/\.0$/, '');
    return `<div class="bc-truth-head"><b>睇穿個局（${esc(betName())}）</b><span>每 $100 → 派彩 $${back} ｜ 抽水 $${rate}</span></div>
      <div class="bc-truth-bar" aria-hidden="true"><span class="bc-truth-back" style="width:${100 - rate}%"></span><span class="bc-truth-cut" style="width:${rate}%"></span></div>
      <p class="bc-truth-note">籌碼係假嘅，抽水係真嘅：長期落注總額越高，平均回報越趨近 ${back}%。</p>`;
  }

  // ---------- run (Act 1 → Act 2 → Act 3) ----------
  $('#startBtn').addEventListener('click', async () => {
    if (act !== 'pick' || picks.length !== bet().picks || chips < stake) return;
    const list = runners(), key = betKey(), myPicks = [...picks];
    coaching = false;
    setAct('race');
    renderStart();

    let res;
    try {
      res = await engine.run(list, { type: key, name: betName(), picks: myPicks, stake }, { track, freeMode: tab === 'free', speed: raceSpeed });
    } catch (e) {
      setAct('pick');
      renderStart();
      toast(e.message || '比賽出錯');
      return;
    }

    const order = Array.isArray(res) ? res : res.order;
    const marginLabel = Array.isArray(res) ? '' : (res.marginLabel || '');
    const winnerTime = Array.isArray(res) ? '' : (res.winnerTime || '');
    const [hit, why] = judge(key, myPicks, order);
    const l = bet(), mult = key === 'tierce' ? l.payoutOrdered : l.payout;
    const change = hit ? Math.round(stake * mult) - stake : -stake;
    chips = Math.max(0, chips + change);
    store.set('chips', chips);

    const lessonId = tab === 'free' ? null : tab;
    if (lessonId && !done.includes(lessonId)) {
      done = [...done, lessonId];
      store.set('lessonsDone', done);
    }
    const name = store.get('nickname', '你');
    const lb = store.get('leaderboard', []).filter((e) => e.name !== name);
    lb.push({ name, chips });
    store.set('leaderboard', lb);
    notifyParent('score', { chips, bet: key, hit });

    const byNo = new Map(list.map((r) => [r.no, r]));
    const podiumHTML = order.slice(0, 4).map((no, idx) => {
      const r = byNo.get(no) || { no, name: `${no}號`, silk: '#E64652', cap: '#F2C94C' };
      const mine = myPicks.includes(no);
      return `<li class="result-runner ${idx === 0 ? 'first' : ''} ${mine ? 'mine' : ''}">
        <span class="result-place"><span aria-hidden="true">${String(idx + 1).padStart(2, '0')}</span><span class="sr-only">第 ${idx + 1} 名</span></span>
        <span class="result-silk">${miniSilkSVG(r)}</span>
        <span class="result-horse"><b><span class="result-horse-no">${r.no}</span><span>${esc(r.name)}</span></b><small>${esc(r.label || '均衡')}</small></span>
        ${mine ? '<span class="result-picked">你揀咗</span>' : ''}
      </li>`;
    }).join('');

    const nextLesson = lessons.find((x) => !done.includes(x.id));
    const pickedHTML = myPicks.map((n) => {
      const hr = byNo.get(n);
      const pos = order.indexOf(n) + 1;
      return `<li><span><b>${n}</b><span>${esc(hr?.name || `${n}號`)}</span></span><strong>第 ${pos} 名</strong></li>`;
    }).join('');
    const hasNext = tab !== 'free';
    resultEl.setAttribute('aria-live', 'off');
    resultEl.innerHTML = `<section class="bc-result-board ${hit ? 'hit' : 'miss'}" aria-labelledby="resultTitle">
      <header class="result-header">
        <div><p class="result-eyebrow">看懂今場賽果</p><div class="result-title-line"><h2 id="resultTitle" tabindex="-1" aria-describedby="resultHeadline">賽果</h2></div>${tab !== 'free' ? `<div class="result-course-progress" aria-label="教學賽"><span data-no-i18n>${done.length} / 5</span><span class="course-marks" aria-hidden="true">${lessons.map(x => `<i class="${done.includes(x.id) ? 'complete' : ''}"></i>`).join('')}</span></div>` : ''}</div>
        <div class="result-race-meta"><span>${track === 'shatin' ? '沙田日馬' : '跑馬地夜馬'}</span><b>${esc(betName())}</b><span>${tab === 'free' ? '自由體驗賽' : `第 ${l.no} 課`}</span></div>
      </header>
      <div class="result-content">
        <section class="result-finish" aria-labelledby="resultOrderTitle">
          <div class="result-section-heading"><h3 id="resultOrderTitle">頭四名</h3>${winnerTime ? `<p><span>頭馬時間</span><strong>${esc(winnerTime)}</strong></p>` : ''}</div>
          <p class="result-reading-note">左邊是名次，小方格是馬號；黃色標記是你選的馬。</p>
          <ol class="result-order" role="list">${podiumHTML}</ol>
          ${marginLabel ? `<p class="result-margin"><span>勝出距離</span><strong>${esc(marginLabel)}</strong></p>` : ''}
        </section>
        <section class="result-outcome" aria-labelledby="resultHeadline">
          <p class="result-eyebrow">今課重點</p>
          <h3 id="resultHeadline">${esc(betName())}</h3>
          <p class="result-rule">${esc(lessonRule())}</p>
          <p class="result-outcome-label">${hit ? '符合這課的條件' : '再對照一次就明白'}</p>
          <p class="result-reason">${esc(why)}</p>
          <div class="result-picks"><h4>你嘅心水結果</h4><ol>${pickedHTML}</ol></div>
          <div class="result-takeaway"><b>對照名次</b><p>${takeaways[key]}</p></div>
          <details class="result-chip-details"><summary>虛擬籌碼記錄</summary>
          <dl class="result-ledger">
            <div><dt>投入籌碼</dt><dd>${stake}</dd></div>
            <div class="result-change"><dt>今場增減</dt><dd>${change >= 0 ? '+' : '−'}${Math.abs(change)}</dd></div>
            <div><dt>籌碼餘額</dt><dd>${chips}</dd></div>
          </dl>
          </details>
          <details class="result-learning"><summary>睇穿個局</summary><div>${truthLine(key)}</div></details>
        </section>
      </div>
      <footer class="result-actions">
        <div class="result-next-note"><p>完成一課不需要猜中；看懂規則就可以繼續。</p>${hasNext ? nextLesson ? `<p><b>接下來會學</b> <span>${esc(nextLesson.name)}</span><span class="next-rule">${esc(nextLesson.rule)}</span></p>` : '<p>你已完成五課，可以自由切換玩法再練習。</p>' : ''}</div>
        <div class="result-action-buttons">
          ${chips < 10 ? `<button class="result-button primary" type="button" id="refillChips">免費補回 ${D.startChips} 籌碼</button>` : ''}
          ${hasNext ? `<button class="result-button ${chips >= 10 ? 'primary' : ''}" type="button" id="nextLesson">${nextLesson ? `<span>下一課 →</span><small>${esc(nextLesson.name)}</small>` : '進入自由賽 →'}</button>` : ''}
          <button class="result-button ${!hasNext && chips >= 10 ? 'primary' : ''}" type="button" id="playAgain">再跑一場</button>
          <button class="result-button result-save" type="button" id="saveTicket">存進馬票簿</button>
        </div>
        <a class="result-exit" href="stars.html">馬場星空 <span aria-hidden="true">↗</span></a>
      </footer>
    </section>`;

    // Read the player's outcome first; the desktop CSS keeps the finish board alongside it.
    $('.result-content', resultEl).prepend($('.result-outcome', resultEl));

    $('#playAgain').addEventListener('click', () => {
      rollRaceForm();
      picks = [];
      setAct('pick');
      render();
    });
    $('#nextLesson')?.addEventListener('click', () => {
      rollRaceForm();
      tab = nextLesson ? nextLesson.id : 'free';
      picks = [];
      ordered = false;
      setAct('pick');
      render();
    });
    $('#refillChips')?.addEventListener('click', () => {
      chips = D.startChips;
      store.set('chips', chips);
      picks = [];
      setAct('pick');
      render();
      toast(`已補回 ${D.startChips} 虛擬籌碼`);
    });
    $('#saveTicket').addEventListener('click', () => {
      tickets.add({
        type: 'result',
        title: `${tab === 'free' ? '自由賽' : `第 ${l.no} 課`}・${betName()}：${hit ? '中' : '唔中'}`,
        detail: why,
        link: `play.html?lesson=${tab}`,
      });
      $('#saveTicket').disabled = true;
      $('#saveTicket').insertAdjacentHTML('afterbegin', '<span aria-hidden="true">✓</span>');
    });

    renderTabs();
    renderStake();
    setAct('result');
  });

  const howTo = $('#howTo');
  $('#ruleToggle').addEventListener('click', () => { howTo.showModal(); queueSpotlight(); });
  $('#helpDone').addEventListener('click', () => howTo.close());
  $('#helpClose').addEventListener('click', () => howTo.close());
  function focusNextControl() {
    const target = chips < 10 ? '#topUp' : picks.length < bet().picks ? '#runnerPick button'
      : choseStake && chips >= stake ? '#startBtn' : chips < stake ? '#stake button:not(:disabled)' : '#stake [aria-pressed="true"]';
    $(target)?.focus({ preventScroll: true });
  }
  $('#skipCoach').addEventListener('click', () => {
    coaching = false;
    renderStart();
    focusNextControl();
  });
  $('#replayCoach').addEventListener('click', () => {
    howTo.close();
    coaching = true;
    choseStake = false;
    renderStart();
    focusNextControl();
  });
  function resetChips() {
    chips = D.startChips;
    store.set('chips', chips);
    renderStake();
    renderStart();
    if (howTo.open) howTo.close();
    else $('#stake [aria-pressed="true"]').focus({ preventScroll:true });
    toast(`籌碼重置為 ${D.startChips}`);
  }
  $('#resetChips').addEventListener('click', resetChips);
  $('#topUp').addEventListener('click', resetChips);

  const speedBtn = $('#speedBtn');
  function renderSpeed() { speedBtn.setAttribute('aria-pressed', String(raceSpeed === 2)); }
  speedBtn.addEventListener('click', () => {
    raceSpeed = raceSpeed === 2 ? 1 : 2;
    store.set('raceSpeed', raceSpeed);
    renderSpeed();
    engine.setSpeed?.(raceSpeed);
  });
  $('#skipBtn').addEventListener('click', () => { if (act === 'race') engine.skip?.(); });
  renderSpeed();
  render();
  if (coaching) store.set('playOnboarded', true);
  if (replayRequested && location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('tour');
    history.replaceState(history.state, '', url);
  }
})();
