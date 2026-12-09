/* 馬照跑 · 香港兩大馬場 2.5D 精緻像素場地與分層物件系統（跑馬地夜馬 1200m ／ 沙田日馬 1600m）
   配合 64×64 獨立精靈全面視覺升級：
   - Layer 0 (baked.canvas)：香港地標天際線（中銀／中環廣場／太平山 ／ 獅子山／城門河）、等距立體看台、雙色割草＋內欄磨損帶、外圍維修車道、跑馬地內場球場／沙田泥地內圈＋彭福公園湖泊拱橋、格子終點線
   - Layer 2 (props[])：每段帶鵝頸柱嘅 2.5D 內外欄杆、棒棒糖途程柱、攝影終點柱、動態掃描線 Diamond Vision 大屏幕、立體層次樹木／棕櫚／花壇、Happy Wednesday 燈串啤酒園帳篷＋場邊觀眾、格子結構射燈塔、沙田彩旗 —— 全數按真實 sortY 與馬匹統一排序！
   - Layer 3 (lights[] + standFlashes[])：夜馬柔和射燈光暈與終點直路觀眾閃光燈 */

import { LANE_COUNT, RUN_OFF_M } from './sim.js';

export function toIso(wx, wy) {
  return { x: wx - wy, y: (wx + wy) * 0.5 };
}

export const TRACK_THEMES = {
  'happy-valley': {
    id: 'happy-valley',
    name: '跑馬地夜馬',
    en: 'HAPPY VALLEY NIGHT',
    distanceM: 1200,
    surface: 'grass',
    classLabel: '快活谷 1200m 草地',
    straightLen: 640,
    bendRadius: 270,
    trackHalfW: 112,
    palette: {
      bg: '#070910',
      skyGradTop: '#05070E',
      skyGradBot: '#131A2D',
      outerGround: '#0D1813',
      serviceRoad: '#1F232C',
      serviceLine: 'rgba(242, 201, 76, 0.35)',
      infieldBase: '#112E1C',
      infieldStripe: '#163B24',
      turfA: '#174E2A',
      turfB: '#1F6337',
      turfWear: 'rgba(13, 44, 24, 0.42)',
      turfEdge: '#0C2B17',
      sandRing: '#3B3022',
      railTop: '#FAF8F2',
      railMid: '#24B865',
      railDark: '#125930',
      railPost: '#DAD7CE',
      railShadow: 'rgba(4, 14, 8, 0.58)',
      standWall: '#1B202E',
      standSide: '#111520',
      standGlass: '#293D5C',
      standGlassGlow: '#F2C94C',
      standRoof: '#2D3446',
      standRoofLit: '#434C63',
      standTrim: '#F2C94C',
      seatColors: ['#F2C94C', '#E64652', '#F5F2EA', '#24B865', '#4EA8DE', '#FF9F43'],
      finishA: '#F2C94C',
      finishB: '#14151A',
      treeDark: '#0C2916',
      treeMid: '#184F2C',
      treeLit: '#2C7E46',
      treeHi: '#42A45F',
      night: true,
    },
  },
  shatin: {
    id: 'shatin',
    name: '沙田日馬',
    en: 'SHA TIN DAY RACEDAY',
    distanceM: 1600,
    surface: 'grass',
    classLabel: '沙田 1600m 大賽草地',
    straightLen: 840,
    bendRadius: 310,
    trackHalfW: 120,
    palette: {
      bg: '#65B5E8',
      skyGradTop: '#4194D6',
      skyGradBot: '#A8DCFA',
      outerGround: '#4A8E45',
      serviceRoad: '#8E8B82',
      serviceLine: 'rgba(255, 255, 255, 0.5)',
      infieldBase: '#3FA457',
      infieldStripe: '#4BB764',
      turfA: '#279B4C',
      turfB: '#33B45C',
      turfWear: 'rgba(22, 108, 49, 0.34)',
      turfEdge: '#1A6E34',
      sandRing: '#D2A86E',
      sandStripe: '#C2965B',
      railTop: '#FFFFFF',
      railMid: '#DCE6DF',
      railDark: '#8DA396',
      railPost: '#ECEFEA',
      railShadow: 'rgba(18, 66, 32, 0.42)',
      standWall: '#EFECE4',
      standSide: '#CFCAC0',
      standGlass: '#5C9BC4',
      standGlassGlow: '#BCE4FF',
      standRoof: '#C62835',
      standRoofLit: '#E64652',
      standTrim: '#F2C94C',
      seatColors: ['#E64652', '#2F5DFF', '#F2C94C', '#FFFFFF', '#24B865', '#F77F00'],
      finishA: '#E64652',
      finishB: '#FFFFFF',
      treeDark: '#1A6330',
      treeMid: '#298B45',
      treeLit: '#4DBB62',
      treeHi: '#7EE089',
      night: false,
    },
  },
};

export function buildCourse(themeId = 'happy-valley') {
  const theme = TRACK_THEMES[themeId] || TRACK_THEMES['happy-valley'];
  const L = theme.straightLen;
  const R = theme.bendRadius;
  const halfL = L / 2;
  const perimeter = 2 * L + 2 * Math.PI * R;
  const pxPerM = perimeter / theme.distanceM;

  const seg0 = L;
  const seg1 = Math.PI * R;
  const seg2 = L;
  const seg3 = Math.PI * R;

  const finishS = seg0 + seg1 + seg2 * 0.84;
  const startS = ((finishS - theme.distanceM * pxPerM * 0.92) % perimeter + perimeter) % perimeter;
  const rawRaceArc = ((finishS - startS) % perimeter + perimeter) % perimeter;
  const racePxPerM = rawRaceArc / theme.distanceM;

  function pointAtArc(sRaw) {
    const s = ((sRaw % perimeter) + perimeter) % perimeter;
    let wx, wy, tx, ty;
    if (s < seg0) {
      const u = s / seg0;
      wx = halfL - u * L;
      wy = -R;
      tx = -1;
      ty = 0;
    } else if (s < seg0 + seg1) {
      const a = -Math.PI / 2 - ((s - seg0) / seg1) * Math.PI;
      wx = -halfL + Math.cos(a) * R;
      wy = Math.sin(a) * R;
      tx = Math.sin(a);
      ty = -Math.cos(a);
    } else if (s < seg0 + seg1 + seg2) {
      const u = (s - seg0 - seg1) / seg2;
      wx = -halfL + u * L;
      wy = R;
      tx = 1;
      ty = 0;
    } else {
      const a = Math.PI / 2 - ((s - seg0 - seg1 - seg2) / seg3) * Math.PI;
      wx = halfL + Math.cos(a) * R;
      wy = Math.sin(a) * R;
      tx = Math.sin(a);
      ty = -Math.cos(a);
    }
    const ox = -ty;
    const oy = tx;
    return { wx, wy, tx, ty, ox, oy };
  }

  function sampleAt(distanceM, lane) {
    const s = startS + distanceM * racePxPerM;
    const p = pointAtArc(s);
    const margin = 16;
    const usable = (theme.trackHalfW - margin) * 2;
    const lat = -theme.trackHalfW + margin + (lane / (LANE_COUNT - 1)) * usable;
    const wx = p.wx + p.ox * lat;
    const wy = p.wy + p.oy * lat;
    const iso = toIso(wx, wy);
    const isoDir = toIso(p.tx, p.ty);
    const len = Math.hypot(isoDir.x, isoDir.y) || 1;
    return {
      wx, wy, x: iso.x, y: iso.y,
      dx: isoDir.x / len, dy: isoDir.y / len,
      tx: p.tx, ty: p.ty, ox: p.ox, oy: p.oy,
    };
  }

  const cornerStartM = ((seg0 - startS + perimeter) % perimeter) / racePxPerM;
  const cornerEndM = cornerStartM + seg1 / racePxPerM;
  const sections = [];
  if (cornerStartM > 10 && cornerStartM < theme.distanceM) {
    sections.push({ kind: 'straight', startM: 0, endM: cornerStartM });
    sections.push({ kind: 'corner', startM: cornerStartM, endM: Math.min(cornerEndM, theme.distanceM) });
    if (cornerEndM < theme.distanceM) {
      sections.push({ kind: 'straight', startM: cornerEndM, endM: theme.distanceM + RUN_OFF_M });
    }
  } else {
    sections.push({ kind: 'straight', startM: 0, endM: theme.distanceM * 0.25 });
    sections.push({ kind: 'corner', startM: theme.distanceM * 0.25, endM: theme.distanceM * 0.62 });
    sections.push({ kind: 'straight', startM: theme.distanceM * 0.62, endM: theme.distanceM + RUN_OFF_M });
  }

  const course = {
    themeId: theme.id,
    theme,
    distanceM: theme.distanceM,
    surface: theme.surface,
    classLabel: theme.classLabel,
    sections,
    perimeter,
    startS,
    finishS,
    racePxPerM,
    pointAtArc,
    sampleAt,
  };

  const baked = bakeGroundAndBuildLayers(course);
  return { course, baked };
}

/** 建立 Layer 0 底圖＋Layer 2 Y 排序 2.5D 景物陣列＋Layer 3 夜馬射燈與觀眾閃光點 */
function bakeGroundAndBuildLayers(course) {
  const { theme, perimeter, pointAtArc, finishS } = course;
  const pal = theme.palette;
  const L = theme.straightLen;
  const R = theme.bendRadius;
  const HW = theme.trackHalfW;
  const halfL = L / 2;

  const padX = 580;
  const padY = 500;
  const corners = [
    toIso(-halfL - R - HW, -R - HW),
    toIso(halfL + R + HW, -R - HW),
    toIso(halfL + R + HW, R + HW),
    toIso(-halfL - R - HW, R + HW),
  ];
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const c of corners) {
    minX = Math.min(minX, c.x);
    maxX = Math.max(maxX, c.x);
    minY = Math.min(minY, c.y);
    maxY = Math.max(maxY, c.y);
  }
  const originX = Math.floor(minX - padX);
  const originY = Math.floor(minY - padY);
  const width = Math.ceil(maxX - minX + padX * 2);
  const height = Math.ceil(maxY - minY + padY * 2);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const sx = (iso) => Math.round(iso.x - originX);
  const sy = (iso) => Math.round(iso.y - originY);

  let seed = pal.night ? 104729 : 7717;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // ---------- LAYER 0: 天空與香港兩大馬場標誌性遠景 ----------
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, pal.skyGradTop);
  grad.addColorStop(0.40, pal.skyGradBot);
  grad.addColorStop(1, pal.outerGround);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  if (pal.night) {
    drawHappyValleySkyline(ctx, width, height, rnd);
  } else {
    drawShaTinLandscape(ctx, width, height, rnd);
  }

  // 外圍場地草坪＋觀眾席外圍巡邏／轉播車道
  const outerRim = sampleRing(pointAtArc, perimeter, HW + 145, 160);
  fillPoly(ctx, outerRim, originX, originY, pal.outerGround);

  const roadOuter = sampleRing(pointAtArc, perimeter, HW + 36, 160);
  const roadInner = sampleRing(pointAtArc, perimeter, HW + 9, 160);
  fillDonut(ctx, roadOuter, roadInner, originX, originY, pal.serviceRoad);

  // 車道虛線標記（增添真實馬場攝影車道細節）
  const roadMid = sampleRing(pointAtArc, perimeter, HW + 22, 120);
  ctx.strokeStyle = pal.serviceLine;
  ctx.lineWidth = 2;
  ctx.setLineDash([12, 14]);
  tracePoly(ctx, roadMid, originX, originY);
  ctx.closePath();
  ctx.stroke();
  ctx.setLineDash([]);

  // 草地賽道本體（深色草邊＋主草地＋交錯雙色割草紋＋內欄磨損帶）
  const trackOuter = sampleRing(pointAtArc, perimeter, HW + 9, 180);
  const trackInner = sampleRing(pointAtArc, perimeter, -HW - 9, 180);
  fillDonut(ctx, trackOuter, trackInner, originX, originY, pal.turfEdge);

  const turfOuter = sampleRing(pointAtArc, perimeter, HW, 180);
  const turfInner = sampleRing(pointAtArc, perimeter, -HW, 180);
  fillDonut(ctx, turfOuter, turfInner, originX, originY, pal.turfA);

  // 交錯割草條紋（更細密更有層次）
  const stripeCount = 88;
  for (let i = 0; i < stripeCount; i += 2) {
    const p0 = pointAtArc((i / stripeCount) * perimeter);
    const p1 = pointAtArc(((i + 1) / stripeCount) * perimeter);
    fillPoly(ctx, [
      toIso(p0.wx - p0.ox * HW, p0.wy - p0.oy * HW),
      toIso(p0.wx + p0.ox * HW, p0.wy + p0.oy * HW),
      toIso(p1.wx + p1.ox * HW, p1.wy + p1.oy * HW),
      toIso(p1.wx - p1.ox * HW, p1.wy - p1.oy * HW),
    ], originX, originY, pal.turfB);
  }

  // 內欄與外欄草皮深色修邊帶（真實賽道貼欄草色較深，增加立體感）
  const wearOuter = sampleRing(pointAtArc, perimeter, -HW + 22, 160);
  fillDonut(ctx, wearOuter, turfInner, originX, originY, pal.turfWear);

  // 精緻像素草粒紋理（深淺雙色小草簇）
  for (let i = 0; i < 1900; i++) {
    const s = rnd() * perimeter;
    const lat = (rnd() * 2 - 1) * (HW - 5);
    const p = pointAtArc(s);
    const pt = toIso(p.wx + p.ox * lat, p.wy + p.oy * lat);
    ctx.fillStyle = rnd() > 0.45
      ? (pal.night ? 'rgba(66, 214, 120, 0.14)' : 'rgba(255, 255, 255, 0.16)')
      : (pal.night ? 'rgba(6, 24, 12, 0.28)' : 'rgba(18, 76, 36, 0.16)');
    ctx.fillRect(sx(pt), sy(pt), rnd() > 0.5 ? 4 : 2, 2);
  }

  // 賽道每 100m 地面淡白刻線（貼地參考線，強化速度感）
  ctx.strokeStyle = pal.night ? 'rgba(245, 242, 234, 0.12)' : 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 2;
  for (let distLeft = 100; distLeft < course.distanceM; distLeft += 100) {
    const s = finishS - distLeft * course.racePxPerM;
    const p = pointAtArc(s);
    const a = toIso(p.wx - p.ox * (HW - 4), p.wy - p.oy * (HW - 4));
    const b = toIso(p.wx - p.ox * (HW - 24), p.wy - p.oy * (HW - 24));
    ctx.beginPath();
    ctx.moveTo(sx(a), sy(a));
    ctx.lineTo(sx(b), sy(b));
    ctx.stroke();
  }

  // 內場草地＋割草紋
  const infieldPoly = sampleRing(pointAtArc, perimeter, -HW - 9, 140);
  fillPoly(ctx, infieldPoly, originX, originY, pal.infieldBase);

  ctx.save();
  tracePoly(ctx, infieldPoly, originX, originY);
  ctx.clip();
  ctx.fillStyle = pal.infieldStripe;
  for (let y = -1200; y < 1400; y += 28) ctx.fillRect(0, height / 2 + y, width, 12);
  ctx.restore();

  if (pal.night) {
    // 跑馬地標誌：場內足球場／欖球場白線、禁區與雙球門線
    drawHappyValleyInfieldPitches(ctx, halfL, R, originX, originY);
  } else {
    // 沙田標誌：內圈全天候泥地跑道（帶細緻耙沙紋與雙邊白線）＋彭福公園人工湖、拱橋與涼亭
    const sandOut = sampleRing(pointAtArc, perimeter, -HW - 22, 140);
    const sandIn = sampleRing(pointAtArc, perimeter, -HW - 64, 140);
    fillDonut(ctx, sandOut, sandIn, originX, originY, pal.sandRing);
    // 耙沙紋理
    const sandMid1 = sampleRing(pointAtArc, perimeter, -HW - 34, 140);
    const sandMid2 = sampleRing(pointAtArc, perimeter, -HW - 50, 140);
    ctx.strokeStyle = pal.sandStripe;
    ctx.lineWidth = 3;
    tracePoly(ctx, sandMid1, originX, originY); ctx.closePath(); ctx.stroke();
    tracePoly(ctx, sandMid2, originX, originY); ctx.closePath(); ctx.stroke();
    // 沙粒像素點
    ctx.fillStyle = 'rgba(255, 244, 214, 0.35)';
    for (let i = 0; i < 420; i++) {
      const p = pointAtArc(rnd() * perimeter);
      const lat = -HW - 24 - rnd() * 38;
      const pt = toIso(p.wx + p.ox * lat, p.wy + p.oy * lat);
      ctx.fillRect(sx(pt), sy(pt), 2, 2);
    }
    drawPenfoldLake(ctx, halfL, originX, originY);
  }

  // 跑道表面格子終點線（貼地畫喺 Layer 0，確保馬匹踏喺終點線上面！）
  const fp = pointAtArc(finishS);
  const fIn = toIso(fp.wx - fp.ox * HW, fp.wy - fp.oy * HW);
  const fOut = toIso(fp.wx + fp.ox * HW, fp.wy + fp.oy * HW);
  drawPaintedFinishLine(ctx, sx(fIn), sy(fIn), sx(fOut), sy(fOut), pal);

  // 遠側 2.5D 等距主看台（對齊賽道北側角度，帶懸臂大屋頂、發光玻璃包廂與滿滿觀眾！）
  const standFlashes = drawIsoGrandstands(ctx, halfL, R, HW, originX, originY, pal, rnd);

  // ---------- LAYER 2: 統一 Y 深度排序嘅 2.5D 立體物件 ----------
  const props = [];
  const lights = [];

  // 1. 內欄與外欄拆成獨立 2.5D 區段（鵝頸支柱＋三層立體欄杆，馬匹自動走喺遠欄前、近欄後！）
  const railSteps = 136;
  for (const offset of [-HW - 2, HW + 2]) {
    const ring = sampleRing(pointAtArc, perimeter, offset, railSteps);
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i];
      const b = ring[(i + 1) % ring.length];
      props.push({
        kind: 'railSeg',
        sortY: (a.y + b.y) * 0.5,
        ax: a.x, ay: a.y, bx: b.x, by: b.y,
        withPost: i % 2 === 0,
        isInner: offset < 0,
      });
    }
  }

  // 2. 途程柱（1000m / 800m / 600m / 400m / 200m / 100m 經典棒棒糖柱）
  for (const distLeft of [1000, 800, 600, 400, 200, 100]) {
    if (distLeft >= course.distanceM) continue;
    const s = finishS - distLeft * course.racePxPerM;
    const p = pointAtArc(s);
    const pt = toIso(p.wx - p.ox * (HW + 15), p.wy - p.oy * (HW + 15));
    props.push({
      kind: 'pole',
      sortY: pt.y,
      x: pt.x,
      y: pt.y,
      label: `${distLeft}m`,
      major: distLeft % 400 === 0 || distLeft === 200,
    });
  }

  // 3. 內側與外側攝影終點柱（帶香港賽馬會紅白／金黑圓盤與終點相機鏡頭）
  props.push({ kind: 'finishPost', sortY: fIn.y, x: fIn.x, y: fIn.y, withBoard: true });
  props.push({ kind: 'finishPost', sortY: fOut.y, x: fOut.x, y: fOut.y, withBoard: false });

  // 4. 場內標誌性巨型 Diamond Vision LED 大屏幕
  const screenPt = toIso(-halfL * 0.25, -R * 0.22);
  props.push({ kind: 'ledScreen', sortY: screenPt.y, x: screenPt.x, y: screenPt.y });

  // 5. 場內 2.5D 立體樹木、熱帶棕櫚、修剪花壇
  const innerR = R - HW - 36;
  if (innerR > 26) {
    for (let i = -3; i <= 3; i++) {
      const wx = i * (halfL * 0.27);
      for (const wy of [-innerR * 0.72, innerR * 0.72]) {
        if (!pal.night && wx > 0 && Math.abs(wy) < 80) continue;
        if (Math.abs(wx + halfL * 0.25) < 96 && wy < 0) continue;
        const pt = toIso(wx + (rnd() - 0.5) * 22, wy + (rnd() - 0.5) * 14);
        const kind = pal.night
          ? (Math.abs(i) % 2 === 0 ? 'tree' : 'flower')
          : (i % 2 === 0 ? 'palm' : 'flower');
        props.push({ kind, sortY: pt.y, x: pt.x, y: pt.y });
      }
    }
  }

  // 6. 場邊外圍歡呼觀眾群（沿終點直路外側車道旁排列）
  for (let i = -4; i <= 4; i++) {
    const cwx = i * (halfL * 0.20);
    const cwy = R + HW + 46;
    const pt = toIso(cwx, cwy);
    props.push({ kind: 'crowdCluster', sortY: pt.y, x: pt.x, y: pt.y, seed: i + 10 });
  }

  // 7. 跑馬地限定：Happy Wednesday 啤酒園彩頂帳篷＋四座巨型格子結構射燈塔
  if (pal.night) {
    const tentColors = ['#E64652', '#F2C94C', '#24B865', '#3B6CFF'];
    for (let i = 0; i < 4; i++) {
      const twx = -halfL * 0.48 + i * 82;
      const twy = R + HW + 66;
      const pt = toIso(twx, twy);
      props.push({ kind: 'tent', sortY: pt.y, x: pt.x, y: pt.y, color: tentColors[i], idx: i });
    }
    const towerCoords = [
      toIso(-halfL * 0.68, -(R + HW + 34)),
      toIso(halfL * 0.68, -(R + HW + 34)),
      toIso(-halfL * 0.54, R + HW + 42),
      toIso(halfL * 0.54, R + HW + 42),
    ];
    for (const pt of towerCoords) {
      props.push({ kind: 'floodTower', sortY: pt.y, x: pt.x, y: pt.y });
      lights.push({ x: pt.x, y: pt.y - 104 });
    }
  } else {
    // 沙田限定：外圍大賽日彩旗柱＋草坪棕櫚樹
    for (let i = -3; i <= 3; i++) {
      const pt = toIso(i * (halfL * 0.28), R + HW + 56);
      props.push({ kind: 'flagPole', sortY: pt.y, x: pt.x, y: pt.y, idx: i + 3 });
    }
  }

  return { canvas, originX, originY, width, height, props, lights, standFlashes };
}

/** 繪製單件 2.5D Y 排序物件（喺 engine.js 內與馬匹、閘箱統一排序後繪製！） */
export function drawProp(ctx, p, pal, now) {
  switch (p.kind) {
    case 'railSeg': {
      // 1. 地面斜影
      ctx.strokeStyle = pal.railShadow;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(p.ax, p.ay + 2.5);
      ctx.lineTo(p.bx, p.by + 2.5);
      ctx.stroke();
      // 2. 鵝頸白色支柱（帶暗面）
      if (p.withPost) {
        const px = Math.round(p.ax), py = Math.round(p.ay);
        ctx.fillStyle = '#121318';
        ctx.fillRect(px - 2, py - 14, 5, 15);
        ctx.fillStyle = pal.railPost;
        ctx.fillRect(px - 1, py - 13, 3, 13);
      }
      // 3. 三層立體欄杆（底暗線 → 綠/淺灰中層 → 亮白頂條）
      ctx.strokeStyle = pal.railDark;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(p.ax, p.ay - 7.5);
      ctx.lineTo(p.bx, p.by - 7.5);
      ctx.stroke();

      ctx.strokeStyle = p.isInner ? pal.railMid : pal.railPost;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(p.ax, p.ay - 8.5);
      ctx.lineTo(p.bx, p.by - 8.5);
      ctx.stroke();

      ctx.strokeStyle = pal.railTop;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(p.ax, p.ay - 10.5);
      ctx.lineTo(p.bx, p.by - 10.5);
      ctx.stroke();
      return;
    }
    case 'pole': {
      const x = Math.round(p.x), y = Math.round(p.y);
      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.fillRect(x - 5, y - 2, 13, 5);
      // 紅白／綠白條紋途程柱
      ctx.fillStyle = '#121318';
      ctx.fillRect(x - 3, y - 38, 6, 38);
      ctx.fillStyle = '#F5F2EA';
      ctx.fillRect(x - 2, y - 37, 4, 36);
      ctx.fillStyle = pal.night ? '#24B865' : '#E64652';
      for (let sy = y - 33; sy < y - 6; sy += 8) ctx.fillRect(x - 2, sy, 4, 3);
      // 頂部棒棒糖牌
      const bw = p.major ? 40 : 34;
      const bh = p.major ? 17 : 14;
      ctx.fillStyle = '#121318';
      ctx.fillRect(x - bw / 2 - 1, y - 38 - bh, bw + 2, bh + 2);
      ctx.fillStyle = p.major ? (pal.night ? '#F2C94C' : '#E64652') : '#F5F2EA';
      ctx.fillRect(x - bw / 2, y - 37 - bh, bw, bh);
      ctx.fillStyle = p.major ? (pal.night ? '#121318' : '#FFFFFF') : '#121318';
      ctx.font = `bold ${p.major ? 10 : 9}px "Space Grotesk", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(p.label, x, y - 37 - bh + (p.major ? 12 : 10));
      return;
    }
    case 'finishPost': {
      const x = Math.round(p.x), y = Math.round(p.y);
      ctx.fillStyle = 'rgba(0,0,0,0.44)';
      ctx.fillRect(x - 8, y - 2, 20, 6);
      // 終點立柱（紅白／金黑賽馬會標誌條紋）
      ctx.fillStyle = '#111218';
      ctx.fillRect(x - 4, y - 64, 8, 64);
      ctx.fillStyle = '#F7F4EC';
      ctx.fillRect(x - 3, y - 63, 6, 62);
      ctx.fillStyle = pal.night ? '#F2C94C' : '#E64652';
      for (let sy = y - 58; sy < y - 10; sy += 10) ctx.fillRect(x - 3, sy, 6, 4);
      // 經典圓形終點標靶＋攝影鏡頭
      ctx.fillStyle = '#111218';
      ctx.beginPath(); ctx.arc(x, y - 66, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.night ? '#F2C94C' : '#E64652';
      ctx.beginPath(); ctx.arc(x, y - 66, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(x, y - 66, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#111218';
      ctx.fillRect(x - 2, y - 68, 4, 4);
      if (p.withBoard) {
        ctx.fillStyle = '#111218';
        ctx.fillRect(x - 38, y - 100, 76, 22);
        ctx.fillStyle = pal.night ? '#161B26' : '#C62835';
        ctx.fillRect(x - 36, y - 98, 72, 18);
        ctx.strokeStyle = '#F2C94C';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x - 36, y - 98, 72, 18);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 10px "Space Grotesk", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(window.MJP_I18N?.t('FINISH · 終點') || 'FINISH · 終點', x, y - 85, 64);
      }
      return;
    }
    case 'ledScreen': {
      const x = Math.round(p.x), y = Math.round(p.y);
      ctx.fillStyle = 'rgba(0,0,0,0.44)';
      ctx.fillRect(x - 62, y - 3, 124, 9);
      // 雙柱鋼架底座
      ctx.fillStyle = '#252934';
      ctx.fillRect(x - 42, y - 28, 8, 28);
      ctx.fillRect(x + 34, y - 28, 8, 28);
      ctx.fillStyle = '#4B5266';
      ctx.fillRect(x - 40, y - 28, 3, 28);
      ctx.fillRect(x + 36, y - 28, 3, 28);
      // 巨型 Diamond Vision 2.5D 外殼（含厚邊陰影）
      ctx.fillStyle = '#0D0F16';
      ctx.fillRect(x - 66, y - 86, 132, 60);
      ctx.fillStyle = '#232836';
      ctx.fillRect(x - 64, y - 84, 128, 56);
      // 頂部賽馬會金邊眉樑
      ctx.fillStyle = '#F2C94C';
      ctx.fillRect(x - 64, y - 84, 128, 4);
      // 動態發光屏幕與掃描線
      ctx.fillStyle = pal.night ? '#0E2238' : '#163A66';
      ctx.fillRect(x - 58, y - 76, 116, 42);
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      for (let sy = y - 74; sy < y - 36; sy += 4) ctx.fillRect(x - 58, sy, 116, 1);

      const pulse = Math.floor(now / 450) % 2 === 0;
      ctx.fillStyle = pulse ? '#F2C94C' : '#32D273';
      ctx.font = 'bold 11px "Space Grotesk", monospace';
      ctx.textAlign = 'center';
      const screenTitle = pal.night ? 'HAPPY VALLEY LIVE' : 'SHA TIN RACEDAY';
      ctx.fillText(window.MJP_I18N?.t(screenTitle) || screenTitle, x, y - 59, 108);

      // 8 色馬號跳動條
      const colors = ['#E63946', '#2F5DFF', '#22B45A', '#FFD23F', '#F3F0E6', '#9B5DE5', '#F77F00', '#00B4D8'];
      const shift = Math.floor(now / 260) % 8;
      for (let i = 0; i < 8; i++) {
        const bx = x - 50 + i * 13;
        ctx.fillStyle = colors[(i + shift) % 8];
        ctx.fillRect(bx, y - 50, 9, 10);
        ctx.fillStyle = '#111216';
        ctx.font = 'bold 8px monospace';
        ctx.fillText(String(i + 1), bx + 4.5, y - 42);
      }
      return;
    }
    case 'tree': {
      // 多層像素樹冠（帶圓潤輪廓與四階明暗）
      const x = Math.round(p.x), y = Math.round(p.y);
      ctx.fillStyle = 'rgba(0,0,0,0.36)';
      ctx.beginPath(); ctx.ellipse(x + 2, y + 1, 18, 6, 0, 0, Math.PI * 2); ctx.fill();
      // 樹幹與樹皮高光
      ctx.fillStyle = '#2B1D13';
      ctx.fillRect(x - 4, y - 22, 8, 22);
      ctx.fillStyle = '#593D28';
      ctx.fillRect(x - 3, y - 22, 3, 20);
      // 4 階立體像素葉叢
      const blobs = [
        [x - 10, y - 28, 12, pal.treeDark],
        [x + 10, y - 28, 12, pal.treeDark],
        [x, y - 34, 15, pal.treeDark],
        [x - 8, y - 31, 10, pal.treeMid],
        [x + 8, y - 31, 10, pal.treeMid],
        [x, y - 38, 13, pal.treeMid],
        [x - 4, y - 40, 9, pal.treeLit],
        [x + 4, y - 37, 7, pal.treeLit],
        [x - 5, y - 43, 5, pal.treeHi],
      ];
      for (const [bx, by, r, col] of blobs) {
        ctx.fillStyle = col;
        ctx.fillRect(Math.round(bx - r), Math.round(by - r * 0.72), Math.round(r * 2), Math.round(r * 1.44));
      }
      return;
    }
    case 'palm': {
      const x = Math.round(p.x), y = Math.round(p.y);
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath(); ctx.ellipse(x + 2, y + 1, 16, 5, 0, 0, Math.PI * 2); ctx.fill();
      // 微彎棕櫚樹幹（帶節紋）
      for (let i = 0; i < 8; i++) {
        const tx = x + Math.round(Math.sin(i * 0.35) * 2);
        const ty = y - 6 - i * 6;
        ctx.fillStyle = i % 2 === 0 ? '#6E4E30' : '#8A6440';
        ctx.fillRect(tx - 3, ty, 6, 6);
        ctx.fillStyle = '#A87E56';
        ctx.fillRect(tx - 2, ty, 2, 5);
      }
      // 放射狀像素棕櫚葉
      const topY = y - 54;
      const sway = Math.round(Math.sin(now / 600 + x) * 1.5);
      const fronds = [
        [-24, 6], [-18, -6], [-8, -12], [8, -12], [18, -6], [24, 6], [-14, 10], [14, 10],
      ];
      for (const [dx, dy] of fronds) {
        ctx.strokeStyle = pal.treeDark;
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(x, topY); ctx.lineTo(x + dx + sway, topY + dy + 4); ctx.stroke();
        ctx.strokeStyle = dy < 0 ? pal.treeHi : pal.treeLit;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x, topY - 1); ctx.lineTo(x + dx + sway, topY + dy + 2); ctx.stroke();
      }
      return;
    }
    case 'flower': {
      const x = Math.round(p.x), y = Math.round(p.y);
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fillRect(x - 20, y - 3, 40, 7);
      // 石砌花槽邊＋綠叢＋盛放紅金花朵
      ctx.fillStyle = pal.night ? '#3B404D' : '#DCD7CC';
      ctx.fillRect(x - 20, y - 9, 40, 10);
      ctx.fillStyle = pal.treeDark;
      ctx.fillRect(x - 18, y - 13, 36, 8);
      ctx.fillStyle = pal.treeLit;
      ctx.fillRect(x - 16, y - 15, 32, 6);
      const cols = ['#F2C94C', '#E64652', '#FFFFFF', '#FF9F43', '#F2C94C', '#E64652'];
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = cols[i];
        ctx.fillRect(x - 14 + i * 5, y - 14 + (i % 2) * 3, 3, 3);
      }
      return;
    }
    case 'crowdCluster': {
      // 場邊歡呼像素觀眾（隨節奏輕輕揮手跳動！）
      const x = Math.round(p.x), y = Math.round(p.y);
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.fillRect(x - 22, y - 2, 44, 6);
      const shirts = pal.seatColors;
      for (let i = 0; i < 6; i++) {
        const px = x - 18 + i * 7;
        const hop = Math.floor((now / 280 + p.seed + i * 1.7)) % 3 === 0 ? -2 : 0;
        const py = y + hop;
        ctx.fillStyle = '#14151B';
        ctx.fillRect(px - 2, py - 11, 5, 11);
        ctx.fillStyle = shirts[(p.seed + i) % shirts.length];
        ctx.fillRect(px - 2, py - 8, 5, 5);
        ctx.fillStyle = '#F0C5A2';
        ctx.fillRect(px - 1, py - 12, 3, 3);
      }
      return;
    }
    case 'tent': {
      // 快活谷 Happy Wednesday 啤酒園彩頂帳篷＋閃爍暖光串燈
      const x = Math.round(p.x), y = Math.round(p.y);
      ctx.fillStyle = 'rgba(0,0,0,0.44)';
      ctx.fillRect(x - 28, y - 2, 56, 9);
      // 支架與內部暖光酒吧檯
      ctx.fillStyle = '#DCD8CE';
      ctx.fillRect(x - 23, y - 26, 3, 26);
      ctx.fillRect(x + 20, y - 26, 3, 26);
      ctx.fillStyle = 'rgba(255, 218, 120, 0.30)';
      ctx.fillRect(x - 20, y - 24, 40, 22);
      ctx.fillStyle = '#4B3220';
      ctx.fillRect(x - 16, y - 10, 32, 8); // 啤酒吧檯
      // 紅白／金白條紋尖頂
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(x - 28, y - 23);
      ctx.lineTo(x, y - 44);
      ctx.lineTo(x + 28, y - 23);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath();
      ctx.moveTo(x - 10, y - 23);
      ctx.lineTo(x, y - 44);
      ctx.lineTo(x + 10, y - 23);
      ctx.closePath();
      ctx.fill();
      // 簷邊暖色燈串
      ctx.fillStyle = '#F5F2EA';
      ctx.fillRect(x - 28, y - 24, 56, 3);
      const twinkle = Math.floor(now / 350 + p.idx) % 2;
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = (i + twinkle) % 2 === 0 ? '#FFF3B0' : '#F2C94C';
        ctx.fillRect(x - 24 + i * 9, y - 21, 3, 3);
      }
      return;
    }
    case 'floodTower': {
      // 跑馬地標誌性鋼構格子大燈塔
      const x = Math.round(p.x), y = Math.round(p.y);
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(x - 10, y - 3, 22, 6);
      ctx.fillStyle = '#232836';
      ctx.fillRect(x - 5, y - 104, 10, 104);
      ctx.fillStyle = '#4C546B';
      ctx.fillRect(x - 4, y - 104, 3, 104);
      // 鋼架交叉桁條
      ctx.fillStyle = '#141720';
      for (let ty = y - 96; ty < y - 8; ty += 12) ctx.fillRect(x - 4, ty, 8, 2);
      // 頂部雙層巨型射燈陣列
      ctx.fillStyle = '#141722';
      ctx.fillRect(x - 28, y - 122, 56, 22);
      ctx.strokeStyle = '#4C546B';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x - 28, y - 122, 56, 22);
      ctx.fillStyle = '#FFF9DC';
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 6; col++) {
          ctx.fillRect(x - 24 + col * 8.5, y - 118 + row * 8, 6, 5);
        }
      }
      return;
    }
    case 'flagPole': {
      const x = Math.round(p.x), y = Math.round(p.y);
      const wave = Math.round(Math.sin(now / 220 + p.idx) * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fillRect(x - 4, y - 2, 10, 4);
      ctx.fillStyle = '#ECE8DF';
      ctx.fillRect(x - 1, y - 50, 3, 50);
      ctx.fillStyle = '#F2C94C';
      ctx.fillRect(x - 2, y - 53, 5, 4);
      // 飄揚雙色三角彩旗
      ctx.fillStyle = p.idx % 2 === 0 ? '#E64652' : '#2F5DFF';
      ctx.beginPath();
      ctx.moveTo(x + 2, y - 48);
      ctx.lineTo(x + 22, y - 43 + wave);
      ctx.lineTo(x + 2, y - 36);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#F2C94C';
      ctx.fillRect(x + 2, y - 44, 12, 3);
      return;
    }
  }
}

// ---------- Layer 0 輔助繪製：香港兩大馬場標誌性遠景與等距立體看台 ----------

function drawHappyValleySkyline(ctx, width, height, rnd) {
  // 夜空微星
  for (let i = 0; i < 65; i++) {
    ctx.fillStyle = rnd() > 0.7 ? 'rgba(242, 201, 76, 0.45)' : 'rgba(220, 235, 255, 0.38)';
    ctx.fillRect(Math.floor(rnd() * width), Math.floor(rnd() * height * 0.22), 2, 2);
  }

  // 遠方太平山雙層夜色山脊
  ctx.fillStyle = '#0C111E';
  ctx.beginPath();
  ctx.moveTo(0, height * 0.36);
  for (let x = 0; x <= width; x += 120) {
    ctx.lineTo(x, height * 0.20 - Math.sin(x * 0.0028) * 52 - Math.cos(x * 0.007) * 16);
  }
  ctx.lineTo(width, height * 0.44);
  ctx.lineTo(0, height * 0.44);
  ctx.closePath();
  ctx.fill();

  // 跑馬地／灣仔／銅鑼灣標誌性摩天樓群
  const count = 38;
  for (let i = 0; i < count; i++) {
    const bx = Math.floor((i / count) * width + (rnd() - 0.5) * 24);
    const bw = 38 + Math.floor(rnd() * 52);
    const bh = 140 + Math.floor(rnd() * 260);
    const by = Math.floor(height * 0.31 - bh + rnd() * 75);

    ctx.fillStyle = i % 2 === 0 ? '#141928' : '#1B2235';
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = '#0D111C';
    ctx.fillRect(bx + bw - 11, by, 11, bh);

    // 香港四大標誌摩天樓細節
    if (i === 10) {
      // 中銀大廈幾何斜紋光條
      ctx.strokeStyle = 'rgba(130, 220, 255, 0.58)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bx + 2, by + 18); ctx.lineTo(bx + bw - 12, by + 95);
      ctx.moveTo(bx + bw - 12, by + 18); ctx.lineTo(bx + 2, by + 95);
      ctx.moveTo(bx + 2, by + 95); ctx.lineTo(bx + bw - 12, by + 165);
      ctx.stroke();
    } else if (i === 17) {
      // 中環廣場金色尖塔
      ctx.fillStyle = '#F2C94C';
      ctx.fillRect(bx + bw / 2 - 2, by - 44, 4, 44);
      ctx.beginPath();
      ctx.moveTo(bx + 4, by); ctx.lineTo(bx + bw / 2, by - 22); ctx.lineTo(bx + bw - 12, by);
      ctx.closePath();
      ctx.fillStyle = 'rgba(242, 201, 76, 0.45)';
      ctx.fill();
    } else if (i === 24) {
      // 銅鑼灣翡翠綠霓虹冠
      ctx.fillStyle = '#24B865';
      ctx.fillRect(bx + 2, by + 2, bw - 14, 7);
    } else if (i === 30) {
      // 灣仔紅光天台標誌
      ctx.fillStyle = '#E64652';
      ctx.fillRect(bx + 6, by - 12, bw - 20, 6);
    }

    // 細密亮燈像素窗（暖金＋冷藍交織）
    for (let wy = by + 14; wy < by + bh - 14; wy += 11) {
      for (let wx = bx + 6; wx < bx + bw - 14; wx += 9) {
        if (rnd() > 0.58) {
          ctx.fillStyle = rnd() > 0.84 ? '#F2C94C' : (rnd() > 0.48 ? '#877B5B' : '#4E7299');
          ctx.fillRect(wx, wy, 5, 5);
        }
      }
    }
  }
}

function drawShaTinLandscape(ctx, width, height, rnd) {
  // 遠方獅子山／馬鞍山雙層翠綠山巒
  ctx.fillStyle = '#53909A';
  ctx.beginPath();
  ctx.moveTo(0, height * 0.36);
  for (let x = 0; x <= width; x += 110) {
    ctx.lineTo(x, height * 0.18 - Math.sin(x * 0.0036) * 62 - Math.cos(x * 0.009) * 18);
  }
  ctx.lineTo(width, height * 0.44);
  ctx.lineTo(0, height * 0.44);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#397D63';
  ctx.beginPath();
  ctx.moveTo(0, height * 0.38);
  for (let x = 0; x <= width; x += 90) {
    ctx.lineTo(x, height * 0.25 - Math.sin(x * 0.0048 + 1.1) * 40);
  }
  ctx.lineTo(width, height * 0.44);
  ctx.lineTo(0, height * 0.44);
  ctx.closePath();
  ctx.fill();

  // 沙田城門河藍水帶＋波光倒影＋對岸屋苑群
  ctx.fillStyle = '#3A94D6';
  ctx.fillRect(0, height * 0.335, width, 46);
  ctx.fillStyle = 'rgba(255,255,255,0.34)';
  for (let i = 0; i < 55; i++) ctx.fillRect(rnd() * width, height * 0.34 + rnd() * 34, 24 + rnd() * 20, 3);

  for (let i = 0; i < 24; i++) {
    const bx = Math.floor((i / 24) * width + rnd() * 18);
    const bw = 26 + Math.floor(rnd() * 22);
    const bh = 48 + Math.floor(rnd() * 62);
    ctx.fillStyle = i % 2 === 0 ? '#EFEBE2' : '#DCD7CA';
    ctx.fillRect(bx, height * 0.335 - bh, bw, bh);
    ctx.fillStyle = '#B8B2A4';
    ctx.fillRect(bx + bw - 6, height * 0.335 - bh, 6, bh);
    ctx.fillStyle = '#6A94B5';
    for (let wy = height * 0.335 - bh + 8; wy < height * 0.335 - 6; wy += 9) {
      for (let wx = bx + 4; wx < bx + bw - 9; wx += 7) ctx.fillRect(wx, wy, 4, 4);
    }
  }

  // 晴朗像素積雲
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  for (let i = 0; i < 16; i++) {
    const cx = Math.floor(rnd() * width);
    const cy = Math.floor(20 + rnd() * (height * 0.14));
    ctx.fillRect(cx, cy, 86, 16);
    ctx.fillRect(cx + 14, cy - 10, 56, 10);
    ctx.fillRect(cx + 26, cy - 16, 28, 6);
  }
}

function drawHappyValleyInfieldPitches(ctx, halfL, R, ox, oy) {
  const sx = (iso) => Math.round(iso.x - ox);
  const sy = (iso) => Math.round(iso.y - oy);
  const pA = toIso(-halfL * 0.56, -R * 0.28);
  const pB = toIso(halfL * 0.56, -R * 0.28);
  const pC = toIso(halfL * 0.56, R * 0.28);
  const pD = toIso(-halfL * 0.56, R * 0.28);
  ctx.strokeStyle = 'rgba(245, 242, 234, 0.24)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(sx(pA), sy(pA)); ctx.lineTo(sx(pB), sy(pB));
  ctx.lineTo(sx(pC), sy(pC)); ctx.lineTo(sx(pD), sy(pD));
  ctx.closePath();
  ctx.stroke();
  // 中線、中圈與左右禁區
  const m1 = toIso(0, -R * 0.28), m2 = toIso(0, R * 0.28), ctr = toIso(0, 0);
  ctx.beginPath(); ctx.moveTo(sx(m1), sy(m1)); ctx.lineTo(sx(m2), sy(m2)); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(sx(ctr), sy(ctr), 40, 20, 0, 0, Math.PI * 2); ctx.stroke();

  for (const sign of [-1, 1]) {
    const x0 = sign * halfL * 0.56;
    const x1 = sign * halfL * 0.42;
    const q1 = toIso(x0, -R * 0.14), q2 = toIso(x1, -R * 0.14);
    const q3 = toIso(x1, R * 0.14), q4 = toIso(x0, R * 0.14);
    ctx.beginPath();
    ctx.moveTo(sx(q1), sy(q1)); ctx.lineTo(sx(q2), sy(q2));
    ctx.lineTo(sx(q3), sy(q3)); ctx.lineTo(sx(q4), sy(q4));
    ctx.stroke();
  }
}

function drawPenfoldLake(ctx, halfL, ox, oy) {
  const lake = toIso(halfL * 0.26, 0);
  const lx = Math.round(lake.x - ox), ly = Math.round(lake.y - oy);
  // 湖泊本體＋淺水岸邊＋波光
  ctx.fillStyle = '#2B7DC0';
  ctx.beginPath(); ctx.ellipse(lx, ly, 126, 52, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3EA0E4';
  ctx.beginPath(); ctx.ellipse(lx, ly - 2, 114, 44, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#B4E4FF';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.42)';
  ctx.fillRect(lx - 64, ly - 10, 28, 3);
  ctx.fillRect(lx - 32, ly + 12, 34, 3);
  ctx.fillRect(lx + 42, ly - 6, 24, 3);

  // 湖中小島＋紅色中式涼亭＋木拱橋
  ctx.fillStyle = '#42A659';
  ctx.beginPath(); ctx.ellipse(lx + 18, ly + 4, 28, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8C5E36';
  ctx.fillRect(lx - 18, ly + 2, 24, 5); // 小橋
  ctx.fillStyle = '#ECE8DF';
  ctx.fillRect(lx + 10, ly - 5, 16, 8);
  ctx.fillStyle = '#C62835';
  ctx.beginPath();
  ctx.moveTo(lx + 4, ly - 4); ctx.lineTo(lx + 18, ly - 18); ctx.lineTo(lx + 32, ly - 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#F2C94C';
  ctx.fillRect(lx + 16, ly - 20, 4, 3);
}

/** 繪製對齊賽道 2.5D 等距斜度嘅多層立體大看台（回傳閃光燈世界座標供終點直路使用） */
function drawIsoGrandstands(ctx, halfL, R, HW, ox, oy, pal, rnd) {
  const flashes = [];
  const count = 5;
  const wy = -(R + HW + 74);

  for (let i = 0; i < count; i++) {
    const u0 = -0.84 + (i / count) * 1.68;
    const u1 = u0 + 1.56 / count;
    const pL = toIso(u0 * halfL, wy);
    const pR = toIso(u1 * halfL, wy);
    const x1 = Math.round(pL.x - ox), y1 = Math.round(pL.y - oy);
    const x2 = Math.round(pR.x - ox), y2 = Math.round(pR.y - oy);
    const H = 96;

    // 1. 地面斜影
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath();
    ctx.moveTo(x1, y1 + 4); ctx.lineTo(x2, y2 + 4);
    ctx.lineTo(x2 + 16, y2 + 16); ctx.lineTo(x1 + 16, y1 + 16);
    ctx.closePath();
    ctx.fill();

    // 2. 等距立體主牆面（順著賽道斜向延伸！）
    ctx.fillStyle = pal.standWall;
    ctx.beginPath();
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.lineTo(x2, y2 - H); ctx.lineTo(x1, y1 - H);
    ctx.closePath();
    ctx.fill();

    // 右側厚牆陰影面
    ctx.fillStyle = pal.standSide;
    ctx.beginPath();
    ctx.moveTo(x2, y2); ctx.lineTo(x2 + 14, y2 - 7);
    ctx.lineTo(x2 + 14, y2 - H - 7); ctx.lineTo(x2, y2 - H);
    ctx.closePath();
    ctx.fill();

    // 3. 上層發光玻璃 VIP 包廂帶
    ctx.fillStyle = pal.standGlass;
    ctx.beginPath();
    ctx.moveTo(x1 + 6, y1 - H + 34); ctx.lineTo(x2 - 6, y2 - H + 34);
    ctx.lineTo(x2 - 6, y2 - H + 12); ctx.lineTo(x1 + 6, y1 - H + 12);
    ctx.closePath();
    ctx.fill();

    // 包廂暖燈與隔窗豎條
    for (let k = 1; k < 8; k++) {
      const t = k / 8;
      const gx = Math.round(x1 + (x2 - x1) * t);
      const gy = Math.round(y1 + (y2 - y1) * t) - H + 12;
      if (rnd() > 0.35) {
        ctx.fillStyle = pal.standGlassGlow;
        ctx.globalAlpha = pal.night ? 0.32 : 0.45;
        ctx.fillRect(gx - 8, gy + 3, 10, 14);
        ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = pal.standSide;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + 22); ctx.stroke();
    }

    // 4. 四排階梯觀眾席＋五彩觀眾
    for (let row = 0; row < 4; row++) {
      const dy = 12 + row * 12;
      ctx.strokeStyle = pal.night ? '#10141F' : '#C6C0B2';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(x1 + 4, y1 - dy);
      ctx.lineTo(x2 - 4, y2 - dy);
      ctx.stroke();

      for (let col = 0; col < 15; col++) {
        if (rnd() > 0.16) {
          const t = (col + 0.5) / 15;
          const sx = Math.round(x1 + (x2 - x1) * t);
          const sy = Math.round(y1 + (y2 - y1) * t) - dy - 3;
          ctx.fillStyle = pal.seatColors[Math.floor(rnd() * pal.seatColors.length)];
          ctx.fillRect(sx - 2, sy, 4, 5);
        }
      }
      // 記錄閃光燈位置（世界座標）
      if (row === 1 || row === 2) {
        flashes.push({
          x: (pL.x + pR.x) * 0.5 + (rnd() - 0.5) * 60,
          y: (pL.y + pR.y) * 0.5 - dy,
        });
      }
    }

    // 5. 標誌性懸臂飛翼大屋頂（賽馬會特色斜簷＋金邊）
    ctx.fillStyle = pal.standRoof;
    ctx.beginPath();
    ctx.moveTo(x1 - 10, y1 - H + 4); ctx.lineTo(x2 + 10, y2 - H + 4);
    ctx.lineTo(x2 + 22, y2 - H - 16); ctx.lineTo(x1 + 2, y1 - H - 16);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = pal.standRoofLit;
    ctx.beginPath();
    ctx.moveTo(x1 - 10, y1 - H + 4); ctx.lineTo(x2 + 10, y2 - H + 4);
    ctx.lineTo(x2 + 14, y2 - H - 3); ctx.lineTo(x1 - 6, y1 - H - 3);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = pal.standTrim;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x1 - 10, y1 - H + 5);
    ctx.lineTo(x2 + 10, y2 - H + 5);
    ctx.stroke();
  }

  return flashes;
}

function drawPaintedFinishLine(ctx, x1, y1, x2, y2, pal) {
  const segs = 18;
  for (let i = 0; i < segs; i++) {
    const u0 = i / segs, u1 = (i + 1) / segs;
    ctx.strokeStyle = i % 2 === 0 ? pal.finishA : pal.finishB;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(x1 + (x2 - x1) * u0, y1 + (y2 - y1) * u0);
    ctx.lineTo(x1 + (x2 - x1) * u1, y1 + (y2 - y1) * u1);
    ctx.stroke();
  }
}

function sampleRing(pointAtArc, perimeter, offset, steps) {
  const pts = [];
  for (let i = 0; i < steps; i++) {
    const p = pointAtArc((i / steps) * perimeter);
    pts.push(toIso(p.wx + p.ox * offset, p.wy + p.oy * offset));
  }
  return pts;
}
function tracePoly(ctx, pts, ox, oy) {
  ctx.beginPath();
  pts.forEach((p, i) => {
    const x = Math.round(p.x - ox), y = Math.round(p.y - oy);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.closePath();
}
function fillPoly(ctx, pts, ox, oy, color) {
  ctx.fillStyle = color;
  tracePoly(ctx, pts, ox, oy);
  ctx.fill();
}
function fillDonut(ctx, outerPts, innerPts, ox, oy, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  outerPts.forEach((p, i) => {
    const x = Math.round(p.x - ox), y = Math.round(p.y - oy);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.closePath();
  for (let i = innerPts.length - 1; i >= 0; i--) {
    const x = Math.round(innerPts[i].x - ox), y = Math.round(innerPts[i].y - oy);
    if (i === innerPts.length - 1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill('evenodd');
}
