/* Sha Tin field footage and saved tutorial progress. */
(() => {
  'use strict';
  const { D, store } = window.MJPUI;
  const film = document.querySelector('#openingFilm');
  const video = document.querySelector('#homeFilm');
  const still = film.querySelector('img');
  const toggle = document.querySelector('#filmToggle');
  const shots = [...document.querySelectorAll('.film-shot')];
  const descriptions = [still.alt, '騎師穿上綵衣，策馬繞過沙圈。', '觀眾在沙田馬場看馬匹衝線。'];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const autoAllowed = () => !motion.matches && matchMedia('(pointer:fine)').matches && !navigator.connection?.saveData;
  let active = shots[0];
  let visible = false;
  let resume = autoAllowed();

  function setCoverHeader() { document.body.classList.toggle('past-cover', scrollY > 24); }
  setCoverHeader();
  addEventListener('scroll', setCoverHeader, { passive:true });

  // Posters stay visible through buffering, blocked autoplay and failed requests.
  function updatePlayback() {
    const playing = !video.paused && !video.error;
    toggle.setAttribute('aria-pressed', String(playing));
    const label = playing ? '暫停現場片段' : video.currentTime > 0 ? '繼續播放片段' : '播放現場片段';
    toggle.querySelector('.film-toggle-label').textContent = label;
  }
  function play() {
    if (!video.hasAttribute('src') || video.error) video.src = 'media/shatin/' + active.dataset.clip + '.mp4';
    video.play().catch(updatePlayback);
  }
  function sync() {
    if (!visible || document.hidden || !resume) video.pause();
    else play();
  }
  video.addEventListener('playing', () => {
    if (!video.paused) film.classList.add('has-frame');
    updatePlayback();
  });
  video.addEventListener('pause', updatePlayback);
  video.addEventListener('error', () => {
    film.classList.remove('has-frame');
    updatePlayback();
  });
  toggle.addEventListener('click', () => {
    resume = video.paused;
    if (resume) play(); else video.pause();
  });
  shots.forEach(shot => shot.addEventListener('click', () => {
    if (active !== shot) {
      video.pause();
      film.classList.remove('has-frame');
      active.setAttribute('aria-pressed', 'false');
      active = shot;
      active.setAttribute('aria-pressed', 'true');
      still.src = video.poster = 'media/shatin/' + shot.dataset.still + '.jpg';
      video.src = 'media/shatin/' + shot.dataset.clip + '.mp4';
      updateStill();
    } else if (!video.error && video.readyState) video.currentTime = 0;
    resume = true;
    play();
  }));
  function updateStill() {
    const description = descriptions[shots.indexOf(active)];
    still.alt = window.MJP_I18N?.t(description) || description;
  }
  addEventListener('mjp:lang', updateStill);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(film);
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', () => {
    if (motion.matches) { resume = false; video.pause(); }
  });
  const card = document.getElementById('raceRecord');
  if (!card) return;
  const done = store.get('lessonsDone', []);
  const lessons = Array.isArray(done) ? done.length : 0;
  const chips = Number(store.get('chips', NaN));
  if (!lessons && !Number.isFinite(chips)) return;
  const total = (D.lessons || []).length || 5;
  card.innerHTML = `<span><strong>${Math.min(lessons, total)}</strong> / ${total} 課</span>` +
    (Number.isFinite(chips) ? `<span><strong>${chips}</strong> 籌碼</span>` : '');
  card.hidden = false;
})();
