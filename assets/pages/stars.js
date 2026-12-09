/* 馬場星空 — one neighbourhood, the whole network, and a searchable directory. */
(() => {
  'use strict';
  const { D, $, $$, esc, reduced, store, tickets, sfx, toast, params } = window.MJPUI;
  const { nodes, edges, routes } = D.stars;
  const byId = new Map(nodes.map(n => [n.id, n]));
  const TYPE = {
    horse: { label:'名駒', color:'#f6f1e7' },
    trainer: { label:'練馬師', color:'#f2ca60' },
    jockey: { label:'騎師', color:'#7ad8bd' }
  };
  const STYLE = {
    trains:  { key:'訓練', color:'#f6cf6d', directed:true },
    rides:   { key:'策騎', color:'#80dfc5', dash:'7 5', directed:true },
    era:     { key:'馬王先後', color:'#a7cafa', dash:'2 5', directed:true },
    mentors: { key:'人物關係', color:'#c0b7f0', dash:'12 4' },
    career:  { key:'由騎轉練', color:'#ee988a', dash:'9 4 2 4' }
  };
  const describe = window.describeStarLink;
  const links = new Map(nodes.map(n => [n.id, []]));
  for (const [a,b,type] of edges) {
    links.get(a).push({node:byId.get(b),type,color:STYLE[type].color,...describe(a,b)});
    links.get(b).push({node:byId.get(a),type,color:STYLE[type].color,...describe(b,a)});
  }
  const stroke = dash => dash ? 'stroke-dasharray="'+dash+'"' : '';
  $('#lineLegend').innerHTML = Object.values(STYLE).map(({key,color,dash}) =>
    `<span><svg viewBox="0 0 34 8" aria-hidden="true"><path d="M0 4H34" stroke="${color}" stroke-width="2" ${stroke(dash)}/></svg><span>${key}</span></span>`
  ).join('');
  const stage = $('#skyStage'), viewport = $('#skyViewport'), plane = $('#skyPlane');
  const points = $('#starPoints'), svg = $('#starmap'), search = $('#search');
  const filters = $('.archive-tools');
  const drawer = $('#starDrawer'), profile = $('#profile');
  const seen = new Set(store.get('starsSeen', []).filter(id => byId.has(id)));
  const trail = [];
  const pad = i => String(i).padStart(2,'0');
  const translate = s => window.MJP_I18N?.t(s) || s;
  let selected = byId.has(params.get('star')) ? params.get('star') : 'gs';
  let arrival;
  let role = 'all', route = null, step = 0, searchOrigin = null;
  let returnFocus, scrollYBefore, profileId;
  const parallax = window.initStarField($('#skyDust'), $('#skySpace'), reduced);

  function remember(id) {
    if (seen.has(id)) return;
    seen.add(id);
    store.set('starsSeen',[...seen]);
    $('#seenCount').textContent = seen.size;
    if (seen.size === nodes.length) toast('已探索全部 24 顆香港馬場星體！');
  }
  $('#seenCount').textContent = seen.size;
  function avatar(n) {
    if (n.img) return `<img src="${esc(n.img)}" alt="" draggable="false">`;
    return `<span class="atlas-initials" data-no-i18n>${esc(n.en.split(' ').map(word => word[0]).join('').slice(0,2))}</span>`;
  }

  // Zoom in CSS pixels, so dragging and pinch anchors do not depend on the SVG aspect ratio.
  let scale = 1, dx = 0, dy = 0;
  const clamp = (x, min, max) => Math.min(max, Math.max(min,x));
  function camera(animate = false) {
    const w = viewport.clientWidth, h = viewport.clientHeight;
    dx = clamp(dx, -w*(scale-1)/2, w*(scale-1)/2);
    dy = clamp(dy, -h*(scale-1)/2, h*(scale-1)/2);
    plane.style.transition = animate && !reduced ? 'transform .32s var(--art-ease)' : 'none';
    plane.style.transform = `translate(${dx}px,${dy}px) scale(${scale})`;
    $('#zoomPct').textContent = Math.round(scale*100)+'%';
    $('#zoomOut').disabled = scale <= 1;
    $('#zoomIn').disabled = scale >= 3;
    viewport.classList.toggle('zoomed',scale>1);
    parallax?.(dx/(w || 1), dy/(h || 1));
  }
  function resetZoom(animate = false) { scale = 1; dx = dy = 0; camera(animate); }
  function zoom(target, x = 0, y = 0, animate = true) {
    const next = clamp(target,1,3);
    dx = x - (x-dx)*next/scale;
    dy = y - (y-dy)*next/scale;
    scale = next;
    camera(animate);
  }
  $('#zoomIn').onclick = () => zoom(scale*1.35);
  $('#zoomOut').onclick = () => zoom(scale/1.35);
  $('#resetView').onclick = () => resetZoom(true);
  viewport.addEventListener('wheel', e => {
    if (e.ctrlKey || (!e.deltaY) || (scale === 1 && (e.deltaY > 0 || Math.abs(e.deltaY)<30))) return;
    const r = viewport.getBoundingClientRect();
    e.preventDefault();
    zoom(scale*Math.exp(-clamp(e.deltaY,-180,180)*.0025),e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2,false);
  }, {passive:false});

  const pointers = new Map();
  let dragStart, dragged = false;
  function gesture() {
    const [a,b=a] = [...pointers.values()];
    const r = viewport.getBoundingClientRect();
    return {x:(a.x+b.x-r.width)/2-r.left, y:(a.y+b.y-r.height)/2-r.top, dist:Math.hypot(a.x-b.x,a.y-b.y)};
  }
  viewport.addEventListener('pointerdown', e => {
    if (e.button !== 0 || pointers.size >= 2) return;
    if (!pointers.size) dragged = false;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    dragStart = gesture();
  });
  viewport.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) {
      if (e.pointerType==='mouse' && !reduced && scale===1) {
        const r=viewport.getBoundingClientRect();
        parallax((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5);
      }
      return;
    }
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const g = gesture(), mx = g.x - dragStart.x, my = g.y - dragStart.y;
    if (!dragged && pointers.size===1 && Math.hypot(mx,my)<6) return;
    dragged = true;
    if (!viewport.hasPointerCapture(e.pointerId)) viewport.setPointerCapture(e.pointerId);
    dx+=mx; dy+=my;
    if (dragStart.dist>0 && g.dist>0) zoom(scale*g.dist/dragStart.dist,g.x,g.y,false);
    else camera();
    dragStart = g;
  });
  function endGesture(e) {
    pointers.delete(e.pointerId);
    if (pointers.size) dragStart = gesture();
  }
  viewport.addEventListener('pointerup',endGesture);
  viewport.addEventListener('pointercancel',endGesture);
  viewport.addEventListener('pointerleave',e => { if (!viewport.hasPointerCapture(e.pointerId)) endGesture(e); });

  // Anchor the selected portrait and its neighbours independently of name length.
  function neighbourhood(w,h) {
    const compact = w < 700;
    const core = {node:byId.get(selected),x:w*.5,y:h*(compact ? .402 : .413),kind:'core'};
    const direct = links.get(selected);
    const positions = compact
      ? [[.205,.118],[.795,.118],[.193,.736],[.807,.736]]
      : [[.278,.193],[.722,.158],[.237,.673],[.763,.637]];
    const order = [[0],[1],[0,3],[0,1,3],[0,1,2,3]][direct.length];
    const local = direct.map((link,i) => {
      const [x,y] = positions[order[i]];
      return {...link,x:w*x,y:h*y,kind:'related',parent:core};
    });
    const out = [core,...local];
    // Keep a hint of the wider chart without rendering all 24 names over one another.
    if (!compact) {
      const placed = new Set(out.map(p=>p.node.id));
      for (const p of local) {
        const choices = links.get(p.node.id).filter(l => !placed.has(l.node.id));
        const left = p.x < w/2, high = p.y < h/2;
        const slots = high ? [[.085,.32],[.426,.066]] : [[.075,.575],[.344,.883]];
        for (const [i,link] of choices.slice(0,w>=1060 ? 2 : 1).entries()) {
          const [x,y] = slots[i];
          out.push({...link,x:w*(left ? x : 1-x), y:h*y,kind:'distant',parent:p});
          placed.add(link.node.id);
        }
      }
    }
    return out;
  }

  function fullChart(w,h) {
    const portrait = w<700;
    const groups = portrait
      ? Array.from({length:6},(_,i)=>nodes.slice(i*4,i*4+4))
      : ['trainer','horse','jockey'].map(type => nodes.filter(n=>n.type===type).sort((a,b)=>a.x-b.x));
    return groups.flatMap((group,r)=>group.map((node,i)=>{
      const x = (i+.5)/group.length;
      const y = (r+.42)/groups.length;
      const stagger = portrait ? 0 : Math.sin(1.7*i+2*r)*.024 - .014;
      return {node,kind:'small',x:x*w,y:(y+stagger)*h};
    }));
  }

  function line(a,b,type,dim) {
    const {color,dash,directed} = STYLE[type];
    // Bow both lower arcs away from the central name on narrow screens.
    const lower = !dim && b.y>a.y && viewport.clientWidth<700;
    const bend = dim ? .036 : lower ? .24*Math.sign(a.x-b.x) : .061;
    const cx = (a.x+b.x)/2-(b.y-a.y)*bend;
    const cy = (a.y+b.y)/2+(b.x-a.x)*bend;
    const d = `M${a.x},${a.y} Q${cx},${cy} ${b.x},${b.y}`;
    let arrow = '';
    if (directed && !dim) {
      // At the midpoint of a quadratic curve the tangent is parallel to the chord.
      const x = (a.x+2*cx+b.x)/4, y = (a.y+2*cy+b.y)/4;
      const angle = Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI + (b.forward ? 0 : 180);
      arrow = `<path class="link-arrow" transform="translate(${x} ${y}) rotate(${angle})" d="M-4 -4L2 0 -4 4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    return `<g data-a="${a.node.id}" data-b="${b.node.id}" class="chart-line${dim?' far':''}" stroke="${color}"><path d="${d}" ${stroke(dash)}/>${arrow}<path class="line-target" d="${d}"/></g>`;
  }
  function instruments(w,h) {
    const r = Math.min(w*.45,h*.65);
    return `<g class="chart-orbits" transform="translate(${w/2} ${h*.445}) rotate(-12)">
      <ellipse rx="${r*1.85}" ry="${r*.7}"/>
      <ellipse rx="${r*1.89}" ry="${r*.72}" stroke-dasharray="2 9"/>
      <ellipse rx="${r*1.13}" ry="${r*.97}" stroke-dasharray="1 7"/>
      <circle r="${r*.72}"/><circle r="${r*.74}" stroke-dasharray="1 10"/>
      <path d="M-${w} 0H${w}M0 -${h}V${h}" stroke-dasharray="5 11"/>
    </g>`;
  }
  function pointMarkup(p) {
    const {node:n,kind,x,y} = p, core = kind==='core';
    const photo = kind==='distant' ? '' : avatar(n);
    const meta = TYPE[n.type];
    const connection = p.parent ? `data-from="${p.parent.node.id}" aria-describedby="story-${n.id}"` : '';
    return `<button type="button" data-id="${n.id}" ${connection} class="star-point ${kind}" style="left:${x}px;top:${y}px;--accent:${p.color || meta.color}" ${core?'aria-haspopup="dialog"':''}>
      <span class="star-portrait">${photo}</span>
      <span class="star-copy"><strong>${esc(n.name)}</strong>
        ${core ? `<span class="star-en" data-no-i18n>${esc(n.en)}</span><span class="open-dossier"><span>查看檔案</span><span aria-hidden="true">↗</span></span>` : ''}
        ${kind==='related' ? `<span class="link-kind">${p.label}</span>` : ''}
      </span>
      ${p.parent ? `<span hidden id="story-${n.id}">${esc(p.sentence)}</span>` : ''}
    </button>`;
  }
  let shape = '';
  function drawChart(animate = false) {
    if (stage.dataset.view === 'list') return;
    const w = viewport.clientWidth, h = viewport.clientHeight;
    if (!w || !h) return;
    shape = w+'x'+h;
    stage.classList.remove('reading-line');
    const focusId = document.activeElement.closest('.star-point')?.dataset.id;
    const overview = stage.dataset.view==='overview';
    const plot = overview ? fullChart(w,h) : neighbourhood(w,h);
    const positions = new Map(plot.map(p=>[p.node.id,p]));
    const lines = overview ? edges.map(([a,b,t])=>line(positions.get(a),positions.get(b),t,true))
      : plot.slice(1).map(p=>line(p.parent,p,p.type,p.kind==='distant'));
    svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
    svg.innerHTML = instruments(w,h)+lines.join('');
    $$('.line-target',svg).forEach(target=>{
      target.onclick = e=>{ if (!dragged || !e.detail) readLine(target.parentNode); };
    });
    points.innerHTML = plot.map(pointMarkup).join('');
    if (focusId) ($(`[data-id="${focusId}"]`, points) || $('.core',points))?.focus({preventScroll:true});
    if (overview) highlight(null);
    else if (!focusId) explain();
    if (animate && !reduced) {
      $$('.star-point', points).forEach((el,i) => {
        const p = plot[i];
        el.animate([{opacity:.22, translate:`${(w/2-p.x)*.12}px ${(h*.41-p.y)*.12}px`},{opacity:1, translate:'0 0'}],
          {duration:390+i*19, easing:'cubic-bezier(.2,.7,.16,1)'});
      });
      svg.animate([{opacity:.15},{opacity:1}],{duration:460});
    }
  }
  new ResizeObserver(()=>{
    if (viewport.clientWidth+'x'+viewport.clientHeight!==shape) { drawChart(); camera(); }
  }).observe(viewport);

  function explain(link = arrival || links.get(selected)[0]) {
    const story = $('#connectionStory');
    const sentence = link?.sentence || '';
    if (story.textContent !== translate(sentence)) story.textContent = sentence;
  }
  function highlight(id) {
    stage.classList.remove('reading-line');
    if (stage.dataset.view==='map') {
      const from = id && $(`[data-id="${id}"]`,points)?.dataset.from;
      explain(from ? describe(from,id) : undefined);
    }
    const neighbourhood = new Set([id,...(links.get(id)||[]).map(l=>l.node.id)]);
    $$('.chart-line',svg).forEach(path => {
      const active = id && (path.dataset.a===id || path.dataset.b===id);
      path.classList.toggle('lit',!!active);
      path.classList.toggle('dim',!!id && !active);
    });
    $$('.star-point',points).forEach(b=>{
      const filtered = stage.dataset.view==='overview' && role!=='all' && role!==byId.get(b.dataset.id).type;
      b.classList.toggle('dim',id ? !neighbourhood.has(b.dataset.id) : filtered);
    });
  }
  function readLine(group) {
    const {a,b} = group.dataset;
    stage.classList.add('reading-line');
    explain(describe(a,b));
    $$('.chart-line',svg).forEach(line=>{
      line.classList.toggle('lit',line===group);
      line.classList.toggle('dim',line!==group);
    });
    $$('.star-point',points).forEach(point=>{
      point.classList.toggle('dim',point.dataset.id!==a && point.dataset.id!==b);
    });
  }
  svg.addEventListener('pointerover',e=>{
    if (e.pointerType==='mouse' && !e.buttons && e.target.matches('.line-target')) readLine(e.target.parentNode);
  });
  svg.addEventListener('pointerout',e=>{
    if (e.pointerType==='mouse' && stage.classList.contains('reading-line')) highlight(null);
  });
  viewport.addEventListener('click',e=>{
    if (dragged && e.detail) return;
    if (!e.target.matches('.line-target') && stage.classList.contains('reading-line')) highlight(null);
  });
  let hoveredPoint;
  for (const type of ['pointermove','focusin']) points.addEventListener(type,e=>{
    const b=e.target.closest('.star-point');
    if (!b || e.pointerType==='touch' || e.buttons) return;
    if (type==='pointermove' && hoveredPoint===b) return;
    hoveredPoint=type==='pointermove' ? b : null;
    if (type==='focusin' && !b.matches(':focus-visible')) return;
    highlight(b.dataset.id);
    if (type==='focusin' && scale>1) {
      dx=scale*(viewport.clientWidth/2-b.offsetLeft);
      dy=scale*(viewport.clientHeight/2-b.offsetTop);
      camera(true);
    }
  });
  for (const type of ['pointerout','focusout']) points.addEventListener(type,e=>{
    if (!e.relatedTarget?.closest?.('.star-point')) {
      hoveredPoint=null;
      highlight(null);
    }
  });
  points.addEventListener('click',e=>{
    const b=e.target.closest('.star-point');
    if (!b || (dragged && e.detail)) return;
    if (b.classList.contains('core')) openProfile(selected,b);
    else {
      endRoute();
      select(b.dataset.id,true,b.dataset.from);
      if (e.detail===0) $('.core',points).focus({preventScroll:true});
    }
  });

  function updateNav() {
    $('#starBack').hidden = !trail.length || !!route || stage.dataset.view!=='map';
    $('#chartHint').hidden = !$('#starBack').hidden;
    if (stage.dataset.view==='map') explain();
  }
  function setView(view) {
    stage.dataset.view = view;
    $('#directory').hidden = view!=='list';
    $('#skyChart').hidden = view==='list';
    $('#skySpace').hidden = view==='list';
    if (view==='overview') $('#skyChart').prepend(filters);
    else if (!$('#directory').contains(filters)) $('#directory').prepend(filters);
    $$('#skyView button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
    if (view==='list') filterList();
    else {
      search.value='';
      searchOrigin=null;
      if (view==='overview') updateFilterControls(nodes.filter(n=>role==='all'||n.type===role).length);
      resetZoom();
      drawChart(true);
    }
    updateNav();
  }
  function select(id, record = true, from = selected) {
    if (id!==selected && record) trail.push(selected);
    arrival = describe(from,id);
    selected = id;
    remember(id);
    sfx?.star(nodes.indexOf(byId.get(id)));
    setView('map');
    $('#atlasLive').textContent = arrival?.sentence || byId.get(id).name;
  }
  $('#starBack').onclick = () => { if (trail.length) select(trail.pop(),false); };
  $$('#skyView button').forEach(b => b.onclick=()=>{
    endRoute();
    searchOrigin=null;
    setView(b.dataset.view);
  });

  // The directory doubles as search results. Keep the original view when clearing a query.
  function normalize(s) {
    return s.normalize('NFKD').replace(/[\u0300-\u036f\s.·-]/g,'').replace(/[槍鎗]/g,'枪').toLowerCase();
  }
  function updateFilterControls(count) {
    $('#listCount').textContent = count+' / '+nodes.length;
    $$('#roleFilter button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.role===role)));
  }
  function filterList() {
    const q=normalize(search.value);
    const matches=nodes.filter(n=>(role==='all'||n.type===role) &&
      (!q || [n.name,n.en,n.era,translate(n.name),translate(n.era),window.MJP_I18N_PACKS.translateText(n.name,'zh-CN')]
        .some(v=>v && normalize(v).includes(q))));
    updateFilterControls(matches.length);
    $('#noStars').hidden=!!matches.length;
    $('#skyList').innerHTML=matches.map(n=>`<li>
      <button type="button" class="sky-list-item" data-id="${n.id}" aria-haspopup="dialog">
        <span class="atlas-thumb">${avatar(n)}</span>
        <span class="atlas-record"><strong>${esc(n.name)}</strong><span class="record-meta"><span>${TYPE[n.type].label}</span><span>${esc(n.era)}</span></span></span>
        ${seen.has(n.id)?'<span class="seen-mark" aria-label="已探索">✓</span>':''}
      </button>
      <button type="button" class="locate-star" data-locate="${n.id}" aria-label="在星圖顯示" title="在星圖顯示"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/></svg></button>
    </li>`).join('');
  }
  $('#skyList').onclick=e=>{
    const b=e.target.closest('button');
    if (!b) return;
    if (b.dataset.locate) {
      select(b.dataset.locate);
      stage.scrollIntoView({block:'start', behavior:'instant'});
      $('.core',points)?.focus({preventScroll:true});
    } else openProfile(b.dataset.id,b);
  };
  $$('#roleFilter button').forEach(b=>b.onclick=()=>{
    role=b.dataset.role;
    if (stage.dataset.view==='overview') {
      updateFilterControls(nodes.filter(n=>role==='all'||n.type===role).length);
      highlight(null);
    } else filterList();
  });
  search.addEventListener('input',()=>{
    if (stage.dataset.view!=='list' && search.value) {
      searchOrigin=stage.dataset.view;
      endRoute();
      role='all';
      setView('list');
    } else if (!search.value && searchOrigin) setView(searchOrigin);
    else filterList();
  });
  search.addEventListener('keydown',e=>{
    if (e.key==='Enter' && !e.isComposing && stage.dataset.view==='list') {
      const first=$('.sky-list-item');
      if (first) { e.preventDefault(); openProfile(first.dataset.id,search); }
    }
  });
  $('#clearSearch').onclick=()=>{search.value='';role='all';filterList();search.focus();};
  window.addEventListener('mjp:lang',()=>{if (stage.dataset.view==='list') filterList();});

  // Routes stay on the chart, so the story, the current stop and the next step remain visible.
  $('#routes').innerHTML=routes.map((r,i)=>`<button type="button" data-r="${i}"><span class="route-index" data-no-i18n>${pad(i+1)}</span><span>${esc(r.name)}</span><span class="route-arrow" aria-hidden="true">↗</span></button>`).join('');
  function endRoute() {
    route=null;
    $('#routeShelf').hidden=false;
    $('#routeNote').hidden=true;
    updateNav();
  }
  function showStep() {
    const id=route.steps[step];
    $('#routeShelf').hidden=true;
    const note=$('#routeNote');
    note.hidden=false;
    note.innerHTML=`<div class="route-copy"><div><b data-no-i18n>${pad(step+1)} / ${pad(route.steps.length)}</b><strong>${esc(route.name)}</strong></div><p>${esc(route.note)}</p></div>
      <div class="route-actions"><button type="button" id="stepPrev" ${step?'':'disabled'} aria-label="上一顆星">←</button>
      <button type="button" id="stepNext">${step===route.steps.length-1?'完成導讀':'下一顆星 →'}</button>
      <button type="button" id="leaveRoute" aria-label="退出導讀">×</button></div>`;
    $('#stepPrev').onclick=()=>moveStep(-1);
    $('#stepNext').onclick=()=>moveStep(1);
    $('#leaveRoute').onclick=finishRoute;
    if (drawer.open) {
      arrival=describe(selected,id);
      selected=id;
      drawChart();
      updateNav();
      openProfile(id);
    } else {
      select(id,false);
      $('#stepNext').focus({preventScroll:true});
    }
  }
  function moveStep(dir) {
    if (step+dir<0) return;
    if (step+dir>=route.steps.length) return finishRoute();
    step+=dir;
    showStep();
  }
  function finishRoute() {
    const index=routes.indexOf(route);
    if (drawer.open) closeProfile();
    endRoute();
    $(`[data-r="${index}"]`, $('#routes'))?.focus({preventScroll:true});
  }
  $('#routes').onclick=e=>{
    const b=e.target.closest('button');
    if (!b) return;
    if (selected!==routes[b.dataset.r].steps[0]) trail.push(selected);
    route=routes[b.dataset.r];step=0;
    showStep();
    stage.scrollIntoView({block:'start',behavior:'instant'});
  };

  // Native modal keeps the directory's scroll position and returns to the originating control.
  function openProfile(id, trigger) {
    const n=byId.get(id);
    if (!n) return;
    if (!drawer.open) {
      returnFocus=trigger;
      scrollYBefore=window.scrollY;
      document.body.style.setProperty('--sky-scroll-top',-scrollYBefore+'px');
      document.body.classList.add('sky-profile-open');
    }
    profileId=id;
    remember(id);
    sfx?.star(nodes.indexOf(n));
    profile.innerHTML=window.renderStarProfile({n,meta:TYPE[n.type],links:links.get(id),route,step});
    drawer.hidden=false;
    if (!drawer.open) drawer.showModal();
    const notice=$('.toast');
    if (notice) drawer.append(notice);
    profile.scrollTop=0;
    $('#closeStar').focus({preventScroll:true});
  }
  function closeProfile() {
    if (!drawer.open) return;
    drawer.close();
    drawer.hidden=true;
    const notice=$('.toast',drawer);
    if (notice) document.body.append(notice);
    document.body.classList.remove('sky-profile-open');
    document.body.style.removeProperty('--sky-scroll-top');
    if (stage.dataset.view==='list') {
      const id=returnFocus?.dataset.id;
      filterList();
      if (id) returnFocus=$(`.sky-list-item[data-id="${id}"]`);
    } else if (profileId!==selected) {
      select(profileId);
    }
    window.scrollTo({top:scrollYBefore,behavior:'instant'});
    const fallback=stage.dataset.view==='list'?search:$('.core',points);
    (returnFocus?.isConnected ? returnFocus : fallback)?.focus({preventScroll:true});
  }
  $('#closeStar').onclick=closeProfile;
  drawer.addEventListener('cancel',e=>{e.preventDefault();closeProfile();});
  drawer.addEventListener('click',e=>{if(e.target===drawer) closeProfile();});
  profile.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if (!b) return;
    if (b.dataset.jump) {
      endRoute();
      openProfile(b.dataset.jump);
    } else if (b.id==='savePerson') {
      const n=byId.get(profileId);
      tickets.add({type:'person',key:'person-'+n.id,title:TYPE[n.type].label+'：'+n.name,detail:n.bio,link:'stars.html?star='+n.id});
      const notice=$('.toast'); if(notice) drawer.append(notice);
    } else if (b.id==='modalRouteNext') moveStep(1);
    else if (b.id==='modalRoutePrev') moveStep(-1);
  });
  setView('map');
  if (byId.has(params.get('star'))) openProfile(selected,$('.core',points));
})();
