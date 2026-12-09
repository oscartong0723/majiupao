/* 概念商店：現代精品電商貨架＋自訂綵衣 PDP＋滑出式購物袋（數量增減、分類篩選、排序、模擬結帳） */
(() => {
  'use strict';
  const { D, $, $$, esc, store, toast, notifyParent, horseSVG } = window.MJPUI;
  const COLORS = ['#D93B48', '#2A5BE8', '#1F9E55', '#F2C94C', '#F4EFE4', '#1A1C22', '#8B5CF6', '#EA7B26'];
  const PATTERNS = [['solid', '純色'], ['stripes', '直間'], ['hoops', '橫間'], ['diamond', '菱形'], ['cross', '十字']];
  const SIZES = ['S', 'M', 'L', 'XL'];

  const META = {
    tee:       { cat: 'apparel',     catLabel: '服飾袋款', badge: '可自訂綵衣', spec: '260g 重磅純棉 · S–XL' },
    tote:      { cat: 'apparel',     catLabel: '服飾袋款', badge: '同步綵衣',   spec: '12oz 厚帆布 · 可放 14" 筆電' },
    postcards: { cat: 'print',       catLabel: '紙品數碼', badge: '20 張盒裝',  spec: '特種美術紙 · 燙金封套' },
    stickers:  { cat: 'accessories', catLabel: '徽章貼紙', badge: '防水啞面',   spec: '8 號馬布＋快活谷徽章套裝' },
    pin:       { cat: 'accessories', catLabel: '徽章貼紙', badge: '金屬烤漆',   spec: '合金鍍金邊 · 幸運號碼布' },
    wallpaper: { cat: 'print',       catLabel: '紙品數碼', badge: '集卡免費',   spec: '1080×2340 高清手機桌布' },
  };

  let silks = store.get('silks', { c1: '#D93B48', c2: '#F4EFE4', pattern: 'hoops' });
  let selectedSize = 'M';
  let activeCat = 'all';
  let sortMode = 'featured';
  // 相容舊版購物車資料並升級為含 qty / variant 結構
  let cart = (store.get('cart', []) || []).map((c) => ({
    id: c.id,
    qty: c.qty || 1,
    size: c.size || (c.id === 'tee' ? 'M' : ''),
    silks: c.silks || null,
  }));
  const wants = new Set(store.get('wants', []));
  let uid = 0;

  const pat = (s, x, y, w, h) => {
    switch (s.pattern) {
      case 'stripes': return Array.from({ length: 7 }, (_, i) => i % 2 ? `<rect x="${x + i * w / 7}" y="${y}" width="${w / 7}" height="${h}" fill="${s.c2}"/>` : '').join('');
      case 'hoops': return Array.from({ length: 7 }, (_, i) => i % 2 ? `<rect x="${x}" y="${y + i * h / 7}" width="${w}" height="${h / 7}" fill="${s.c2}"/>` : '').join('');
      case 'diamond': return `<polygon points="${x + w / 2},${y + h * 0.22} ${x + w * 0.80},${y + h * 0.50} ${x + w / 2},${y + h * 0.78} ${x + w * 0.20},${y + h * 0.50}" fill="${s.c2}"/>`;
      case 'cross': return `<rect x="${x + w * 0.41}" y="${y}" width="${w * 0.18}" height="${h}" fill="${s.c2}"/><rect x="${x}" y="${y + h * 0.36}" width="${w}" height="${h * 0.16}" fill="${s.c2}"/>`;
      default: return '';
    }
  };

  const teeSVG = (s, label = '') => {
    const id = `tee-${++uid}`;
    const bodyPath = 'M112 44 C124 58 176 58 188 44 L224 56 L276 104 L244 148 L216 124 L216 272 C216 276 212 278 208 278 L92 278 C88 278 84 276 84 272 L84 124 L56 148 L24 104 L76 56 Z';
    return `<svg viewBox="0 0 300 306" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>
      <defs>
        <clipPath id="${id}-clip"><path d="${bodyPath}"/></clipPath>
        <linearGradient id="${id}-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#000" stop-opacity=".28"/>
          <stop offset="22%" stop-color="#fff" stop-opacity=".10"/>
          <stop offset="52%" stop-color="#fff" stop-opacity=".14"/>
          <stop offset="82%" stop-color="#000" stop-opacity=".10"/>
          <stop offset="100%" stop-color="#000" stop-opacity=".34"/>
        </linearGradient>
        <linearGradient id="${id}-vert" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff" stop-opacity=".08"/>
          <stop offset="75%" stop-color="#000" stop-opacity="0"/>
          <stop offset="100%" stop-color="#000" stop-opacity=".24"/>
        </linearGradient>
      </defs>
      <path d="M110 43 C124 35 176 35 190 43 C178 62 122 62 110 43 Z" fill="#181A20" stroke="rgba(255,255,255,0.12)" stroke-width="1.2"/>
      <rect x="139" y="45" width="22" height="10" rx="2" fill="#F2C94C" opacity=".88"/>
      <g clip-path="url(#${id}-clip)">
        <rect x="0" y="0" width="300" height="306" fill="${s.c1}"/>
        ${pat(s, 84, 52, 132, 226)}
        ${pat(s, 20, 56, 66, 96)}
        ${pat(s, 214, 56, 66, 96)}
        <rect x="0" y="0" width="300" height="306" fill="url(#${id}-shade)"/>
        <rect x="0" y="0" width="300" height="306" fill="url(#${id}-vert)"/>
        <path d="M84 124 C90 100 92 78 90 58 M216 124 C210 100 208 78 210 58" stroke="#000" stroke-opacity=".22" stroke-width="2" fill="none"/>
        <path d="M84 268 H216" stroke="#fff" stroke-opacity=".18" stroke-width="1.2" stroke-dasharray="3 3"/>
        <path d="M40 124 L60 144 M260 124 L240 144" stroke="#fff" stroke-opacity=".16" stroke-width="1.2" stroke-dasharray="3 3"/>
      </g>
      <path d="M110 44 C124 61 176 61 190 44" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="8" stroke-linecap="round"/>
      <path d="M112 44 C124 58 176 58 188 44" fill="none" stroke="${s.c1}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M112 44 C124 58 176 58 188 44" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.2" stroke-linecap="round"/>
      <path d="${bodyPath}" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.4"/>
      <rect x="192" y="256" width="16" height="12" rx="2" fill="#121316" stroke="#F2C94C" stroke-width="1"/>
      <circle cx="200" cy="262" r="2.2" fill="#F2C94C"/>
    </svg>`;
  };

  const ART = {
    tee: (s = silks) => teeSVG(s),
    cards: () => `<svg viewBox="0 0 220 165" aria-hidden="true">
      <defs><linearGradient id="pc-g-${++uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFD966"/><stop offset="100%" stop-color="#D9A82E"/></linearGradient></defs>
      <g transform="rotate(-11 85 95)">
        <rect x="34" y="26" width="96" height="124" rx="8" fill="#1D2029" stroke="rgba(245,242,234,0.2)" stroke-width="1.5"/>
        <rect x="34" y="26" width="96" height="30" rx="8" fill="#24B865" opacity=".85"/>
        <rect x="46" y="72" width="60" height="5" rx="2.5" fill="#F5F2EA" opacity=".5"/>
        <rect x="46" y="84" width="44" height="4" rx="2" fill="#A4A096" opacity=".4"/>
      </g>
      <g transform="rotate(6 135 88)">
        <rect x="82" y="18" width="100" height="130" rx="9" fill="#151821" stroke="rgba(242,201,76,0.55)" stroke-width="1.6"/>
        <path d="M82 27 a9 9 0 0 1 9 -9 h82 a9 9 0 0 1 9 9 v25 h-100 z" fill="url(#pc-g-${uid})"/>
        <text x="90" y="39" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="8.5" letter-spacing="0.4" fill="#121316">NO. 001 · DAILY TIP</text>
        <g transform="translate(104 62) scale(.46)">${horseSVG({ silk: silks.c1, cap: silks.c2 }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
        <rect x="96" y="114" width="72" height="5" rx="2.5" fill="#F5F2EA" opacity=".82"/>
        <rect x="96" y="125" width="48" height="4" rx="2" fill="#A4A096" opacity=".6"/>
      </g>
    </svg>`,
    sticker: () => `<svg viewBox="0 0 220 165" aria-hidden="true">
      <circle cx="110" cy="82" r="64" fill="#F5F2EA"/>
      <circle cx="110" cy="82" r="57" fill="#141720" stroke="#F2C94C" stroke-width="2.5"/>
      <g transform="translate(61 46) scale(.86)">${horseSVG({ silk: silks.c1, cap: silks.c2 }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
      <text x="110" y="124" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="11" letter-spacing="2" fill="#F2C94C">MA JIU PAO</text>
    </svg>`,
    pin: () => `<svg viewBox="0 0 220 165" aria-hidden="true">
      <rect x="66" y="22" width="88" height="120" rx="16" fill="#E8BF4A"/>
      <rect x="72" y="28" width="76" height="108" rx="11" fill="#161922"/>
      <rect x="72" y="28" width="76" height="24" rx="11" fill="${silks.c1}" opacity=".9"/>
      <rect x="72" y="42" width="76" height="10" fill="${silks.c1}" opacity=".9"/>
      <text x="110" y="44" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="10" letter-spacing="2" fill="#F5F2EA">HK · HV</text>
      <text x="110" y="114" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="62" fill="#F2C94C">7</text>
    </svg>`,
    tote: () => `<svg viewBox="0 0 220 165" aria-hidden="true">
      <path d="M84 52 V28 C84 15 136 15 136 28 V52" fill="none" stroke="#CFC2A6" stroke-width="8" stroke-linecap="round"/>
      <path d="M84 52 V28 C84 15 136 15 136 28 V52" fill="none" stroke="#F6EFE0" stroke-width="4" stroke-linecap="round"/>
      <path d="M56 48 H164 L170 144 C170 149 166 152 160 152 H60 C54 152 50 149 50 144 Z" fill="#EFE6D2"/>
      <path d="M56 58 H164" stroke="#BCAE91" stroke-width="1.2" stroke-dasharray="3 3"/>
      <rect x="86" y="72" width="48" height="48" rx="8" fill="${silks.c1}"/>
      <rect x="86" y="88" width="48" height="16" fill="${silks.c2}"/>
      <text x="110" y="138" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="10" letter-spacing="2.2" fill="#3B372E">MA JIU PAO</text>
    </svg>`,
    phone: () => `<svg viewBox="0 0 220 165" aria-hidden="true">
      <rect x="72" y="10" width="76" height="145" rx="16" fill="#1F222B" stroke="rgba(245,242,234,0.35)" stroke-width="2"/>
      <rect x="77" y="15" width="66" height="135" rx="12" fill="#0E1420"/>
      <rect x="98" y="20" width="24" height="5" rx="2.5" fill="#090A0D"/>
      <text x="110" y="54" text-anchor="middle" font-family="Noto Serif TC, serif" font-weight="900" font-size="17" fill="#F5F2EA">馬照跑</text>
      <text x="110" y="68" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="8" letter-spacing="1.6" fill="#F2C94C">HAPPY VALLEY</text>
      <g transform="translate(82 82) scale(.50)">${horseSVG({ silk: silks.c1, cap: silks.c2 }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
      <rect x="77" y="124" width="66" height="4" fill="#24B865"/>
    </svg>`,
  };

  // ---------- 1. 自訂綵衣 PDP ----------
  function renderDesigner() {
    $('#tee').innerHTML = teeSVG(silks, '你設計嘅綵衣 T 恤預覽');
    const sw = (id, key) => {
      $(id).innerHTML = COLORS.map((c) => `<button type="button" style="background:${c}" data-c="${c}" aria-pressed="${silks[key] === c}" aria-label="顏色 ${c}"></button>`).join('');
      $$(id + ' button').forEach((b) => b.addEventListener('click', () => { silks[key] = b.dataset.c; renderDesigner(); renderCatalog(); }));
    };
    sw('#c1', 'c1');
    sw('#c2', 'c2');
    $('#pattern').innerHTML = PATTERNS.map(([k, l]) => `<button type="button" data-p="${k}" aria-pressed="${silks.pattern === k}">${l}</button>`).join('');
    $$('#pattern button').forEach((b) => b.addEventListener('click', () => { silks.pattern = b.dataset.p; renderDesigner(); renderCatalog(); }));
    $('#teeSize').innerHTML = SIZES.map((sz) => `<button type="button" data-sz="${sz}" aria-pressed="${selectedSize === sz}">${sz}</button>`).join('');
    $$('#teeSize button').forEach((b) => b.addEventListener('click', () => { selectedSize = b.dataset.sz; renderDesigner(); }));
  }

  // ---------- 2. 電商多欄商品貨架（分類篩選＋排序＋心願單＋直接加購） ----------
  function renderCatalog() {
    let list = D.products.map((p) => ({ ...p, ...(META[p.id] || { cat: 'print', catLabel: '概念系列', badge: '概念版', spec: '' }) }));
    if (activeCat !== 'all') list = list.filter((p) => p.cat === activeCat);
    if (sortMode === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortMode === 'price-desc') list.sort((a, b) => b.price - a.price);

    $('#catalogCount').textContent = `顯示 ${list.length} 件商品`;
    $('#products').innerHTML = list.map((p) => {
      const liked = wants.has(p.id);
      return `<article class="ec-card">
        <div class="ec-card-media">
          <span class="ec-card-badge">${esc(p.badge)}</span>
          <button class="ec-wish ${liked ? 'on' : ''}" type="button" data-wish="${p.id}" aria-pressed="${liked}" title="${liked ? '已收藏想要' : '標記想要'}">${liked ? '♥' : '♡'}</button>
          <div class="ec-card-art">${ART[p.art]()}</div>
        </div>
        <div class="ec-card-body">
          <div class="ec-card-cat">${esc(p.catLabel)}</div>
          <h3 class="ec-card-name">${esc(p.name)}</h3>
          <p class="ec-card-spec">${esc(p.spec || p.text)}</p>
          <div class="ec-card-foot">
            <strong class="ec-card-price">${p.price ? `HK$${p.price}` : '免費解鎖'}</strong>
            ${p.price
              ? `<button class="ec-add-btn" type="button" data-add="${p.id}">＋ 加入購物袋</button>`
              : `<a class="ec-add-btn ghost" href="daily.html">去集卡解鎖 →</a>`}
          </div>
        </div>
      </article>`;
    }).join('');

    $$('[data-wish]', $('#products')).forEach((b) => b.addEventListener('click', () => toggleWant(b.dataset.wish)));
    $$('[data-add]', $('#products')).forEach((b) => b.addEventListener('click', () => addToCart(b.dataset.add)));
  }

  function toggleWant(id) {
    if (wants.has(id)) { wants.delete(id); toast('已從心願單移除'); }
    else { wants.add(id); notifyParent('want', { product: id }); toast('已標記為「想要」♥'); }
    store.set('wants', [...wants]);
    renderCatalog();
  }

  // ---------- 3. 購物袋（支援同款合併數量、+/− 調整、即時小計與總額） ----------
  function saveCart() { store.set('cart', cart); }

  function addToCart(id) {
    const isTee = id === 'tee';
    const size = isTee ? selectedSize : '';
    const silkSnap = isTee ? { ...silks } : null;
    const match = cart.find((c) => c.id === id && c.size === size && JSON.stringify(c.silks) === JSON.stringify(silkSnap));
    if (match) match.qty += 1;
    else cart.push({ id, qty: 1, size, silks: silkSnap });
    saveCart();
    renderCart();
    openCart(true);
    toast('已加入購物袋');
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);
    const subtotal = cart.reduce((sum, c) => {
      const p = D.products.find((x) => x.id === c.id);
      return sum + (p ? p.price * c.qty : 0);
    }, 0);

    $('#cartCount').textContent = totalQty;
    $('#drawerCount').textContent = totalQty;
    $('#cartSubtotal').textContent = `HK$${subtotal}`;
    $('#cartTotal').textContent = `HK$${subtotal}`;
    $('#checkout').disabled = !cart.length;

    if (!cart.length) {
      $('#cartList').innerHTML = `<li class="ec-cart-empty">購物袋暫時空置，揀件香港跑馬文化概念單品放入嚟試試！</li>`;
      return;
    }

    $('#cartList').innerHTML = cart.map((c, i) => {
      const p = D.products.find((x) => x.id === c.id);
      if (!p) return '';
      const thumb = c.id === 'tee' ? ART.tee(c.silks || silks) : ART[p.art]();
      const patName = c.silks ? (PATTERNS.find(([k]) => k === c.silks.pattern)?.[1] || '') : '';
      const subMeta = [c.size ? `尺碼 ${c.size}` : '', patName ? `自訂綵衣（${patName}）` : ''].filter(Boolean).join(' · ');
      return `<li class="ec-cart-item">
        <div class="ec-cart-thumb">${thumb}</div>
        <div class="ec-cart-meta">
          <strong>${esc(p.name)}</strong>
          ${subMeta ? `<small>${esc(subMeta)}</small>` : ''}
          <div class="ec-cart-row">
            <div class="ec-qty">
              <button type="button" data-dec="${i}" aria-label="減少數量">−</button>
              <span>${c.qty}</span>
              <button type="button" data-inc="${i}" aria-label="增加數量">+</button>
            </div>
            <span class="ec-item-price">HK$${p.price * c.qty}</span>
          </div>
        </div>
        <button class="ec-rm" type="button" data-rm="${i}" aria-label="移除">×</button>
      </li>`;
    }).join('');

    $$('[data-inc]', $('#cartList')).forEach((b) => b.addEventListener('click', () => { cart[Number(b.dataset.inc)].qty++; saveCart(); renderCart(); }));
    $$('[data-dec]', $('#cartList')).forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.dec);
      if (cart[i].qty > 1) cart[i].qty--; else cart.splice(i, 1);
      saveCart(); renderCart();
    }));
    $$('[data-rm]', $('#cartList')).forEach((b) => b.addEventListener('click', () => { cart.splice(Number(b.dataset.rm), 1); saveCart(); renderCart(); }));
  }

  const drawer = $('#drawer');
  const backdrop = $('#cartBackdrop');
  const openCart = (open) => {
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.inert = !open;
    backdrop.hidden = !open;
    if (open) $('#closeCart').focus();
  };
  drawer.inert = true;

  $('#cartBtn').addEventListener('click', () => openCart(true));
  $('#closeCart').addEventListener('click', () => openCart(false));
  backdrop.addEventListener('click', () => openCart(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer.classList.contains('open')) openCart(false); });

  // 分類與排序事件
  $$('#catTabs button').forEach((b) => b.addEventListener('click', () => {
    activeCat = b.dataset.cat;
    $$('#catTabs button').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    renderCatalog();
  }));
  $('#sortSelect').addEventListener('change', (e) => { sortMode = e.target.value; renderCatalog(); });

  $('#addTee').addEventListener('click', () => addToCart('tee'));
  $('#saveSilks').addEventListener('click', () => { store.set('silks', silks); toast('綵衣已同步到「落場」遊戲！'); });

  $('#checkout').addEventListener('click', () => {
    const lines = cart.map((c) => {
      const p = D.products.find((x) => x.id === c.id);
      if (!wants.has(c.id)) { wants.add(c.id); notifyParent('want', { product: c.id, via: 'checkout' }); }
      return `<div><span>${esc(p.name)}${c.size ? ` (${c.size})` : ''} × ${c.qty}</span><b>HK$${p.price * c.qty}</b></div>`;
    }).join('');
    const total = cart.reduce((s, c) => s + (D.products.find((x) => x.id === c.id)?.price || 0) * c.qty, 0);
    $('#orderReceipt').innerHTML = `${lines}<div class="ec-receipt-tot"><span>概念訂單總計</span><strong>HK$${total}</strong></div>`;
    store.set('wants', [...wants]);
    cart = []; saveCart(); renderCart(); renderCatalog(); openCart(false);
    $('#fakeDoor').showModal();
  });

  renderDesigner();
  renderCatalog();
  renderCart();
})();
