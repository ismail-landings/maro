/* ══════════════════════════════════════════════
   Maro — кофейня-пекарня · interactions (shared: index + menu)
   ══════════════════════════════════════════════ */
'use strict';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ─────────── MENU DATA ─────────── */
const MENU = [
  // ☕ Кофе
  { cat:'coffee', name:'Эспрессо',              price:600,  emoji:'☕', img:'1510591509098-f4fdc6d0ff04', desc:'Плотный шот свежемолотого зерна.' },
  { cat:'coffee', name:'Американо',             price:750,  emoji:'☕', img:'1485808191679-5f86510681a2', desc:'Эспрессо с горячей водой, мягкий вкус.' },
  { cat:'coffee', name:'Капучино',              price:1100, emoji:'☕', img:'1521302080334-4bebac2763a6', desc:'Эспрессо и нежная молочная пенка.', badges:['hit'] },
  { cat:'coffee', name:'Латте',                 price:1200, emoji:'🥛', img:'1541167760496-1628856ab772', desc:'Шелковистый, на тёплом молоке.' },
  { cat:'coffee', name:'Флэт уайт',             price:1250, emoji:'☕', img:'1517256064527-09c73fc73e38', desc:'Двойной эспрессо и тонкий микропен.' },
  { cat:'coffee', name:'Раф «Ваниль-карамель»', price:1500, emoji:'🍮', img:'1461023058943-07fcbe16d735', desc:'Сливочный раф с тёплой карамелью.', badges:['hit'] },

  // ✨ Авторские напитки
  { cat:'signature', name:'Раф «Солёная фисташка»', price:1650, emoji:'🌰', img:'1447933601403-0c6688de566e', desc:'Фисташковый раф с щепоткой соли.', badges:['new'] },
  { cat:'signature', name:'Лавандовый латте',   price:1550, emoji:'💜', img:'1534778101976-62847782c213', desc:'Латте с ароматом лаванды.' },
  { cat:'signature', name:'Какао «Маршмеллоу»', price:1300, emoji:'🍫', img:'1517578239113-b03992dcdd25', desc:'Горячее какао с зефиром.', badges:['hit'] },
  { cat:'signature', name:'Корица-латте',       price:1450, emoji:'🍂', img:'1559056199-641a0ac8b55e', desc:'Тёплый латте с корицей.', badges:['new'] },
  { cat:'signature', name:'Матча латте',        price:1450, emoji:'🍵', img:'1536256263959-770b48d82b0a', desc:'Японская матча на молоке.' },

  // 🥐 Выпечка
  { cat:'pastry', name:'Круассан классический', price:700,  emoji:'🥐', img:'1555507036-ab1f4038808a', desc:'Слоёный, маслянистый, печём каждое утро.', badges:['hit'] },
  { cat:'pastry', name:'Круассан миндальный',   price:1100, emoji:'🥐', img:'1558961363-fa8fdf82db35', desc:'С нежным миндальным кремом и лепестками.', badges:['hit'] },
  { cat:'pastry', name:'Синнабон с корицей',    price:1200, emoji:'🌀', img:'1509365465985-25d11c17e812', desc:'Воздушная булочка с корицей и глазурью.', badges:['hit'] },
  { cat:'pastry', name:'Булочка с маком',       price:600,  emoji:'🫓', img:'1568254183919-78a4f43a2877', desc:'Мягкая дрожжевая булочка с маком.' },
  { cat:'pastry', name:'Тарт с ягодами',        price:1400, emoji:'🥧', img:'1488477181946-6428a0291777', desc:'Песочная основа, крем и свежие ягоды.', badges:['new'] },
  { cat:'pastry', name:'Эклер ванильный',       price:850,  emoji:'🍥', img:'1505250469679-203ad9ced0cb', desc:'Заварное тесто и ванильный крем.' },
  { cat:'pastry', name:'Слойка с яблоком',      price:750,  emoji:'🍎', img:'1600617953089-e5f44cd5c2a8', desc:'Хрустящая слойка с карамельным яблоком.', badges:['veg'] },
  { cat:'pastry', name:'Киш с лососем',         price:1600, emoji:'🥧', img:'1568051243858-533a607809a5', desc:'Сытный открытый пирог с лососем.' },

  // 🍞 Хлеб
  { cat:'bread', name:'Чиабатта',               price:900,  emoji:'🥖', img:'1549931319-a545dcf3bc73', desc:'Итальянская чиабатта с хрустящей корочкой.', badges:['veg'] },
  { cat:'bread', name:'Багет',                  price:700,  emoji:'🥖', img:'1568471173242-461f0a730452', desc:'Французский багет на закваске.', badges:['veg'] },
  { cat:'bread', name:'Бородинский',            price:650,  emoji:'🍞', img:'1509440159596-0249088772ff', desc:'Ароматный ржаной с кориандром.', badges:['veg'] },
  { cat:'bread', name:'Фокачча с розмарином',   price:1100, emoji:'🌿', img:'1591985666643-1ecc67616d2c', desc:'Мягкая фокачча с оливковым маслом.', badges:['veg','new'] },

  // 🎂 Торты и боксы
  { cat:'cakes', name:'Торт «Красный бархат»',  price:9000,  emoji:'🍰', img:'1578985545062-69928b1d9587', desc:'Бархатные коржи и сливочный крем-чиз. ~1 кг.', badges:['hit'] },
  { cat:'cakes', name:'Чизкейк Нью-Йорк',       price:7000,  emoji:'🧀', img:'1533134242443-d4fd215305ad', desc:'Классический нежно-сливочный. ~1 кг.' },
  { cat:'cakes', name:'Медовик домашний',       price:6500,  emoji:'🍯', img:'1612203985729-70726954388c', desc:'Тонкие коржи и сметанный крем. ~1 кг.', badges:['hit'] },
  { cat:'cakes', name:'Бенто-торт',             price:6000,  emoji:'🎂', img:'1535141192574-5d4897c12636', desc:'Мини-торт на 1–2 персоны с надписью.', badges:['new'] },
  { cat:'cakes', name:'Бокс с макарон (12 шт)', price:7800,  emoji:'🌈', img:'1569864358642-9d1684040f43', desc:'Ассорти французских макарон.', badges:['hit'] },
  { cat:'cakes', name:'Подарочный бокс',        price:12000, emoji:'🎁', img:'1549007994-cb92caebd54b', desc:'Капкейки, печенье и сладости в коробке.' },

  // 🍮 Десерты
  { cat:'dessert', name:'Тирамису',             price:1700, emoji:'🍰', img:'1571877227200-a0d98ea607e9', desc:'Маскарпоне, кофе и какао.', badges:['hit'] },
  { cat:'dessert', name:'Брауни',               price:1200, emoji:'🍫', img:'1606313564200-e75d5e30476c', desc:'Влажный шоколадный брауни.' },
  { cat:'dessert', name:'Чизкейк-баскский',     price:1500, emoji:'🍮', img:'1524351199678-941a58a3df50', desc:'Карамелизованный сверху, нежный внутри.', badges:['new'] },
  { cat:'dessert', name:'Канеле (2 шт)',        price:1200, emoji:'🍯', img:'1499636136210-6f4ee915583e', desc:'Хрустящие французские канеле.' },
  { cat:'dessert', name:'Капкейк',              price:900,  emoji:'🧁', img:'1426869981800-95ebf51ce900', desc:'Воздушный бисквит и крем.' },

  // 🧊 Холодные напитки
  { cat:'cold', name:'Айс-латте',               price:1350, emoji:'🧊', img:'1517701550927-30cf4ba1dba5', desc:'Эспрессо со льдом и молоком.', badges:['hit'] },
  { cat:'cold', name:'Айс-матча',               price:1500, emoji:'🍵', img:'1515823662972-da6a2e4d3002', desc:'Освежающая холодная матча.' },
  { cat:'cold', name:'Лимонад «Цитрус»',        price:1200, emoji:'🍋', img:'1525385133512-2f3bdd039054', desc:'Освежающий, в меру сладкий.', badges:['veg'] },
  { cat:'cold', name:'Какао фраппе',            price:1450, emoji:'🥤', img:'1572490122747-3968b75cc699', desc:'Шоколадный коктейль со льдом.' },
];

const CATEGORIES = [
  { id:'all',       label:'Всё',           emoji:'✦' },
  { id:'coffee',    label:'Кофе',          emoji:'☕' },
  { id:'signature', label:'Авторские',     emoji:'✨' },
  { id:'pastry',    label:'Выпечка',       emoji:'🥐' },
  { id:'bread',     label:'Хлеб',          emoji:'🍞' },
  { id:'cakes',     label:'Торты и боксы', emoji:'🎂' },
  { id:'dessert',   label:'Десерты',       emoji:'🍮' },
  { id:'cold',      label:'Холодные',      emoji:'🧊' },
];

const BADGE_META = {
  hit: { cls:'chip--hit', text:'хит' },
  new: { cls:'chip--new', text:'новинка' },
  veg: { cls:'chip--veg', text:'постное' },
};

const imgURL = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=520&q=70`;
function priceFmt(p){ return p.toLocaleString('ru-RU') + ' ₸'; }

function cardHTML(item, i){
  const badges = (item.badges || [])
    .map(b => `<span class="chip ${BADGE_META[b].cls}">${BADGE_META[b].text}</span>`).join('');
  const delay = Math.min(i * 0.04, 0.5);
  return `
    <article class="mcard" style="animation-delay:${delay}s">
      <div class="mcard__photo">
        <span class="mcard__ph-fallback" aria-hidden="true">${item.emoji}</span>
        ${item.img ? `<img src="${imgURL(item.img)}" alt="${item.name}" loading="lazy" onerror="this.remove()">` : ''}
        ${badges ? `<div class="mcard__badges">${badges}</div>` : ''}
        <span class="mcard__price">${priceFmt(item.price)}</span>
      </div>
      <div class="mcard__info">
        <h3 class="mcard__name">${item.name}</h3>
        <p class="mcard__desc">${item.desc}</p>
      </div>
    </article>`;
}

/* ─────────── FULL MENU (menu.html) ─────────── */
const grid   = document.getElementById('menuGrid');
const tabsEl  = document.getElementById('menuTabs');
const search = document.getElementById('menuSearch');
const empty  = document.getElementById('menuEmpty');

if(grid && tabsEl && search){
  let activeCat = 'all';

  tabsEl.innerHTML = CATEGORIES.map(c =>
    `<button class="menu__tab${c.id==='all'?' active':''}" role="tab" data-cat="${c.id}">
       <span aria-hidden="true">${c.emoji}</span> ${c.label}
     </button>`
  ).join('');

  function renderMenu(){
    const q = search.value.trim().toLowerCase();
    const list = MENU.filter(it => {
      const okCat = activeCat === 'all' || it.cat === activeCat;
      const okQ   = !q || it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q);
      return okCat && okQ;
    });
    grid.innerHTML = list.map(cardHTML).join('');
    if(empty) empty.hidden = list.length > 0;
  }
  renderMenu();

  tabsEl.addEventListener('click', e => {
    const btn = e.target.closest('.menu__tab');
    if(!btn) return;
    activeCat = btn.dataset.cat;
    tabsEl.querySelectorAll('.menu__tab').forEach(t => t.classList.toggle('active', t === btn));
    renderMenu();
  });

  let searchTimer;
  search.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderMenu, 120);
  });
}

/* ─────────── MENU TEASER (index.html) ─────────── */
const teaser = document.getElementById('menuTeaser');
if(teaser){
  const featured = MENU.filter(it => (it.badges || []).includes('hit')).slice(0, 6);
  teaser.innerHTML = featured.map(cardHTML).join('');
}

/* ─────────── PRELOADER ─────────── */
window.addEventListener('load', () => {
  document.getElementById('preloader')?.classList.add('done');
});
setTimeout(() => document.getElementById('preloader')?.classList.add('done'), 3000);

/* ─────────── REVEAL ON SCROLL ─────────── */
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
  });
}, { threshold:0.12, rootMargin:'0px 0px -7% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ─────────── ANIMATED COUNTERS ─────────── */
function animateCount(el){
  const target   = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const suffix   = el.dataset.suffix || '';
  const fmt = v => (decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString('ru-RU')) + suffix;
  if(reduceMotion){ el.textContent = fmt(target); return; }
  const dur = 1600, t0 = performance.now();
  function step(now){
    const p = Math.min((now - t0) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(target * eased);
    if(p < 1) requestAnimationFrame(step);
    else el.textContent = fmt(target);
  }
  requestAnimationFrame(step);
}
const countIO = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if(en.isIntersecting){ animateCount(en.target); countIO.unobserve(en.target); }
  });
}, { threshold:0.5 });
document.querySelectorAll('.stat__num').forEach(el => countIO.observe(el));

/* ─────────── HEADER + SCROLL SPY ─────────── */
const header = document.getElementById('header');
const navLinks = [...document.querySelectorAll('.nav__link')];
const sections = navLinks.map(l => {
  const href = l.getAttribute('href');
  return href && href.startsWith('#') ? document.querySelector(href) : null;
}).filter(Boolean);
const totop = document.getElementById('totop');

function onScroll(){
  const y = window.scrollY;
  if(header) header.classList.toggle('scrolled', y > 20);
  if(totop) totop.classList.toggle('show', y > 700);

  if(sections.length){
    let current = sections[0];
    for(const s of sections){ if(s.offsetTop - 130 <= y) current = s; }
    navLinks.forEach(l => l.classList.toggle('active', current && l.getAttribute('href') === '#' + current.id));
  }
}
window.addEventListener('scroll', onScroll, { passive:true });
onScroll();

if(totop) totop.addEventListener('click', () => window.scrollTo({ top:0, behavior:reduceMotion?'auto':'smooth' }));

/* ─────────── MOBILE NAV ─────────── */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if(burger && nav){
  const closeNav = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded','false'); document.body.style.overflow=''; };
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.addEventListener('click', e => { if(e.target.closest('.nav__link')) closeNav(); });
}

/* ─────────── HERO PARALLAX (blobs) ─────────── */
const blobs = document.querySelectorAll('.hero .blob');
if(blobs.length && !reduceMotion){
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    blobs.forEach((b, i) => { b.style.transform = `translateY(${y * (0.06 + i*0.04)}px)`; });
  }, { passive:true });
}

/* ─────────── POINTER SPOTLIGHT (cards) ─────────── */
if(isFinePointer && !reduceMotion){
  document.querySelectorAll('[data-spotlight]').forEach(group => {
    group.addEventListener('pointermove', e => {
      const card = e.target.closest('.feature,.mcard,.review,.pcard');
      if(!card || !group.contains(card)) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

/* ─────────── MAGNETIC BUTTONS ─────────── */
if(isFinePointer && !reduceMotion){
  document.querySelectorAll('[data-magnetic]').forEach(btn => {
    const strength = 0.32;
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width/2) * strength;
      const y = (e.clientY - r.top - r.height/2) * strength;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });
}

/* ─────────── HERO CARD TILT ─────────── */
const tiltCard = document.querySelector('[data-tilt]');
if(tiltCard && isFinePointer && !reduceMotion){
  const wrap = tiltCard.parentElement;
  wrap.addEventListener('pointermove', e => {
    const r = tiltCard.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    tiltCard.style.transform = `rotateY(${px * 12}deg) rotateX(${-py * 12}deg)`;
  });
  wrap.addEventListener('pointerleave', () => { tiltCard.style.transform = ''; });
}

/* ─────────── IMAGE FALLBACK (offline-safe) ─────────── */
const heroImg = document.querySelector('.herocard__media img');
if(heroImg) heroImg.addEventListener('error', () => heroImg.remove());

document.querySelectorAll('.gallery__item img').forEach(img => {
  img.addEventListener('error', () => {
    const fig = img.closest('.gallery__item');
    img.remove();
    const cap = fig.querySelector('figcaption');
    if(cap){ cap.style.opacity = 1; cap.style.transform = 'none'; }
  });
});

/* ─────────── YEAR ─────────── */
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();
