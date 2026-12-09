/* Visit planner: one structured model feeds the screen, saved ticket, PNG and ICS. */
(() => {
  'use strict';
  const {D,$,$$,esc,store,toast,tickets,downloadBlob,shareOrDownload,drawHorse}=window.MJPUI;
  const F=window.MJP_FLOWS,t=F.t,f=F.f,G=D.guide;
  const BUDGETS=[['low','100 以內'],['mid','100–200'],['high','200 以上']];
  const saved=store.get('guideForm',{});
  let venue=saved.venue==='st'?'st':'hv',group=Math.max(1,Math.min(6,Number(saved.group)||3)),budget=['low','mid','high'].includes(saved.budget)?saved.budget:'mid',card=null,stepIndex=0;
  const hk=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Hong_Kong'}));
  const nextWed=new Date(hk);nextWed.setDate(hk.getDate()+((3-hk.getDay()+7)%7||7));
  const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  $('#date').value=saved.date&&saved.date>=iso(hk)?saved.date:iso(nextWed);$('#date').min=iso(hk);
  $('#name').value=saved.name||'';$('#visitor').checked=!!saved.visitor;if(saved.first===false)$('#first').checked=false;
  ['#venue','#group','#budget','#dateNote','#cardOut','#reelImgs','#guideSteps','#reelTitle','#reelDesc'].forEach(s=>$(s)?.setAttribute('data-no-i18n',''));
  function build(){
    const date=$('#date').value;
    if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||isNaN(new Date(date+'T12:00:00+08:00'))){toast(t('請揀日期'));$('#date').focus();return null;}
    return {kind:'entry',date,venue,group,budget,name:$('#name').value.trim(),first:$('#first').checked,visitor:$('#visitor').checked};
  }
  function liveUpdate(){const next=build();if(!next)return;card=next;store.set('guideForm',{...card});render();}
  function segs(){
    if($('#venue')){$('#venue').innerHTML=[['hv','跑馬地夜馬'],['st','沙田日馬']].map(([k,label])=>`<button type="button" data-vn="${k}" aria-pressed="${k===venue}">${esc(t(label))}</button>`).join('');$$('#venue button').forEach(b=>b.addEventListener('click',()=>{venue=b.dataset.vn;segs();dateNote();liveUpdate();}));}
    $('#group').innerHTML=[1,2,3,4,5,6].map(n=>`<button type="button" data-n="${n}" aria-pressed="${n===group}">${n===6?'6+':n}</button>`).join('');
    $('#budget').innerHTML=BUDGETS.map(([k,label])=>`<button type="button" data-b="${k}" aria-pressed="${k===budget}">${esc(t(label))}</button>`).join('');
    $$('#group button').forEach(b=>b.addEventListener('click',()=>{group=Number(b.dataset.n);segs();liveUpdate();}));
    $$('#budget button').forEach(b=>b.addEventListener('click',()=>{budget=b.dataset.b;segs();liveUpdate();}));
  }
  function dateNote(){
    const value=$('#date').value,d=new Date(value+'T12:00:00+08:00');if(isNaN(d)){$('#dateNote').textContent='';return;}
    const day=new Date(value+'T00:00:00').getDay(),month=Number(value.slice(5,7)),v=F.guideVenue(venue),notes=[];
    if(day!==v.idealDay)notes.push(f('你揀咗{day}：{visit}通常喺{usual}，請對照馬會賽期表。',{day:F.date(value,{weekday:'long'}),visit:t(v.visit),usual:t(v.idealLabel)}));
    if(month===7||month===8)notes.push(t('七、八月通常係休賽期，可能冇賽事。'));
    if(month===12)notes.push(t('十二月有國際騎師錦標賽同香港國際賽事，人會特別多。'));
    $('#dateNote').textContent=notes.join(' ');
  }
  function render(){
    if(!card)return;const out=F.guide(card),v=out.v;
    $('#cardOut').innerHTML=`<article class="entry-card" aria-label="${esc(t('入場卡'))}"><div class="stub" style="background:${v.accent}"><span class="pixel">${esc(t('入場卡'))}</span><span class="venue">${esc(t(v.name))}</span><span class="note">${esc(t(v.session)+' · '+F.date(card.date,{weekday:'long'}))}</span><span class="day">${Number(card.date.slice(8))}</span><span class="pixel">${esc(F.date(card.date,{month:'long'}))}</span></div><div class="main"><h3>${esc(out.title)}</h3><p class="note" style="margin:0">${esc(out.summary)} ${G.verify?`<span class="chip verify">${esc(t('時間待核實'))}</span>`:''}</p><dl>${out.rows.map(([label,value])=>`<dt>${esc(label)}</dt><dd>${esc(value)}</dd>`).join('')}</dl><p class="note" style="margin:16px 0 0">${esc(t('18+・本網站唔提供投注服務。第一次去，淨係睇已經好好玩。'))}</p></div></article>`;
    $('#cardActions').hidden=false;
  }
  $('#date').addEventListener('change',()=>{dateNote();liveUpdate();});$('#name').addEventListener('input',liveUpdate);$('#first').addEventListener('change',liveUpdate);$('#visitor').addEventListener('change',liveUpdate);
  $('#guideForm').addEventListener('submit',e=>{e.preventDefault();liveUpdate();if(card)$('#cardOut').scrollIntoView({block:'nearest'});});
  $('#dlPng').addEventListener('click',async()=>{
    if(!card)return;try{
      await document.fonts.ready;
      const model={...card},lang=F.getLang(),out=F.guide(model,lang),c=document.createElement('canvas');c.width=1600;
      let x=c.getContext('2d');x.font='900 42px sans-serif';const titleLines=F.lines(x,out.title,1080,lang);
      x.font='500 28px sans-serif';const summaryLines=F.lines(x,out.summary,1080,lang),rows=out.rows.map(([label,value])=>({label,lines:F.lines(x,value,1080,lang)}));
      const summaryTop=100+titleLines.length*59+20,bodyTop=summaryTop+summaryLines.length*40+42;
      const rowHeight=rows.reduce((sum,r)=>sum+42+r.lines.length*40+28,0);
      c.height=Math.max(900,bodyTop+rowHeight+170);x=c.getContext('2d');const h=c.height;
      x.fillStyle='#0D1018';x.fillRect(0,0,c.width,h);x.fillStyle=out.v.accent;x.fillRect(0,0,340,h);
      x.fillStyle='#111216';
      F.drawText(x,'MA JIU PAO · '+t('入場卡',lang),{x:32,y:75,width:276,maxHeight:100,size:28,weight:700,lang});
      F.drawText(x,t(out.v.name,lang),{x:32,y:190,width:276,maxHeight:130,size:54,weight:900,lang});
      F.drawText(x,t(out.v.session,lang)+' · '+F.date(model.date,{weekday:'long'},lang),{x:32,y:340,width:276,maxHeight:125,size:28,lang});
      x.font='800 170px sans-serif';x.fillText(model.date.slice(8),55,650);
      F.drawText(x,F.date(model.date,{month:'long',year:'numeric'},lang),{x:32,y:710,width:276,maxHeight:120,size:36,weight:700,lang});
      drawHorse(x,75,h-180,1.35,{silk:'#E63946',cap:'#2F5DFF',body:'#111216'});
      F.drawText(x,out.title,{x:400,y:100,width:1080,size:42,weight:900,color:'#F5F2EA',lang});
      F.drawText(x,out.summary,{x:400,y:summaryTop,width:1080,size:28,color:'#A4A096',lang});
      let y=bodyTop;
      rows.forEach(r=>{F.drawText(x,r.label,{x:400,y,width:1080,size:28,weight:700,color:out.v.accent,lang});y+=42;x.font='500 28px sans-serif';x.fillStyle='#F5F2EA';r.lines.forEach(line=>{x.fillText(line,400,y);y+=40;});y+=28;});
      if(G.verify)F.drawText(x,t('時間待核實',lang),{x:400,y:h-115,width:1080,size:24,color:out.v.accent,lang});
      F.drawText(x,t('馬照跑・18+・本網站唔提供投注服務・時間以馬會公布為準',lang),{x:400,y:h-70,width:1080,maxHeight:65,size:24,color:'#A4A096',lang});
      await shareOrDownload(await F.png(c),`majiupao-entry-${model.venue}-${model.date}-${lang}.png`,t('我嘅入場卡',lang));
    }catch{toast(t('圖片未能生成，請再試。'));}
  });
  $('#dlIcs').addEventListener('click',()=>{if(card)downloadBlob(new Blob([F.calendar(card)],{type:'text/calendar;charset=utf-8'}),`majiupao-${card.date}-${F.getLang()}.ics`);});
  $('#saveEntry').addEventListener('click',()=>{if(!card)return;const metadata={...card},source=F.renderTicket({metadata},'zh-HK');tickets.add({type:'entry',key:`entry-${card.venue}-${card.date}`,title:source.title,detail:source.detail,metadata,link:'guide.html'});});
  function showStep(index){stepIndex=index;const s=D.guideSteps[index];$$('#reelImgs img').forEach((im,i)=>im.classList.toggle('active',i===index));$$('#guideSteps button').forEach((b,i)=>b.setAttribute('aria-selected',String(i===index)));$('#reelTitle').textContent=t(s.title);$('#reelDesc').textContent=t(s.desc);}
  function renderSteps(){
    if(!$('#guideSteps')||!$('#reelImgs')||!D.guideSteps?.length)return;
    $('#guideSteps').setAttribute('aria-label',t('入場步驟'));
    $('#reelImgs').innerHTML=D.guideSteps.map((s,i)=>`<img src="${esc(s.img)}" alt="${esc(t(s.title))}" class="${i===stepIndex?'active':''}">`).join('');
    $('#guideSteps').innerHTML=D.guideSteps.map((s,i)=>`<button type="button" role="tab" data-i="${i}" aria-selected="${i===stepIndex}"><b>${esc(s.step)}</b>${esc(t(s.title))}</button>`).join('');
    $$('#guideSteps button').forEach(b=>b.addEventListener('click',()=>showStep(Number(b.dataset.i))));showStep(stepIndex);
  }
  window.addEventListener('mjp:lang',()=>{segs();dateNote();render();renderSteps();});
  segs();dateNote();liveUpdate();renderSteps();
})();
