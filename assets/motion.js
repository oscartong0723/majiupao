/* 馬照跑 · Quiet Editorial Motion Layer
   Restrained Hong Kong print & documentary motion:
   1. Subtle paper / film grain overlay
   2. Rolling tote-board numbers
   3. Contextual canvas cursor ONLY on interactive stages (split curtain / star map)
   No SaaS 3D card tilt, no radial hover glow, no magnetic wobble. */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;

  // 1. Subtle analog paper / film grain overlay
  if (!document.querySelector('.mjp-grain')) {
    const grain = document.createElement('div');
    grain.className = 'mjp-grain';
    grain.setAttribute('aria-hidden', 'true');
    document.body.appendChild(grain);
  }

  if (reduced) return;

  // Headings stay visible immediately, including when this legacy layer is loaded.
  // 2. Rolling tote-board numeric counters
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
    const dur = 680;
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
      if (el.dataset.mjpCounted !== '1') counterObs.observe(el);
    });
  }
  scanCounters();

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

  // 3. Contextual canvas cursor ONLY on interactive canvas stages
  const cursor = document.createElement('div');
  cursor.className = 'mjp-cursor';
  cursor.setAttribute('data-no-i18n', 'true');
  cursor.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cursor);

  let cx = -100, cy = -100, tx = -100, ty = -100, visible = false, rafId = 0;

  function renderCursor() {
    cx += (tx - cx) * 0.24;
    cy += (ty - cy) * 0.24;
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
    return '';
  }

  document.addEventListener('pointermove', (e) => {
    tx = e.clientX + 14;
    ty = e.clientY + 14;
    const label = getContextLabel(e.target);
    if (label) {
      if (cursor.textContent !== label) cursor.textContent = label;
      if (!visible) { visible = true; cx = tx; cy = ty; cursor.classList.add('show'); }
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
