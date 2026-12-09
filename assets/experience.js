/* Progressive motion. Reading and controls work before any library arrives. */
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(pointer:fine)');
const page = document.body.dataset.page;
const animations = new Set();
let lenis, revealObserver, disposeTrack;
const imports = await Promise.allSettled([
  import('./vendor/anime.esm.min.js'),
  !preference.matches && fine.matches && !['play','stars','daily'].includes(page)
    ? import('./vendor/lenis.js') : Promise.resolve(null)
]);
const anime = imports[0].status === 'fulfilled' ? imports[0].value : null;
const Lenis = imports[1].status === 'fulfilled' ? imports[1].value?.default : null;
// The optional motion gate applies only to below-fold [data-reveal] content.
document.documentElement.classList.add(anime ? 'motion-ready' : 'motion-off');
if (!anime) document.documentElement.classList.remove('motion-pending');

if (Lenis) {
  lenis = new Lenis({ autoRaf:true, duration:.85, smoothWheel:true, syncTouch:false,
    anchors:true,
    prevent:node => !!node.closest('[data-lenis-prevent], [role="dialog"], .nav, .lang-menu, .sky-stage, .canvas-stage, .alm-stage, .bc-stage, .cart-drawer, .ec-drawer, .float-drawer')
  });
}

function animateIn(elements, delay = 0) {
  if (!anime || preference.matches || !elements.length) return;
  const animation = anime.animate(elements, {
    opacity:[0,1], translateY:[30,0], duration:820,
    delay:anime.stagger(65, { start:delay }), ease:'outExpo',
    onComplete:self => animations.delete(self)
  });
  animations.add(animation);
}

// First-screen titles and introductory copy never wait for an entrance animation.
if (!preference.matches && anime) {
  revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      animateIn([entry.target]);
      revealObserver.unobserve(entry.target);
    }
  }, { threshold:.12 });
  document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));
}

// Scroll position controls the cover framing and brings the jockey to the race link.
const progress = document.createElement('div');
progress.className = 'reading-progress';
progress.setAttribute('aria-hidden','true');
document.body.append(progress);
let scrollFrame = 0;
const film = document.querySelector('.opening-film');
const runner = document.querySelector('.field-runner');
function renderScroll() {
  scrollFrame = 0;
  const height = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${height > 0 ? Math.min(1,Math.max(0,scrollY/height)) : 0})`;
  if (!film || preference.matches) return;
  const rect = film.getBoundingClientRect();
  if (rect.bottom > 0 && rect.top < innerHeight) {
    const fraction = Math.max(0, Math.min(1, -rect.top / rect.height));
    film.style.setProperty('--film-pan', `${fraction * 12}%`);
  }
  if (runner && innerWidth > 860) {
    const fraction = Math.max(0, Math.min(1, (rect.bottom / innerHeight - .38) / .62));
    runner.style.transform = `translateX(${-fraction * innerWidth * .22}px)`;
  } else if (runner) runner.style.removeProperty('transform');
}
function scheduleScroll() { if (!scrollFrame) scrollFrame=requestAnimationFrame(renderScroll); }
addEventListener('scroll',scheduleScroll,{passive:true});
addEventListener('resize',scheduleScroll,{passive:true});
renderScroll();

// The spatial race model is only fetched when a visitor approaches this chapter.
const model = document.querySelector('#trackModel');
if (model && !navigator.connection?.saveData) {
  const modelObserver = new IntersectionObserver(async entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    modelObserver.disconnect();
    try {
      const { mountTrack } = await import('./track-scene.js');
      disposeTrack = await mountTrack(model,{reduced:preference.matches});
    } catch { /* The inline illustrated track is a complete fallback. */ }
  }, {rootMargin:'250px'});
  modelObserver.observe(model);
}

preference.addEventListener('change',e => {
  if (!e.matches) return;
  document.documentElement.classList.remove('motion-pending');
  lenis?.destroy(); lenis=null;
  revealObserver?.disconnect();
  animations.forEach(animation => animation.complete());
  animations.clear();
  film?.style.removeProperty('--film-pan');
  runner?.style.removeProperty('transform');
});
addEventListener('pagehide',e => {
  if (e.persisted) { lenis?.stop(); return; }
  lenis?.destroy(); disposeTrack?.(); revealObserver?.disconnect();
});
addEventListener('pageshow',e => { if(e.persisted) { lenis?.start(); renderScroll(); } });
