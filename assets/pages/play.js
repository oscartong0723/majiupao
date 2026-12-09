/* 落場：香港電視台三幕式互動賽馬舞台（pick → race → result） */
(() => {
  'use strict';
  const { D, $, $$, esc, store, params, reduced, horseSVG, toast, tickets, notifyParent } = window.MJPUI;
  const lessons = D.lessons;
  const FREE = { id: 'free', no: '★', name: '自由賽', intro: '五課都上完，可以自由揀玩法。今場有三匹名駒同場（名稱待核實）。' };
  const CHAMPS = [
    { name: '精英大師', silk: '#E63946', cap: '#2F5DFF', pattern: 'sash' },
    { name: '金鎗六十', silk: '#2F5DFF', cap: '#FFD23F', pattern: 'stars' },
    { name: '浪漫勇士', silk: '#22B45A', cap: '#E63946', pattern: 'chevron' },
  ];
  const PATTERNS = ['sash', 'stripes', 'hoops', 'chevron', 'diamonds', 'halves', 'stars', 'solid'];
  const LIGHT_SILKS = new Set(['#FFD23F', '#F3F0E6', '#00B4D8']);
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
  const ODDS_LADDER = [2.8, 3.6, 4.9, 6.4, 8.5, 11.0, 14.5, 19.0];
  let raceForm = new Map();

  function rollRaceForm() {
    const shuffledForm = [...FORM_POOL].sort(() => Math.random() - 0.5);
    const shuffledOdds = [...ODDS_LADDER].sort(() => Math.random() - 0.5);
    raceForm = new Map();
    for (let i = 0; i < 8; i++) {
      raceForm.set(i + 1, {
        ...shuffledForm[i],
        odds: shuffledOdds[i],
        hot: shuffledOdds[i] <= 3.6,
      });
    }
  }
  rollRaceForm();

  let done = store.get('lessonsDone', []);
  let chips = store.get('chips', D.startChips);
  let tab = params.get('lesson') || lessons.find((l) => !done.includes(l.id))?.id || 'win';
  let freeBet = 'win', ordered = false, picks = [], stake = 50, act = 'pick', track = 'happy-valley';

  const stageEl = $('#bcStage');
  const resultEl = $('#result');
  const lessonOf = (id) => lessons.find((l) => l.id === id);
  const bet = () => (tab === 'free' ? lessonOf(freeBet) : lessonOf(tab));
  const betKey = () => (bet().id === 'trio' && ordered ? 'tierce' : bet().id);
  const betName = () => (betKey() === 'tierce' ? '三重彩' : bet().id === 'trio' ? '單 T' : bet().name);
  const runners = () => {
    const base = tab === 'free' ? D.runners.map((r, i) => (i < 3 ? { ...r, ...CHAMPS[i] } : r)) : D.runners;
    return base.map((r) => ({ ...r, ...(raceForm.get(r.no) || {}) }));
  };

  function setAct(next) {
    act = next;
    stageEl.dataset.act = next;
    resultEl.hidden = next !== 'result';
    if (next === 'race') {
      $('#rulePop').hidden = true;
      $('#ruleToggle').setAttribute('aria-expanded', 'false');
    }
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
      if (d.type === 'mjp:ready') {
        ready = true;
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
      preview(info) {
        const msg = { type: 'mjp:preview', ...info };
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
          const msg = { type: 'mjp:start', runners: list, bet: betInfo, sfx: Boolean(window.MJPUI.sfx?.enabled()), ...extra };
          if (ready) post(msg); else pendingStart = msg;
        });
      },
    };
  }
  const engine = D.config.gameUrl ? iframeEngine(D.config.gameUrl) : placeholderEngine;
  window.addEventListener('mjp:sound', (e) => { engine.setSfx?.(Boolean(e.detail?.on)); });

  // ---------- rendering ----------
  function renderTabs() {
    const allDone = lessons.every((l) => done.includes(l.id));
    $('#lessonTabs').innerHTML = [...lessons, FREE].map((l) => {
      const locked = l.id === 'free' && !allDone;
      return `<button class="bc-tab" role="tab" type="button" data-id="${l.id}" aria-selected="${l.id === tab}" ${locked ? 'disabled title="上完五課先開放"' : ''}>
        <span class="bc-tab-no">${l.no}</span><span>${esc(l.name.split('／')[0])}</span>${done.includes(l.id) ? '<span class="bc-done">✓</span>' : ''}${locked ? '<span>🔒</span>' : ''}
      </button>`;
    }).join('');
    $$('#lessonTabs button').forEach((b) => b.addEventListener('click', () => {
      if (act === 'race') return;
      tab = b.dataset.id;
      picks = [];
      ordered = false;
      setAct('pick');
      render();
    }));
  }

  function renderGuide() {
    const l = tab === 'free' ? FREE : bet();
    $('#guide').innerHTML = `<p class="bc-rule-title">${l.no} · ${esc(l.name)}</p><p class="bc-rule-copy">${esc(l.intro)}</p>`;
    const mt = $('#modeToggle');
    if (tab === 'free') {
      mt.hidden = false;
      mt.innerHTML = lessons.map((x) => `<button type="button" data-bet="${x.id}" aria-pressed="${x.id === freeBet}">${esc(x.name.split('／')[0])}</button>`).join('');
      $$('button', mt).forEach((b) => b.addEventListener('click', () => { freeBet = b.dataset.bet; picks = []; ordered = false; render(); }));
      if (freeBet === 'trio') appendOrderToggle(mt);
    } else if (bet().id === 'trio') {
      mt.hidden = false;
      mt.innerHTML = '';
      appendOrderToggle(mt);
    } else {
      mt.hidden = true;
      mt.innerHTML = '';
    }
  }

  function appendOrderToggle(mt) {
    const wrap = document.createElement('span');
    wrap.className = 'bc-order-toggle';
    wrap.innerHTML = `<button type="button" data-o="0" aria-pressed="${!ordered}">單 T</button><button type="button" data-o="1" aria-pressed="${ordered}">三重彩</button>`;
    mt.append(wrap);
    $$('button', wrap).forEach((b) => b.addEventListener('click', () => { ordered = b.dataset.o === '1'; picks = []; render(); }));
  }

  function renderPick() {
    const need = bet().picks;
    $('#pickHint').textContent = `今課目標（${betName()}）：${bet().rule}`;
    $('#runnerPick').innerHTML = runners().map((r) => {
      const i = picks.indexOf(r.no);
      const tag = i < 0 ? '' : (ordered ? ['頭', '二', '三'][i] : '✓');
      const dark = LIGHT_SILKS.has(r.silk);
      const oddsStr = r.odds ? `${r.odds.toFixed(1)}x` : '';
      return `<button class="bc-runner ${r.hot ? 'hot' : ''}" type="button" data-no="${r.no}" data-style="${esc(r.style || '')}" style="--runner-col:${r.silk}" aria-pressed="${i >= 0}" title="${esc(r.tip || '')}">
        <span class="bc-runner-top">
          <span class="bc-num" style="background:${r.silk};color:${dark ? '#141414' : '#fff'}">${r.no}</span>
          ${miniSilkSVG(r)}
        </span>
        <span class="bc-runner-name">${esc(r.name)}</span>
        <span class="bc-runner-meta"><em data-st="${esc(r.style || '')}">${esc(r.label || '均衡')}</em><b>${oddsStr}</b></span>
        ${tag ? `<span class="bc-pick-tag">${tag}</span>` : ''}
      </button>`;
    }).join('');
    $$('#runnerPick button').forEach((b) => b.addEventListener('click', () => {
      if (act !== 'pick') return;
      const no = Number(b.dataset.no), i = picks.indexOf(no);
      if (i >= 0) picks.splice(i, 1);
      else { if (picks.length >= need) picks.shift(); picks.push(no); }
      renderPick();
      renderStart();
      syncPreview();
    }));
  }

  function syncPreview() {
    engine.preview?.({ track, runners: runners(), picks: [...picks], freeMode: tab === 'free' });
  }

  function renderTrackSwitch() {
    const sw = $('#trackSwitch');
    if (!sw) return;
    sw.hidden = !D.config.gameUrl;
    $$('button', sw).forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.track === track));
      b.disabled = act === 'race';
    });
  }
  $$('#trackSwitch button').forEach((b) => b.addEventListener('click', () => {
    if (act === 'race' || b.dataset.track === track) return;
    track = b.dataset.track;
    renderTrackSwitch();
    if (act === 'result') setAct('pick');
    syncPreview();
  }));

  function renderStake() {
    $('#stake').innerHTML = [10, 50, 100].map((v) => `<button type="button" data-v="${v}" aria-pressed="${v === stake}">${v}</button>`).join('');
    $$('#stake button').forEach((b) => b.addEventListener('click', () => { stake = Number(b.dataset.v); renderStake(); renderStart(); }));
    $('#chips').textContent = chips;
  }

  function renderStart() {
    const need = bet().picks;
    const ok = picks.length === need && chips >= stake && act === 'pick';
    const btn = $('#startBtn');
    const cue = $('#stepCue');
    const selEl = $('#selectedSummary');
    btn.disabled = !ok;
    btn.textContent = chips < stake ? '籌碼不足' : '▶ 開閘起跑';
    if (selEl) {
      if (!picks.length) {
        selEl.textContent = `尚未揀馬（需揀 ${need} 匹）`;
      } else {
        const byNo = new Map(runners().map((r) => [r.no, r]));
        selEl.textContent = picks.map((n) => {
          const hr = byNo.get(n);
          return hr ? `${n}號 ${hr.name}` : `${n}號`;
        }).join(' · ');
      }
    }
    if (cue) {
      if (chips < stake) {
        cue.textContent = '⚠ 體驗籌碼不足，請點右上角 ↺ 免費重置';
        cue.classList.remove('ready');
      } else if (ok) {
        cue.textContent = `✅ 已選好心水馬，按右邊「▶ 開閘起跑」！`;
        cue.classList.add('ready');
      } else {
        cue.textContent = `👈 仲需喺下方揀 ${need - picks.length} 匹心水馬`;
        cue.classList.remove('ready');
      }
    }
    renderTrackSwitch();
  }

  function render() {
    renderTabs();
    renderGuide();
    renderPick();
    renderStake();
    renderStart();
    engine.mount($('#stageBody'));
    syncPreview();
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
    if (act !== 'pick') return;
    const list = runners(), key = betKey(), myPicks = [...picks];
    setAct('race');
    renderStart();

    let res;
    try {
      res = await engine.run(list, { type: key, name: betName(), picks: myPicks, stake }, { track, freeMode: tab === 'free' });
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
      const dark = LIGHT_SILKS.has(r.silk);
      return `<div class="bc-pod ${idx === 0 ? 'first' : ''} ${mine ? 'mine' : ''}">
        <span class="bc-pod-rank">${idx + 1}</span>
        <span class="bc-num" style="background:${r.silk};color:${dark ? '#141414' : '#fff'}">${r.no}</span>
        ${miniSilkSVG(r)}
        <span class="bc-pod-name">${esc(r.name)}${mine ? ' ★' : ''}</span>
      </div>`;
    }).join('');

    const nextLesson = lessons.find((x) => !done.includes(x.id));
    const winnerHorse = byNo.get(order[0]) || { no: order[0], name: `${order[0]}號`, label: '均衡' };
    const mySummary = myPicks.map((n) => {
      const hr = byNo.get(n);
      const pos = order.indexOf(n) + 1;
      return `${n} 號 ${hr ? hr.name : ''}（第 ${pos} 名）`;
    }).join('、');
    const headline = hit
      ? `恭喜！今課「${betName()}」過關`
      : (myPicks.length === 1 ? `你揀嘅 ${myPicks[0]} 號跑第 ${order.indexOf(myPicks[0]) + 1} 名` : `今場體驗完結・差少少`);

    resultEl.innerHTML = `<div class="bc-settle-panel ${hit ? 'hit' : 'miss'}">
      <div class="bc-settle-kicker">
        <span>${tab === 'free' ? '自由體驗賽' : `新手第 ${l.no} 課`} · ${esc(betName())}${winnerTime ? ` · 頭馬時間 ${esc(winnerTime)}` : ''}</span>
        <span>體驗籌碼餘額 ${chips}</span>
      </div>
      <div class="bc-settle-hero">
        <h2>${esc(headline)}</h2>
        <span class="bc-delta-pill ${change >= 0 ? 'pos' : 'neg'}">虛擬籌碼 ${change >= 0 ? '+' : ''}${change}</span>
        ${marginLabel ? `<span class="bc-margin-badge">${esc(marginLabel)}</span>` : ''}
      </div>
      <div class="bc-podium" aria-label="官方頭四名">${podiumHTML}</div>
      <div class="bc-debrief-grid">
        <div class="bc-debrief-box">
          <b>你嘅心水結果</b>
          <p>${esc(mySummary)}</p>
        </div>
        <div class="bc-debrief-box">
          <b>點解會${hit ? '中' : '唔中'}？（${esc(betName())}白話解讀）</b>
          <p>${esc(why)}</p>
        </div>
      </div>
      <div class="bc-winner-story">
        <b>🏆 今場頭馬焦點：</b>${winnerHorse.no} 號 <strong>${esc(winnerHorse.name)}</strong>（${esc(winnerHorse.label || '均衡')}跑法${winnerHorse.tip ? `・${esc(winnerHorse.tip)}` : ''}）${marginLabel ? `，最終以「${esc(marginLabel)}」率先衝線。` : '率先衝線。'}
      </div>
      <div class="bc-settle-truth">${truthLine(key)}</div>
      <div class="bc-settle-actions">
        <button class="btn" type="button" id="playAgain">再體驗一局</button>
        ${nextLesson && tab !== 'free' ? `<button class="btn btn-ghost" type="button" id="nextLesson">下一課：學「${esc(nextLesson.name)}」→</button>` : ''}
        ${chips < 10 ? `<button class="btn btn-ghost" type="button" id="refillChips">免費補回 ${D.startChips} 籌碼</button>` : ''}
        <a class="btn btn-ghost btn-sm" href="stars.html">去馬場星空睇真實名駒血統 →</a>
        <button class="btn btn-ghost btn-sm" type="button" id="saveTicket">儲入馬票簿</button>
      </div>
    </div>`;

    $('#playAgain').addEventListener('click', () => {
      rollRaceForm();
      picks = [];
      setAct('pick');
      render();
    });
    $('#nextLesson')?.addEventListener('click', () => {
      rollRaceForm();
      tab = nextLesson.id;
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
    });

    renderTabs();
    renderStake();
    setAct('result');
  });

  $('#resetChips').addEventListener('click', () => {
    chips = D.startChips;
    store.set('chips', chips);
    renderStake();
    renderStart();
    toast(`籌碼重置為 ${D.startChips}`);
  });

  // ---------- 實景聚光燈 3 步互動導覽（直接高亮頁面上嘅真實元件！） ----------
  const ONBOARD_STEPS = [
    {
      step: '導覽 1 / 3 · 揀體驗課堂',
      target: '#lessonTabs',
      pos: 'top',
      title: '先揀你想認識嘅玩法',
      body: '全程只用免費虛擬體驗籌碼，唔涉及任何真錢。建議由第 1 課「獨贏」（估邊隻跑第一）開始，右上角隨時可以切換「跑馬地夜馬」或「沙田日馬」。',
    },
    {
      step: '導覽 2 / 3 · 揀心水馬',
      target: '#runnerPick',
      pos: 'bottom',
      title: '睇綵衣同跑法揀 1 匹心水馬',
      body: '每格直接標示馬號、馬主綵衣、馬名同跑法（例如「領放」早段帶頭、「後上」尾段加速）。點選任何一匹馬，上方實況鏡頭會即時鎖定佢！',
    },
    {
      step: '導覽 3 / 3 · 開閘睇直播',
      target: '#actionPanel',
      pos: 'bottom-right',
      title: '按「▶ 開閘起跑」即入全屏直播',
      body: '開閘後所有操作面板會自動收起，畫面放大成香港電視台直播視角；衝線後會用白話為你解讀賽果、頭馬表現同真實抽水原理。',
    },
  ];
  let obIdx = 0;
  const onboardEl = $('#onboardOverlay');
  const onboardCard = $('#onboardCard');

  function clearTourFocus() {
    $$('.bc-tour-focus').forEach((el) => el.classList.remove('bc-tour-focus'));
  }
  function openOnboard(startStep = 0) {
    obIdx = startStep;
    onboardEl.hidden = false;
    renderOnboard();
  }
  function closeOnboard() {
    clearTourFocus();
    onboardEl.hidden = true;
    store.set('playOnboarded', true);
  }
  function renderOnboard() {
    clearTourFocus();
    const s = ONBOARD_STEPS[obIdx];
    const isLast = obIdx === ONBOARD_STEPS.length - 1;
    const targetEl = $(s.target);
    if (targetEl) targetEl.classList.add('bc-tour-focus');

    onboardCard.dataset.pos = s.pos;
    onboardCard.innerHTML = `
      <div class="bc-ob-top">
        <span class="bc-ob-step">${s.step}</span>
        <button type="button" class="bc-ob-skip" id="obSkip">跳過導覽</button>
      </div>
      <h3>${esc(s.title)}</h3>
      <p class="bc-ob-body">${esc(s.body)}</p>
      <div class="bc-ob-foot">
        <div class="bc-ob-dots">${ONBOARD_STEPS.map((_, i) => `<i class="${i === obIdx ? 'on' : ''}"></i>`).join('')}</div>
        <div class="bc-ob-btns">
          ${obIdx > 0 ? '<button type="button" class="btn btn-ghost btn-sm" id="obPrev">上一步</button>' : ''}
          <button type="button" class="btn btn-sm" id="obNext">${isLast ? '明白，開始體驗！' : '下一步 →'}</button>
        </div>
      </div>`;
    $('#obSkip').addEventListener('click', closeOnboard);
    $('#obPrev')?.addEventListener('click', () => { obIdx--; renderOnboard(); });
    $('#obNext').addEventListener('click', () => {
      if (isLast) closeOnboard();
      else { obIdx++; renderOnboard(); }
    });
  }

  $('#ruleToggle').addEventListener('click', () => {
    openOnboard(0);
  });

  render();
  if (!store.get('playOnboarded', false)) {
    openOnboard(0);
  }
})();
