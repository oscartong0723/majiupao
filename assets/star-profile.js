/* Editorial profile renderer. The page owns navigation, saving and dialog focus. */
(() => {
  'use strict';
  window.renderStarProfile = ({ n, meta, links = [], route = null, step = 0 }) => {
    const { esc } = window.MJPUI;
    const horse = n.type === 'horse';
    const roleMark = horse ? '馬' : n.type === 'trainer' ? '練' : '騎';
    const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    const portrait = n.img
      ? `<img src="${esc(n.img)}" alt="${esc(n.name)}" decoding="async">`
      : `<div class="sp-monogram" aria-hidden="true"><span>${roleMark}</span><small>${esc(n.en || '')}</small></div>`;
    const stats = n.stats?.length ? `<dl class="sp-stats">${n.stats.map(([value, label]) =>
      `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>` : '';
    const connections = links.filter(({ node }) => node).map(({ node, label, color, type, sentence }) => {
      const line = /^#(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i.test(color || '') ? color : '#676b70';
      return `<li><button class="sp-connection" type="button" data-jump="${esc(node.id)}" data-relation="${esc(type || '')}" style="--relation-color:${line}">
        <span class="sp-connection-label">${esc(label)}</span>
        <span class="sp-connection-name"><strong>${esc(node.name)}</strong><small>${esc(sentence)}</small></span>${arrow}
      </button></li>`;
    }).join('');
    const milestones = n.milestones?.length ? `<section class="sp-chronology" aria-labelledby="spChronologyTitle">
      <h3 id="spChronologyTitle">重要里程碑</h3>
      <ol>${n.milestones.map(([year, text]) => `<li><b>${esc(year)}</b><p>${esc(text)}</p></li>`).join('')}</ol>
    </section>` : '';
    const ped = n.pedigree;
    const pedigree = ped ? `<details class="sp-pedigree">
      <summary><span>血統譜系</span><small>PEDIGREE</small></summary>
      <div class="sp-pedigree-body">
        <p class="sp-pedigree-meta"><span>${esc(ped.origin)}</span><span>${esc(ped.coat)}</span><span>${esc(ped.foaled)} 年生</span></p>
        <p class="sp-pedigree-style">${esc(ped.style)}</p>
        <dl class="sp-bloodline">
          <div><dt>父系 Sire</dt><dd>${esc(ped.sire)}</dd></div>
          <div><dt>母系 Dam</dt><dd>${esc(ped.dam)}</dd></div>
          <div><dt>外祖父</dt><dd>${esc(ped.damsire)}</dd></div>
        </dl>
      </div>
    </details>` : '';
    const routeBar = route ? `<nav class="sp-route" aria-label="導讀路線">
      <div class="sp-route-name"><span>導讀路線</span><strong>${esc(route.name)}</strong><span class="sp-route-count" data-no-i18n>${step + 1} / ${route.steps.length}</span></div>
      <div class="sp-route-actions">
        ${step > 0 ? '<button type="button" id="modalRoutePrev">← 上一顆星</button>' : ''}
        <button type="button" id="modalRouteNext">${step < route.steps.length - 1 ? '下一顆星 →' : '完成導讀'}</button>
      </div>
      ${route.note ? `<p>${esc(route.note)}</p>` : ''}
    </nav>` : '';

    return `<article class="star-profile" data-profile-type="${esc(n.type)}">
      ${routeBar}
      <header class="sp-hero">
        <figure class="sp-portrait">
          <div class="sp-photo">${portrait}</div>
          ${n.imgCredit ? `<figcaption><span>參考：</span><span>${esc(n.imgCredit)}</span></figcaption>` : ''}
        </figure>
        <div class="sp-intro">
          <div class="sp-identity"><p class="sp-role">${esc(meta.label)}</p>${n.era ? `<p class="sp-era">${esc(n.era)}</p>` : ''}</div>
          <h2 id="starProfileTitle">${esc(n.name)}</h2>
          ${n.en ? `<p class="sp-english">${esc(n.en)}</p>` : ''}
          ${stats}
          <section class="sp-story" aria-labelledby="spStoryTitle"><h3 id="spStoryTitle">${horse ? '名駒故事' : '人物故事'}</h3><p>${esc(n.bio)}</p></section>
          <div class="sp-actions"><button type="button" id="savePerson">儲入馬票簿</button>${horse ? `<a href="play.html"><span>去落場體驗賽馬 →</span></a>` : ''}</div>
        </div>
      </header>
      <div class="sp-reading-columns ${connections && milestones ? '' : 'sp-single-column'}">
        ${connections ? `<section class="sp-connections" aria-labelledby="spConnectionsTitle"><h3 id="spConnectionsTitle">相關人物與名駒</h3><ul>${connections}</ul></section>` : ''}
        ${milestones}
      </div>
      ${n.fact ? `<aside class="sp-fact"><h3>幕後故事與冷知識</h3><p>${esc(n.fact)}</p></aside>` : ''}
      ${pedigree}
      ${n.src ? `<footer class="sp-source"><span>資料來源：</span><p>${n.sourceUrl ? `<a href="${esc(n.sourceUrl)}" target="_blank" rel="noopener">${esc(n.src)}</a>` : esc(n.src)}</p></footer>` : ''}
    </article>`;
  };
})();
