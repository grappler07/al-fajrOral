const ROOMS = [
  {id:1,type:'private',cap:2,price:12000,bed:'Две кровати',desc:'Отдельный номер с санузлом и душем. Тихое место для отдыха после дороги.',photo:'rooms/1.jpeg'},
  {id:2,type:'private',cap:1,price:12000,bed:'Одноместная кровать',desc:'Одноместный номер с санузлом и душем.',photo:'rooms/2.jpeg'},
  {id:3,type:'private',cap:2,price:12000,bed:'Одна большая кровать',desc:'Номер с большой кроватью, санузел и душ. Окно и естественный свет.',photo:'rooms/3.jpeg'},
  {id:4,type:'private',cap:2,price:12000,bed:'Большая кровать',desc:'Номер с большой кроватью, санузел и душ.',photo:'rooms/4.jpeg'},
  {id:5,type:'private',cap:4,price:12000,bed:'Четыре кровати',desc:'Просторный номер на 4 гостя, санузел и душ.',photo:'rooms/5.jpeg'},
  {id:6,type:'private',cap:2,price:12000,bed:'Уточняется',desc:'Номер с санузлом и душем.',photo:null},
  {id:7,type:'private',cap:1,price:6000,bed:'Кровать',desc:'Экономичный номер с кроватью.',photo:'rooms/7.jpeg'},
  {id:8,type:'shared',cap:6,price:2500,bed:'Двухъярусные кровати',desc:'Общая комната на 6 мест. Нижняя койка 3 000 ₸, верхняя 2 500 ₸.',photo:'rooms/8.jpeg'},
  {id:9,type:'shared',cap:3,price:4000,bed:'Одноместные кровати',desc:'Комната на 3 места, 4 000 ₸ за место.',photo:'rooms/9.jpeg'},
  {id:10,type:'private',cap:1,price:7000,bed:'Одноместная кровать',desc:'Одноместный номер.',photo:'rooms/10.jpeg'},
  {id:11,type:'shared',cap:8,price:2500,bed:'Двухъярусные кровати',desc:'Общая комната на 8 мест. Нижняя койка 3 000 ₸, верхняя 2 500 ₸.',photo:'rooms/11.jpeg'},
  {id:12,type:'private',cap:2,price:8000,bed:'Две кровати',desc:'Номер на 2 гостя с двумя кроватями.',photo:'rooms/12.jpeg'},
  {id:13,type:'private',cap:2,price:8000,bed:'Уточняется',desc:'Номер на 2 гостя.',photo:'rooms/13.jpeg'},
  {id:14,type:'shared',cap:6,price:3000,bed:'Двухъярусные кровати',desc:'Общая комната на 6 мест. Нижняя койка 3 500 ₸, верхняя 3 000 ₸.',photo:'rooms/14.jpeg'},
  {id:15,type:'shared',cap:4,price:2500,bed:'Двухъярусные кровати',desc:'Общая комната на 4 места. Нижняя койка 3 000 ₸, верхняя 2 500 ₸.',photo:'rooms/15.jpeg'},
  {id:16,type:'private',cap:2,price:8000,bed:'Уточняется',desc:'Номер на 2 гостя.',photo:'rooms/16.jpeg'},
  {id:17,type:'private',cap:1,price:7000,bed:'Одноместная кровать',desc:'Одноместный номер.',photo:'rooms/17.jpeg'}
];
const RULES = [
  ['Курение и алкоголь','В гостинице не курят и не распивают спиртное.'],
  ['Выезд до 14:00','Освободите номер до 14:00 в день выезда.'],
  ['Возврат средств','Возврат денежных средств не предусмотрен.'],
  ['Пары','Пары без свидетельства о браке не заселяются.'],
  ['Нетрезвые гости','В нетрезвом состоянии не заселяем.'],
  ['Круглосуточно','Работаем 24 часа в сутки, без выходных.'],
  ['Штраф 10 000 ₸','Такой штраф за нарушение правил проживания.']
];
const fmt = n => n.toLocaleString('ru-RU').replace(/,/g,' ');
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const roomById = id => ROOMS.find(r => r.id === id);
const priceHtml = r => r.type === 'private'
  ? `${fmt(r.price)} ₸ <small>за номер</small>`
  : `от ${fmt(r.price)} ₸ <small>за место</small>`;
const kind = r => r.type === 'private' ? 'Отдельный' : 'Общий';

function roomCard(r){
  const img = r.photo ? `<img src="${r.photo}" alt="Номер ${r.id}" loading="lazy">` : '<span>Фото скоро</span>';
  return `<a class="room-card reveal" href="#room-${r.id}">
    <div class="ph">${img}<span class="tag">${kind(r)}</span></div>
    <div class="rb"><h3>Номер ${r.id}</h3>
    <p class="meta">Мест: ${r.cap} · ${r.bed}</p>
    <p class="price">${priceHtml(r)}</p></div></a>`;
}

function observeReveal(){
  const io = new IntersectionObserver(es => es.forEach(e => {
    if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  }), {threshold:.12});
  $$('.reveal:not(.in)').forEach(el => io.observe(el));
}

function openLightbox(src){
  let lb = $('#lb');
  if(!lb){
    lb = document.createElement('div');
    lb.id = 'lb'; lb.className = 'lb';
    lb.innerHTML = '<button aria-label="Закрыть">&times;</button><img alt="">';
    document.body.appendChild(lb);
    lb.addEventListener('click', e => { if(e.target !== lb.querySelector('img')) lb.classList.remove('open'); });
    document.addEventListener('keydown', e => { if(e.key === 'Escape') lb.classList.remove('open'); });
  }
  lb.querySelector('img').src = src;
  requestAnimationFrame(() => lb.classList.add('open'));
}

// Shared: header state, mobile menu, lightbox triggers
const site = $('.site');
const onScroll = () => site.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', onScroll); onScroll();
const burger = $('.burger'), menu = $('.menu');
burger.addEventListener('click', () => { burger.classList.toggle('open'); menu.classList.toggle('open'); });
$$('.menu a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('open'); menu.classList.remove('open'); }));
document.addEventListener('click', e => {
  const z = e.target.closest('[data-zoom]');
  if(z) openLightbox(z.dataset.zoom);
});

const home = $('#home'), roomView = $('#roomView');

function route(){
  const m = location.hash.match(/^#room-(\d+)$/);
  if(m){ showRoom(+m[1]); return; }
  roomView.hidden = true;
  home.hidden = false;
  const target = location.hash && $(location.hash);
  if(target) target.scrollIntoView(); else scrollTo(0, 0);
}

function showRoom(id){
  const r = roomById(id);
  home.hidden = true;
  roomView.hidden = false;
  scrollTo(0, 0);
  if(!r){
    $('#detail').innerHTML = '<p>Номер не найден. <a class="nav2" href="#rooms">Вернуться к списку номеров</a></p>';
    $('#pn').innerHTML = '';
    $('#similar').innerHTML = '';
    return;
  }
  document.title = `Номер ${r.id} — Аль Фаджр`;
  $('#detail').innerHTML = `
    <div class="big" ${r.photo ? `data-zoom="${r.photo}"` : ''}>${r.photo ? `<img src="${r.photo}" alt="Номер ${r.id}">` : '<div class="ph"><span>Фото скоро</span></div>'}</div>
    <div>
      <p class="eyebrow">${kind(r)} номер</p>
      <h2 style="font-size:2rem;margin:12px 0 16px">Номер ${r.id}</h2>
      <p style="color:var(--muted);margin-bottom:26px">${r.desc}</p>
      <div class="spec">
        <div><span>Тип</span><span>${r.type === 'private' ? 'Отдельный номер' : 'Общая комната'}</span></div>
        <div><span>Вместимость</span><span>${r.cap} ${r.cap === 1 ? 'место' : 'мест'}</span></div>
        <div><span>Кровати</span><span>${r.bed}</span></div>
        <div><span>Стоимость</span><span>${r.type === 'private' ? fmt(r.price) + ' ₸ за номер' : 'от ' + fmt(r.price) + ' ₸ за место'}</span></div>
        <div><span>Выезд</span><span>до 14:00</span></div>
      </div>
      <p style="margin-top:26px;font-family:system-ui,sans-serif;font-size:.9rem;color:var(--muted)">Уточнить условия: +7 747 575 52 82</p>
    </div>`;
  const prev = ROOMS.find(x => x.id === r.id - 1), next = ROOMS.find(x => x.id === r.id + 1);
  $('#pn').innerHTML = `${prev ? `<a href="#room-${prev.id}">← Номер ${prev.id}</a>` : '<span></span>'}
    <a href="#rooms">Все номера</a>
    ${next ? `<a href="#room-${next.id}">Номер ${next.id} →</a>` : '<span></span>'}`;
  $('#similar').innerHTML = ROOMS.filter(x => x.type === r.type && x.id !== r.id).slice(0, 3).map(roomCard).join('');
  observeReveal();
}

function renderCatalog(){
  const list = ROOMS.filter(r => state.type === 'all' || r.type === state.type)
    .sort(state.sort === 'asc' ? (a, b) => a.price - b.price
        : state.sort === 'desc' ? (a, b) => b.price - a.price
        : (a, b) => a.id - b.id);
  $('#grid').innerHTML = list.map(roomCard).join('');
  $('#count').textContent = `Номеров: ${list.length}`;
  $('#empty').hidden = list.length > 0;
  observeReveal();
}

const state = {type: 'all', sort: 'num'};
$('#featured').innerHTML = [3, 5, 8, 12, 7, 17].map(roomById).map(roomCard).join('');
$('#gallery').innerHTML = ROOMS.filter(r => r.photo).map(r =>
  `<button class="gal reveal" data-zoom="${r.photo}" aria-label="Номер ${r.id}"><img src="${r.photo}" alt="Номер ${r.id}" loading="lazy"></button>`).join('');
$('#rules-list').innerHTML = RULES.map(([t, d]) => `<div class="rule reveal"><h3>${t}</h3><p>${d}</p></div>`).join('');
$$('[data-filter]').forEach(b => b.addEventListener('click', () => {
  $$('[data-filter]').forEach(x => x.classList.remove('on'));
  b.classList.add('on'); state.type = b.dataset.filter; renderCatalog();
}));
$('#sort').addEventListener('change', e => { state.sort = e.target.value; renderCatalog(); });
addEventListener('hashchange', route);

renderCatalog();
route();
observeReveal();
