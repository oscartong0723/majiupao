/* 馬照跑 · 賽馬物理模擬與賽道幾何（移植自 stables 物理核心，配合香港雙賽道與動態參賽馬） */

export const SIM_DT = 0.05;
export const LANE_COUNT = 8;
export const RUN_OFF_M = 160;

// 四種跑法（領放、前置、居中、後上）＋平衡馬匹底子，每場再加隨機臨場狀態令賽果自然多變
const ARCHETYPES = [
  { style: 'nige',   label: '領放', speed: 615, stamina: 540, guts: 440, burst: 500, corner: 520, gate: 720, rocketStart: true },
  { style: 'senkou', label: '前置', speed: 625, stamina: 610, guts: 520, burst: 540, corner: 640, gate: 560, rocketStart: false },
  { style: 'senkou', label: '前置', speed: 635, stamina: 590, guts: 500, burst: 560, corner: 580, gate: 520, rocketStart: false },
  { style: 'sashi',  label: '居中', speed: 620, stamina: 660, guts: 600, burst: 610, corner: 600, gate: 440, rocketStart: false },
  { style: 'sashi',  label: '居中', speed: 610, stamina: 690, guts: 580, burst: 620, corner: 560, gate: 420, rocketStart: false },
  { style: 'oikomi', label: '後上', speed: 640, stamina: 640, guts: 720, burst: 700, corner: 500, gate: 300, rocketStart: false },
  { style: 'nige',   label: '領放', speed: 630, stamina: 520, guts: 430, burst: 520, corner: 510, gate: 680, rocketStart: false },
  { style: 'oikomi', label: '後上', speed: 635, stamina: 650, guts: 700, burst: 690, corner: 540, gate: 320, rocketStart: false },
];

function clamp(n, lo, hi) {
  return Math.max(lo, Math.min(hi, n));
}

function randRange(lo, hi) {
  return lo + Math.random() * (hi - lo);
}

/** 將網站傳入的 runners（no, name, silk, cap）轉成模擬用馬匹參數，並加入每場隨機臨場發揮 */
export function buildHorseDefs(runners, picks = []) {
  const pickSet = new Set((picks || []).map(Number));
  // 隨機打亂跑法組合，令每隻馬在不同場次呈現自然節奏變化
  const pool = [...ARCHETYPES];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return runners.slice(0, LANE_COUNT).map((r, idx) => {
    const arch = (r.style && ARCHETYPES.find((a) => a.style === r.style)) || pool[idx % pool.length];
    // 臨場狀態微調（±9%），保持實力接近、每一場都充滿懸念
    const form = randRange(0.91, 1.09);
    const speedJitter = randRange(-42, 42);
    const burstJitter = randRange(-65, 65);
    const stamJitter = randRange(-45, 55);
    const no = Number(r.no ?? idx + 1);
    return {
      id: String(no),
      no,
      name: r.name || `${no}號馬`,
      silk: r.silk || '#E63946',
      cap: r.cap || '#FFD23F',
      pattern: r.pattern || null,
      coatIdx: (no - 1) % 8,
      isPicked: pickSet.has(no),
      lane: idx,
      style: arch.style,
      styleLabel: arch.styleLabel || arch.label,
      speed: Math.round((arch.speed + speedJitter) * form),
      stamina: Math.round((arch.stamina + stamJitter) * randRange(0.95, 1.06)),
      guts: Math.round(arch.guts * randRange(0.9, 1.12)),
      burst: Math.round((arch.burst + burstJitter) * form),
      corner: Math.round(arch.corner * randRange(0.9, 1.1)),
      gate: Math.round(arch.gate * randRange(0.85, 1.15)),
      rocketStart: arch.rocketStart && Math.random() > 0.35,
      grass: Math.round(randRange(80, 98)),
      dirt: Math.round(randRange(70, 92)),
      jockey: {
        horsemanship: Math.round(randRange(45, 85)),
        drive: Math.round(randRange(35, 75)),
        corner: Math.round(randRange(35, 80)),
      },
    };
  });
}

function jockeyStaminaBonus(horsemanship) {
  const raw = horsemanship * 1.5;
  return raw <= 200 ? raw : 200 + (raw - 200) * 0.5;
}

function aptitudeScale(def, surface) {
  const fit = surface === 'grass' ? def.grass : def.dirt;
  return 0.5 + 0.5 * clamp(fit / 100, 0, 1);
}

function sectionAt(sections, x) {
  return sections.find((s) => x >= s.startM && x < s.endM);
}

function finalStraightStart(course) {
  for (let i = course.sections.length - 1; i >= 0; i--) {
    if (course.sections[i].kind === 'straight') return course.sections[i].startM;
  }
  return course.distanceM * 0.72;
}

function paceFor(style, onFinal, guts, stamina) {
  if (!onFinal) {
    if (style === 'nige') return 1.07;
    if (style === 'senkou') return 1.01;
    if (style === 'sashi') return 0.94;
    return 0.92;
  }
  if ((style === 'sashi' || style === 'oikomi') && guts > 35 && stamina > 0) return 1.15;
  return 1.03;
}

function desiredRank(style, field) {
  if (style === 'nige') return 0;
  if (style === 'senkou') return 1.5;
  if (style === 'sashi') return Math.min(4, field - 2);
  return field - 1.5;
}

function buildRunner(def, surface) {
  const scale = aptitudeScale(def, surface);
  const raceSpeed = (def.speed + def.jockey.drive) * scale;
  const raceBurst = def.burst + def.jockey.drive * 0.5;
  const cruise = 13.8 + (raceSpeed - 400) * 0.0088;
  const burstBoost = clamp(raceBurst / 880, 0, 0.15);
  const stamMax = def.stamina + jockeyStaminaBonus(def.jockey.horsemanship);
  return {
    def,
    x: 0,
    speed: 0,
    stamina: stamMax,
    guts: def.guts,
    staminaMax: stamMax,
    gutsMax: def.guts,
    finished: false,
    finishTime: Number.POSITIVE_INFINITY,
    faded: false,
    cruise,
    maxSpeed: cruise * (1.07 + burstBoost),
    burst: raceBurst,
    cornerStat: def.corner + def.jockey.corner,
    lateral: def.lane,
    wavePhase: Math.random() * Math.PI * 2,
  };
}

function snapshot(t, runners) {
  return {
    t,
    horses: runners.map((r) => ({
      id: r.def.id,
      no: r.def.no,
      x: r.x,
      speed: r.speed,
      stamina: r.stamina,
      guts: r.guts,
      staminaMax: r.staminaMax,
      gutsMax: r.gutsMax,
      lane: r.lateral,
      finished: r.finished,
    })),
  };
}

function ranksOf(runners) {
  const ordered = [...runners].sort((a, b) => b.x - a.x || a.def.lane - b.def.lane);
  const map = new Map();
  ordered.forEach((r, idx) => map.set(r.def.id, idx));
  return map;
}

function updateLateral(runner, runners, course, rank, dt) {
  // 出閘前 65 米保持原檔位直走
  if (runner.x < 65) {
    runner.lateral = runner.def.lane;
    return;
  }
  const inCorner = sectionAt(course.sections, runner.x)?.kind === 'corner';
  const skill = clamp(runner.cornerStat / 720, 0, 1);
  let target = 0.9 + rank * 0.72;
  if (inCorner) {
    target = skill * 0.65 + (1 - skill) * 5.6 + (runner.def.lane - 3.5) * 0.16;
  }
  // 遇到前馬阻擋時向外或向內移出爬頭
  for (const other of runners) {
    if (other === runner) continue;
    const gap = other.x - runner.x;
    if (gap > 0.4 && gap < 14 && Math.abs(other.lateral - runner.lateral) < 0.65) {
      target = other.lateral + (runner.def.no % 2 === 0 ? 1.45 : -1.25);
    }
  }
  target = clamp(target, 0.25, LANE_COUNT - 1.15);
  const rate = inCorner ? 1.55 : 0.95;
  const delta = target - runner.lateral;
  runner.lateral += Math.sign(delta) * Math.min(Math.abs(delta), rate * dt);
}

function stepRunner(runner, runners, course, finalStart, rank, field, t, dt) {
  updateLateral(runner, runners, course, rank, dt);
  const section = sectionAt(course.sections, runner.x);
  const inCorner = section?.kind === 'corner';
  const onFinal = runner.x >= finalStart;

  const laneTax = inCorner ? 1 + runner.lateral * 0.011 : 1;
  const cornerSkill = clamp(runner.cornerStat / 760, 0.55, 1.03);
  const cornerMul = inCorner ? 0.92 + 0.08 * cornerSkill : 1;

  const pace = paceFor(runner.def.style, onFinal, runner.guts, runner.stamina);
  const want = desiredRank(runner.def.style, field);
  const rankPull = onFinal ? 0 : clamp((rank - want) * 0.016, -0.055, 0.065);
  const microWave = Math.sin(t * 0.55 + runner.wavePhase) * 0.018;

  let target = runner.cruise * (pace + rankPull + microWave) * cornerMul;
  const spurt = onFinal && runner.guts > 35 && runner.stamina > 0;
  if (onFinal && spurt) {
    target = Math.max(target, runner.maxSpeed * cornerMul * 1.05);
  }
  target = Math.min(target, runner.maxSpeed * cornerMul * (spurt ? 1.06 : 1));

  const fadeCap = runner.stamina <= 0 && runner.guts <= 0 ? 0.68 : runner.stamina <= 0 ? 0.84 : 1;
  target = Math.min(target, runner.cruise * fadeCap * cornerMul * (onFinal ? 1.14 : 1.08));

  // 出閘爆發
  if (t < 3.0) {
    const k = 1 - t / 3.0;
    const gate = clamp(runner.def.gate / 650, 0, 1.12);
    const rocket = runner.def.rocketStart ? 4.2 : 0;
    target += (2.0 + rocket) * gate * k;
  }

  let accel = 2.3 + runner.burst / 250;
  if (t < 2.4 && runner.def.rocketStart) accel *= 1.7;
  if (runner.speed < target) runner.speed = Math.min(target, runner.speed + accel * dt);
  else runner.speed = Math.max(target, runner.speed - accel * 1.45 * dt);

  runner.x += (runner.speed * dt) / laneTax;

  // 體力與鬥心消耗
  const secondsAtCruise = course.distanceM / Math.max(runner.cruise, 1);
  const effort = runner.speed / Math.max(runner.cruise, 0.1);
  let drain = (runner.staminaMax / secondsAtCruise) * effort * effort * 1.08;
  if (pace > 1.02) drain *= 1.16;
  if (t < 3.0 && runner.def.rocketStart) drain *= 1.45;
  if (runner.stamina > 0) {
    runner.stamina = Math.max(0, runner.stamina - drain * dt);
    if (onFinal && runner.speed > runner.cruise * 0.98) {
      runner.guts = Math.max(0, runner.guts - drain * 0.6 * dt);
    }
  } else {
    runner.guts = Math.max(0, runner.guts - drain * 2.2 * dt);
  }

  if (!runner.finished && runner.x >= course.distanceM) {
    runner.finished = true;
    runner.finishTime = t - (runner.x - course.distanceM) / Math.max(runner.speed, 1);
  }
}

export function simulateRace(horseDefs, course) {
  const runners = horseDefs.map((h) => buildRunner(h, course.surface));
  const finalStart = finalStraightStart(course);
  const events = [{ t: 0, kind: 'start', text: '開閘出閘！八駒齊齊彈出' }];
  const samples = [snapshot(0, runners)];
  let cornerAnnounced = false;
  let backAnnounced = false;
  let straightAnnounced = false;
  let finishAnnounced = false;
  let t = 0;

  while (t < 240 && runners.some((r) => r.x < course.distanceM + RUN_OFF_M)) {
    t += SIM_DT;
    const place = ranksOf(runners);
    for (const r of runners) {
      stepRunner(r, runners, course, finalStart, place.get(r.def.id) ?? 0, runners.length, t, SIM_DT);
      if (!finishAnnounced && !r.faded && r.stamina <= 0 && r.x < course.distanceM) {
        r.faded = true;
        events.push({ t, kind: 'fade', text: `${r.def.no}號 ${r.def.name} 體力見底` });
      }
    }
    const ordered = [...runners].sort((a, b) => b.x - a.x);
    const leader = ordered[0];
    if (!cornerAnnounced && sectionAt(course.sections, leader.x)?.kind === 'corner') {
      cornerAnnounced = true;
      events.push({ t, kind: 'corner', text: `轉入彎位，${leader.def.no}號 ${leader.def.name} 領放` });
    }
    if (!backAnnounced && leader.x >= course.distanceM * 0.45) {
      backAnnounced = true;
      events.push({ t, kind: 'mid', text: `中段步速加快，${leader.def.no}號帶頭` });
    }
    if (!straightAnnounced && leader.x >= finalStart) {
      straightAnnounced = true;
      events.push({ t, kind: 'straight', text: '轉入最後直路！全場衝刺' });
    }
    if (!finishAnnounced && runners.some((r) => r.finished)) {
      finishAnnounced = true;
      const winner = [...runners].sort((a, b) => a.finishTime - b.finishTime)[0];
      events.push({ t, kind: 'finish', text: `衝線！${winner.def.no}號 ${winner.def.name} 率先過終點` });
    }
    samples.push(snapshot(t, runners));
  }

  events.sort((a, b) => a.t - b.t);
  const finishOrdered = [...runners].sort((a, b) => a.finishTime - b.finishTime || a.def.lane - b.def.lane);
  const finishOrderNos = finishOrdered.map((r) => r.def.no);
  const finishTimes = {};
  for (const r of runners) finishTimes[r.def.id] = r.finishTime;

  return {
    dt: SIM_DT,
    course,
    horses: horseDefs,
    samples,
    events,
    finishOrderNos,
    finishTimes,
    winnerTime: finishOrdered[0]?.finishTime ?? t,
    totalDuration: samples[samples.length - 1]?.t ?? t,
    finalStart,
  };
}

export function frameAt(replay, t) {
  const { samples } = replay;
  if (!samples.length) return [];
  if (t <= samples[0].t) return samples[0].horses;
  const last = samples[samples.length - 1];
  if (t >= last.t) return last.horses;
  let lo = 0;
  let hi = samples.length - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (samples[mid].t <= t) lo = mid;
    else hi = mid;
  }
  const a = samples[lo];
  const b = samples[hi];
  const u = (t - a.t) / (b.t - a.t || 1);
  return a.horses.map((h, i) => {
    const n = b.horses[i];
    return {
      ...h,
      x: h.x + (n.x - h.x) * u,
      speed: h.speed + (n.speed - h.speed) * u,
      stamina: h.stamina + (n.stamina - h.stamina) * u,
      guts: h.guts + (n.guts - h.guts) * u,
      lane: h.lane + (n.lane - h.lane) * u,
      finished: u < 1 ? h.finished : n.finished,
    };
  });
}

export function captionAt(replay, t) {
  let text = '等待開閘';
  for (const ev of replay.events) {
    if (ev.t > t) break;
    text = ev.text;
  }
  return text;
}

/** 根據螢幕方向向量（dx, dy）決定 5 角度像素精靈（0, 45, 90, 135, 180）及左右翻轉 */
export function horseFacing(dx, dy) {
  const deg = (Math.atan2(dx, -dy) * 180) / Math.PI;
  const steps = [-180, -135, -90, -45, 0, 45, 90, 135, 180];
  let best = 90;
  let bestDiff = 999;
  for (const s of steps) {
    const diff = Math.abs((((deg - s + 540) % 360) + 360) % 360 - 180);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = s;
    }
  }
  const abs = Math.abs(best);
  return { angle: abs === 180 ? 180 : abs, flip: best < 0 && abs !== 180 };
}
