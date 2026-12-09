/* 馬照跑 · 實時多語言引擎（7 語即時切換、WeakMap 原文記憶、MutationObserver 動態翻譯） */
(() => {
  'use strict';
  const PACKS = window.MJP_I18N_PACKS;
  if (!PACKS) return;
  const { LANGS, translateText } = PACKS;
  const VALID = new Set(LANGS.map((l) => l.code));

  const urlLang = new URLSearchParams(location.search).get('lang');
  let savedLang = 'zh-HK';
  try { savedLang = localStorage.getItem('mjp.lang') || 'zh-HK'; } catch {}
  let currentLang = VALID.has(urlLang) ? urlLang : (VALID.has(savedLang) ? savedLang : 'zh-HK');

  const origText = new WeakMap();
  const origAttrs = new WeakMap();
  const origTitle = document.title;
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  let applying = false;

  // 按需動態載入各語種專屬雜誌字體（不拖慢首屏，離線時自動優雅降級為系統字體）
  const FONT_URLS = {
    'zh-CN': 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@600;700;900&display=swap',
    'ja': 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Shippori+Mincho:wght@600;700;800&display=swap',
    'ko': 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&family=Noto+Serif+KR:wght@600;700;900&display=swap',
    'en': 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,900;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
    'es': 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,900;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap'
  };
  const loadedFonts = new Set();
  function ensureLangFonts(lang) {
    const url = FONT_URLS[lang];
    if (!url || loadedFonts.has(url)) return;
    loadedFonts.add(url);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url;
    document.head.appendChild(link);
  }

  function isSkipped(node) {
    const el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return true;
    const tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'CODE') return true;
    if (el.closest('[data-no-i18n]')) return true;
    return false;
  }

  function translateNode(node) {
    if (node.nodeType === 3) {
      if (isSkipped(node)) return;
      if (!origText.has(node)) origText.set(node, node.nodeValue);
      const src = origText.get(node);
      const next = translateText(src, currentLang);
      if (node.nodeValue !== next) node.nodeValue = next;
      return;
    }
    if (node.nodeType === 1) {
      if (isSkipped(node)) return;
      let map = origAttrs.get(node);
      if (!map) { map = {}; origAttrs.set(node, map); }
      for (const attr of ATTRS) {
        if (!node.hasAttribute(attr)) continue;
        if (!(attr in map)) map[attr] = node.getAttribute(attr);
        const next = translateText(map[attr], currentLang);
        if (node.getAttribute(attr) !== next) node.setAttribute(attr, next);
      }
    }
  }

  function translateSubtree(root) {
    if (!root) return;
    applying = true;
    try {
      if (root.nodeType === 1) translateNode(root);
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) translateNode(n);
    } finally {
      observer.takeRecords();
      applying = false;
    }
  }

  function applyLanguage(lang, save = true) {
    if (!VALID.has(lang)) return;
    currentLang = lang;
    if (save) { try { localStorage.setItem('mjp.lang', lang); } catch {} }

    const meta = LANGS.find((l) => l.code === lang) || LANGS[0];
    document.documentElement.lang = meta.htmlLang;
    document.documentElement.dataset.lang = lang;
    ensureLangFonts(lang);

    applying = true;
    try {
      document.title = translateText(origTitle, lang);
    } finally {
      observer.takeRecords();
      applying = false;
    }

    translateSubtree(document.body);
    updateSwitcherUI();
    window.dispatchEvent(new CustomEvent('mjp:lang', { detail: { lang } }));
  }

  // ---------- 頂部導覽列語言切換器 ----------
  let switcherBtn = null;
  let switcherMenu = null;

  function updateSwitcherUI() {
    if (!switcherBtn || !switcherMenu) return;
    const meta = LANGS.find((l) => l.code === currentLang) || LANGS[0];
    switcherBtn.innerHTML = `<span class="lang-globe" aria-hidden="true">🌐</span><span>${meta.short}</span><span class="lang-caret" aria-hidden="true">▾</span>`;
    switcherMenu.querySelectorAll('button[data-lang]').forEach((b) => {
      const active = b.dataset.lang === currentLang;
      b.setAttribute('aria-checked', String(active));
      b.classList.toggle('active', active);
    });
  }

  function mountSwitcher() {
    const tools = document.querySelector('.site-header .tools');
    if (!tools || document.getElementById('langSwitch')) return;

    const wrap = document.createElement('div');
    wrap.className = 'lang-switch';
    wrap.id = 'langSwitch';
    wrap.setAttribute('data-no-i18n', 'true');

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tool-btn lang-btn';
    btn.id = 'langBtn';
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Switch Language');

    const menu = document.createElement('div');
    menu.className = 'lang-menu';
    menu.id = 'langMenu';
    menu.setAttribute('role', 'menu');
    menu.hidden = true;
    menu.innerHTML = LANGS.map((l) =>
      `<button type="button" role="menuitemradio" data-lang="${l.code}" aria-checked="${l.code === currentLang}">
        <span class="lang-name">${l.label}</span>
        <span class="lang-code">${l.short}</span>
      </button>`
    ).join('');

    wrap.append(btn, menu);
    tools.insertBefore(wrap, tools.firstChild);
    switcherBtn = btn;
    switcherMenu = menu;
    updateSwitcherUI();

    const closeMenu = () => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); wrap.classList.remove('open'); };
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      btn.setAttribute('aria-expanded', String(willOpen));
      wrap.classList.toggle('open', willOpen);
    });
    menu.addEventListener('click', (e) => {
      const target = e.target.closest('button[data-lang]');
      if (!target) return;
      applyLanguage(target.dataset.lang, true);
      closeMenu();
    });
    document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) closeMenu(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { closeMenu(); btn.focus(); } });
  }

  // ---------- MutationObserver：動態彈窗、購物袋、賽果、入場卡即時翻譯 ----------
  const observer = new MutationObserver((mutations) => {
    if (applying) return;
    if (currentLang === 'zh-HK') return;
    for (const m of mutations) {
      if (m.type === 'childList') {
        m.addedNodes.forEach((n) => {
          if (n.nodeType === 1 || n.nodeType === 3) translateSubtree(n);
        });
      } else if (m.type === 'characterData' && m.target.nodeType === 3) {
        if (!isSkipped(m.target)) {
          origText.set(m.target, m.target.nodeValue);
          applying = true;
          try { translateNode(m.target); } finally { observer.takeRecords(); applying = false; }
        }
      }
    }
  });

  function boot() {
    mountSwitcher();
    if (currentLang !== 'zh-HK') applyLanguage(currentLang, false);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.MJP_I18N = {
    getLang: () => currentLang,
    setLang: (l) => applyLanguage(l, true),
    t: (s) => translateText(s, currentLang),
    langs: LANGS
  };
})();
