/* A quiet photographic sky for the relationship chart.
   One cached exposure, two shallow parallax planes, no perpetual animation loop. */
(() => {
  'use strict';
  const instances = new WeakMap();

  window.initStarField = function initStarField(canvas, container, motionReduced = false) {
    if (!canvas || !container) return () => {};
    instances.get(canvas)?.destroy();
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return () => {};

    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const fixedReduced = Boolean(motionReduced);
    let reduced = fixedReduced || preference.matches;
    let width = 0, height = 0, pixelRatio = 1;
    let exposure = null, foreground = null;
    let visible = false, intersecting = true, disposed = false;
    let currentX = 0, currentY = 0, targetX = 0, targetY = 0;
    let frame = 0, idle = 0, resizeTimer = 0;
    const margin = 24;

    // A stable field, including after resize: no random flicker or regenerated twinkles.
    function randomSource(seed) {
      return () => {
        seed |= 0;
        seed = seed + 0x6d2b79f5 | 0;
        let value = Math.imul(seed ^ seed >>> 15, 1 | seed);
        value = value + Math.imul(value ^ value >>> 7, 61 | value) ^ value;
        return ((value ^ value >>> 14) >>> 0) / 4294967296;
      };
    }

    const noiseRandom = randomSource(181206);
    const noiseGrid = Float32Array.from({ length: 128 * 128 }, noiseRandom);
    function noise(x, y) {
      const ix = Math.floor(x), iy = Math.floor(y);
      let fx = x - ix, fy = y - iy;
      fx *= fx * (3 - 2 * fx);
      fy *= fy * (3 - 2 * fy);
      const x0 = ix & 127, x1 = (ix + 1) & 127;
      const y0 = (iy & 127) * 128, y1 = ((iy + 1) & 127) * 128;
      const a = noiseGrid[y0 + x0] * (1 - fx) + noiseGrid[y0 + x1] * fx;
      const b = noiseGrid[y1 + x0] * (1 - fx) + noiseGrid[y1 + x1] * fx;
      return a * (1 - fy) + b * fy;
    }
    function cloudNoise(x, y) {
      return noise(x, y) * .54 + noise(x * 2.03 + 17, y * 2.03 + 11) * .27
        + noise(x * 4.11 + 37, y * 4.11 + 23) * .13 + noise(x * 8.23 + 63, y * 8.23 + 71) * .06;
    }
    function ridge(x) {
      return .73 - .48 * x + .023 * Math.sin(x * 7.3) + .010 * Math.sin(x * 18.2);
    }
    function dustRift(x, y) {
      const center = ridge(x) + .012 + (noise(x * 14, 35) - .5) * .024;
      const distance = (y - center) / (.010 + noise(x * 9, 23) * .012);
      return Math.exp(-distance * distance) * (.35 + noise(x * 21, y * 18) * .65);
    }
    function surface(w, h) {
      const result = document.createElement('canvas');
      result.width = w; result.height = h;
      return result;
    }

    function buildExposure() {
      idle = 0;
      if (disposed || !visible || document.hidden || width < 2 || height < 2) return;
      const w = width + margin * 2, h = height + margin * 2;
      const nextExposure = surface(w, h);
      const back = nextExposure.getContext('2d', { alpha: false });
      const nextForeground = surface(w, h);
      const front = nextForeground.getContext('2d');
      const cloudW = Math.min(560, Math.max(160, Math.round(w * .38)));
      const cloudH = Math.min(400, Math.max(100, Math.round(cloudW * h / w)));
      const clouds = surface(cloudW, cloudH);
      const cloudContext = clouds.getContext('2d');
      const pixels = cloudContext.createImageData(cloudW, cloudH);
      const grain = randomSource(72731);

      // Stretched, irregular filaments and a discontinuous dust lane, rather than coloured blobs.
      for (let y = 0; y < cloudH; y++) {
        const v = y / cloudH;
        for (let x = 0; x < cloudW; x++) {
          const u = x / cloudW;
          const cross = v - ridge(u);
          const spread = .057 + noise(u * 7, 44) * .030;
          const band = Math.exp(-.5 * (cross / spread) ** 2);
          const detail = cloudNoise(u * 8.2, cross * 25 + 40);
          const lace = cloudNoise(u * 22 + 13, cross * 76 + 61);
          const rift = dustRift(u, v);
          const filament = Math.exp(-(((cross + .080 + Math.sin(u * 19) * .012) / .022) ** 2));
          const vignette = Math.max(.3, 1 - .65 * ((u - .5) ** 2 + (v - .5) ** 2));
          const light = (band * (3.6 + 16 * detail ** 2 + 4 * lace ** 3) * (1 - .76 * rift)
            + filament * 2.6 * lace) * vignette;
          const texture = (grain() - .5) * 1.2;
          const index = (y * cloudW + x) * 4;
          pixels.data[index] = 4 + light * .86 + texture;
          pixels.data[index + 1] = 7 + light * .96 + texture;
          pixels.data[index + 2] = 12 + light * 1.08 + texture;
          pixels.data[index + 3] = 255;
        }
      }
      cloudContext.putImageData(pixels, 0, 0);
      back.imageSmoothingEnabled = true;
      back.drawImage(clouds, 0, 0, w, h);
      clouds.width = clouds.height = 0;

      const random = randomSource(18462026);
      const gaussian = () => Math.sqrt(-2 * Math.log(Math.max(.00001, random()))) * Math.cos(2 * Math.PI * random());
      const area = w * h;
      const fieldCount = Math.min(2600, Math.round(area / 670));
      back.fillStyle = '#dbe4ed';
      for (let i = 0; i < fieldCount; i++) {
        const x = random() * w, y = random() * h;
        const size = .30 + random() ** 3 * .62;
        back.globalAlpha = .11 + random() ** 2 * .42;
        back.fillRect(x, y, size, size);
      }

      // Thousands of unresolved pinpoints give the band its texture at every chart scale.
      const dustCount = Math.min(14500, Math.round(area / 105));
      for (let i = 0; i < dustCount; i++) {
        const u = random() * 1.08 - .04;
        const v = ridge(u) + gaussian() * (.043 + noise(u * 9, 12) * .028);
        if (v < 0 || v > 1 || random() < dustRift(u, v) * .86) continue;
        const cluster = noise(u * 28, v * 60);
        if (random() > .36 + cluster * .64) continue;
        const size = .22 + random() ** 2 * .48;
        back.fillStyle = i % 23 === 0 ? '#e3d8c6' : '#d9e1eb';
        back.globalAlpha = .09 + random() ** 2 * .31;
        back.fillRect(u * w, v * h, size, size);
      }
      back.globalAlpha = 1;

      const brightRandom = randomSource(117903);
      const starCount = Math.min(180, Math.max(28, Math.round(area / 10200)));
      for (let i = 0; i < starCount; i++) {
        const x = brightRandom() * w, y = brightRandom() * h;
        const strength = brightRandom();
        const radius = .34 + strength ** 3 * .75;
        const warm = brightRandom() < .075;
        const rgb = warm ? '232,218,190' : '208,224,241';
        if (strength > .92) {
          const halo = front.createRadialGradient(x, y, 0, x, y, 4.5);
          halo.addColorStop(0, `rgba(${rgb},.14)`);
          halo.addColorStop(1, `rgba(${rgb},0)`);
          front.fillStyle = halo;
          front.fillRect(x - 4.5, y - 4.5, 9, 9);
          front.strokeStyle = `rgba(${rgb},.14)`;
          front.lineWidth = .6;
          front.beginPath();
          front.moveTo(x - 2.8, y); front.lineTo(x + 2.8, y);
          front.moveTo(x, y - 2.8); front.lineTo(x, y + 2.8);
          front.stroke();
        }
        front.fillStyle = `rgba(${rgb},${(.35 + strength * .5).toFixed(3)})`;
        front.beginPath(); front.arc(x, y, radius, 0, Math.PI * 2); front.fill();
      }

      if (exposure) exposure.width = exposure.height = 0;
      if (foreground) foreground.width = foreground.height = 0;
      exposure = nextExposure; foreground = nextForeground;
      schedulePaint();
    }

    function queueExposure() {
      if (idle || !visible || document.hidden || disposed) return;
      idle = window.requestIdleCallback
        ? requestIdleCallback(buildExposure, { timeout: 180 })
        : setTimeout(buildExposure, 0);
    }
    function cancelExposure() {
      if (!idle) return;
      if (window.cancelIdleCallback) cancelIdleCallback(idle); else clearTimeout(idle);
      idle = 0;
    }
    function stop() {
      cancelAnimationFrame(frame); frame = 0;
      clearTimeout(resizeTimer); resizeTimer = 0;
      cancelExposure();
    }
    function measure() {
      resizeTimer = 0;
      if (disposed) return;
      const box = canvas.getBoundingClientRect();
      visible = intersecting && container.dataset.view !== 'list' && box.width > 1 && box.height > 1
        && getComputedStyle(canvas).visibility !== 'hidden' && !document.hidden;
      if (!visible) { stop(); return; }
      const nextW = Math.round(box.width), nextH = Math.round(box.height);
      const nextRatio = Math.min(1.5, window.devicePixelRatio || 1);
      const changed = nextW !== width || nextH !== height || nextRatio !== pixelRatio;
      if (changed) {
        width = nextW; height = nextH; pixelRatio = nextRatio;
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        context.fillStyle = '#04070c'; context.fillRect(0, 0, width, height);
        cancelExposure(); queueExposure();
      } else if (!exposure || exposure.width !== width + margin * 2 || exposure.height !== height + margin * 2) queueExposure();
      schedulePaint();
    }
    function requestMeasure() {
      if (disposed) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(measure, width ? 100 : 0);
    }
    function paint() {
      frame = 0;
      if (disposed || !visible || document.hidden) return;
      const x = reduced ? 0 : targetX, y = reduced ? 0 : targetY;
      currentX += (x - currentX) * .14; currentY += (y - currentY) * .14;
      if (Math.abs(x - currentX) < .002) currentX = x;
      if (Math.abs(y - currentY) < .002) currentY = y;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.fillStyle = '#04070c'; context.fillRect(0, 0, width, height);
      if (exposure) {
        context.drawImage(exposure, -margin - currentX * 2, -margin - currentY * 1.5);
        context.drawImage(foreground, -margin - currentX * 7, -margin - currentY * 5);
      }
      if (currentX !== x || currentY !== y) schedulePaint();
    }
    function schedulePaint() {
      if (!frame && visible && !disposed && !document.hidden) frame = requestAnimationFrame(paint);
    }
    function parallax(x = 0, y = 0) {
      if (disposed || reduced) return;
      targetX = Math.max(-1, Math.min(1, Number.isFinite(x) ? x : 0));
      targetY = Math.max(-1, Math.min(1, Number.isFinite(y) ? y : 0));
      schedulePaint();
    }
    function onPreference() {
      reduced = fixedReduced || preference.matches;
      if (reduced) currentX = currentY = targetX = targetY = 0;
      schedulePaint();
    }
    function onVisibility() { if (document.hidden) stop(); else measure(); }
    function onPageHide(event) { if (event.persisted) stop(); else destroy(); }
    const resizeObserver = new ResizeObserver(requestMeasure);
    resizeObserver.observe(container); resizeObserver.observe(canvas);
    const viewObserver = new MutationObserver(requestMeasure);
    viewObserver.observe(container, { attributes: true, attributeFilter: ['class', 'style', 'hidden', 'data-view'] });
    const intersectionObserver = new IntersectionObserver(entries => {
      intersecting = entries[0].isIntersecting;
      if (intersecting) measure(); else { visible = false; stop(); }
    });
    intersectionObserver.observe(canvas);
    preference.addEventListener('change', onPreference);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('pageshow', measure);

    function destroy() {
      if (disposed) return;
      disposed = true; stop();
      resizeObserver.disconnect(); viewObserver.disconnect(); intersectionObserver.disconnect();
      preference.removeEventListener('change', onPreference);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('pageshow', measure);
      if (exposure) exposure.width = exposure.height = 0;
      if (foreground) foreground.width = foreground.height = 0;
      exposure = foreground = null;
      instances.delete(canvas);
    }
    parallax.destroy = destroy;
    parallax.refresh = requestMeasure;
    instances.set(canvas, parallax);
    measure();
    return parallax;
  };
})();
