/* 馬場聲音：全幅快活谷互動地圖＋自訂黑金波形音訊播放器＋示範訪談金句 */
(() => {
  'use strict';
  const { D, $, $$, esc } = window.MJPUI;
  const spots = D.voices;
  const drawer = $('#voiceDrawer');
  let activeAudio = null;

  const towers = Array.from({ length: 16 }, (_, i) => `<rect x="${i * 50 + 4}" y="${12 + (i * 29) % 44}" width="40" height="${70 - (i * 29) % 44}" rx="3" fill="#171A23"/>`).join('');
  const map = `<svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="跑馬地馬場示意地圖，非按比例">
    <defs>
      <linearGradient id="v-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0D1017"/><stop offset="100%" stop-color="#090C0B"/></linearGradient>
      <radialGradient id="v-turf" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#1E5531"/><stop offset="100%" stop-color="#11321D"/></radialGradient>
    </defs>
    <rect width="800" height="520" fill="url(#v-bg)"/>${towers}
    <rect x="64" y="114" width="672" height="352" rx="140" fill="#2A2620" stroke="rgba(245,242,234,0.12)" stroke-width="2"/>
    <rect x="86" y="136" width="628" height="308" rx="120" fill="url(#v-turf)" stroke="rgba(245,242,234,0.45)" stroke-width="2"/>
    <rect x="134" y="182" width="532" height="216" rx="82" fill="#133820" stroke="rgba(245,242,234,0.28)" stroke-width="1.5"/>
    <rect x="64" y="76" width="416" height="42" rx="6" fill="#1E222D" stroke="rgba(245,242,234,0.14)"/>
    <rect x="64" y="72" width="416" height="5" rx="2" fill="#F2C94C" opacity=".85"/>
    <text x="272" y="102" text-anchor="middle" fill="#F5F2EA" font-family="Noto Sans TC, sans-serif" font-weight="700" font-size="14" letter-spacing="3">看台 GRANDSTAND</text>
    <rect x="520" y="74" width="144" height="44" rx="6" fill="#1B1F29" stroke="rgba(245,242,234,0.12)"/>
    <text x="592" y="101" text-anchor="middle" fill="#A4A096" font-family="Noto Sans TC, sans-serif" font-size="13">投注大堂</text>
    <rect x="64" y="468" width="128" height="36" rx="6" fill="#1B1F29" stroke="rgba(245,242,234,0.12)"/>
    <text x="128" y="491" text-anchor="middle" fill="#A4A096" font-family="Noto Sans TC, sans-serif" font-size="13">啤酒園</text>
    <rect x="608" y="468" width="128" height="36" rx="6" fill="#1B1F29" stroke="rgba(245,242,234,0.12)"/>
    <text x="672" y="491" text-anchor="middle" fill="#A4A096" font-family="Noto Sans TC, sans-serif" font-size="13">入口</text>
    <text x="400" y="296" text-anchor="middle" fill="#24B865" font-family="Noto Serif TC, serif" font-weight="700" font-size="18" letter-spacing="6" opacity=".85">草地跑道</text>
    ${[160, 320, 480, 640].map((x) => `<circle cx="${x + 10}" cy="44" r="18" fill="#F2C94C" opacity=".10"/><rect x="${x}" y="38" width="20" height="8" rx="3" fill="#F5F2EA"/><rect x="${x + 9}" y="46" width="2" height="28" fill="#3A3D47"/>`).join('')}
  </svg>`;

  $('#mapWrap').innerHTML = map + spots.map((s, i) =>
    `<button class="hotspot" type="button" data-i="${i}" style="left:${s.x}%;top:${s.y}%" aria-pressed="false" aria-label="${esc(s.label)}：${esc(s.who)}">${esc(s.label)}</button>`
  ).join('');

  function stopAudio() {
    if (activeAudio) { activeAudio.pause(); activeAudio.currentTime = 0; activeAudio = null; }
  }

  function show(i) {
    stopAudio();
    const s = spots[i];
    $$('.hotspot').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.i) === i)));
    const bars = Array.from({ length: 18 }, (_, k) => `<i style="--h:${24 + ((k * 37 + i * 19) % 72)}%;--d:${(k % 5) * 0.12}s"></i>`).join('');
    const playerHtml = s.audio
      ? `<div class="v-player" id="vPlayer">
          <button type="button" class="v-play-btn" id="vPlayBtn" aria-pressed="false" aria-label="播放現場聲">▶</button>
          <div class="v-wave-wrap">
            <div class="v-wave" aria-hidden="true">${bars}</div>
            <div class="v-wave-meta"><span>${esc(s.audioNote || '現場收音')}</span><span id="vTime">0:00</span></div>
          </div>
        </div>`
      : '';

    const photoTag = s.photo && s.photo.startsWith('media/shatin/') ? '小組沙田實拍' : '預覽參考現場';
    $('#voicePanel').innerHTML = `${s.photo ? `<div class="voice-photo"><img src="${esc(s.photo)}" alt="${esc(s.label)}現場實景"><span class="ref-tag">${photoTag}</span></div>` : ''}
      <p class="kicker" style="margin:0"><span class="saddle">0${i + 1}</span>${esc(s.label)}</p>
      <h2 style="font-family:var(--display);font-weight:700;font-size:24px;margin:6px 0 4px">${esc(s.who)}</h2>
      <p class="note" style="margin:0 0 12px">${esc(s.status)}</p>
      ${s.quote ? `<blockquote class="v-quote">${esc(s.quote)}</blockquote>` : ''}
      ${playerHtml}
      ${s.questions?.length ? `<details style="margin-top:14px;border-top:1px solid var(--line);padding-top:12px"><summary class="note" style="cursor:pointer;color:var(--yel)">採訪提問清單（${s.questions.length} 題）</summary><ol class="qlist" style="font-size:13.5px">${s.questions.map((q) => `<li>${esc(q)}</li>`).join('')}</ol></details>` : ''}`;

    if (s.audio) {
      const btn = $('#vPlayBtn'), box = $('#vPlayer'), timeEl = $('#vTime');
      const audio = new Audio(s.audio);
      audio.loop = true;
      activeAudio = audio;
      const fmt = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
      audio.addEventListener('timeupdate', () => { if (timeEl) timeEl.textContent = fmt(audio.currentTime); });
      btn.addEventListener('click', () => {
        if (audio.paused) {
          audio.play().catch(() => {});
          btn.textContent = '⏸';
          btn.setAttribute('aria-pressed', 'true');
          box.classList.add('playing');
        } else {
          audio.pause();
          btn.textContent = '▶';
          btn.setAttribute('aria-pressed', 'false');
          box.classList.remove('playing');
        }
      });
    }
    drawer.classList.add('open');
  }

  $('#closeVoice').addEventListener('click', () => { stopAudio(); drawer.classList.remove('open'); });
  $$('.hotspot').forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.i))));
  show(0);
})();
