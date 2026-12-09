/* 馬照跑 · 64×64 獨立建模 8 方向像素精靈引擎（馬匹模板＋騎師模板＋色盤替換合成） */

export const SPRITE_SIZE = 64;

// ---------- 1. 馬匹毛色色盤（可任意與任何騎師綵衣組合） ----------
export const HORSE_COATS = [
  { name: '棗紅', hi: '#C97542', mid: '#924822', shade: '#612C12', dark: '#3B1808', maneHi: '#3B302C', mane: '#1D1614', maneDark: '#0F0B0A', muzzle: '#5C392A', blaze: '#F5EFE2', sock: '#F3EFE4' },
  { name: '栗色', hi: '#E88E4F', mid: '#BF5D26', shade: '#873A12', dark: '#542108', maneHi: '#9C4D20', mane: '#6E3010', maneDark: '#421B08', muzzle: '#7A4225', blaze: '#FAF4E8', sock: '#F5F1E8' },
  { name: '白馬', hi: '#FFFFFF', mid: '#E4E2DC', shade: '#B6B4AC', dark: '#7E7D76', maneHi: '#C8C6BE', mane: '#96948D', maneDark: '#62615C', muzzle: '#9B8E88', blaze: '#FFFFFF', sock: '#D9D6CE' },
  { name: '深棗', hi: '#87543A', mid: '#593321', shade: '#381D11', dark: '#211009', maneHi: '#2E2220', mane: '#161110', maneDark: '#0A0808', muzzle: '#3B261E', blaze: '#EAE2D4', sock: '#E8E1D3' },
  { name: '烏騅', hi: '#5C6173', mid: '#31333E', shade: '#1D1E26', dark: '#101117', maneHi: '#3A3D4A', mane: '#16171E', maneDark: '#0B0B0F', muzzle: '#2A2C34', blaze: '#F2EEE4', sock: '#F3EFE4' },
  { name: '金黃', hi: '#F8D686', mid: '#D9A54A', shade: '#A17226', dark: '#6B4812', maneHi: '#FFFFFF', mane: '#EFEAD8', maneDark: '#B8B19B', muzzle: '#997036', blaze: '#FFFDF7', sock: '#FAF6EC' },
  { name: '鐵青', hi: '#C7CFD9', mid: '#8E97A6', shade: '#5E6675', dark: '#3A404B', maneHi: '#626A78', mane: '#3B404A', maneDark: '#202329', muzzle: '#5B5E68', blaze: '#EEF2F7', sock: '#E5E9F0' },
  { name: '紅棕', hi: '#D48375', mid: '#A35447', shade: '#6E3228', dark: '#451C16', maneHi: '#4D2A26', mane: '#2A1614', maneDark: '#160B0A', muzzle: '#663B34', blaze: '#F4EAE2', sock: '#EFE5D8' },
];

// 騎師綵衣花紋（套用到獨立騎師模板的 SILK_PAT 像素）
export const SILK_PATTERNS = ['sash', 'stripes', 'hoops', 'chevron', 'diamonds', 'halves', 'stars', 'solid'];

// ---------- 2. 像素色盤索引定義（馬匹與騎師完全獨立） ----------
// 馬匹像素索引 (1..19)
const H_NONE = 0;
const H_COAT_HI = 1;
const H_COAT_MID = 2;
const H_COAT_SHADE = 3;
const H_COAT_DARK = 4;
const H_MANE_HI = 5;
const H_MANE_MID = 6;
const H_MANE_DARK = 7;
const H_MUZZLE = 8;
const H_BLAZE = 9;
const H_SOCK = 10;
const H_HOOF = 11;
const H_EYE = 12;
const H_EYE_HI = 13;
const H_PAD_TRIM = 14;
const H_PAD_FILL = 15;
const H_LEATHER = 16;
const H_LEATHER_HI = 17;
const H_GOLD = 18;

// 騎師像素索引 (32..52)
const J_NONE = 0;
const J_SILK_HI = 32;
const J_SILK_MID = 33;
const J_SILK_SHADE = 34;
const J_PAT_HI = 35;
const J_PAT_MID = 36;
const J_PAT_SHADE = 37;
const J_SLEEVE_HI = 38;
const J_SLEEVE_MID = 39;
const J_SLEEVE_SHADE = 40;
const J_CAP_HI = 41;
const J_CAP_MID = 42;
const J_CAP_SHADE = 43;
const J_GOGGLE_HI = 44;
const J_GOGGLE = 45;
const J_SKIN_HI = 46;
const J_SKIN = 47;
const J_SKIN_SHADE = 48;
const J_BREECH_HI = 49;
const J_BREECH = 50;
const J_BREECH_SHADE = 51;
const J_BOOT_HI = 52;
const J_BOOT = 53;
const J_GOLD = 54;
const J_WHIP = 55;

// ---------- 3. 色彩工具（自動由主色生成 3 階像素明暗） ----------
function hexToRgb(hex) {
  const clean = (hex || '#888888').replace('#', '');
  const n = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function shiftRgb(rgb, factor, lift = 0) {
  return [
    Math.max(0, Math.min(255, Math.round(rgb[0] * factor + lift))),
    Math.max(0, Math.min(255, Math.round(rgb[1] * factor + lift))),
    Math.max(0, Math.min(255, Math.round(rgb[2] * factor + lift))),
  ];
}

function buildRamp(hex) {
  const mid = hexToRgb(hex);
  const hi = shiftRgb(mid, 1.18, 28);
  const shade = shiftRgb(mid, 0.66, -6);
  return { hi, mid, shade };
}

// ---------- 4. 64×64 像素模板畫布建構器（含 2.5D 立體光照與有機肢體） ----------
function createIndexedGrid() {
  const data = new Uint8Array(SPRITE_SIZE * SPRITE_SIZE);
  const put = (x, y, idx) => {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix >= 1 && ix < SPRITE_SIZE - 1 && iy >= 1 && iy < SPRITE_SIZE - 1) {
      data[iy * SPRITE_SIZE + ix] = idx;
    }
  };
  const get = (x, y) => {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix < 0 || ix >= SPRITE_SIZE || iy < 0 || iy >= SPRITE_SIZE) return 0;
    return data[iy * SPRITE_SIZE + ix];
  };

  /** 繪製帶左上光照的三階／四階立體橢圓（像素級精確光柵化） */
  const shadedEllipse = (cx, cy, rx, ry, pal, rot = 0) => {
    const cos = Math.cos(rot);
    const sin = Math.sin(rot);
    const bound = Math.ceil(Math.max(rx, ry)) + 2;
    for (let py = Math.floor(cy - bound); py <= Math.ceil(cy + bound); py++) {
      for (let px = Math.floor(cx - bound); px <= Math.ceil(cx + bound); px++) {
        const dx = px - cx;
        const dy = py - cy;
        const lx = (dx * cos + dy * sin) / rx;
        const ly = (-dx * sin + dy * cos) / ry;
        const d2 = lx * lx + ly * ly;
        if (d2 > 1.0) continue;
        // 左上方向光照 (-0.45, -0.89)
        const light = -(lx * 0.42 + ly * 0.90);
        let idx = pal.mid;
        if (light > 0.42 && pal.hi) idx = pal.hi;
        else if (light < -0.58 && pal.dark) idx = pal.dark;
        else if (light < -0.18 && pal.shade) idx = pal.shade;
        put(px, py, idx);
      }
    }
  };

  /** 繪製錐形關節肢體（大腿→膝→小腿→球節，帶自然圓角與立體明暗） */
  const taperedLimb = (x0, y0, r0, x1, y1, r1, pal) => {
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const steps = Math.max(1, Math.ceil(dist * 2.2));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const cx = x0 + (x1 - x0) * t;
      const cy = y0 + (y1 - y0) * t;
      const r = r0 + (r1 - r0) * t;
      const br = Math.ceil(r) + 1;
      for (let dy = -br; dy <= br; dy++) {
        for (let dx = -br; dx <= br; dx++) {
          const d = Math.hypot(dx, dy);
          if (d > r + 0.15) continue;
          const nx = r > 0.1 ? dx / r : 0;
          const ny = r > 0.1 ? dy / r : 0;
          const light = -(nx * 0.5 + ny * 0.85);
          let idx = pal.mid;
          if (light > 0.45 && pal.hi) idx = pal.hi;
          else if (light < -0.45 && pal.dark) idx = pal.dark;
          else if (light < -0.1 && pal.shade) idx = pal.shade;
          put(cx + dx, cy + dy, idx);
        }
      }
    }
  };

  /** 繪製連續曲線帶（馬尾、鬃毛、韁繩、馬鞭） */
  const ribbon = (pts, widths, pal) => {
    for (let i = 0; i < pts.length - 1; i++) {
      taperedLimb(pts[i][0], pts[i][1], widths[i], pts[i + 1][0], pts[i + 1][1], widths[i + 1], pal);
    }
  };

  /** 繪製多邊形/點陣線段 */
  const line = (x0, y0, x1, y1, idx) => {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= steps; i++) {
      put(x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps, idx);
    }
  };

  const rect = (x, y, w, h, idx) => {
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) put(x + dx, y + dy, idx);
    }
  };

  return { data, put, get, shadedEllipse, taperedLimb, ribbon, line, rect };
}

// 常用色盤群組
const COAT_NEAR = { hi: H_COAT_HI, mid: H_COAT_MID, shade: H_COAT_SHADE, dark: H_COAT_DARK };
const COAT_FAR = { hi: H_COAT_MID, mid: H_COAT_SHADE, shade: H_COAT_DARK, dark: H_COAT_DARK };
const MANE_PAL = { hi: H_MANE_HI, mid: H_MANE_MID, shade: H_MANE_DARK, dark: H_MANE_DARK };
const SILK_PAL = { hi: J_SILK_HI, mid: J_SILK_MID, shade: J_SILK_SHADE, dark: J_SILK_SHADE };
const SLEEVE_PAL = { hi: J_SLEEVE_HI, mid: J_SLEEVE_MID, shade: J_SLEEVE_SHADE, dark: J_SLEEVE_SHADE };
const CAP_PAL = { hi: J_CAP_HI, mid: J_CAP_MID, shade: J_CAP_SHADE, dark: J_CAP_SHADE };
const SKIN_PAL = { hi: J_SKIN_HI, mid: J_SKIN, shade: J_SKIN_SHADE, dark: J_SKIN_SHADE };
const BREECH_PAL = { hi: J_BREECH_HI, mid: J_BREECH, shade: J_BREECH_SHADE, dark: J_BREECH_SHADE };
const BOOT_PAL = { hi: J_BOOT_HI, mid: J_BOOT, shade: J_BOOT, dark: J_BOOT };

/** 繪製關節齊全嘅單條馬腿（上腿→膝/飛節→管骨→白襪→深色馬蹄） */
function drawArticulatedLeg(g, hip, knee, fetlock, hoof, pal, isNear) {
  g.taperedLimb(hip[0], hip[1], 2.5, knee[0], knee[1], 1.5, pal);
  g.taperedLimb(knee[0], knee[1], 1.4, fetlock[0], fetlock[1], 1.0, pal);
  if (isNear) {
    g.taperedLimb(fetlock[0], fetlock[1], 1.15, hoof[0], hoof[1] - 1, 1.05, { hi: H_SOCK, mid: H_SOCK, shade: H_SOCK });
  } else {
    g.taperedLimb(fetlock[0], fetlock[1], 1.05, hoof[0], hoof[1] - 1, 0.95, pal);
  }
  g.rect(Math.round(hoof[0] - 1), Math.round(hoof[1] - 1), 3, 2, H_HOOF);
}

// =====================================================================
//  A. 獨立馬匹 64×64 像素模板（5 個基準方向 × 4 格奔跑循環 = 完整 8 方向）
//     回傳 { back: Uint8Array, front: Uint8Array, saddle: [x, y] }
//     其中 front 僅用於 180° 正面時馬頭遮擋騎師胸口下緣
// =====================================================================

function buildHorseTemplate90(frame) {
  const g = createIndexedGrid();
  const front = createIndexedGrid();
  const bob = frame === 1 ? -1.5 : frame === 3 ? -1 : 0;
  const by = 32 + bob;

  // 4 格真實純血馬奔跑腿部循環（0: 騰空展開, 1: 腹下收攏, 2: 前伸著地, 3: 後蹬推進）
  const legs = [
    // [farHind, nearHind, farFore, nearFore] 每條: [hip, knee, fetlock, hoof]
    [
      [[19, by + 3], [14, by + 11], [10, by + 18], [8, by + 21]],
      [[22, by + 4], [17, by + 12], [13, by + 19], [11, by + 22]],
      [[38, by + 3], [44, by + 10], [49, by + 16], [51, by + 18]],
      [[40, by + 4], [47, by + 10], [52, by + 17], [54, by + 20]],
    ],
    [
      [[19, by + 3], [21, by + 11], [25, by + 18], [27, by + 20]],
      [[22, by + 4], [24, by + 12], [29, by + 18], [31, by + 21]],
      [[38, by + 3], [36, by + 12], [32, by + 18], [30, by + 20]],
      [[40, by + 4], [39, by + 12], [35, by + 19], [33, by + 22]],
    ],
    [
      [[19, by + 3], [22, by + 11], [20, by + 19], [18, by + 22]],
      [[22, by + 4], [25, by + 11], [26, by + 18], [24, by + 22]],
      [[38, by + 3], [43, by + 11], [46, by + 18], [48, by + 22]],
      [[40, by + 4], [46, by + 10], [51, by + 17], [52, by + 21]],
    ],
    [
      [[19, by + 3], [15, by + 11], [12, by + 18], [10, by + 21]],
      [[22, by + 4], [19, by + 12], [17, by + 19], [15, by + 23]],
      [[38, by + 3], [39, by + 12], [38, by + 19], [37, by + 22]],
      [[40, by + 4], [42, by + 11], [43, by + 19], [42, by + 23]],
    ],
  ][frame];

  // 1. 遠側前後腿（深色陰影）
  drawArticulatedLeg(g, ...legs[0], COAT_FAR, false);
  drawArticulatedLeg(g, ...legs[2], COAT_FAR, false);

  // 2. 飄逸多層馬尾
  const tailLift = frame === 0 ? -2 : frame === 2 ? 1 : 0;
  g.ribbon(
    [[14, by - 1], [10, by + 1 + tailLift], [6, by + 4 + tailLift], [4, by + 7 + tailLift]],
    [2.3, 2.5, 2.0, 1.0],
    MANE_PAL
  );

  // 3. 純血馬肌肉軀幹（臀部＋腰腹＋飽滿前胸）
  g.shadedEllipse(20, by, 7.6, 6.2, COAT_NEAR, -0.08);
  g.shadedEllipse(30, by + 0.5, 10.5, 5.4, COAT_NEAR, 0.02);
  g.shadedEllipse(39, by - 0.5, 7.2, 6.2, COAT_NEAR, 0.14);

  // 4. 飛揚馬鬃（在頸後）
  const maneWave = frame % 2 === 0 ? -1 : 0;
  g.ribbon(
    [[48, by - 15], [44, by - 12 + maneWave], [40, by - 8 + maneWave], [37, by - 5]],
    [1.6, 2.2, 2.0, 1.4],
    MANE_PAL
  );

  // 5. 修長優雅馬頸
  g.taperedLimb(40, by - 2, 5.2, 48, by - 13, 3.0, COAT_NEAR);

  // 6. 雕刻感馬頭（耳、頭頂、鼻樑、白星、口鼻、眼、金屬籠頭）
  g.taperedLimb(48, by - 15, 1.3, 47, by - 19, 0.6, COAT_FAR);  // 遠耳
  g.taperedLimb(50, by - 15, 1.4, 50, by - 19, 0.6, COAT_NEAR); // 近耳
  g.shadedEllipse(50, by - 13, 3.8, 3.1, COAT_NEAR, 0.2);       // 頰部
  g.taperedLimb(51, by - 13, 2.8, 57, by - 9, 1.8, COAT_NEAR);  // 鼻樑
  g.shadedEllipse(57.5, by - 8.5, 2.0, 1.8, { hi: H_MUZZLE, mid: H_MUZZLE, shade: H_COAT_DARK });
  g.line(52, by - 14, 56, by - 10, H_BLAZE);                    // 鼻樑白星
  g.put(51, by - 13, H_EYE);
  g.put(52, by - 13, H_EYE);
  g.put(51, by - 14, H_EYE_HI);
  // 籠頭與金扣＋韁繩
  g.line(49, by - 14, 55, by - 9, H_LEATHER);
  g.line(55, by - 10, 56, by - 8, H_LEATHER);
  g.put(55, by - 9, H_GOLD);
  g.line(55, by - 9, 39, by - 8, H_LEATHER_HI);

  // 7. 近側前後腿（白襪＋黑蹄）
  drawArticulatedLeg(g, ...legs[1], COAT_NEAR, true);
  drawArticulatedLeg(g, ...legs[3], COAT_NEAR, true);

  // 8. 賽馬白邊號碼鞍布＋皮鞍＋肚帶
  g.rect(24, by - 4, 12, 8, H_PAD_TRIM);
  g.rect(25, by - 3, 10, 6, H_PAD_FILL);
  g.shadedEllipse(30, by - 4, 5.2, 2.2, { hi: H_LEATHER_HI, mid: H_LEATHER, shade: H_LEATHER });
  g.line(33, by - 1, 33, by + 5, H_LEATHER);

  return { back: g.data, front: front.data, saddle: [30, by - 4] };
}

function buildHorseTemplate135(frame) {
  const g = createIndexedGrid();
  const front = createIndexedGrid();
  const bob = frame === 1 ? -1.5 : frame === 3 ? -1 : 0;
  const by = 32 + bob;

  const legs = [
    [
      [[19, by + 2], [15, by + 10], [11, by + 17], [9, by + 20]],
      [[24, by + 4], [19, by + 12], [16, by + 19], [14, by + 22]],
      [[36, by + 4], [41, by + 11], [46, by + 18], [48, by + 20]],
      [[40, by + 6], [46, by + 12], [50, by + 19], [52, by + 22]],
    ],
    [
      [[19, by + 2], [21, by + 10], [24, by + 17], [25, by + 19]],
      [[24, by + 4], [26, by + 12], [30, by + 18], [32, by + 21]],
      [[36, by + 4], [34, by + 12], [31, by + 19], [29, by + 21]],
      [[40, by + 6], [39, by + 13], [36, by + 20], [34, by + 23]],
    ],
    [
      [[19, by + 2], [21, by + 10], [20, by + 18], [18, by + 21]],
      [[24, by + 4], [26, by + 12], [27, by + 19], [25, by + 22]],
      [[36, by + 4], [40, by + 12], [44, by + 19], [45, by + 22]],
      [[40, by + 6], [44, by + 13], [48, by + 20], [49, by + 23]],
    ],
    [
      [[19, by + 2], [16, by + 10], [13, by + 17], [11, by + 20]],
      [[24, by + 4], [21, by + 12], [19, by + 19], [17, by + 22]],
      [[36, by + 4], [37, by + 12], [36, by + 19], [35, by + 22]],
      [[40, by + 6], [42, by + 13], [43, by + 20], [42, by + 23]],
    ],
  ][frame];

  drawArticulatedLeg(g, ...legs[0], COAT_FAR, false);
  drawArticulatedLeg(g, ...legs[2], COAT_FAR, false);

  // 馬尾在左後上方
  g.ribbon(
    [[15, by - 3], [11, by - 2], [8, by + 1], [6, by + 4]],
    [2.0, 2.2, 1.8, 1.0],
    MANE_PAL
  );

  // 2.5D 斜前軀幹（後臀在左上、寬厚胸肌朝右下鏡頭）
  g.shadedEllipse(22, by - 2, 7.2, 6.2, COAT_NEAR, 0.35);
  g.shadedEllipse(30, by + 1, 9.2, 6.2, COAT_NEAR, 0.32);
  g.shadedEllipse(38, by + 3.5, 7.6, 6.8, COAT_NEAR, 0.25);

  // 近側腿
  drawArticulatedLeg(g, ...legs[1], COAT_NEAR, true);
  drawArticulatedLeg(g, ...legs[3], COAT_NEAR, true);

  // 鞍布
  g.rect(24, by - 3, 11, 7, H_PAD_TRIM);
  g.rect(25, by - 2, 9, 5, H_PAD_FILL);

  // 斜向馬頸與前臉（3/4 側面）
  g.ribbon([[43, by - 10], [39, by - 7], [36, by - 4]], [1.8, 2.1, 1.6], MANE_PAL);
  g.taperedLimb(39, by + 1, 5.2, 44, by - 8, 3.4, COAT_NEAR);
  g.taperedLimb(42, by - 10, 1.3, 41, by - 14, 0.6, COAT_FAR);
  g.taperedLimb(46, by - 10, 1.4, 46, by - 14, 0.6, COAT_NEAR);
  g.shadedEllipse(45, by - 7, 4.0, 3.6, COAT_NEAR, 0.2);
  g.taperedLimb(46, by - 6, 3.0, 50, by - 1, 2.1, COAT_NEAR);
  g.shadedEllipse(50.5, by - 0.5, 2.2, 1.8, { hi: H_MUZZLE, mid: H_MUZZLE, shade: H_COAT_DARK });
  g.line(46, by - 8, 49, by - 2, H_BLAZE);
  g.put(44, by - 7, H_EYE);
  g.put(48, by - 6, H_EYE);
  g.put(44, by - 8, H_EYE_HI);
  g.line(43, by - 6, 49, by - 2, H_LEATHER);
  g.put(49, by - 2, H_GOLD);

  return { back: g.data, front: front.data, saddle: [29, by - 3] };
}

function buildHorseTemplate45(frame) {
  const g = createIndexedGrid();
  const front = createIndexedGrid();
  const bob = frame === 1 ? -1.5 : frame === 3 ? -1 : 0;
  const by = 32 + bob;

  const legs = [
    [
      [[20, by + 5], [16, by + 13], [13, by + 19], [11, by + 22]],
      [[25, by + 6], [21, by + 14], [18, by + 20], [16, by + 23]],
      [[38, by + 2], [43, by + 9], [47, by + 15], [49, by + 17]],
      [[41, by + 3], [46, by + 10], [50, by + 16], [52, by + 18]],
    ],
    [
      [[20, by + 5], [22, by + 13], [26, by + 19], [28, by + 21]],
      [[25, by + 6], [27, by + 14], [31, by + 20], [33, by + 22]],
      [[38, by + 2], [36, by + 10], [33, by + 16], [31, by + 18]],
      [[41, by + 3], [40, by + 11], [37, by + 17], [35, by + 19]],
    ],
    [
      [[20, by + 5], [22, by + 13], [21, by + 20], [19, by + 22]],
      [[25, by + 6], [27, by + 14], [28, by + 20], [26, by + 23]],
      [[38, by + 2], [42, by + 9], [45, by + 15], [46, by + 18]],
      [[41, by + 3], [45, by + 10], [49, by + 16], [50, by + 19]],
    ],
    [
      [[20, by + 5], [17, by + 13], [14, by + 19], [12, by + 22]],
      [[25, by + 6], [22, by + 14], [20, by + 20], [18, by + 23]],
      [[38, by + 2], [39, by + 10], [38, by + 16], [37, by + 19]],
      [[41, by + 3], [42, by + 11], [43, by + 17], [42, by + 20]],
    ],
  ][frame];

  drawArticulatedLeg(g, ...legs[0], COAT_FAR, false);
  drawArticulatedLeg(g, ...legs[2], COAT_FAR, false);

  // 遠方馬頸與頭（朝右上延伸）
  g.taperedLimb(40, by - 3, 4.6, 46, by - 14, 2.8, COAT_NEAR);
  g.taperedLimb(46, by - 15, 2.5, 52, by - 12, 1.6, COAT_NEAR);
  g.taperedLimb(45, by - 16, 1.2, 44, by - 20, 0.5, COAT_NEAR);
  g.taperedLimb(48, by - 16, 1.2, 48, by - 20, 0.5, COAT_NEAR);
  g.ribbon([[45, by - 15], [41, by - 12], [37, by - 8]], [1.8, 2.1, 1.6], MANE_PAL);

  // 2.5D 後斜軀幹（近鏡飽滿臀部在左下）
  g.shadedEllipse(38, by - 2, 7.0, 5.8, COAT_NEAR, -0.32);
  g.shadedEllipse(31, by + 0.5, 8.8, 6.0, COAT_NEAR, -0.32);
  g.shadedEllipse(23, by + 3.5, 7.8, 6.6, COAT_NEAR, -0.25);

  drawArticulatedLeg(g, ...legs[1], COAT_NEAR, true);
  drawArticulatedLeg(g, ...legs[3], COAT_NEAR, true);

  // 近鏡飄動馬尾
  const tw = frame % 2 === 0 ? 1 : -1;
  g.ribbon(
    [[19, by + 3], [15, by + 7 + tw], [12, by + 12 + tw], [10, by + 16 + tw]],
    [2.4, 2.5, 2.0, 1.0],
    MANE_PAL
  );

  g.rect(26, by - 3, 10, 7, H_PAD_TRIM);
  g.rect(27, by - 2, 8, 5, H_PAD_FILL);

  return { back: g.data, front: front.data, saddle: [30, by - 3] };
}

function buildHorseTemplate0(frame) {
  const g = createIndexedGrid();
  const front = createIndexedGrid();
  const bob = frame % 2 === 1 ? -1.5 : 0;
  const by = 33 + bob;
  const lOff = frame === 0 ? -3 : frame === 2 ? 3 : 0;
  const rOff = -lOff;

  // 遠方馬頸與雙耳（在騎師頭頂上方探出）
  g.taperedLimb(32, by - 5, 4.2, 32, by - 16, 2.8, COAT_NEAR);
  g.taperedLimb(29, by - 17, 1.1, 28, by - 21, 0.5, COAT_NEAR);
  g.taperedLimb(35, by - 17, 1.1, 36, by - 21, 0.5, COAT_NEAR);
  g.ribbon([[32, by - 17], [32, by - 11]], [1.5, 1.8], MANE_PAL);

  // 左右後腿交替蹬地
  drawArticulatedLeg(g, [26, by + 4], [25, by + 12 + lOff * 0.4], [24, by + 18 + lOff], [24, by + 21 + lOff], COAT_NEAR, true);
  drawArticulatedLeg(g, [38, by + 4], [39, by + 12 + rOff * 0.4], [40, by + 18 + rOff], [40, by + 21 + rOff], COAT_NEAR, true);

  // 飽滿對稱馬臀
  g.shadedEllipse(32, by + 1, 9.2, 7.6, COAT_NEAR, 0);
  // 中央馬尾隨步頻輕擺
  const sway = frame === 0 ? -1.5 : frame === 2 ? 1.5 : 0;
  g.ribbon([[32, by + 1], [32 + sway, by + 8], [32 + sway * 1.4, by + 15]], [2.4, 2.2, 1.3], MANE_PAL);

  return { back: g.data, front: front.data, saddle: [32, by - 4] };
}

function buildHorseTemplate180(frame) {
  const g = createIndexedGrid();
  const front = createIndexedGrid();
  const bob = frame % 2 === 1 ? -1.5 : 0;
  const by = 33 + bob;
  const lOff = frame === 0 ? -3 : frame === 2 ? 3 : 0;
  const rOff = -lOff;

  // 左右前腿奔跑交替
  drawArticulatedLeg(g, [26, by + 4], [25, by + 12 + lOff * 0.4], [24, by + 19 + lOff], [24, by + 22 + lOff], COAT_NEAR, true);
  drawArticulatedLeg(g, [38, by + 4], [39, by + 12 + rOff * 0.4], [40, by + 19 + rOff], [40, by + 22 + rOff], COAT_NEAR, true);

  // 寬厚正面向前馬胸
  g.shadedEllipse(32, by + 1, 9.2, 7.6, COAT_NEAR, 0);
  g.taperedLimb(32, by - 1, 5.2, 32, by - 9, 4.0, COAT_NEAR);

  // 馬頭畫在 front 層，令正面衝刺時馬頭自然遮擋騎師胸口下方！
  front.taperedLimb(28, by - 12, 1.3, 27, by - 16, 0.5, COAT_NEAR);
  front.taperedLimb(36, by - 12, 1.3, 37, by - 16, 0.5, COAT_NEAR);
  front.shadedEllipse(32, by - 8, 4.6, 5.2, COAT_NEAR, 0);
  front.shadedEllipse(32, by - 2.5, 3.0, 2.6, { hi: H_MUZZLE, mid: H_MUZZLE, shade: H_COAT_DARK });
  front.rect(31, by - 10, 2, 7, H_BLAZE);
  front.put(28, by - 9, H_EYE);
  front.put(36, by - 9, H_EYE);
  front.put(28, by - 10, H_EYE_HI);
  front.put(36, by - 10, H_EYE_HI);
  front.line(28, by - 6, 36, by - 6, H_LEATHER);
  front.put(29, by - 3, H_GOLD);
  front.put(35, by - 3, H_GOLD);

  return { back: g.data, front: front.data, saddle: [32, by - 5] };
}

// =====================================================================
//  B. 獨立騎師 64×64 像素模板（5 個基準方向 × 4 格騎乘律動 = 完整 8 方向）
//     標記 J_SILK_* 作為主綵衣、J_PAT_* 作為花紋、J_SLEEVE_* 作為袖子、J_CAP_* 作為頭盔
// =====================================================================

function buildJockeyTemplate90(frame) {
  const g = createIndexedGrid();
  const bob = frame === 1 ? -1.5 : frame === 3 ? -1 : 0;
  const sx = 30;
  const sy = 28 + bob;
  const lean = frame === 0 || frame === 2 ? 1 : 0;

  // 1. 白色馬褲（屈膝俯身）＋ 黑色高筒馬靴 ＋ 金馬鐙
  g.taperedLimb(sx - 4, sy - 2, 2.6, sx + 1, sy + 1, 2.2, BREECH_PAL);
  g.taperedLimb(sx + 1, sy + 1, 2.1, sx - 1, sy + 7, 1.7, BOOT_PAL);
  g.rect(sx - 2, sy + 7, 4, 2, J_BOOT);
  g.put(sx + 1, sy + 8, J_GOLD);

  // 2. 俯身流線型綵衣軀幹（帶花紋區）
  g.shadedEllipse(sx + 1 + lean, sy - 6, 6.2, 3.8, SILK_PAL, -0.25);

  // 3. 騎師手臂前伸拉韁 ＋ 手握馬鞭
  g.taperedLimb(sx + 4 + lean, sy - 6, 2.0, sx + 10 + lean, sy - 4, 1.5, SLEEVE_PAL);
  g.put(sx + 11 + lean, sy - 4, J_SKIN);
  const whipY = frame === 1 ? sy - 10 : sy - 7;
  g.line(sx - 2, sy - 7, sx - 9, whipY, J_WHIP);

  // 4. 頭盔、帽舌、臉部與反光護目鏡
  g.shadedEllipse(sx + 8 + lean, sy - 11.5, 3.8, 3.3, CAP_PAL, 0);
  g.line(sx + 11 + lean, sy - 10.5, sx + 14 + lean, sy - 10, J_CAP_SHADE); // 帽舌
  g.shadedEllipse(sx + 8.5 + lean, sy - 8.5, 2.6, 2.1, SKIN_PAL, 0);
  g.rect(sx + 9 + lean, sy - 10, 4, 2, J_GOGGLE);
  g.put(sx + 10 + lean, sy - 10, J_GOGGLE_HI);
  g.put(sx + 11 + lean, sy - 10, J_GOGGLE_HI);

  return { data: g.data };
}

function buildJockeyTemplate135(frame) {
  const g = createIndexedGrid();
  const bob = frame === 1 ? -1.5 : frame === 3 ? -1 : 0;
  const sx = 29;
  const sy = 29 + bob;
  const lean = frame === 0 || frame === 2 ? 1 : 0;

  // 馬褲＋馬靴＋馬鐙
  g.taperedLimb(sx - 4, sy - 1, 2.5, sx + 0, sy + 2, 2.1, BREECH_PAL);
  g.taperedLimb(sx + 0, sy + 2, 2.0, sx - 1, sy + 8, 1.6, BOOT_PAL);
  g.put(sx + 1, sy + 8, J_GOLD);

  // 3/4 正面綵衣（胸前花紋最搶眼）
  g.shadedEllipse(sx + 1 + lean, sy - 6, 5.8, 4.6, SILK_PAL, 0.15);
  // 雙臂前伸控韁
  g.taperedLimb(sx + 5 + lean, sy - 5, 1.9, sx + 10 + lean, sy - 1, 1.4, SLEEVE_PAL);
  g.taperedLimb(sx - 2 + lean, sy - 5, 1.8, sx + 4 + lean, sy - 1, 1.3, SLEEVE_PAL);

  // 頭盔＋臉＋寬版護目鏡
  g.shadedEllipse(sx + 5 + lean, sy - 12, 4.2, 3.6, CAP_PAL, 0);
  g.line(sx + 5 + lean, sy - 9.5, sx + 10 + lean, sy - 8.5, J_CAP_SHADE);
  g.shadedEllipse(sx + 5.5 + lean, sy - 8.5, 3.0, 2.3, SKIN_PAL, 0);
  g.rect(sx + 4 + lean, sy - 10, 5, 2, J_GOGGLE);
  g.put(sx + 5 + lean, sy - 10, J_GOGGLE_HI);
  g.put(sx + 7 + lean, sy - 10, J_GOGGLE_HI);

  return { data: g.data };
}

function buildJockeyTemplate45(frame) {
  const g = createIndexedGrid();
  const bob = frame === 1 ? -1.5 : frame === 3 ? -1 : 0;
  const sx = 30;
  const sy = 29 + bob;

  // 馬褲＋靴
  g.taperedLimb(sx - 3, sy - 1, 2.5, sx - 1, sy + 3, 2.0, BREECH_PAL);
  g.taperedLimb(sx - 1, sy + 3, 1.9, sx - 2, sy + 8, 1.5, BOOT_PAL);

  // 3/4 背面綵衣
  g.shadedEllipse(sx + 1, sy - 6.5, 5.6, 4.6, SILK_PAL, -0.2);
  g.taperedLimb(sx + 5, sy - 6, 1.8, sx + 9, sy - 4, 1.4, SLEEVE_PAL);

  // 頭盔背面
  g.shadedEllipse(sx + 3.5, sy - 12.5, 4.0, 3.5, CAP_PAL, 0);
  return { data: g.data };
}

function buildJockeyTemplate0(frame) {
  const g = createIndexedGrid();
  const bob = frame % 2 === 1 ? -1.5 : 0;
  const sx = 32;
  const sy = 29 + bob;

  // 兩側屈膝馬褲與黑靴
  g.taperedLimb(sx - 5, sy - 1, 2.0, sx - 6, sy + 5, 1.5, BREECH_PAL);
  g.taperedLimb(sx + 5, sy - 1, 2.0, sx + 6, sy + 5, 1.5, BREECH_PAL);
  g.rect(sx - 7, sy + 4, 3, 5, J_BOOT);
  g.rect(sx + 4, sy + 4, 3, 5, J_BOOT);

  // 綵衣背部＋雙肩
  g.shadedEllipse(sx, sy - 6, 5.8, 5.0, SILK_PAL, 0);
  g.shadedEllipse(sx - 5, sy - 6, 2.0, 2.6, SLEEVE_PAL, 0);
  g.shadedEllipse(sx + 5, sy - 6, 2.0, 2.6, SLEEVE_PAL, 0);

  // 頭盔正後方
  g.shadedEllipse(sx, sy - 12.5, 4.0, 3.5, CAP_PAL, 0);
  return { data: g.data };
}

function buildJockeyTemplate180(frame) {
  const g = createIndexedGrid();
  const bob = frame % 2 === 1 ? -1.5 : 0;
  const sx = 32;
  const sy = 28 + bob;

  // 兩側馬褲與靴
  g.taperedLimb(sx - 5, sy, 2.0, sx - 6, sy + 6, 1.5, BREECH_PAL);
  g.taperedLimb(sx + 5, sy, 2.0, sx + 6, sy + 6, 1.5, BREECH_PAL);
  g.rect(sx - 7, sy + 5, 3, 4, J_BOOT);
  g.rect(sx + 4, sy + 5, 3, 4, J_BOOT);

  // 正面綵衣與雙袖
  g.shadedEllipse(sx, sy - 6, 5.8, 4.8, SILK_PAL, 0);
  g.shadedEllipse(sx - 5.2, sy - 5, 2.1, 2.6, SLEEVE_PAL, 0);
  g.shadedEllipse(sx + 5.2, sy - 5, 2.1, 2.6, SLEEVE_PAL, 0);

  // 頭盔＋正面臉＋護目鏡
  g.shadedEllipse(sx, sy - 12.5, 4.1, 3.5, CAP_PAL, 0);
  g.shadedEllipse(sx, sy - 9, 2.8, 2.1, SKIN_PAL, 0);
  g.rect(sx - 3, sy - 10, 6, 2, J_GOGGLE);
  g.put(sx - 2, sy - 10, J_GOGGLE_HI);
  g.put(sx + 1, sy - 10, J_GOGGLE_HI);

  return { data: g.data };
}

// ---------- 5. 一次預烘焙全部 64×64 獨立模板（馬匹 20 格＋騎師 20 格） ----------
const ANGLES = [0, 45, 90, 135, 180];
const HORSE_BUILDERS = { 0: buildHorseTemplate0, 45: buildHorseTemplate45, 90: buildHorseTemplate90, 135: buildHorseTemplate135, 180: buildHorseTemplate180 };
const JOCKEY_BUILDERS = { 0: buildJockeyTemplate0, 45: buildJockeyTemplate45, 90: buildJockeyTemplate90, 135: buildJockeyTemplate135, 180: buildJockeyTemplate180 };

let templatesBaked = false;
export const HORSE_TEMPLATES = new Map();
export const JOCKEY_TEMPLATES = new Map();

function ensureTemplates() {
  if (templatesBaked) return;
  for (const angle of ANGLES) {
    const hFrames = [];
    const jFrames = [];
    for (let f = 0; f < 4; f++) {
      hFrames.push(HORSE_BUILDERS[angle](f));
      jFrames.push(JOCKEY_BUILDERS[angle](f));
    }
    HORSE_TEMPLATES.set(angle, hFrames);
    JOCKEY_TEMPLATES.set(angle, jFrames);
  }
  templatesBaked = true;
}

// ---------- 6. 花紋遮罩（決定騎師綵衣上邊粒像素套用第二色） ----------
function matchSilkPattern(pattern, x, y) {
  switch (pattern) {
    case 'sash':     return Math.abs((x - 28) - (y - 22)) <= 1;
    case 'stripes':  return (x & 3) < 2;
    case 'hoops':    return (y & 3) < 2;
    case 'chevron':  return Math.abs(Math.abs(x - 31) - (y - 21)) <= 1;
    case 'diamonds': return ((x + y) & 3) === 0 || ((x - y + 64) & 3) === 0;
    case 'halves':   return x >= 31;
    case 'stars':    return (x % 4 === 1 && y % 4 === 1);
    default:         return false;
  }
}

// ---------- 7. 高速色盤替換＋獨立模板合成器（64×64 像素精靈輸出） ----------
function buildLookupTable(coat, silkHex, capHex, sleeveHex) {
  const lut = new Array(60).fill(null);

  // 馬匹色盤
  lut[H_COAT_HI] = hexToRgb(coat.hi);
  lut[H_COAT_MID] = hexToRgb(coat.mid);
  lut[H_COAT_SHADE] = hexToRgb(coat.shade);
  lut[H_COAT_DARK] = hexToRgb(coat.dark);
  lut[H_MANE_HI] = hexToRgb(coat.maneHi);
  lut[H_MANE_MID] = hexToRgb(coat.mane);
  lut[H_MANE_DARK] = hexToRgb(coat.maneDark);
  lut[H_MUZZLE] = hexToRgb(coat.muzzle);
  lut[H_BLAZE] = hexToRgb(coat.blaze);
  lut[H_SOCK] = hexToRgb(coat.sock);
  lut[H_HOOF] = [24, 24, 30];
  lut[H_EYE] = [14, 14, 18];
  lut[H_EYE_HI] = [248, 250, 255];
  lut[H_PAD_TRIM] = [246, 243, 234];
  lut[H_PAD_FILL] = hexToRgb(silkHex);
  lut[H_LEATHER] = [44, 31, 22];
  lut[H_LEATHER_HI] = [88, 63, 44];
  lut[H_GOLD] = [250, 206, 72];

  // 騎師色盤（綵衣、花紋、袖子、頭盔全部自動產生三階立體明暗）
  const silk = buildRamp(silkHex);
  const pat = buildRamp(capHex);
  const sleeve = buildRamp(sleeveHex || silkHex);
  const cap = buildRamp(capHex);

  lut[J_SILK_HI] = silk.hi;
  lut[J_SILK_MID] = silk.mid;
  lut[J_SILK_SHADE] = silk.shade;
  lut[J_PAT_HI] = pat.hi;
  lut[J_PAT_MID] = pat.mid;
  lut[J_PAT_SHADE] = pat.shade;
  lut[J_SLEEVE_HI] = sleeve.hi;
  lut[J_SLEEVE_MID] = sleeve.mid;
  lut[J_SLEEVE_SHADE] = sleeve.shade;
  lut[J_CAP_HI] = cap.hi;
  lut[J_CAP_MID] = cap.mid;
  lut[J_CAP_SHADE] = cap.shade;
  lut[J_GOGGLE_HI] = [235, 252, 255];
  lut[J_GOGGLE] = [94, 198, 232];
  lut[J_SKIN_HI] = [252, 220, 194];
  lut[J_SKIN] = [235, 190, 158];
  lut[J_SKIN_SHADE] = [194, 142, 110];
  lut[J_BREECH_HI] = [255, 254, 250];
  lut[J_BREECH] = [238, 234, 224];
  lut[J_BREECH_SHADE] = [194, 189, 178];
  lut[J_BOOT_HI] = [68, 72, 86];
  lut[J_BOOT] = [26, 28, 34];
  lut[J_GOLD] = [250, 206, 72];
  lut[J_WHIP] = [34, 30, 28];

  return lut;
}

/**
 * 將獨立馬匹模板＋獨立騎師模板按色盤合成為一張 64×64 像素畫布
 */
export function composeSpriteCanvas(horseTpl, jockeyTpl, lut, pattern = 'sash', withShadow = true) {
  const W = SPRITE_SIZE;
  const H = SPRITE_SIZE;
  const combined = new Uint8Array(W * H);

  // 1. 合成圖層：馬匹主體 → 騎師主體（套用花紋替換）→ 馬匹前景（正面馬頭）
  const hBack = horseTpl ? horseTpl.back : null;
  const hFront = horseTpl ? horseTpl.front : null;
  const jData = jockeyTpl ? jockeyTpl.data : null;

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      let idx = hBack ? hBack[i] : 0;
      if (jData && jData[i]) {
        let jIdx = jData[i];
        if ((jIdx === J_SILK_HI || jIdx === J_SILK_MID || jIdx === J_SILK_SHADE) && matchSilkPattern(pattern, x, y)) {
          jIdx += 3; // 直接映射到對應明暗階嘅 J_PAT_HI / J_PAT_MID / J_PAT_SHADE
        }
        idx = jIdx;
      }
      if (hFront && hFront[i]) idx = hFront[i];
      combined[i] = idx;
    }
  }

  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  // 2. 地面 2.5D 柔和橢圓影
  if (withShadow) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
    ctx.beginPath();
    ctx.ellipse(32, 56, 18, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. 一次性寫入 64×64 像素＋1px 精細深色像素外框
  const imgData = ctx.getImageData(0, 0, W, H);
  const px = imgData.data;

  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      const idx = combined[i];
      const off = i * 4;

      if (idx) {
        const col = lut[idx];
        if (col) {
          px[off] = col[0];
          px[off + 1] = col[1];
          px[off + 2] = col[2];
          px[off + 3] = 255;
        }
      } else if (combined[i - 1] || combined[i + 1] || combined[i - W] || combined[i + W]) {
        // 精緻 1px 炭黑像素描邊（令 64px 精靈喺夜馬與日馬草地上都極度銳利）
        px[off] = 16;
        px[off + 1] = 15;
        px[off + 2] = 22;
        px[off + 3] = 240;
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return c;
}

/**
 * 根據馬匹定義（毛色＋綵衣＋頭盔＋花紋＋袖色）透過色盤替換建立 8 方向 64×64 像素精靈組
 * 5 個基準角度（0, 45, 90, 135, 180）配合 engine.js 水平鏡像即覆蓋完整 8 方向！
 */
export function buildHorseSprites(horseDef) {
  ensureTemplates();
  const coat = HORSE_COATS[(horseDef.coatIdx ?? 0) % HORSE_COATS.length];
  const silk = horseDef.silk || '#E64652';
  const cap = horseDef.cap || '#F2C94C';
  const sleeve = horseDef.sleeve || (horseDef.no % 2 === 0 ? cap : silk);
  const pattern = horseDef.pattern || SILK_PATTERNS[(horseDef.no ?? 1) % SILK_PATTERNS.length];
  const lut = buildLookupTable(coat, silk, cap, sleeve);

  const map = new Map();
  for (const angle of ANGLES) {
    const hFrames = HORSE_TEMPLATES.get(angle);
    const jFrames = JOCKEY_TEMPLATES.get(angle);
    const out = [];
    for (let f = 0; f < 4; f++) {
      out.push(composeSpriteCanvas(hFrames[f], jFrames[f], lut, pattern, true));
    }
    map.set(angle, out);
  }
  return map;
}

/**
 * 2.5D 立體單格閘箱繪製（按獨立閘位 Y 排序，徹底解決馬匹與相鄰閘位穿模！）
 */
export function drawGateStall(ctx, stall, dir, doorOpen, slidePx, isNight) {
  const x = Math.round(stall.x - dir.dx * slidePx);
  const y = Math.round(stall.y - dir.dy * slidePx);

  const steelDark = isNight ? '#282C36' : '#8A94A3';
  const steelLit = isNight ? '#4C5263' : '#DCE3EC';
  const roofDark = isNight ? '#167D42' : '#166F3B';
  const roofLit = isNight ? '#24B865' : '#25B864';
  const numBg = isNight ? '#F2C94C' : '#FFFFFF';
  const doorCol = isNight ? '#D7D3C8' : '#F6F3EA';

  // 1. 地面立體陰影與滑輪底座
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.fillRect(x - 15, y - 3, 30, 8);
  ctx.fillStyle = '#181A20';
  ctx.fillRect(x - 13, y - 4, 5, 5);
  ctx.fillRect(x + 8, y - 4, 5, 5);

  // 2. 兩側立體隔板柱（帶亮暗面）
  ctx.fillStyle = steelDark;
  ctx.fillRect(x - 13, y - 44, 4, 42);
  ctx.fillRect(x + 9, y - 44, 4, 42);
  ctx.fillStyle = steelLit;
  ctx.fillRect(x - 12, y - 44, 2, 40);
  ctx.fillRect(x + 10, y - 44, 2, 40);

  // 3. 雙開式閘門（開門時向兩側摺開）
  if (doorOpen < 0.94) {
    const gap = Math.round(doorOpen * 10);
    const leafW = Math.max(1, 10 - gap);
    ctx.fillStyle = doorCol;
    ctx.fillRect(x - 10, y - 28, leafW, 23);
    ctx.fillRect(x + 10 - leafW, y - 28, leafW, 23);
    ctx.fillStyle = steelDark;
    ctx.fillRect(x - 10, y - 21, leafW, 2);
    ctx.fillRect(x - 10, y - 14, leafW, 2);
    ctx.fillRect(x + 10 - leafW, y - 21, leafW, 2);
    ctx.fillRect(x + 10 - leafW, y - 14, leafW, 2);
  }

  // 4. 頂部 2.5D 綠色桁架橫樑與閘號燈箱
  ctx.fillStyle = '#111216';
  ctx.fillRect(x - 15, y - 52, 30, 12);
  ctx.fillStyle = roofDark;
  ctx.fillRect(x - 14, y - 51, 28, 10);
  ctx.fillStyle = roofLit;
  ctx.fillRect(x - 14, y - 51, 28, 4);

  // 醒目閘號牌（1–8）
  ctx.fillStyle = numBg;
  ctx.fillRect(x - 7, y - 53, 14, 14);
  ctx.strokeStyle = '#111216';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x - 7, y - 53, 14, 14);
  ctx.fillStyle = '#111216';
  ctx.font = 'bold 10px "Space Grotesk", "DotGothic16", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(String(stall.no), x, y - 42);
}
