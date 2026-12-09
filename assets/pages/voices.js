/* 馬場聲音：位置與錄音並列；示範內容狀態保留於每份訪談。 */
(() => {
  'use strict';
  const { D, $, $$, esc } = window.MJPUI;
  const F=window.MJP_FLOWS,t=F.t,f=F.f;
  const spots = D.voices;
  const drawer = $('#voiceDrawer');
  const station = drawer.closest('.voices-station');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let activeAudio = null;
  let activeIndex = 0;
  $('#mapWrap').setAttribute('data-no-i18n','');$('#voicePanel').setAttribute('data-no-i18n','');

  // 跑馬地四圍嘅住宅樓：深色剪影，加幾格亮燈窗口
  const towers = Array.from({ length: 16 }, (_, i) => {
    const x = i * 50 + 4, y = 12 + (i * 29) % 44, h = 70 - (i * 29) % 44;
    const windows = Array.from({ length: 6 }, (__, k) => {
      const wx = x + 6 + (k % 3) * 11, wy = y + 8 + Math.floor(k / 3) * 12;
      return (i * 7 + k * 3) % 5 < 2 && wy < y + h - 6 ? `<rect x="${wx}" y="${wy}" width="5" height="6" fill="#f2c94c" opacity=".55"/>` : '';
    }).join('');
    return `<rect x="${x}" y="${y}" width="40" height="${h}" fill="#141820" stroke="#2a303a" stroke-width=".7"/>${windows}`;
  }).join('');
  // 四支射燈：燈柱＋暖白光暈
  const floods = [[52, 120], [748, 120], [52, 460], [748, 460]].map(([x, y]) =>
    `<g class="v-flood"><circle cx="${x}" cy="${y}" r="46" fill="url(#v-glow)"/><rect x="${x - 2}" y="${y - 2}" width="4" height="26" fill="#3a404a"/><rect x="${x - 7}" y="${y - 6}" width="14" height="6" fill="#fff3d6"/></g>`).join('');
  const map = () => `<svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(t('跑馬地馬場示意地圖，非按比例'))}">
    <defs>
      <pattern id="v-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#f2eee5" stroke-opacity=".05" stroke-width="1"/></pattern>
      <radialGradient id="v-glow"><stop offset="0%" stop-color="#fff3d6" stop-opacity=".55"/><stop offset="100%" stop-color="#fff3d6" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="800" height="520" fill="#0b0d11"/><rect width="800" height="520" fill="url(#v-grid)"/>${towers}
    <rect x="64" y="114" width="672" height="352" rx="140" fill="#1b5537" stroke="#f2eee5" stroke-width="1.5"/>
    <rect x="75" y="125" width="650" height="330" rx="130" fill="none" stroke="#f2eee5" stroke-width="2"/>
    <rect x="86" y="136" width="628" height="308" rx="120" fill="#23693f" stroke="#0b0d11" stroke-width="1.5"/>
    <rect x="134" y="182" width="532" height="216" rx="82" fill="#123b26" stroke="#f2eee566" stroke-width="2"/>
    <path d="M400 182V398 M134 290H666" fill="none" stroke="#f2eee533" stroke-width="2"/>
    <rect x="64" y="76" width="416" height="42" fill="#1c2028"/>
    <rect x="64" y="72" width="416" height="5" fill="#f2c94c"/>
    <rect x="520" y="74" width="144" height="44" fill="#181c23" stroke="#3a404a"/>
    <text x="592" y="101" text-anchor="middle" fill="#f2eee5" font-family="Noto Sans TC, sans-serif" font-size="12">${esc(t('投注大堂'))}</text>
    <rect x="64" y="468" width="128" height="36" fill="#181c23" stroke="#3a404a"/>
    <rect x="608" y="468" width="128" height="36" fill="#181c23" stroke="#3a404a"/>
    <text x="400" y="278" text-anchor="middle" fill="#f2eee5" font-family="Noto Sans TC, sans-serif" font-weight="900" font-size="24" letter-spacing="1">${esc(t('草地跑道'))}</text>
    <path d="M706 168V208M698 176L706 168L714 176" stroke="#f2c94c" stroke-width="3" fill="none"/>
    ${floods}
  </svg>`;

  function renderMap(){
    $('#mapWrap').innerHTML = map() + spots.map((s, i) =>
      `<button class="hotspot" type="button" data-i="${i}" style="left:${s.x}%;top:${s.y}%" aria-pressed="false" aria-controls="voiceDrawer" aria-label="${esc(t(s.label)+' · '+t(s.who))}"><span class="voice-marker-no">${String(i + 1).padStart(2, '0')}</span><span>${esc(t(s.label))}</span></button>`
    ).join('');
    $$('.hotspot').forEach(b=>b.addEventListener('click',()=>show(Number(b.dataset.i))));
  }

  function stopAudio() {
    if (activeAudio) { activeAudio.pause(); activeAudio.currentTime = 0; activeAudio = null; }
  }

  function show(i, restorePlayback=false) {
    const resume=restorePlayback&&activeAudio&&!activeAudio.paused,position=restorePlayback&&activeAudio?activeAudio.currentTime:0;
    stopAudio();
    activeIndex = i;
    const s = spots[i];
    $$('.hotspot').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.i) === i)));
    const bars = Array.from({ length: 18 }, (_, k) => `<i style="--h:${24 + ((k * 37 + i * 19) % 72)}%;--d:${(k % 5) * 0.12}s"></i>`).join('');
    const playerHtml = s.audio
      ? `<div class="v-player" id="vPlayer">
          <button type="button" class="v-play-btn" id="vPlayBtn" aria-pressed="false" aria-label="${esc(t('播放現場聲'))}">▶</button>
          <div class="v-wave-wrap">
            <div class="v-wave" aria-hidden="true">${bars}</div>
            <div class="v-wave-meta"><span>${esc(t(s.audioNote || '現場收音'))}</span><span id="vTime">0:00</span></div>
            <p class="note" id="vError" role="status" hidden></p>
          </div>
        </div>`
      : '';

    const photoTag = s.photo && s.photo.startsWith('media/shatin/') ? '小組沙田實拍' : '預覽參考現場';
    $('#voicePanel').innerHTML = `${s.photo ? `<div class="voice-photo"><img src="${esc(s.photo)}" alt="${esc(f('{place}現場實景',{place:t(s.label)}))}"><span class="ref-tag">${esc(t(photoTag))}</span></div>` : ''}
      <p class="kicker" style="margin:0"><span class="saddle">0${i + 1}</span>${esc(t(s.label))}</p>
      <h2 class="voice-name">${esc(t(s.who))}</h2>
      <p class="note voice-status">${esc(t(s.status))}</p>
      ${s.quote ? `<blockquote class="v-quote">${esc(t(s.quote))}</blockquote>` : ''}
      ${playerHtml}
      ${s.questions?.length ? `<details style="margin-top:14px;border-top:1px solid var(--line);padding-top:12px"><summary class="note" style="cursor:pointer;color:var(--yel)">${esc(f('採訪提問清單（{n} 題）',{n:s.questions.length}))}</summary><ol class="qlist" style="font-size:13.5px">${s.questions.map((q) => `<li>${esc(t(q))}</li>`).join('')}</ol></details>` : ''}`;

    if (s.audio) {
      const btn = $('#vPlayBtn'), box = $('#vPlayer'), timeEl = $('#vTime');
      const audio = new Audio(s.audio);
      audio.loop = true;
      // Keep this foreground preview separate from the site's background track.
      const setPreview = playing => window.dispatchEvent(new CustomEvent('mjp:voice', { detail: { playing } }));
      audio.addEventListener('playing', () => { if (activeAudio === audio) setPreview(true); });
      const release = () => { if (!activeAudio || activeAudio === audio || activeAudio.paused) setPreview(false); };
      ['pause', 'ended', 'error'].forEach(event => audio.addEventListener(event, release));
      activeAudio = audio;
      const syncPlayback = () => {
        const playing = !audio.paused && !audio.ended;
        btn.textContent = playing ? '⏸' : '▶';
        btn.setAttribute('aria-pressed', String(playing));
        btn.setAttribute('aria-label',t(playing?'暫停現場聲':'播放現場聲'));
        box.classList.toggle('playing', playing);
      };
      ['play', 'pause', 'ended', 'error'].forEach(event => audio.addEventListener(event, syncPlayback));
      const reportError=()=>{syncPlayback();const note=$('#vError');if(note){note.textContent=t('未能播放音訊，請再試。');note.hidden=false;}};
      audio.addEventListener('error',reportError);
      const fmt = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
      audio.addEventListener('timeupdate', () => { if (timeEl) timeEl.textContent = fmt(audio.currentTime); });
      btn.addEventListener('click', () => {
        if (audio.paused) {
          $('#vError').hidden=true;audio.play().catch(reportError);
        } else {
          audio.pause();
        }
      });
      if(position)audio.addEventListener('loadedmetadata',()=>{audio.currentTime=Math.min(position,Number.isFinite(audio.duration)?audio.duration:position);},{once:true});
      if(resume)audio.play().catch(reportError);
    }
    drawer.classList.add('open');
    station.classList.add('has-voice');
    if (!reducedMotion.matches) {
      const panel = $('#voicePanel');
      panel.getAnimations().forEach(animation => animation.cancel());
      panel.animate([{ opacity: .35, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
    }
  }

  $('#closeVoice').addEventListener('click', () => {
    stopAudio();
    drawer.classList.remove('open');
    station.classList.remove('has-voice');
    $$('.hotspot').forEach(b => b.setAttribute('aria-pressed', 'false'));
    $$('.hotspot')[activeIndex]?.focus();
  });
  window.addEventListener('mjp:lang',()=>{const open=drawer.classList.contains('open');renderMap();if(open)show(activeIndex,true);});
  renderMap();
  show(0);
})();
