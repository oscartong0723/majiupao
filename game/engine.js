/* 馬照跑 · 等距像素賽馬主引擎（零依賴 Canvas 2D、雙賽道、觸控滑動、postMessage 接駁） */

import { buildHorseDefs, simulateRace, frameAt, captionAt, horseFacing, RUN_OFF_M } from './sim.js';
import { buildCourse, drawProp, TRACK_THEMES } from './courses.js';
import { buildHorseSprites, drawGateStall, SILK_PATTERNS } from './art.js';

const DEFAULT_RUNNERS = [
  { no: 1, name: '快活之星', silk: '#E63946', cap: '#2F5DFF' },
  { no: 2, name: '銅鑼灣號', silk: '#2F5DFF', cap: '#FFD23F' },
  { no: 3, name: '射燈閃閃', silk: '#22B45A', cap: '#F3F0E6' },
  { no: 4, name: '禮拜三夜', silk: '#FFD23F', cap: '#E63946' },
  { no: 5, name: '電車叮叮', silk: '#F3F0E6', cap: '#22B45A' },
  { no: 6, name: '跑馬地仔', silk: '#9B5DE5', cap: '#FFD23F' },
  { no: 7, name: '草地飛毛', silk: '#F77F00', cap: '#2F5DFF' },
  { no: 8, name: '號碼黃',   silk: '#00B4D8', cap: '#E63946' },
];

const LIGHT_SILKS = new Set(['#FFD23F', '#F3F0E6', '#00B4D8']);
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const IS_EMBEDDED = window.parent !== window;
if (IS_EMBEDDED) document.body.classList.add('embedded');

const $ = (s) => document.querySelector(s);
const canvas = $('#raceCanvas');
const ctx = canvas.getContext('2d');
const viewport = $('#viewport');
const trackPill = $('#trackPill');
const trackLabel = $('#trackLabel');
const raceClockEl = $('#raceClock');
const distLeftEl = $('#distLeft');
const gaugeBend = $('#gaugeBend');
const gaugeDots = $('#gaugeDots');
const countdownEl = $('#countdown');
const photoTagEl = $('#photoTag');
const flashEl = $('#flash');
const camPill = $('#camPill');
const captionPillEl = $('#captionPill');
const captionEl = $('#caption');
const ranksEl = $('#ranks');
const sfxBtn = $('#sfxBtn');
const switchTrackBtn = $('#switchTrackBtn');
const playSoloBtn = $('#playSoloBtn');

function setPhase(next) {
  phase = next;
  document.body.dataset.phase = next;
  if (captionPillEl) captionPillEl.hidden = next === 'preview';
  if (raceClockEl) raceClockEl.hidden = next !== 'racing' && next !== 'finishHold';
  if (distLeftEl) distLeftEl.hidden = next !== 'racing';
  if (photoTagEl && next !== 'finishHold') photoTagEl.hidden = true;
}

function formatClock(sec) {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const rem = (s % 60).toFixed(2).padStart(5, '0');
  return `${m}:${rem}`;
}

/** 香港電視直播風格迷你騎師綵衣 SVG（精準還原頭盔＋花紋綵衣） */
function miniSilkSVG(def) {
  const silk = def.silk || '#E64652';
  const cap = def.cap || '#F2C94C';
  const pat = def.pattern || SILK_PATTERNS[(def.no ?? 1) % SILK_PATTERNS.length];
  let patMarkup = '';
  if (pat === 'sash') {
    patMarkup = `<path d="M12 16 L24 34 L20 34 L10 18 Z" fill="${cap}"/>`;
  } else if (pat === 'stripes') {
    patMarkup = `<rect x="13" y="16" width="3" height="19" fill="${cap}"/><rect x="19" y="16" width="3" height="19" fill="${cap}"/>`;
  } else if (pat === 'hoops') {
    patMarkup = `<rect x="10" y="20" width="14" height="3.5" fill="${cap}"/><rect x="10" y="27" width="14" height="3.5" fill="${cap}"/>`;
  } else if (pat === 'chevron') {
    patMarkup = `<path d="M10 21 L17 27 L24 21 L24 25 L17 31 L10 25 Z" fill="${cap}"/>`;
  } else if (pat === 'diamonds') {
    patMarkup = `<polygon points="17,18 21,23 17,28 13,23" fill="${cap}"/>`;
  } else if (pat === 'halves') {
    patMarkup = `<rect x="17" y="16" width="7" height="19" fill="${cap}"/>`;
  } else if (pat === 'stars') {
    patMarkup = `<polygon points="17,19 18.4,23 22.5,23 19.2,25.5 20.5,29.5 17,27 13.5,29.5 14.8,25.5 11.5,23 15.6,23" fill="${cap}"/>`;
  }
  const sleeve = def.no % 2 === 0 ? cap : silk;
  return `<svg class="tv-silk-svg" viewBox="0 0 34 40" aria-hidden="true">
    <!-- 頭盔與帽舌 -->
    <path d="M11 11 C11 5.5, 23 5.5, 23 11 Z" fill="${cap}" stroke="#121318" stroke-width="1.3"/>
    <rect x="10" y="10.5" width="15" height="2.2" rx="1" fill="#121318"/>
    <circle cx="15" cy="8.5" r="1.3" fill="rgba(255,255,255,0.45)"/>
    <!-- 左右衣袖 -->
    <path d="M10 16 L4 29 L8.5 31 L11.5 22 Z" fill="${sleeve}" stroke="#121318" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M24 16 L30 29 L25.5 31 L22.5 22 Z" fill="${sleeve}" stroke="#121318" stroke-width="1.2" stroke-linejoin="round"/>
    <!-- 綵衣主體 -->
    <path d="M10 16 L24 16 L24 35 L10 35 Z" fill="${silk}" stroke="#121318" stroke-width="1.3" stroke-linejoin="round"/>
    ${patMarkup}
    <!-- 領口 -->
    <path d="M14 15.5 L17 19 L20 15.5 Z" fill="#F5F2EA"/>
  </svg>`;
}

// ---------- 馬場實況 Web Audio 音效（與主站全域「聲音」開關同步） ----------
let audioCtx = null;
let sfxOn = false;
let crowdRoared = false;
let hoofTick = 0;

function ensureAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function setSfx(enabled) {
  sfxOn = Boolean(enabled);
  if (sfxBtn) {
    sfxBtn.setAttribute('aria-pressed', String(sfxOn));
    sfxBtn.textContent = sfxOn ? '音效 開' : '靜音';
  }
}

function beep(freq, dur, type = 'square', gainVal = 0.08) {
  if (!sfxOn) return;
  try {
    const c = ensureAudio();
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gainVal, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start();
    osc.stop(c.currentTime + dur);
  } catch { /* ignore */ }
}

/** 開閘「噹！」金屬鐘聲＋閘門彈開聲 */
function playGateBell() {
  if (!sfxOn) return;
  try {
    const c = ensureAudio();
    [1046, 1568, 2217].forEach((freq, idx) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = idx === 0 ? 'triangle' : 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(idx === 0 ? 0.14 : 0.06, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0008, c.currentTime + 0.55);
      o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.58);
    });
  } catch { /* ignore */ }
}

/** 草地奔跑馬蹄節奏（低頻濾波脈衝） */
function playHoofBeat() {
  if (!sfxOn) return;
  try {
    const c = ensureAudio();
    const dur = 0.045;
    const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src = c.createBufferSource(), flt = c.createBiquadFilter(), g = c.createGain();
    src.buffer = buf;
    flt.type = 'lowpass'; flt.frequency.value = 260 + Math.random() * 140;
    g.gain.setValueAtTime(0.065, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
    src.connect(flt); flt.connect(g); g.connect(c.destination); src.start();
  } catch { /* ignore */ }
}

/** 最後 250m 看台觀眾歡呼聲浪 */
function playCrowdRoar() {
  if (!sfxOn) return;
  try {
    const c = ensureAudio();
    const dur = 2.6;
    const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const env = Math.sin((i / data.length) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const src = c.createBufferSource(), flt = c.createBiquadFilter(), g = c.createGain();
    src.buffer = buf;
    flt.type = 'bandpass'; flt.frequency.setValueAtTime(750, c.currentTime);
    flt.frequency.linearRampToValueAtTime(1150, c.currentTime + dur * 0.6);
    flt.Q.value = 0.9;
    g.gain.setValueAtTime(0.09, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.002, c.currentTime + dur);
    src.connect(flt); flt.connect(g); g.connect(c.destination); src.start();
  } catch { /* ignore */ }
}

/** 衝線「咔嚓！」攝影快門聲 */
function playPhotoShutter() {
  if (!sfxOn) return;
  try {
    const c = ensureAudio();
    [0, 0.055].forEach((delay) => {
      const t0 = c.currentTime + delay;
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'square'; o.frequency.setValueAtTime(1800, t0);
      o.frequency.exponentialRampToValueAtTime(320, t0 + 0.025);
      g.gain.setValueAtTime(0.08, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.03);
      o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + 0.035);
    });
  } catch { /* ignore */ }
}

sfxBtn?.addEventListener('click', () => {
  setSfx(!sfxOn);
  if (sfxOn) beep(660, 0.09);
});

// ---------- 遊戲狀態 ----------
const urlParams = new URLSearchParams(location.search);
let themeId = urlParams.get('track') === 'shatin' ? 'shatin' : 'happy-valley';
let currentRunners = DEFAULT_RUNNERS;
let currentPicks = [];
let built = null;        // { course, baked }
let horseDefs = [];
let spriteCache = new Map(); // id -> Map<angle, canvas[]>
let replay = null;

// 階段：preview | gateIn | ready | racing | finishHold
let phase = 'preview';
let phaseTime = 0;
let playT = 0;
let playbackRate = 4.2;
let doorOpen = 0;
let gateSlidePx = 0;
let finishFlashed = false;
let resultSent = false;
let lastCountDigit = '';
let hoofPrints = [];
let clods = [];
let nextPrintM = new Map();

// 鏡頭狀態
let camX = 0;
let camY = 0;
let camZoom = 1.05;
let focusId = null; // null = 自動追蹤玩家首選馬或領放馬
let hudTick = 0;

/** 若玩家喺概念商店儲咗自訂綵衣，可選擇反映到佢第一隻揀嘅馬（獨立試玩或自由賽） */
function readSavedSilks() {
  try {
    const raw = localStorage.getItem('mjp.silks');
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function setupCourse(newThemeId) {
  themeId = TRACK_THEMES[newThemeId] ? newThemeId : 'happy-valley';
  built = buildCourse(themeId);
  const { theme, sections, distanceM } = built.course;
  trackLabel.textContent = `${theme.name} · ${distanceM}m`;
  trackPill.classList.toggle('day', !theme.palette.night);
  if (switchTrackBtn) {
    switchTrackBtn.textContent = themeId === 'happy-valley' ? '切換沙田日馬' : '切換跑馬地夜馬';
  }
  const bend = sections.find((s) => s.kind === 'corner');
  if (bend) {
    gaugeBend.style.left = `${(bend.startM / distanceM) * 100}%`;
    gaugeBend.style.width = `${((bend.endM - bend.startM) / distanceM) * 100}%`;
  }
}

function setupField(runners, picks = [], applyCustomSilks = false) {
  currentRunners = (runners && runners.length ? runners : DEFAULT_RUNNERS).slice(0, 8);
  currentPicks = (picks || []).map(Number);

  const customSilks = applyCustomSilks ? readSavedSilks() : null;
  const enriched = currentRunners.map((r) => {
    if (customSilks && currentPicks[0] && Number(r.no) === currentPicks[0]) {
      return {
        ...r,
        silk: customSilks.c1 || r.silk,
        cap: customSilks.c2 || r.cap,
        pattern: customSilks.pattern || r.pattern,
      };
    }
    return r;
  });

  horseDefs = buildHorseDefs(enriched, currentPicks);
  spriteCache.clear();
  for (const h of horseDefs) {
    spriteCache.set(h.id, buildHorseSprites(h));
  }
  // 預跑一份初始模擬（供預覽顯示與即時排位），正式開閘時會重新模擬確保公平隨機
  replay = simulateRace(horseDefs, built.course);
  focusId = currentPicks.length ? String(currentPicks[currentPicks.length - 1]) : null;
  buildTvOrderDom();
  resetToPreview();
}

const tvSlots = new Map();
function buildTvOrderDom() {
  tvSlots.clear();
  ranksEl.innerHTML = '';
  for (let i = 0; i < horseDefs.length; i++) {
    const def = horseDefs[i];
    const darkTxt = LIGHT_SILKS.has(def.silk) ? '#141414' : '#FFFFFF';
    const el = document.createElement('div');
    el.className = `tv-slot${def.isPicked ? ' picked' : ''}${focusId === def.id ? ' focused' : ''}`;
    el.dataset.id = def.id;
    el.setAttribute('role', 'listitem');
    el.title = `點一下切換鏡頭追蹤 ${def.no}號 ${def.name}`;
    el.style.transform = `translateX(${i * 100}%)`;
    el.innerHTML = `<span class="tv-num" style="background:${def.silk};color:${darkTxt}">${def.no}</span>${miniSilkSVG(def)}`;
    el.addEventListener('click', () => {
      focusId = def.id;
      updateCameraLabel();
      for (const [id, node] of tvSlots) node.classList.toggle('focused', id === focusId);
    });
    ranksEl.appendChild(el);
    tvSlots.set(def.id, el);
  }
}

function resetToPreview() {
  setPhase('preview');
  phaseTime = 0;
  playT = 0;
  doorOpen = 0;
  gateSlidePx = 0;
  finishFlashed = false;
  resultSent = false;
  lastCountDigit = '';
  hoofPrints = [];
  clods = [];
  crowdRoared = false;
  hoofTick = 0;
  nextPrintM.clear();
  countdownEl.hidden = true;
  if (photoTagEl) photoTagEl.hidden = true;
  flashEl.classList.remove('on');
  captionEl.textContent = IS_EMBEDDED
    ? (currentPicks.length ? `已揀 ${currentPicks.join('、')} 號・按「開閘」即刻起跑` : '揀好馬就可以按「開閘」')
    : '按「開閘試跑」或點一下畫面即刻起跑';

  // 鏡頭對準玩家揀選馬匹或閘箱列陣
  const pickedDef = currentPicks.length ? horseDefs.find((h) => h.no === currentPicks[currentPicks.length - 1]) : null;
  const centerGate = pickedDef ? built.course.sampleAt(-20, pickedDef.lane) : built.course.sampleAt(-8, 3.5);
  if (camX === 0 && camY === 0) {
    camX = centerGate.x;
    camY = centerGate.y;
    camZoom = pickedDef ? 1.18 : 1.06;
  }
  updateHud(frameAt(replay, 0));
}

function startRace(payload = {}) {
  if (payload.track && payload.track !== themeId) {
    setupCourse(payload.track);
  }
  const runners = payload.runners?.length ? payload.runners : currentRunners;
  const picks = payload.bet?.picks ?? payload.picks ?? currentPicks;
  const useCustom = Boolean(payload.freeMode);

  // 每次開閘重新生成馬匹臨場狀態＋全新賽事模擬
  setupField(runners, picks, useCustom);
  const targetSec = REDUCED ? 2.2 : (themeId === 'shatin' ? 18.5 : 16.5);
  playbackRate = Math.max(2.6, replay.winnerTime / targetSec);

  setPhase(REDUCED ? 'racing' : 'gateIn');
  phaseTime = 0;
  playT = 0;
  doorOpen = REDUCED ? 1 : 0;
  gateSlidePx = REDUCED ? 120 : 0;
  finishFlashed = false;
  resultSent = false;
  lastCountDigit = '';
  hoofPrints = [];
  clods = [];
  crowdRoared = false;
  hoofTick = 0;
  nextPrintM.clear();
  captionEl.textContent = '馬匹陸續入閘…';
  if (playSoloBtn) playSoloBtn.disabled = true;
}

function computeMarginLabel() {
  const ord = replay.finishOrderNos || [];
  if (ord.length < 2) return '';
  const t1 = replay.finishTimes[String(ord[0])];
  const t2 = replay.finishTimes[String(ord[1])];
  if (t1 == null || t2 == null) return '';
  const diff = Math.max(0, t2 - t1);
  if (diff < 0.08) return '鼻位險勝 · PHOTO FINISH';
  if (diff < 0.18) return '頸位勝出';
  if (diff < 0.36) return '半個馬位勝出';
  const lengths = Math.min(8, Math.max(1, Math.round(diff * 4.5)));
  return lengths >= 3 ? `大勝 ${lengths} 個馬位` : `勝出 ${lengths} 個馬位`;
}

function emitResultOnce() {
  if (resultSent) return;
  resultSent = true;
  if (playSoloBtn) playSoloBtn.disabled = false;
  if (IS_EMBEDDED) {
    window.parent.postMessage({
      type: 'mjp:result',
      order: replay.finishOrderNos,
      marginLabel: computeMarginLabel(),
      winnerTime: formatClock(replay.winnerTime),
    }, '*');
  }
}

// ---------- 畫布尺寸自適應 ----------
let viewW = 800;
let viewH = 420;
function resize() {
  const rect = viewport.getBoundingClientRect();
  viewW = Math.max(300, Math.round(rect.width));
  viewH = Math.max(200, Math.round(rect.height));
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(viewW * dpr);
  canvas.height = Math.round(viewH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;
}
new ResizeObserver(resize).observe(viewport);

// ---------- 觸控左右滑動＋鍵盤切換鏡頭 ----------
function nudgeFocus(step) {
  if (!horseDefs.length) return;
  const ids = horseDefs.map((h) => h.id);
  const cur = focusId ? ids.indexOf(focusId) : 0;
  focusId = ids[(cur + step + ids.length) % ids.length];
  updateCameraLabel();
}
function updateCameraLabel() {
  if (!focusId) {
    camPill.textContent = '📷 領放群（點綵衣追蹤）';
    return;
  }
  const h = horseDefs.find((x) => x.id === focusId);
  camPill.textContent = h
    ? `📷 跟隨 ${h.no}號 ${h.name}${h.isPicked ? ' ★' : ''} · 切回領放群`
    : '📷 領放群';
}
camPill?.addEventListener('click', () => {
  if (!focusId) return;
  focusId = null;
  updateCameraLabel();
  for (const [, node] of tvSlots) node.classList.remove('focused');
});

let swipeX = null;
let swipeY = null;
viewport.addEventListener('pointerdown', (e) => {
  swipeX = e.clientX;
  swipeY = e.clientY;
});
viewport.addEventListener('pointerup', (e) => {
  if (swipeX === null) return;
  const dx = e.clientX - swipeX;
  const dy = e.clientY - swipeY;
  swipeX = null;
  swipeY = null;
  if (Math.hypot(dx, dy) < 28) {
    if (!IS_EMBEDDED && (phase === 'preview' || phase === 'finishHold')) {
      startRace({});
    }
    return;
  }
  if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
    nudgeFocus(dx < 0 ? 1 : -1);
  }
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') nudgeFocus(1);
  if (e.key === 'ArrowLeft') nudgeFocus(-1);
});

// 獨立試玩按鈕
switchTrackBtn?.addEventListener('click', () => {
  if (phase === 'racing' || phase === 'gateIn' || phase === 'ready') return;
  setupCourse(themeId === 'happy-valley' ? 'shatin' : 'happy-valley');
  setupField(currentRunners, currentPicks, false);
});
playSoloBtn?.addEventListener('click', () => {
  if (phase === 'racing' || phase === 'gateIn' || phase === 'ready') return;
  startRace({});
});

// ---------- 跨頁 postMessage 接駁 ----------
window.addEventListener('message', (e) => {
  const d = e.data || {};
  if (!d || typeof d.type !== 'string') return;
  if (d.type === 'mjp:preview') {
    if (phase === 'racing' || phase === 'gateIn' || phase === 'ready') return;
    if (d.track && d.track !== themeId) setupCourse(d.track);
    setupField(d.runners || currentRunners, d.picks || [], Boolean(d.freeMode));
  } else if (d.type === 'mjp:track') {
    if (phase === 'racing' || phase === 'gateIn' || phase === 'ready') return;
    if (d.track && TRACK_THEMES[d.track]) {
      setupCourse(d.track);
      setupField(currentRunners, currentPicks, Boolean(d.freeMode));
    }
  } else if (d.type === 'mjp:start') {
    if (typeof d.sfx === 'boolean') setSfx(d.sfx);
    startRace(d);
  } else if (d.type === 'mjp:sfx') {
    setSfx(Boolean(d.enabled));
  }
});

// ---------- 即時 HUD 與距離進度條更新 ----------
function updateHud(frame) {
  const { distanceM } = built.course;
  const byId = new Map(horseDefs.map((h) => [h.id, h]));

  // 依進度排序（已衝線者按 finishTime，否則按 x）
  const sorted = [...frame].sort((a, b) => {
    const af = a.x >= distanceM ? (replay.finishTimes[a.id] ?? 999) : 10000 - a.x;
    const bf = b.x >= distanceM ? (replay.finishTimes[b.id] ?? 999) : 10000 - b.x;
    return af - bf;
  });

  // 頂部進度條色點
  gaugeDots.innerHTML = frame.map((h) => {
    const def = byId.get(h.id);
    const pct = Math.max(0, Math.min(100, (h.x / distanceM) * 100));
    return `<span class="gauge-dot ${def.isPicked ? 'picked' : ''}" style="left:${pct.toFixed(1)}%;background:${def.silk}"></span>`;
  }).join('');

  // 底部電視直播風格 8 匹綵衣橫向滑動走位列（第 1 名在最左 → 第 8 名在最右！）
  sorted.forEach((h, rankIdx) => {
    const el = tvSlots.get(h.id);
    if (!el) return;
    el.style.transform = `translateX(${rankIdx * 100}%)`;
    el.classList.toggle('focused', focusId === h.id);
    const isBursting = phase === 'racing' && h.x >= replay.finalStart && h.speed >= 17.6 && h.x < distanceM;
    el.classList.toggle('bursting', isBursting);
  });

  if (raceClockEl && (phase === 'racing' || phase === 'finishHold')) {
    raceClockEl.textContent = formatClock(Math.min(playT, replay.winnerTime));
  }
  if (distLeftEl && phase === 'racing') {
    const leaderX = sorted[0]?.x ?? 0;
    const rem = Math.max(0, Math.round(distanceM - leaderX));
    distLeftEl.textContent = rem > 0 ? `剩 ${rem}m` : '衝線！';
  }

  updateCameraLabel();
}

// ---------- 主更新與繪製循環 ----------
let lastTs = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastTs) / 1000);
  lastTs = now;
  update(dt, now);
  render(now);
  requestAnimationFrame(loop);
}

function update(dt, now) {
  phaseTime += dt;
  const { course } = built;

  if (phase === 'preview') {
    const pickedDef = currentPicks.length ? horseDefs.find((h) => h.no === currentPicks[currentPicks.length - 1]) : null;
    const g = pickedDef ? course.sampleAt(-20, pickedDef.lane) : course.sampleAt(-8, 3.5);
    const targetZoom = pickedDef ? 1.18 : 1.06;
    camX += (g.x - camX) * Math.min(1, dt * 5.5);
    camY += ((g.y + 22) - camY) * Math.min(1, dt * 5.5);
    camZoom += (targetZoom - camZoom) * Math.min(1, dt * 4.5);
    return;
  }

  if (phase === 'gateIn') {
    const dur = 0.95;
    if (phaseTime >= dur) {
      setPhase('ready');
      phaseTime = 0;
      captionEl.textContent = '八駒入閘完畢・預備開閘！';
    }
    const g = course.sampleAt(-4, 3.5);
    camX += (g.x - camX) * Math.min(1, dt * 6);
    camY += (g.y - camY) * Math.min(1, dt * 6);
    camZoom += (1.16 - camZoom) * Math.min(1, dt * 4);
    return;
  }

  if (phase === 'ready') {
    const left = 1.1 - phaseTime;
    const digit = left > 0.72 ? '3' : left > 0.36 ? '2' : left > 0 ? '1' : '開閘!';
    if (digit !== lastCountDigit) {
      lastCountDigit = digit;
      countdownEl.hidden = false;
      countdownEl.textContent = digit;
      if (digit === '開閘!') playGateBell();
      else beep(440, 0.08);
    }
    if (phaseTime >= 1.1) {
      setPhase('racing');
      phaseTime = 0;
      playT = 0;
      setTimeout(() => { countdownEl.hidden = true; }, 380);
    }
    return;
  }

  if (phase === 'racing' || phase === 'finishHold') {
    // 閘門打開並向後滑走
    doorOpen = Math.min(1, doorOpen + dt * 4.5);
    if (doorOpen > 0.6) gateSlidePx = Math.min(140, gateSlidePx + dt * 110);

    const prevT = playT;
    const inPhotoZone = playT > replay.winnerTime - 1.4 && playT < replay.winnerTime + 0.45 && !REDUCED;
    if (phase === 'racing') {
      // 最後 40 米慢動作衝線（0.45x）製造香港大賽 Photo Finish 戲劇張力
      playT += dt * playbackRate * (inPhotoZone ? 0.45 : 1);
    } else {
      playT = Math.min(replay.totalDuration, playT + dt * playbackRate * 0.25);
    }

    const frame = frameAt(replay, playT);
    captionEl.textContent = captionAt(replay, playT);

    // 觸發衝線閃光、快門聲與 PHOTO FINISH 標籤
    if (!finishFlashed && playT >= replay.winnerTime) {
      finishFlashed = true;
      flashEl.classList.add('on');
      if (photoTagEl) photoTagEl.hidden = false;
      playPhotoShutter();
      requestAnimationFrame(() => flashEl.classList.remove('on'));
    }

    // 馬蹄節奏＋最後 250m 看台歡呼聲浪
    if (phase === 'racing') {
      hoofTick += dt;
      if (hoofTick >= 0.16) {
        hoofTick = 0;
        playHoofBeat();
      }
      if (!crowdRoared && frame.some((h) => h.x >= course.distanceM - 260)) {
        crowdRoared = true;
        playCrowdRoar();
      }
    }

    // 衝線後短暫定格約 0.9s 即切入結算面板（唔再停留喺無意義空跑畫面）
    if (phase === 'racing' && playT >= Math.min(replay.totalDuration, replay.winnerTime + 2.4)) {
      setPhase('finishHold');
      phaseTime = 0;
      updateHud(frame);
      emitResultOnce();
    }

    // 產生蹄印與草屑粒子
    if (!REDUCED && playT > prevT) {
      spawnTracks(frame, now);
    }
    hoofPrints = hoofPrints.filter((p) => now - p.born < 2600);
    clods = clods.filter((c) => {
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.vy += 120 * dt;
      c.life -= dt;
      return c.life > 0;
    });

    // 鏡頭跟隨目標馬（玩家聚焦馬，預設為領放或玩家第一隻馬）
    const targetHorse = pickCameraTarget(frame);
    if (targetHorse) {
      const pos = course.sampleAt(targetHorse.x, targetHorse.lane);
      const lookAhead = 52;
      const tx = pos.x + pos.dx * lookAhead;
      const ty = pos.y + pos.dy * lookAhead;
      const smooth = Math.min(1, dt * 6.5);
      camX += (tx - camX) * smooth;
      camY += (ty - camY) * smooth;

      const onFinal = targetHorse.x >= replay.finalStart;
      const desiredZoom = inPhotoZone ? 1.42 : (onFinal ? 1.30 : 1.08);
      camZoom += (desiredZoom - camZoom) * Math.min(1, dt * 3.0);
    }

    // 節流更新 DOM 排名條（約 8 FPS，唔拖慢畫布 60 FPS）
    hudTick += dt;
    if (hudTick >= 0.12) {
      hudTick = 0;
      updateHud(frame);
    }
  }
}

function pickCameraTarget(frame) {
  if (focusId) {
    const found = frame.find((h) => h.id === focusId);
    if (found) return found;
  }
  // 預設跟隨領放馬，令全場大勢一眼睇清
  return [...frame].sort((a, b) => b.x - a.x)[0];
}

function spawnTracks(frame, now) {
  const { course } = built;
  for (const h of frame) {
    if (h.x <= 4 || h.x > course.distanceM + RUN_OFF_M - 10) continue;
    const nextM = nextPrintM.get(h.id) ?? 6;
    if (h.x >= nextM) {
      nextPrintM.set(h.id, h.x + 11);
      const p = course.sampleAt(h.x, h.lane);
      hoofPrints.push({ x: p.x, y: p.y, born: now });
      if (clods.length < 70) {
        clods.push({
          x: p.x - p.dx * 8,
          y: p.y - 4,
          vx: -p.dx * (22 + Math.random() * 24) + (Math.random() - 0.5) * 18,
          vy: -28 - Math.random() * 24,
          life: 0.35 + Math.random() * 0.2,
        });
      }
    }
  }
}

function render(now) {
  const { course, baked } = built;
  const pal = course.theme.palette;

  // 清屏
  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, viewW, viewH);

  // 依據窄屏自動調整縮放基準，令手機都睇得清楚
  const baseScale = Math.min(1.05, Math.max(0.68, viewW / 760));
  const zoom = camZoom * baseScale;

  ctx.save();
  ctx.translate(Math.round(viewW / 2), Math.round(viewH / 2));
  ctx.scale(zoom, zoom);
  ctx.translate(Math.round(-camX), Math.round(-camY));

  // 1. Layer 0: 烘焙好嘅等距地面與香港遠景底圖
  ctx.drawImage(baked.canvas, baked.originX, baked.originY);

  // 2. Layer 1: 草地蹄印
  ctx.fillStyle = pal.night ? 'rgba(6, 18, 10, 0.52)' : 'rgba(22, 80, 36, 0.42)';
  for (const fp of hoofPrints) {
    const alpha = Math.max(0, 1 - (now - fp.born) / 2600);
    ctx.globalAlpha = alpha * 0.58;
    ctx.fillRect(Math.round(fp.x - 2), Math.round(fp.y - 1), 4, 2);
  }
  ctx.globalAlpha = 1;

  // 3. Layer 2: 統一 Y 深度排序（內外欄杆每一段＋途程柱＋終點柱＋大屏幕＋帳篷樹木＋獨立閘位＋8 匹馬！）
  const halfW = (viewW / zoom) * 0.5 + 180;
  const halfH = (viewH / zoom) * 0.5 + 180;
  const minVX = camX - halfW, maxVX = camX + halfW;
  const minVY = camY - halfH, maxVY = camY + halfH;

  const drawables = [];
  for (const prop of baked.props) {
    const px = prop.kind === 'railSeg' ? (prop.ax + prop.bx) * 0.5 : prop.x;
    const py = prop.sortY;
    if (px < minVX || px > maxVX || py < minVY || py > maxVY) continue;
    drawables.push({ sortY: prop.sortY, kind: 'prop', prop });
  }

  const gateDir = course.sampleAt(0, 3.5);
  const frame = frameAt(replay, playT);
  const frameById = new Map(frame.map((f) => [f.id, f]));
  const badges = [];

  for (const def of horseDefs) {
    // 獨立閘位（逐個檔位排序，徹底解決馬匹同相鄰閘箱穿模）
    if (gateSlidePx < 135) {
      const sp = course.sampleAt(0, def.lane);
      const stallY = sp.y - gateDir.dy * gateSlidePx;
      drawables.push({ sortY: stallY + 3.5, kind: 'stall', stall: { x: sp.x, y: sp.y, no: def.no } });
    }

    let distM = -18;
    let lane = def.lane;
    let speed = 0;

    if (phase === 'preview') {
      distM = -24;
    } else if (phase === 'gateIn') {
      const stagger = def.lane * 0.04;
      const u = Math.max(0, Math.min(1, (phaseTime - stagger) / 0.65));
      distM = -24 + u * 23;
      speed = u > 0 && u < 1 ? 6 : 0;
    } else if (phase === 'ready') {
      distM = -1;
    } else {
      const sample = frameById.get(def.id);
      if (sample) {
        distM = sample.x;
        lane = sample.lane;
        speed = sample.speed;
      }
    }

    const pos = course.sampleAt(distM, lane);
    const facing = horseFacing(pos.dx, pos.dy);
    const animFrame = speed > 0.5
      ? Math.floor((now * 0.012 * (0.75 + speed / 22) + def.no) % 4)
      : (Math.floor((now / 450 + def.no) % 2) === 0 ? 0 : 2);

    drawables.push({
      sortY: pos.y,
      kind: 'horse',
      def,
      x: pos.x,
      y: pos.y,
      facing,
      animFrame,
    });

    const isFocused = focusId === def.id;
    if (def.isPicked || isFocused) {
      badges.push({ def, x: pos.x, y: pos.y });
    }
  }

  drawables.sort((a, b) => a.sortY - b.sortY);

  for (const item of drawables) {
    if (item.kind === 'prop') {
      drawProp(ctx, item.prop, pal, now);
      continue;
    }
    if (item.kind === 'stall') {
      drawGateStall(ctx, item.stall, gateDir, doorOpen, gateSlidePx, pal.night);
      continue;
    }
    const sprites = spriteCache.get(item.def.id);
    const img = sprites?.get(item.facing.angle)?.[item.animFrame];
    if (!img) continue;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.translate(Math.round(item.x), Math.round(item.y));
    if (item.facing.flip) ctx.scale(-1, 1);
    ctx.drawImage(img, -Math.round(img.width / 2), -img.height + 8);
    ctx.restore();
  }

  // 4. Layer 3: 飛濺草屑粒子＋夜馬柔和射燈光暈＋玩家選中馬匹懸浮標記（永遠最頂層不被欄杆遮住）
  ctx.fillStyle = pal.night ? '#24B865' : '#58D67D';
  for (const c of clods) {
    ctx.fillRect(Math.round(c.x), Math.round(c.y), 3, 3);
  }

  if (pal.night && baked.lights?.length) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const lt of baked.lights) {
      if (lt.x < minVX - 240 || lt.x > maxVX + 240 || lt.y < minVY - 240 || lt.y > maxVY + 240) continue;
      const g = ctx.createRadialGradient(lt.x, lt.y, 12, lt.x, lt.y + 52, 260);
      g.addColorStop(0, 'rgba(255, 246, 208, 0.24)');
      g.addColorStop(0.5, 'rgba(255, 244, 200, 0.06)');
      g.addColorStop(1, 'rgba(255, 244, 200, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(lt.x, lt.y + 52, 260, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 看台觀眾手機／相機閃光燈（開跑與衝線時閃爍）
  if ((phase === 'racing' || phase === 'finishHold') && baked.standFlashes?.length) {
    for (let i = 0; i < baked.standFlashes.length; i++) {
      const fl = baked.standFlashes[i];
      if (fl.x < minVX || fl.x > maxVX || fl.y < minVY || fl.y > maxVY) continue;
      const pulse = Math.sin(now * 0.015 + i * 2.7);
      if (pulse > 0.92) {
        const fx = Math.round(fl.x), fy = Math.round(fl.y);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(fx - 1, fy - 4, 2, 8);
        ctx.fillRect(fx - 4, fy - 1, 8, 2);
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(fx - 1, fy - 1, 2, 2);
      }
    }
  }

  for (const b of badges) {
    const bob = Math.round(Math.sin(now / 180) * 2);
    const bx = Math.round(b.x);
    const by = Math.round(b.y - 54 + bob);
    const badgeCol = b.def.isPicked ? '#F2C94C' : '#F5F2EA';
    ctx.fillStyle = '#090A0D';
    ctx.fillRect(bx - 13, by - 15, 26, 15);
    ctx.strokeStyle = badgeCol;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx - 13, by - 15, 26, 15);
    ctx.fillStyle = badgeCol;
    ctx.font = 'bold 10px "Space Grotesk", "DotGothic16", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${b.def.no}號`, bx, by - 4);
    ctx.fillRect(bx - 2, by + 1, 4, 2);
    ctx.fillRect(bx - 1, by + 3, 2, 2);
  }

  ctx.restore();
}

// ---------- 啟動 ----------
setupCourse(themeId);
setupField(DEFAULT_RUNNERS, [], false);
resize();
requestAnimationFrame(loop);

// 通知外層網站（play.html）遊戲已準備就緒
if (IS_EMBEDDED) {
  window.parent.postMessage({ type: 'mjp:ready' }, '*');
}
