const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const money = amount => '₦' + amount.toLocaleString('en-NG');
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const escapeText = text => String(text).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[char]);

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem('sahel:shop:' + key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, data) {
  try { localStorage.setItem('sahel:shop:' + key, JSON.stringify(data)); }
  catch { notify('Storage unavailable. Changes will last for this visit only.'); }
}
let toastTimer;
function notify(text) {
  clearTimeout(toastTimer);
  $('#toast').textContent = text;
  $('#toast').hidden = false;
  toastTimer = setTimeout(() => $('#toast').hidden = true, 2600);
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return 'Copied!'; }
  catch { return 'Copy manually: ' + text; }
}
$('#offer').onclick = async () => notify(await copy('SAHEL10'));
function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  $('#theme').innerHTML = icon(dark ? 'sun' : 'moon');
  $('#theme').setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  save('dark', dark);
}
setTheme(read('dark', false));
$('#theme').onclick = () => setTheme(!document.documentElement.classList.contains('dark'));

// Catalog data. Every row identifies a primary and alternate product photograph.
const groups = [
  ['Tops & Hoodies','Tops & Hoodies','#f97316'],
  ['Trousers','Trousers & Joggers','#689055'],
  ['Dresses','Gowns, Floral Dresses & Blouses','#e8538d'],
  ['Jerseys','Jerseys','#2563eb'],
  ['Footwear','Footwear','#8766d9'],
  ['Headwear','Headwear & Scarves','#d97706'],
  ['Jewelry','Jewelry','#bd8933'],
  ['Essentials','Underwear & Essentials','#d25875']
];
const departments = ['All','Women','Men','Unisex'];
const sizes = ['S','M','L','XL','XXL'];
const guides = [
  'Chest (cm): 88 / 94 / 100 / 106 / 112',
  'Waist (cm): 72 / 78 / 84 / 90 / 96',
  'Bust (cm): 82 / 88 / 94 / 100 / 106',
  'Chest (cm): 90 / 96 / 102 / 108 / 114',
  'EU shoe size: 36–37 / 38–39 / 40–41 / 42–43 / 44–45',
  'Head circumference (cm): 54 / 56 / 58 / 60 / 62',
  'Jewelry is sized by length or diameter.',
  'Waist (cm): 68 / 74 / 80 / 86 / 92'
];
const colors = {
  Orange:'#f9660a',Blue:'#2148a2',Emerald:'#078345',Purple:'#532085',Pink:'#e995b3',Black:'#19191c',
  Sky:'#98b5ea',Sage:'#739489',Olive:'#535237',Sand:'#d6c2aa',Caramel:'#99623d',Navy:'#1b2845',
  Grey:'#b1adaf',Charcoal:'#48474e',Denim:'#8da9cb',Green:'#29764b',Berry:'#eb2363',Wine:'#980526',
  Peach:'#ef9468',Yellow:'#f8cf23',White:'#fff',Red:'#c91a22',Brown:'#633d2e',Mustard:'#dc9306',
  Rose:'#ce9295',Rust:'#b64925',Gold:'#cb9235',Silver:'#bfc1c6',Blush:'#e6bbb2',Lilac:'#b8a8d5',Cream:'#f1e8d4'
};
const products = [
  ['Sunburst Graphic Tee',3,28,'Orange','Blue','Boxy cotton jersey with an oversized sun print.',4.9],
  ['Oversized Fleece Hoodie',3,42,'Emerald','Purple','Brushed cotton fleece, a lined hood and deep pouch pocket.',4.8],
  ['Ribbed Crop Top',1,16,'Pink','Black','Stretch rib knit with a close fit and short sleeves.',4.7],
  ['Striped Oxford Shirt',2,32,'Sky','Sage','Relaxed woven cotton with a button-down collar.',4.6],
  ['Utility Cargo Trousers',1,38,'Olive','Sand','Wide-leg cotton twill with generous side pockets.',4.9],
  ['Tailored Pleat Trousers',2,40,'Caramel','Navy','Pressed front pleats and a tapered ankle in a soft suiting weave.',4.8],
  ['Daily Fleece Joggers',3,29,'Grey','Charcoal','Relaxed fleece with elasticated cuffs and a drawstring waist.',4.6],
  ['Wide Leg Jeans',1,36,'Denim','Black','High-rise washed denim with a full-length wide leg.',4.7],
  ['Floral Wrap Maxi Dress',1,45,'Green','Berry','Flowing printed viscose with a tie waist and flutter sleeves.',4.9],
  ['Satin Evening Gown',1,62,'Wine','Emerald','Bias-cut satin with slim straps and a softly draped neckline.',4.8],
  ['Chiffon Blouse',1,24,'Peach','Blue','Airy chiffon with gathered sleeves and a ruched neckline.',4.7],
  ['Summer Mini Dress',1,34,'Yellow','White','Light cotton sundress with a gathered skirt and a fitted bodice.',4.6],
  ['Naija Retro Jersey',3,26,'Green','Black','Retro football shirt in breathable mesh with a contrast V-neck.',4.9],
  ['City Football Jersey',1,25,'Blue','Orange','Lightweight quick-dry fabric with a streamlined cut.',4.7],
  ['23 Basketball Jersey',2,27,'Red','Purple','Loose sleeveless mesh with contrast piping and a varsity number.',4.8],
  ['Away Football Jersey',2,25,'Yellow','Emerald','Modern athletic knit with a ribbed neckline.',4.7],
  ['Cloud Foam Slides',3,18,'Emerald','Black','Contoured one-piece slides with a cushioned sole.',4.7],
  ['Pace Chunky Sneakers',3,55,'Blue','Red','Layered mesh and contrast panels on a sculpted rubber sole.',4.9],
  ['Ankle Strap Block Heels',1,39,'Red','Black','Open-toe sandals with a stable heel and buckle strap.',4.8],
  ['Classic Penny Loafers',2,52,'Brown','Black','Polished leather upper with a traditional penny strap.',4.6],
  ['Rib Knit Beanie',3,12,'Mustard','Green','Soft rib knit with a turn-up cuff.',4.8],
  ['Cable Knit Headwarmer',1,10,'Rose','Blue','Chunky twisted knit with a stretch fit.',4.6],
  ['Mosaic Silk Scarf',1,21,'Navy','Red','Lightweight patterned silk with rolled edges.',4.9,'Square width (cm): 55 / 65 / 75 / 85 / 95'],
  ['Washed Cotton Cap',3,18,'Rust','Navy','Six-panel cotton cap with an adjustable back strap.',4.7],
  ['Cuban Link Chain',3,32,'Gold','Silver','Polished stainless steel links with a clasp.',4.8,'Length (cm): 40 / 45 / 50 / 55 / 60'],
  ['Minimal Stacking Rings',3,15,'Gold','Silver','Two fine polished bands to stack or wear separately.',4.6,'Inside diameter (mm): 15 / 16 / 17 / 18 / 19'],
  ['Sculpted Hoop Earrings',1,16,'Gold','Silver','Rounded hollow hoops with a hinged closure.',4.8,'Diameter (mm): 15 / 20 / 25 / 30 / 35'],
  ['Studio Dial Wristwatch',2,69,'Silver','Gold','A navy face and a stainless steel bracelet with removable links.',4.9,'Wrist (cm): 15 / 16 / 17 / 18 / 19'],
  ['Boxer Briefs · 3 Pack',2,21,'Black','Grey','Stretch cotton jersey with a wide elastic waistband.',4.7],
  ['Seamless Bralette Set',1,25,'Blush','Sky','Ribbed seamless bralette with matching lounge shorts.',4.8],
  ['Soft Lounge Set',1,35,'Lilac','Sage','Relaxed button-up pajama shirt with matching trousers.',4.9],
  ['Crew Socks · 3 Pack',3,12,'Cream','Black','Cushioned cotton socks with a ribbed cuff.',4.7,guides[4]]
].map(([name,dept,base,first,second,description,rating,guide], id) => ({
  id, name, dept:departments[dept], base:base*1000, shades:[first,second], description, rating,
  group:Math.floor(id/4), guide:guide || guides[Math.floor(id/4)], size:1, color:0
}));
const price = (p, size=p.size) => p.base + (size - 1) * 2000;
const photo = (p, color=p.color) => `<img src="assets/shop/${color ? 'alt':'item'}${p.id}.webp" alt="${p.name} in ${p.shades[color]}">`;
const newItems = [0,2,5,7,8,11,12,14,17,18,20,22,24,26,28,29];
const saved = new Set(read('wishlist', []));
const quick = $('#quick');
const campaigns = [
  ['New season','Fresh fits.','Bold moves.','Everyday essentials and standout styles for everyone.','Shop New Arrivals','Orange track jacket and emerald striped polo'],
  ['The dress edit','Sunshine','in bloom.','Discover dresses and soft layers for days out.','Shop Dresses','Coral floral sundress on a peach background'],
  ['Match day','Game on.','Style on.','Football favourites and throwback court classics.','Shop Jerseys','Green and white jersey with football']
];
let slide = 0;
$('.dots').innerHTML = campaigns.map((_,i)=>`<button aria-label="Collection ${i+1}"></button>`).join('');
function showSlide(i) {
  slide = (i + campaigns.length) % campaigns.length;
  const [tag,title,accent,copy,cta,alt] = campaigns[slide];
  $('.hero').dataset.slide = slide;
  $('.hero img').src = 'assets/shop/banner'+slide+'.webp';
  $('.hero img').alt = alt;
  $('.tag span').textContent = tag;
  $('h1').innerHTML = title+'<br><em>'+accent+'</em>';
  $('.copy p').textContent = copy;
  $('#hero-shop span').textContent = cta;
  $$('.dots button').forEach((b,n) => b.setAttribute('aria-pressed',n===slide));
}
$$('.dots button').forEach((b,i)=> b.onclick = () => showSlide(i));
$$('.arrows button').forEach((b,i)=> b.onclick = () => showSlide(slide+(i?1:-1)));
showSlide(0);

function choices(p) {
  return `<div class="price" aria-live="polite">${money(price(p))}</div>
    <div class="swatches" role="group" aria-label="Colour">${p.shades.map((name,i) =>
      `<button data-color="${i}" title="${name}" aria-label="${name}" style="--chip:${colors[name]}" aria-pressed="${p.color===i}"></button>`).join('')}
      <span>${p.shades[p.color]}</span></div>
    <div class="sizes" role="group" aria-label="Size">${sizes.map((size,i) =>
      `<button data-size="${i}" aria-pressed="${p.size===i}">${size}</button>`).join('')}</div>
    <button class="primary add" aria-live="polite">Add to Bag</button>`;
}
function rating(p) {
  return `<div class="rating" title="Sample rating"><span class="stars">★★★★★</span> ${p.rating} · ${p.dept}</div>`;
}
function card(p) {
  return `<article data-id="${p.id}">
    <div class="photo"><button class="open-product" aria-label="View ${p.name}">${photo(p)}</button>
    <button class="favorite" aria-label="Save ${p.name}" aria-pressed="${saved.has(p.id)}">${icon('heart')}</button>
    <button class="view open-product">Quick View</button></div>
    ${rating(p)}<h3>${p.name}</h3>${choices(p)}</article>`;
}
const home = $('#home');
const catalog = $('#catalog');
const catalogGrid = $('#catalog .grid');
const trending = [0,8,17,12];
const collections = {
  Women: {title:"Women's Collection", matches:p=>p.dept==='Women' || p.dept==='Unisex'},
  Men: {title:"Men's Collection", matches:p=>p.dept==='Men'},
  Unisex: {title:'Unisex Collection', matches:p=>p.dept==='Unisex'},
  New: {title:'New In', matches:p=>newItems.includes(p.id)},
  Best: {title:'Best Sellers', matches:p=>p.rating>=4.8},
  Wishlist: {title:'Wishlist', matches:p=>saved.has(p.id)}
};
let route = {};

$('.categories').innerHTML = groups.map(([label],i)=>`<button><img src="assets/shop/category${i}.webp" alt="">${label}</button>`).join('');
$('#departments').innerHTML = departments.map(d=>`<button>${d}</button>`).join('');

function updateWishlist() {
  $('#saved b').hidden = !saved.size;
  $('#saved b').textContent = saved.size;
}

function sortCards() {
  if (!route.sort) return;
  const direction = route.sort==='desc' ? -1 : 1;
  const cards = [...catalogGrid.children];
  const ordered = [...cards].sort((left,right)=>{
    const a = products[left.dataset.id], b = products[right.dataset.id];
    return direction*(price(a)-price(b)) || a.id-b.id;
  });
  if (ordered.some((card,i)=>card!==cards[i])) {
    const active = document.activeElement;
    catalogGrid.replaceChildren(...ordered);
    if (catalogGrid.contains(active)) active.focus({preventScroll:true});
  }
}

function renderCatalog() {
  const {collection, category, query, sort} = route;
  const scope = collections[collection];
  const words = query.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
  const pool = products.filter(p=>{
    if (scope && !scope.matches(p)) return false;
    if (!query) return true;
    const text = [p.name,p.description,p.dept,groups[p.group][1],...p.shades].join(' ').toLowerCase();
    const tokens = text.split(/[^\p{L}\p{N}]+/u);
    if (!words.length) return false;
    return words.every(word=>tokens.some(token=>token.startsWith(word)));
  });
  const matches = pool.filter(p=>!category || groups[p.group][0]===category);
  if (collection==='Women') {
    matches.sort((a,b)=>Number(a.dept==='Unisex')-Number(b.dept==='Unisex'));
  }
  const title = scope?.title || (query && 'Results for “'+query+'”') || groups.find(g=>g[0]===category)?.[1] || 'All Products';
  $('#collection-title').textContent = title;
  document.title = title + ' — SAHEL STUDIO';
  $('#item-count').textContent = matches.length + (matches.length===1 ? ' item' : ' items');
  $('#empty').hidden = matches.length>0;
  $('#empty h2').textContent = collection==='Wishlist' && !pool.length ? 'Your wishlist is empty' : 'No matching products';
  $('#sort').value = sort;
  $('.sort span').textContent = {asc:'Low to High',desc:'High to Low'}[sort] || 'Sort by';

  const available = groups.filter(([label],i)=>label===category || pool.some(p=>p.group===i));
  const labels = ['',...available.map(g=>g[0])];
  $('#pills').innerHTML = labels.map(label=>
    `<button data-category="${label}" aria-pressed="${category===label}">${label || 'All'}</button>`
  ).join('');
  const pill = $('#pills [aria-pressed=true]');
  const strip = $('#pills');
  strip.scrollLeft += pill.getBoundingClientRect().left - strip.getBoundingClientRect().left - (strip.clientWidth-pill.offsetWidth)/2;
  catalogGrid.innerHTML = matches.map(card).join('');
  sortCards();
}

function enter(view) {
  view.classList.remove('enter');
  void view.offsetWidth;
  view.classList.add('enter');
}

// Store view state in the URL so deep links, refresh and browser navigation agree.
function renderRoute(focus=false) {
  const [screen, params] = location.hash.slice(1).split('?');
  const showingCatalog = screen==='catalog';
  const values = new URLSearchParams(params);
  const collection = values.get('collection');
  route = {
    collection: Object.hasOwn(collections,collection) ? collection : '',
    category: groups.find(g=>g[0]===values.get('category'))?.[0] || '',
    sort: ['asc','desc'].includes(values.get('sort')) ? values.get('sort') : '',
    query: values.get('query') || ''
  };
  const changed = home.hidden !== showingCatalog;
  home.hidden = showingCatalog;
  catalog.hidden = !showingCatalog;
  $('#search input').value = route.query;
  $$('#departments button').forEach(b=>b.setAttribute('aria-pressed',showingCatalog ? b.textContent===route.collection : b.textContent==='All'));
  for (const [id,name] of [['new','New'],['best','Best'],['saved','Wishlist']]) {
    $('#'+id).setAttribute('aria-pressed',showingCatalog && route.collection===name);
  }
  if (showingCatalog) {
    $('#trending .grid').replaceChildren();
    renderCatalog();
    enter(catalog);
    if (focus) $('#collection-title').focus({preventScroll:true});
  } else {
    catalogGrid.replaceChildren();
    document.title = 'SAHEL STUDIO — Fashion for everyone';
    if (changed || !$('#trending article')) $('#trending .grid').innerHTML = trending.map(id=>card(products[id])).join('');
    if (changed) enter(home);
    if (focus && screen==='top') $('.logo').focus({preventScroll:true});
  }
  const anchor = !showingCatalog && document.getElementById(screen);
  if (anchor && home.contains(anchor)) anchor.scrollIntoView();
  else {
    // Cancel any small focus scroll left by the mobile search keyboard.
    const nearTop = window.scrollY <= $('header').offsetHeight;
    window.scrollTo({top:0,behavior:nearTop ? 'instant' : 'auto'});
  }
}

function navigate(hash,replace=false) {
  if (hash!==location.hash) {
    if (replace) history.replaceState(history.state,'',hash);
    else history.pushState({fromHome:!home.hidden},'',hash);
  }
  renderRoute(true);
}
function browse(options={},replace=false) {
  const params = new URLSearchParams();
  for (const [key,value] of Object.entries(options)) if (value) params.set(key,value);
  navigate('#catalog'+(params.size?'?'+params:''),replace);
}
function backToStore() {
  if (history.state?.fromHome && !catalog.hidden) history.back();
  else navigate('#top');
}
history.scrollRestoration = 'manual';
window.addEventListener('popstate',()=>renderRoute(true));
$$('a[href^="#"]').forEach(link=>link.onclick=event=>{
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  navigate(link.hash);
});
$('#store').onclick = backToStore;
$$('#departments button').forEach(b=> b.onclick = () => b.textContent==='All' ? navigate('#top') : browse({collection:b.textContent}));
$$('.categories button').forEach((b,i)=> b.onclick = ()=> browse({category:groups[i][0]}));
$('#new').onclick = () => browse({collection:'New'});
$('#best').onclick = () => browse({collection:'Best'});
$('#saved').onclick = () => route.collection==='Wishlist' ? backToStore() : browse({collection:'Wishlist'});
$('#hero-shop').onclick = () => slide ? browse({category:groups[slide+1][0]}) : $('#new').click();
$('#all').onclick = $('#more').onclick = $('#empty button').onclick = () => browse();
$('#pills').onclick = event=>{
  const button = event.target.closest('button');
  if (!button || button.dataset.category===route.category) return;
  browse({...route,category:button.dataset.category},true);
  $('#pills [aria-pressed=true]').focus({preventScroll:true});
};
$('#sort').onchange = event=>{
  browse({...route,sort:event.target.value},true);
  $('#sort').focus({preventScroll:true});
};
$('#search').onsubmit = event=>{
  event.preventDefault();
  const query = $('#search input').value.trim();
  $('#search input').blur();
  const department = departments.find(name=>name.toLowerCase()===query.toLowerCase());
  const category = groups.find(([name])=>name.toLowerCase()===query.toLowerCase());
  if (department==='All') navigate('#top');
  else if (department) browse({collection:department});
  else if (/^jerseys?$/i.test(query)) browse({category:'Jerseys'});
  else if (category) browse({category:category[0]});
  else browse({query});
};
$('#search input').onsearch = event => { if (!event.target.value && route.query) browse(); };
document.addEventListener('keydown',event=>{
  if (event.key==='/' && !event.target.matches('input,textarea,select') && !$('dialog[open]')) {
    event.preventDefault();
    $('#search input').focus();
  }
});
updateWishlist();
renderRoute();

function openProduct(p) {
  const box = $('#product');
  box.dataset.id = p.id;
  box.innerHTML = photo(p)+`<div><h2>${p.name}</h2>${rating(p)}<p>${p.description}</p>
    <details><summary>Size guide</summary>S / M / L / XL / XXL<br>${p.guide}</details>
    ${choices(p)}<button class="link" id="view-bag" hidden>View bag</button></div>`;
  $('#view-bag').onclick = () => { quick.close(); $('#bag').click(); };
  quick.showModal();
  quick.scrollTop = 0;
}
function syncProduct(p) {
  $$('[data-id="'+p.id+'"]').forEach(box=>{
    box.querySelector('img').outerHTML = photo(p);
    box.querySelector('.price').textContent = money(price(p));
    box.querySelector('.swatches span').textContent = p.shades[p.color];
    for (const key of ['size','color']) {
      box.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',+b.dataset[key]===p[key]));
    }
    resetAdd(box.querySelector('.add'));
  });
}
function resetAdd(b) {
  clearTimeout(b.timer);
  b.classList.remove('added');
  b.textContent = 'Add to Bag';
}
document.addEventListener('click',event=>{
  const b = event.target.closest('[data-id] button');
  if (!b) return;
  const p = products[b.closest('[data-id]').dataset.id];
  if (b.matches('.open-product')) openProduct(p);
  if (b.matches('.favorite')) {
    if (saved.has(p.id)) saved.delete(p.id); else saved.add(p.id);
    save('wishlist',[...saved]);
    b.setAttribute('aria-pressed',saved.has(p.id));
    updateWishlist();
    if (route.collection==='Wishlist') renderCatalog();
  }
  if (b.matches('[data-size],[data-color]')) {
    if (b.dataset.size !== undefined) p.size = +b.dataset.size;
    else p.color = +b.dataset.color;
    syncProduct(p);
    if (b.matches('[data-size]')) sortCards();
  }
  if (b.matches('.add')) {
    changeQty([p.id,p.color,p.size].join(':'),1);
    clearTimeout(b.timer);
    b.textContent='Added ✓';
    b.classList.add('added');
    b.timer=setTimeout(()=>resetAdd(b),1500);
    if (quick.open) $('#view-bag').hidden=false;
  }
});

// Each region lists a base courier quote followed by major cities.
const regions = {
  Lagos:[1800,'Ikeja','Lagos Island','Lekki','Victoria Island','Yaba','Surulere','Ikorodu','Ajah','Epe'],
  'Abuja FCT':[2200,'Abuja','Garki','Wuse','Maitama','Gwarinpa','Kubwa','Gwagwalada'],
  Kano:[3500,'Kano','Wudil','Bichi'], Rivers:[3200,'Port Harcourt','Obio-Akpor','Bonny'],
  Oyo:[2300,'Ibadan','Oyo','Ogbomoso'], Kaduna:[3400,'Kaduna','Zaria','Kafanchan'],
  Enugu:[3000,'Enugu','Nsukka','Udi'], Delta:[2900,'Asaba','Warri','Sapele'],
  Abia:[3100,'Umuahia','Aba'], Adamawa:[4500,'Yola','Mubi'], 'Akwa Ibom':[3500,'Uyo','Eket'],
  Anambra:[3000,'Awka','Onitsha','Nnewi'], Bauchi:[3900,'Bauchi','Azare'], Bayelsa:[3500,'Yenagoa','Ogbia'],
  Benue:[3300,'Makurdi','Gboko'], Borno:[4800,'Maiduguri','Biu'], 'Cross River':[3800,'Calabar','Ogoja'],
  Ebonyi:[3300,'Abakaliki','Afikpo'], Edo:[2700,'Benin City','Auchi'], Ekiti:[2500,'Ado-Ekiti','Ikere'],
  Gombe:[4100,'Gombe','Kaltungo'], Imo:[3100,'Owerri','Orlu'], Jigawa:[3800,'Dutse','Hadejia'],
  Katsina:[3800,'Katsina','Daura'], Kebbi:[4000,'Birnin Kebbi','Argungu'], Kogi:[2800,'Lokoja','Okene'],
  Kwara:[2400,'Ilorin','Offa'], Nasarawa:[3100,'Lafia','Keffi'], Niger:[3100,'Minna','Suleja'],
  Ogun:[2000,'Abeokuta','Ota','Ijebu Ode'], Ondo:[2500,'Akure','Ondo'], Osun:[2400,'Osogbo','Ile-Ife'],
  Plateau:[3400,'Jos','Bukuru'], Sokoto:[4200,'Sokoto','Wamako'], Taraba:[4400,'Jalingo','Wukari'],
  Yobe:[4600,'Damaturu','Potiskum'], Zamfara:[4200,'Gusau','Kaura Namoda']
};
const banks = ['GTBank','Access Bank','Zenith Bank','OPay','PalmPay'];
const methods = [
  ['Card Payment','Paystack / Flutterwave · Visa, Mastercard, Verve'],
  ['Instant Bank Transfer','GTBank, Access, Zenith, OPay and PalmPay'],
  ['Pay on Delivery','Pay the courier when your items arrive'],
  ['Order via WhatsApp','Prepare a message to share after confirmation']
];
const drawer = $('#drawer');
const delivery = $('#delivery');
const {state,city} = delivery.elements;
const bag = new Map();
const orders = read('orders',{});
for (const [key,qty] of Object.entries(read('cart',{}))) {
  if (/^\d+:[01]:[0-4]$/.test(key) && products[key.split(':')[0]] && Number.isSafeInteger(qty) && qty>0) bag.set(key,qty);
}
let stage=0, discount=false, method=0;
function lines() {
  return [...bag].map(([key,qty])=>{
    const [id,color,size] = key.split(':').map(Number);
    const p = products[id];
    return {key,qty,p,color,size,unit:price(p,size),variant:p.shades[color]+' · Size '+sizes[size]};
  });
}
function changeQty(key,delta) {
  const qty=(bag.get(key)||0)+delta;
  if (qty>0) bag.set(key,qty); else bag.delete(key);
  save('cart',Object.fromEntries(bag));
  if (!bag.size) resetPromo();
  renderCart();
}
function renderCart() {
  const count = [...bag.values()].reduce((a,b)=>a+b,0);
  $('#count').textContent = count;
  $('#bag').setAttribute('aria-label','Shopping bag, '+count+' items');
  $('#items').innerHTML = !count ? '<p>Your bag is empty. Explore the latest arrivals to get started.</p>' :
    lines().map(({key,qty,p,color,unit,variant})=>`<div class="row" data-key="${key}">
      ${photo(p,color)}<div><h3>${p.name}</h3><p class="muted">${variant}</p>
      <strong>${money(unit)}</strong> each · ${money(unit*qty)}
      <div class="qty"><button aria-label="Decrease ${p.name}" data-change="-1">−</button>${qty}
      <button aria-label="Increase ${p.name}" data-change="1">+</button>
      <button class="remove" data-change="-${qty}">Remove</button></div></div></div>`).join('');
  $('#promo').hidden = !count;
  $('#advance').disabled = !count && stage===0;
  totals();
}
$('#items').onclick=event=>{
  const button=event.target.closest('[data-change]');
  if (!button) return;
  const key=button.closest('.row').dataset.key;
  changeQty(key,+button.dataset.change);
  const next=$(`[data-key="${key}"] [data-change="${button.dataset.change}"]`);
  (next || $('#drawer .close')).focus({preventScroll:true});
};
function resetPromo() {
  discount=false;
  $('#promo').reset();
  $('#promo output').textContent='';
}
$('#promo').onsubmit=event=>{
  event.preventDefault();
  discount=$('#coupon').value.trim().toUpperCase()==='SAHEL10';
  $('#promo output').textContent=discount?'SAHEL10 applied · 10% off merchandise':'Code not recognized. Try SAHEL10.';
  totals();
};
for (const name of Object.keys(regions)) state.add(new Option(name,name));
state.insertBefore(new Option('Select state','',true,true),state.firstChild);
function loadCities() {
  city.replaceChildren(new Option('Select city',''));
  city.disabled=!state.value;
  if (state.value) {
    regions[state.value].slice(1).forEach(name=>city.add(new Option(name,name)));
    city.add(new Option('Other city / town','Other'));
  }
  totals();
}
function quote() {
  const items=lines();
  const subtotal=items.reduce((sum,line)=>sum+line.unit*line.qty,0);
  const saving=discount ? Math.round(subtotal*.1) : 0;
  const fee=stage>0 && city.value ? regions[state.value][0]+(city.value==='Other'?1000:city.selectedIndex>1?400:0) : 0;
  return {items,subtotal,saving,fee,total:subtotal-saving+fee};
}
function totals() {
  const {subtotal,saving,fee,total}=quote();
  const rows=[['Subtotal',money(subtotal)]];
  if (saving) rows.push(['SAHEL10 · 10% off','−'+money(saving)]);
  if (stage) rows.push(['Delivery',fee?money(fee):'Select a city']);
  rows.push(['Total',money(total)]);
  $('#totals').innerHTML=rows.map(([label,value])=>`<div class="line"><span>${label}</span><strong>${value}</strong></div>`).join('');
  const days=city.value==='Other'?'3–7': ['Lagos','Abuja FCT'].includes(state.value)?'1–2':'2–4';
  $('#estimate').textContent=fee?'Estimated delivery: '+days+' business days':'';
}
state.onchange=loadCities;
city.onchange=totals;
loadCities();
renderCart();

$('#methods').innerHTML=methods.map(([title,desc],i)=>`<label>
  <input type="radio" name="method" value="${i}" ${i===0?'checked':''}>
  <span>${title}<small>${desc}</small></span></label>`).join('');
function paymentInfo() {
  const area=$('#payment-info');
  area.replaceChildren();
  if (method===1) {
    area.innerHTML=`<label>Choose bank<select id="bank">${banks.map(b=>'<option>'+b+'</option>').join('')}</select></label>
      <p>Example account only. Do not transfer funds.</p><p id="account"></p><button type="button">Copy details</button><output></output>`;
    const show=()=>{
      $('#account').textContent=$('#bank').value+' · SAHEL STUDIO DEMO · TEST-0000'+($('#bank').selectedIndex+1);
      $('#payment-info output').textContent='';
    };
    $('#bank').onchange=show;
    show();
    area.querySelector('button').onclick=async()=>$('#payment-info output').textContent=await copy($('#account').textContent);
  } else if (method===0) {
    area.innerHTML='<label>Payment provider<select id="provider"><option>Paystack</option><option>Flutterwave</option></select></label>No card details are needed in demo mode.';
  } else if (method===3) {
    area.textContent='WhatsApp will let you choose the recipient. The message includes your delivery details. Review it before sending.';
  } else area.textContent='Demo reservation only. No courier will be dispatched.';
}
$('#methods').onchange=event=>{
  method=Number(event.target.value);
  paymentInfo();
};
paymentInfo();
function step(next) {
  stage=next;
  $('#title').textContent=['Your bag','Delivery info','Payment method','Thank you'][stage];
  $$('#pages>section,#pages>form').forEach((panel,i)=>panel.hidden=stage!==i);
  $$('#steps span').forEach((el,i)=>el.classList.toggle('current',i<=stage));
  $('#steps').hidden=$('#totals').hidden=$('#back').hidden=stage===3;
  $('#advance').disabled=stage===0 && !bag.size;
  $('#advance').textContent=['Checkout','Continue to payment','Confirm demo order','Continue shopping'][stage];
  $('#back').textContent=stage?'Back':'Continue shopping';
  $('#pages').scrollTop=0;
  if (stage<3) totals();
}
function finish() {
  const {items,subtotal,saving,fee,total}=quote();
  const data=Object.fromEntries(new FormData(delivery));
  let code;
  do { code='SHL-'+(10000+Math.floor(Math.random()*90000)); } while (Object.hasOwn(orders,code));
  const provider=method===0?$('#provider').value:method===1?$('#bank').value:'';
  const payment=[methods[method][0],provider].filter(Boolean).join(' · ');
  // Keep contact details out of persistent order history.
  orders[code]={total,payment,ids:items.map(line=>line.p.id),date:new Date().toLocaleDateString('en-GB')};
  save('orders',orders);
  $('#confirmation strong').textContent='#'+code;
  $('#receipt').textContent=money(total)+' · '+payment;
  $('#whatsapp').hidden=method!==3;
  if (method===3) {
    const message=['Hello SAHEL STUDIO! Order #'+code,'',
      ...items.map(({qty,p,variant,unit})=>qty+' × '+p.name+' · '+variant+' · '+money(qty*unit)),
      '', 'Subtotal: '+money(subtotal),'SAHEL10 discount: '+money(saving),'Delivery: '+money(fee),'Total: '+money(total),
      '', data.fullName,data.phone,[data.address,data.city,data.state].join(', '),'Please confirm availability and payment details.'];
    $('#whatsapp').href='https://wa.me/?text='+encodeURIComponent(message.join('\n'));
  }
  $('#lookup').onclick=()=>{
    closeDrawer();
    $('#tracking input').value='#'+code;
    $('#tracking').requestSubmit();
    navigate('#tracking');
  };
  delivery.reset();
  loadCities();
  bag.clear();
  resetPromo();
  step(3);
  save('cart',{});
  renderCart();
}
delivery.onsubmit=event=>{
  event.preventDefault();
  if (stage===1 && bag.size && city.value) step(2);
};
$('#payment').onsubmit=event=>event.preventDefault();
$('#advance').onclick=()=>{
  if (stage===3) return closeDrawer();
  if (!bag.size) return;
  if (stage===0) step(1);
  else if (stage===1) delivery.requestSubmit();
  else if (stage===2 && city.value) finish();
};
$('#back').onclick=()=>stage ? step(stage-1) : closeDrawer();
$('#bag').onclick=()=>{
  step(0);
  drawer.showModal();
  drawer.getBoundingClientRect();
  drawer.classList.add('open');
};
function closeDrawer() {
  drawer.classList.remove('open');
  Promise.allSettled(drawer.getAnimations().map(a=>a.finished)).then(()=>{
    drawer.close();
    $('#whatsapp').removeAttribute('href');
  });
}
drawer.oncancel=e=>{e.preventDefault();closeDrawer();};
$$('dialog').forEach(dialog=>{
  const close=()=>dialog===drawer?closeDrawer():dialog.close();
  dialog.querySelector('.close').onclick=close;
  dialog.onclick=e=>{if(e.target===dialog)close();};
});
const orderCode = text => text.trim().toUpperCase().replace(/^#/,'');
$('#tracking').onsubmit=event=>{
  event.preventDefault();
  const code=orderCode($('#tracking input').value);
  const order=Object.hasOwn(orders,code)?orders[code]:null;
  $('#tracking output').textContent=order?
    '#'+code+' · Demo order recorded '+order.date+' · '+money(order.total)+' · '+order.payment+' · No shipment scheduled.':
    'No matching order on this device. Check your tracking number.';
};

const samples = [
  ['Amaka O.','Lagos',8,5,'Wore the green maxi to a garden wedding in Lekki. The wrap waist sat just right and the skirt moved beautifully.'],
  ['Tunde A.','Abuja',12,5,'The collar is my favourite part of this jersey. Took an XL for a loose fit over a tee.'],
  ['Zainab M.','Kano',22,4,'The silk feels light in the heat. I would go one size up for a longer drape.'],
  ['Dani K.','Port Harcourt',17,5,'Spent a whole Saturday on my feet in these. The blue trim looks even better with denim.'],
  ['Sade B.','London',1,5,'Picked up the hoodie on a visit home. The fleece has been perfect for cool mornings in London.']
].map(([author,city,product,stars,text])=>({author,city,product,stars,text,badge:'Sample'}));
const reviews=read('reviews',[]);
function renderReviews() {
  $('#feedback').innerHTML=[...reviews,...samples].map(r=>`<div class="review">
    <div class="line"><span class="stars" aria-label="${r.stars} out of 5">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</span>
    <small>${escapeText(r.badge)}</small></div><p>${escapeText(r.text)}</p>
    <strong>${escapeText(r.author)} · ${escapeText(r.city)}</strong>
    <small>${products[r.product].name}</small></div>`).join('');
  $('#feedback').scrollLeft=0;
}
renderReviews();
const review=$('#review');
products.forEach(p=>$('#review select').add(new Option(p.name,p.id)));
$('#write').onclick=()=>review.showModal();
$('#review form').onsubmit=event=>{
  event.preventDefault();
  const data=Object.fromEntries(new FormData(event.target));
  const code=orderCode(data.order);
  if (!data.text.trim()) {
    $('#review output').textContent='Enter a review.';
    return;
  }
  if (code && (!Object.hasOwn(orders,code) || !orders[code].ids.includes(+data.product))) {
    $('#review output').textContent='Order does not match the selected product. Check the number or leave it blank.';
    return;
  }
  reviews.unshift({author:data.author,city:data.city,product:+data.product,stars:+data.stars,text:data.text,badge:code?'Demo order linked':'Unverified'});
  save('reviews',reviews);
  renderReviews();
  event.target.reset();
  review.close();
  notify('Review posted on this device');
};
$('#newsletter').onsubmit=event=>{
  event.preventDefault();
  save('newsletter',$('#newsletter input').value.trim());
  $('#newsletter output').textContent='Signup saved on this device. No emails will be sent in demo mode.';
  $('#newsletter input').value='';
};
