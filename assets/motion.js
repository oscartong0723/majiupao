/* 馬照跑 · Awwwards Motion & Tactile Interaction Layer
   1. Editorial Gate Curtain Intro (once/session on home)
   2. Specular Gold Sheen + 3D Micro-Tilt on physical cards
   3. Magnetic CTAs (.btn)
   4. Rolling Numeric Counters + Masked Typography Reveal
   5. 35mm Subtle Film Grain Overlay
   6. Contextual Canvas Cursor (Split Curtain / Galaxy / Accordion)
   Strictly respects prefers-reduced-motion & fine pointers. */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;

  // ---------- 5. Subtle 35mm Film Grain Overlay ----------
  if (!document.querySelector('.mjp-grain')) {
    const grain = document.createElement('div');
    grain.className = 'mjp-grain';
    grain.setAttribute('aria-hidden', 'true');
    document.body.appendChild(grain);
  }

  if (reduced) return;

  // ---------- 1. Editorial "Gate Open" Intro Curtain (home only, once/session) ----------
  function runIntroCurtain() {
    if (document.body.dataset.page !== 'home') return;
    try { if (sessionStorage.getItem('mjp.intro') === '1') return; } catch {}

    const curtain = document.createElement('div');
    curtain.className = 'mjp-curtain';
    curtain.setAttribute('data-no-i18n', 'true');
    curtain.setAttribute('aria-hidden', 'true');
    curtain.innerHTML = `
      <div class="mjp-curtain-inner">
        <span class="mjp-curtain-kicker">HONG KONG HORSE RACING CULTURE</span>
        <div class="mjp-curtain-year" id="mjpCurtainYear">1846</div>
        <div class="mjp-curtain-bar"><i id="mjpCurtainBar"></i></div>
      </div>`;
    document.body.appendChild(curtain);

    const yearEl = curtain.querySelector('#mjpCurtainYear');
    const barEl = curtain.querySelector('#mjpCurtainBar');
    const start = performance.now();
    const dur = 760;
    let dismissed = false;

    const finish = () => {
      if (dismissed) return;
      dismissed = true;
      try { sessionStorage.setItem('mjp.intro', '1'); } catch {}
      curtain.classList.add('done');
      setTimeout(() => curtain.remove(), 620);
    };

    curtain.addEventListener('click', finish, { once: true });

    function tick(now) {
      if (dismissed) return;
      const p = Math.min(1, (now - start) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      if (yearEl) yearEl.textContent = String(Math.round(1846 + (2026 - 1846) * ease));
      if (barEl) barEl.style.transform = `scaleX(${ease})`;
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(finish, 140);
    }
    requestAnimationFrame(tick);
  }
  runIntroCurtain();

  // ---------- 4a. Masked Typography Reveal ----------
  function initReveals() {
    const targets = document.querySelectorAll('.page-hero h1, .min-hero h1, .ec-title, .sky-title');
    targets.forEach((el) => {
      el.classList.add('mjp-mask-in');
    });
  }
  initReveals();

  // ---------- 4b. Rolling Numeric Counters ----------
  function animateCounter(el) {
    if (!el || el.dataset.mjpCounted === '1') return;
    const raw = (el.textContent || '').trim();
    const m = raw.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!m) return;
    const prefix = m[1], target = parseFloat(m[2]), suffix = m[3];
    if (!Number.isFinite(target) || target === 0) return;
    const decimals = m[2].includes('.') ? m[2].split('.')[1].length : 0;
    el.dataset.mjpCounted = '1';

    const startVal = target >= 1800 && target <= 2030 ? target - 120 : 0;
    const t0 = performance.now();
    const dur = 760;
    function step(now) {
      const p = Math.min(1, (now - t0) / dur);
      const ease = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      const val = startVal + (target - startVal) * ease;
      const formatted = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
      el.textContent = prefix + formatted + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = raw;
    }
    requestAnimationFrame(step);
  }

  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });

  function scanCounters(root = document) {
    root.querySelectorAll('.cine-metric b, .sky-stat strong').forEach((el) => {
      if (el.dataset.mjpCounted === '1') return;
      counterObs.observe(el);
    });
  }
  scanCounters();

  // Watch for dynamically opened star modals or act transitions
  const mutObs = new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === 'childList') {
        m.addedNodes.forEach((n) => { if (n.nodeType === 1) scanCounters(n); });
      } else if (m.type === 'attributes' && m.attributeName === 'class' && m.target.classList?.contains('active')) {
        m.target.querySelectorAll('.cine-metric b').forEach((el) => {
          delete el.dataset.mjpCounted;
          animateCounter(el);
        });
      }
    }
  });
  mutObs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });

  if (!finePointer) return;

  // ---------- 2. Specular Gold Sheen + Subtle 3D Tilt on Tactile Cards ----------
  const TILT_SEL = '.entry-card, .ec-card, .ec-pdp-media, .almanac-sheet';
  let activeTilt = null;

  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest(TILT_SEL);
    if (activeTilt && activeTilt !== card) {
      activeTilt.classList.remove('mjp-tilting');
      activeTilt.style.removeProperty('--rx');
      activeTilt.style.removeProperty('--ry');
      activeTilt = null;
    }
    if (!card) return;
    activeTilt = card;
    const r = card.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = ((0.5 - py) * 5.5).toFixed(2);
    const ry = ((px - 0.5) * 6.5).toFixed(2);
    card.classList.add('mjp-tilting');
    card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    card.style.setProperty('--rx', `${rx}deg`);
    card.style.setProperty('--ry', `${ry}deg`);
  }, { passive: true });

  document.addEventListener('pointerout', (e) => {
    if (activeTilt && !activeTilt.contains(e.relatedTarget)) {
      activeTilt.classList.remove('mjp-tilting');
      activeTilt.style.removeProperty('--rx');
      activeTilt.style.removeProperty('--ry');
      activeTilt = null;
    }
  }, { passive: true });

  // ---------- 3. Magnetic CTAs (.btn) ----------
  let activeMag = null;
  document.addEventListener('pointermove', (e) => {
    const btn = e.target.closest('.btn');
    if (activeMag && activeMag !== btn) {
      activeMag.style.removeProperty('--mag-x');
      activeMag.style.removeProperty('--mag-y');
      activeMag = null;
    }
    if (!btn || btn.disabled) return;
    activeMag = btn;
    const r = btn.getBoundingClientRect();
    const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 4.5;
    const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 3.5;
    btn.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
    btn.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
  }, { passive: true });

  document.addEventListener('pointerout', (e) => {
    if (activeMag && !activeMag.contains(e.relatedTarget)) {
      activeMag.style.removeProperty('--mag-x');
      activeMag.style.removeProperty('--mag-y');
      activeMag = null;
    }
  }, { passive: true });

  // ---------- 6. Contextual Canvas Cursor (Only on interactive canvases) ----------
  const cursor = document.createElement('div');
  cursor.className = 'mjp-cursor';
  cursor.setAttribute('data-no-i18n', 'true');
  cursor.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cursor);

  let cx = -100, cy = -100, tx = -100, ty = -100, visible = false, rafId = 0;

  function renderCursor() {
    cx += (tx - cx) * 0.22;
    cy += (ty - cy) * 0.22;
    cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    if (visible || Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) {
      rafId = requestAnimationFrame(renderCursor);
    } else {
      rafId = 0;
    }
  }

  function getContextLabel(target) {
    if (!target || target.closest('button, a, input, select, .sky-modal, .sky-top, .sky-zoom-dock, .sky-legend')) return '';
    if (target.closest('.split-stage')) return '← DRAG →';
    if (target.closest('.sky-stage')) return 'PAN · ZOOM';
    if (target.closest('.pano-slice')) return 'EXPLORE ↗';
    return '';
  }

  document.addEventListener('pointermove', (e) => {
    tx = e.clientX + 16;
    ty = e.clientY + 16;
    const label = getContextLabel(e.target);
    if (label) {
      if (cursor.textContent !== label) cursor.textContent = label;
      if (!visible) {
        visible = true;
        cx = tx; cy = ty;
        cursor.classList.add('show');
      }
      if (!rafId) rafId = requestAnimationFrame(renderCursor);
    } else if (visible) {
      visible = false;
      cursor.classList.remove('show');
    }
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    visible = false;
    cursor.classList.remove('show');
  });
})();
