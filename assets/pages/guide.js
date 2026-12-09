/* 入場指南：入場卡生成器（核心 utility） */
(() => {
  'use strict';
  const { D, $, $$, esc, store, toast, tickets, downloadBlob, shareOrDownload, drawHorse, wrapText } = window.MJPUI;
  const G = D.guide;
  const WEEK = ['日', '一', '二', '三', '四', '五', '六'];
  const BUDGETS = [['low', '100 以內'], ['mid', '100–200'], ['high', '200 以上']];
  const VENUES = {
    hv: {
      id: 'hv', name: '跑馬地', session: '夜馬', idealDay: 3, idealLabel: '星期三',
      arrive: G.arrive, firstRace: G.firstRace, lastRace: G.lastRace,
      travel: G.travel,
      watch: G.watch,
      location: '跑馬地馬場 Happy Valley Racecourse',
      accent: '#F2C94C'
    },
    st: {
      id: 'st', name: '沙田', session: '日馬', idealDay: 0, idealLabel: '星期日／公眾假期',
      arrive: '12:15', firstRace: '13:00', lastRace: '17:50',
      travel: '港鐵東鐵綫賽馬日直達「馬場站」，出閘即到看台入口',
      watch: '先到入口同「精英大師」銅像打卡，再去沙圈睇馬王亮相與彭福公園湖景',
      location: '沙田馬場 Sha Tin Racecourse',
      accent: '#24B865'
    }
  };
  const saved = store.get('guideForm', {});
  let venue = saved.venue === 'st' ? 'st' : 'hv';
  let group = saved.group || 3, budget = saved.budget || 'mid', card = null;

  // default date: next Wednesday (HK time)
  const hk = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Hong_Kong' }));
  const nextWed = new Date(hk); nextWed.setDate(hk.getDate() + ((3 - hk.getDay() + 7) % 7 || 7));
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  $('#date').value = saved.date && saved.date >= iso(hk) ? saved.date : iso(nextWed);
  $('#date').min = iso(hk);
  $('#name').value = saved.name || '';
  if (saved.visitor) $('#visitor').checked = true;
  if (saved.first === false) $('#first').checked = false;

  function liveUpdate() {
    const next = build();
    if (!next) return;
    card = next;
    store.set('guideForm', { venue, date: card.date, group, budget, name: card.name, first: card.first, visitor: card.visitor });
    render(card);
  }
  function segs() {
    if ($('#venue')) {
      $('#venue').innerHTML = [['hv', '跑馬地夜馬'], ['st', '沙田日馬']].map(([k, l]) => `<button type="button" data-vn="${k}" aria-pressed="${k === venue}">${l}</button>`).join('');
      $$('#venue button').forEach((b) => b.addEventListener('click', () => { venue = b.dataset.vn; segs(); dateNote(); liveUpdate(); }));
    }
    $('#group').innerHTML = [1, 2, 3, 4, 5, 6].map(n => `<button type="button" data-n="${n}" aria-pressed="${n === group}">${n === 6 ? '6+' : n}</button>`).join('');
    $('#budget').innerHTML = BUDGETS.map(([k, l]) => `<button type="button" data-b="${k}" aria-pressed="${k === budget}">${l}</button>`).join('');
    $$('#group button').forEach(b => b.addEventListener('click', () => { group = Number(b.dataset.n); segs(); liveUpdate(); }));
    $$('#budget button').forEach(b => b.addEventListener('click', () => { budget = b.dataset.b; segs(); liveUpdate(); }));
  }
  function dateNote() {
    const d = new Date($('#date').value + 'T00:00:00');
    if (isNaN(d)) { $('#dateNote').textContent = ''; return; }
    const m = d.getMonth() + 1;
    const v = VENUES[venue];
    const notes = [];
    if (d.getDay() !== v.idealDay) notes.push(`你揀咗星期${WEEK[d.getDay()]}：${v.name}${v.session}通常喺${v.idealLabel}，請對照馬會賽期表。`);
    if (m === 7 || m === 8) notes.push('七、八月通常係休賽期，可能冇賽事。');
    if (m === 12) notes.push('十二月有國際騎師錦標賽同香港國際賽事，人會特別多。');
    $('#dateNote').textContent = notes.join(' ');
  }
  $('#date').addEventListener('change', () => { dateNote(); liveUpdate(); });
  $('#name').addEventListener('input', liveUpdate);
  $('#first').addEventListener('change', liveUpdate);
  $('#visitor').addEventListener('change', liveUpdate);

  function build() {
    const date = $('#date').value; const d = new Date(date + 'T00:00:00');
    if (!date || isNaN(d)) { toast('請揀日期'); $('#date').focus(); return null; }
    const name = $('#name').value.trim(), first = $('#first').checked, visitor = $('#visitor').checked;
    const off = G.visitorOffer, offerValid = visitor && date >= off.from && date <= off.to;
    const entry = offerValid ? 0 : G.entryFee;
    const total = entry + G.food[budget] + G.transport;
    const v = VENUES[venue];
    const who = name || '你';
    const title = `${who}${group > 1 ? `同 ${group - 1} 位朋友` : ''}${first ? `嘅第一次${v.name}${v.session}` : `嘅${v.name}${v.session}行程`}`;
    const entryText = offerValid ? `旅客持有效旅遊證件可免費入場（優惠期 ${off.from} 至 ${off.to}）；須年滿 18 歲`
      : `公眾席 ${G.entryFee} 元；須年滿 18 歲，帶身份證明文件${visitor ? `。旅客免費入場優惠已於 ${off.to} 結束，請查馬會最新安排` : ''}`;
    const rows = [
      ['到場', `建議 ${v.arrive} 到；第一場大約 ${v.firstRace} 開跑`],
      ['交通', v.travel],
      ['入場', entryText],
      ['預算', `入場 ${entry} ＋ 小食飲品約 ${G.food[budget]} ＋ 交通約 ${G.transport} ＝ 每人約 ${total} 元${group > 1 ? `，${group} 人合共約 ${total * group} 元` : ''}`],
      ['睇咩', first ? v.watch : '去馬匹出場位置睇賽前狀態，留意場內大屏幕'],
      ['禮儀', G.etiquette],
      ['散場', `最後一場大約 ${v.lastRace} 跑完，留意散場交通安排`]
    ];
    return { date, d, v, title, rows, group, budget, name, first, visitor, total };
  }
  function render(c) {
    $('#cardOut').innerHTML = `<article class="entry-card" aria-label="入場卡"><div class="stub" style="background:${c.v.accent}"><span class="pixel">入場卡</span><span class="venue">${esc(c.v.name)}</span><span class="note" style="color:#141414">${esc(c.v.session)}・星期${WEEK[c.d.getDay()]}</span><span class="day">${c.d.getDate()}</span><span class="pixel">${c.d.getMonth() + 1} 月</span></div>
      <div class="main"><h3>${esc(c.title)}</h3><p class="note" style="margin:0">${c.group} 人・每人預算 ${esc(BUDGETS.find(b => b[0] === c.budget)[1])} 元 ${G.verify ? '<span class="chip verify">時間待核實</span>' : ''}</p>
      <dl>${c.rows.map(r => `<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>
      <p class="note" style="margin:16px 0 0">18+・本網站唔提供投注服務。第一次去，淨係睇已經好好玩。</p></div></article>`;
    $('#cardActions').hidden = false;
  }
  $('#guideForm').addEventListener('submit', e => {
    e.preventDefault();
    card = build(); if (!card) return;
    store.set('guideForm', { date: card.date, group, budget, name: card.name, first: card.first, visitor: card.visitor });
    render(card); $('#cardOut').scrollIntoView({ block: 'nearest' });
  });

  // 精緻黑金編輯風 PNG 入場卡匯出
  $('#dlPng').addEventListener('click', async () => {
    if (!card) return;
    await document.fonts.ready;
    const w = 1600, h = 900, c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d');
    x.fillStyle = '#0D1018'; x.fillRect(0, 0, w, h);
    x.fillStyle = card.v.accent; x.fillRect(0, 0, 340, h);
    x.fillStyle = '#111216'; x.textAlign = 'center';
    x.font = '700 28px "Space Grotesk", "Noto Sans TC", sans-serif'; x.fillText('MA JIU PAO · 入場卡', 170, 88);
    x.font = '900 58px "Noto Serif TC", serif'; x.fillText(card.v.name, 170, 195);
    x.font = '700 26px "Noto Sans TC", sans-serif'; x.fillText(`${card.v.session}・星期${WEEK[card.d.getDay()]}`, 170, 248);
    x.font = '800 190px "Space Grotesk", sans-serif'; x.fillText(String(card.d.getDate()).padStart(2, '0'), 170, 488);
    x.font = '700 40px "Noto Sans TC", sans-serif'; x.fillText(`${card.d.getMonth() + 1} 月`, 170, 560);
    drawHorse(x, 100, 665, 1.35, { silk: '#E63946', cap: '#2F5DFF', body: '#111216' });
    x.textAlign = 'left'; x.fillStyle = '#F5F2EA'; x.font = '900 46px "Noto Serif TC", serif'; x.fillText(card.title, 400, 112);
    let y = 200;
    card.rows.forEach(([k, v]) => {
      x.fillStyle = card.v.accent; x.font = '700 28px "Noto Sans TC", sans-serif'; x.fillText(k, 400, y);
      x.fillStyle = '#F5F2EA'; x.font = '500 28px "Noto Sans TC", sans-serif'; y = wrapText(x, v, 505, y, 1040, 42, 2) + 26;
    });
    x.fillStyle = '#A4A096'; x.font = '500 22px "Noto Sans TC", sans-serif'; x.fillText('馬照跑・18+・本網站唔提供投注服務・時間以馬會公布為準', 400, h - 40);
    c.toBlob(b => shareOrDownload(b, `majiupao-entry-${card.v.id}-${card.date}.png`, '我嘅入場卡'), 'image/png');
  });

  // Calendar file (.ics) in Hong Kong time
  $('#dlIcs').addEventListener('click', () => {
    if (!card) return;
    const ymd = card.date.replace(/-/g, ''), hm = t => t.replace(':', '') + '00';
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//MaJiuPao//EntryCard//ZH', 'BEGIN:VEVENT',
      `UID:${ymd}-${Date.now()}@majiupao`, `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Asia/Hong_Kong:${ymd}T${hm(card.v.arrive)}`, `DTEND;TZID=Asia/Hong_Kong:${ymd}T${hm(card.v.lastRace)}`,
      `SUMMARY:${card.title}（${card.v.name}${card.v.session}）`, `LOCATION:${card.v.location}`,
      `DESCRIPTION:${card.rows.map(r => r[0] + '：' + r[1]).join('\\n').replace(/[,;]/g, m => '\\' + m)}`,
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    downloadBlob(new Blob([ics], { type: 'text/calendar' }), `majiupao-${card.date}.ics`);
  });
  $('#saveEntry').addEventListener('click', () => card && tickets.add({ type: 'entry', key: 'entry-' + card.date, title: `入場卡：${card.date}・${card.title}`, detail: card.rows.map(r => `${r[0]}：${r[1]}`).join('｜'), link: 'guide.html' }));

  segs(); dateNote();
  liveUpdate();
  const stepsEl = $('#guideSteps'), imgsEl = $('#reelImgs');
  if (stepsEl && imgsEl && D.guideSteps?.length) {
    imgsEl.innerHTML = D.guideSteps.map((s, i) => `<img src="${esc(s.img)}" alt="${esc(s.title)}" class="${i === 0 ? 'active' : ''}">`).join('');
    stepsEl.innerHTML = D.guideSteps.map((s, i) => `<button type="button" role="tab" data-i="${i}" aria-selected="${i === 0}"><b>${esc(s.step)}</b>${esc(s.title)}</button>`).join('');
    const showStep = idx => {
      const s = D.guideSteps[idx];
      $$('#reelImgs img').forEach((im, i) => im.classList.toggle('active', i === idx));
      $$('#guideSteps button').forEach((b, i) => b.setAttribute('aria-selected', String(i === idx)));
      $('#reelTitle').textContent = s.title;
      $('#reelDesc').textContent = s.desc;
    };
    $$('#guideSteps button').forEach(b => b.addEventListener('click', () => showStep(Number(b.dataset.i))));
    showStep(0);
  }
})();
