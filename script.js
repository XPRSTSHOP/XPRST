/* ══════════════════════════════════════════════
   XPRST — renderer. You don't need to edit this.
   ══════════════════════════════════════════════ */

const $  = (s,c=document)=>c.querySelector(s);
const $$ = (s,c=document)=>[...c.querySelectorAll(s)];

/* ---- helper: image that degrades gracefully ---- */
function frame(src, id, cls=''){
  return `<div class="frame ${cls}">
      <img src="${src}" alt="${id}" loading="lazy">
      <span class="frame-ph">${id}</span>
    </div>`;
}
function markEmpty(root){
  $$('img',root).forEach(img=>{
    img.addEventListener('error',()=>img.closest('.frame').classList.add('empty'));
    if(img.complete && img.naturalWidth===0) img.closest('.frame').classList.add('empty');
  });
}

/* ─────────── HERO STACK ─────────── */
function buildHero(){
  const host = $('#heroStack');
  const picks = DESIGNS.filter(d=>d.featured).slice(0,3);
  const list  = picks.length ? picks : DESIGNS.slice(0,3);

  if(!list.length){
    host.innerHTML =
      frame('assets/designs/none1.jpg','XPRST','hs-main') +
      frame('assets/designs/none2.jpg','—','hs-2') +
      frame('assets/designs/none3.jpg','—','hs-3');
    markEmpty(host);
    return;
  }
  host.innerHTML =
    frame(list[0].file, list[0].id, 'hs-main') +
    (list[1] ? frame(list[1].file, list[1].id, 'hs-2') : '') +
    (list[2] ? frame(list[2].file, list[2].id, 'hs-3') : '');
  markEmpty(host);
}

/* ─────────── TICKER ─────────── */
function buildTicker(){
  const t = $('#ticker');
  const html = TICKER.map(x=>`<span>${x}</span>`).join('');
  t.innerHTML = html + html;              // doubled for seamless loop
}

/* ─────────── GALLERY ─────────── */
let activeFilter = 'all';

function buildFilters(){
  const types = ['all', ...new Set(DESIGNS.map(d=>d.type))];
  if(types.length < 2){ $('#filters').style.display='none'; return; }
  $('#filters').innerHTML = types.map(t=>
    `<button class="chip ${t==='all'?'on':''}" data-f="${t}">
       ${t==='all'?'All work':t}
     </button>`).join('');

  $$('#filters .chip').forEach(b=>b.addEventListener('click',()=>{
    $$('#filters .chip').forEach(x=>x.classList.remove('on'));
    b.classList.add('on');
    activeFilter = b.dataset.f;
    $$('#grid .card').forEach(c=>{
      c.classList.toggle('card-hide', activeFilter!=='all' && c.dataset.type!==activeFilter);
    });
  }));
}

function buildGrid(){
  const g = $('#grid');
  if(!DESIGNS.length){
    g.innerHTML = `<p style="color:var(--ash);font-family:var(--mono);font-size:12px;letter-spacing:.1em">
      ADD YOUR DESIGNS IN data.js</p>`;
    return;
  }
  g.innerHTML = DESIGNS.map((d,i)=>`
    <article class="card reveal" data-type="${d.type}" data-i="${i}">
      ${frame(d.file, d.id, 'card-media')}
      <div class="card-info">
        <div>
          <p class="card-id">${d.id}</p>
          <p class="card-title">${d.title}</p>
        </div>
        <p class="card-gar">${d.garment}</p>
      </div>
    </article>`).join('');

  markEmpty(g);
  $$('#grid .card').forEach(c=>c.addEventListener('click',()=>openLb(+c.dataset.i)));
}

/* ─────────── LIGHTBOX ─────────── */
function openLb(i){
  const d = DESIGNS[i]; if(!d) return;
  $('#lbInner').innerHTML = `
    ${frame(d.file, d.id)}
    <div class="lb-meta">
      <p class="lb-id">BUILD ${d.id}</p>
      <h3 class="lb-title">${d.title}</h3>
      <p class="lb-story">${d.story||''}</p>
      <p class="lb-gar">${d.garment}</p>
    </div>`;
  $('#lb').classList.add('on');
  $('#lb').setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  markEmpty($('#lbInner'));
}
function closeLb(){
  $('#lb').classList.remove('on');
  $('#lb').setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}
$('#lbClose').addEventListener('click',closeLb);
$('#lb').addEventListener('click',e=>{ if(e.target.id==='lb') closeLb(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeLb(); });

/* ─────────── PRICING ─────────── */
function buildPricing(){
  $('#prices').innerHTML = SITE.plans.map(p=>`
    <div class="plan reveal ${p.featured?'best':''}">
      ${p.badge?`<span class="plan-badge">${p.badge}</span>`:''}
      <h3>${p.name}</h3>
      <p class="plan-note">${p.note||''}</p>
      <p class="plan-price">${p.price}</p>
      <ul>${p.includes.map(x=>`<li>${x}</li>`).join('')}</ul>
      <div class="plan-cta"><a href="#start" class="btn ${p.featured?'btn-accent':'btn-line'}">Start This One</a></div>
    </div>`).join('');
  $('#priceNote').textContent = SITE.priceNote || '';
}

/* ─────────── FAQ ─────────── */
function buildFaq(){
  $('#faq-list').innerHTML = SITE.faq.map((f,i)=>`
    <div class="qa reveal">
      <button class="qa-q" aria-expanded="false">
        <span>${f.q}</span><span class="qa-ico">+</span>
      </button>
      <div class="qa-a"><p>${f.a}</p></div>
    </div>`).join('');

  $$('#faq-list .qa').forEach(qa=>{
    const btn=$('.qa-q',qa), ans=$('.qa-a',qa);
    btn.addEventListener('click',()=>{
      const open = qa.classList.toggle('open');
      btn.setAttribute('aria-expanded',open);
      ans.style.maxHeight = open ? ans.scrollHeight+'px' : 0;
    });
  });
}

/* ─────────── CTA + FOOTER ─────────── */
function buildCta(){
  const ig = `https://instagram.com/${SITE.instagram}`;
  const fb = `https://facebook.com/${SITE.facebook}`;
  const mail = `mailto:${SITE.email}?subject=XPRST%20—%20I%20have%20an%20idea`;

  $('#ctaBtns').innerHTML = `
    <a href="${ig}" target="_blank" class="btn btn-accent">DM on Instagram</a>
    <a href="${fb}" target="_blank" class="btn btn-line">Message on Facebook</a>
    <a href="${mail}" class="btn btn-line">Email Me</a>`;

  $('#ctaFine').textContent =
    `Replies within a couple hours · ${SITE.hours} · Shipping from ${SITE.location} to all 50 states`;

  $('#footLinks').innerHTML = `
    <a href="${ig}" target="_blank">Instagram</a>
    <a href="${fb}" target="_blank">Facebook</a>
    <a href="${mail}">Email</a>`;

  $('#footMeta').innerHTML =
    `${SITE.location} · Ships nationwide<br>© ${new Date().getFullYear()} XPRST — every build is custom`;
}

/* ─────────── NAV + REVEAL ─────────── */
function initObservers(){
  addEventListener('scroll',()=>$('#nav').classList.toggle('stuck',scrollY>20),{passive:true});

  const io = new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:.12,rootMargin:'0px 0px -60px'});

  $$('.reveal').forEach((el,i)=>{
    el.style.transitionDelay = Math.min(i%4*70,210)+'ms';
    io.observe(el);
  });
}

/* ─────────── BOOT ─────────── */
buildHero();
buildTicker();
buildFilters();
buildGrid();
buildPricing();
buildFaq();
buildCta();
initObservers();
