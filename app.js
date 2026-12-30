const products = [
  {
    name: 'Heavyweight Boxy Tee', price: 28000, category: 'Tops',
    shade: 'Washed black', swatch: '#393632', cut: 'Boxy drop shoulder',
    description: 'A square silhouette with a high ribbed neck and sleeves cut just above the elbow. The deep charcoal wash softens at the seams, leaving each tee slightly different.',
    fabric: '420GSM combed organic cotton jersey',
    measurements: { 'Chest': [112, 118, 124, 130], 'Length': [66, 69, 72, 75] }
  },
  {
    name: 'Raw Selvedge Cargo Pants', price: 55000, category: 'Bottoms',
    shade: 'Olive', swatch: '#504931', cut: 'Wide straight leg',
    description: 'Cut generously through the thigh with deep bellows pockets and a long, straight break over the shoe. Raw selvedge cloth develops creases and lighter edges with wear.',
    fabric: '12 oz cotton selvedge denim',
    measurements: { 'Waist': [76, 81, 86, 91], 'Inseam': [78, 80, 82, 84] }
  },
  {
    name: 'Structured Corduroy Cap', price: 18000, category: 'Headwear',
    shade: 'Clay', swatch: '#994321', cut: 'Six-panel crown',
    description: 'A sculpted crown and gently curved brim in fine ridged corduroy. A cotton sweatband lines the inside and a brass slider at the back adjusts the fit.',
    fabric: '100% cotton, 14-wale corduroy',
    measurements: { 'Head circumference': ['53–55', '55–57', '57–59', '59–61'] }
  },
  {
    name: 'Distressed Zip Hoodie', price: 65000, category: 'Tops',
    shade: 'Faded ink', swatch: '#292725', cut: 'Oversized fit',
    description: 'A double-layer hood sits high on the neck. The full metal zip and split kangaroo pocket give the body structure, with hand-finished abrasion along the ribs and seams.',
    fabric: '460GSM brushed cotton fleece',
    measurements: { 'Chest': [118, 124, 130, 136], 'Length': [64, 67, 70, 73] }
  },
  {
    name: 'Washed Utility Overshirt', price: 48000, category: 'Tops',
    shade: 'Dune', swatch: '#b99870', cut: 'Relaxed layering fit',
    description: 'Two oversized flap pockets anchor a loose, straight body. Garment washing brings out the weave of the canvas and softens the collar for wearing open over a tee.',
    fabric: '320GSM cotton canvas',
    measurements: { 'Chest': [114, 120, 126, 132], 'Length': [71, 74, 77, 80] }
  },
  {
    name: 'Relaxed Sweatpants', price: 38000, category: 'Bottoms',
    shade: 'Heather grey', swatch: '#ada8a2', cut: 'Relaxed open hem',
    description: 'A soft drawstring waist, deep side pockets and an easy line through the leg. The open hem falls over the shoe, weighted by a dense loopback knit.',
    fabric: '400GSM cotton French terry',
    measurements: { 'Waist': ['70–76', '77–83', '84–90', '91–97'], 'Inseam': [74, 76, 78, 80] }
  }
];

const $ = selector => document.querySelector(selector);
const money = amount => '₦' + amount.toLocaleString('en-US');
const sizes = ['S', 'M', 'L', 'XL'];
const selected = products.map(() => 'M');
const categories = ['All', 'Tops', 'Bottoms', 'Headwear'];
const detail = $('#detail');
const drawer = $('#drawer');
const search = $('#search-panel');
const input = search.querySelector('input');
const shop = $('#shop');
const storageKey = 'sahel:harmattan:bag';
const shippingThreshold = 80000;
let category = 'All';

const announcement = $('.track div');
for (let i = 1; i < 6; i++) {
  const repeat = announcement.cloneNode(true);
  repeat.setAttribute('aria-hidden', 'true');
  $('.track').append(repeat);
}

const slides = document.querySelectorAll('.slides img');
let current = 0;
function moveSlide(direction) {
  current = (current + direction + slides.length) % slides.length;
  slides.forEach((image, index) => {
    image.classList.toggle('active', index === current);
    image.setAttribute('aria-hidden', index !== current);
  });
  $('.carousel-controls b').textContent = '0' + (current + 1);
  $('.carousel-controls span').style.setProperty('--offset', current * 100 + '%');
}
moveSlide(0);
$('.carousel-controls button').onclick = () => moveSlide(-1);
$('.carousel-controls button:last-child').onclick = () => moveSlide(1);

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.remove('waiting');
    observer.unobserve(entry.target);
  }
}, {rootMargin: '0px 0px 60px'});
function reveal(element) {
  element.classList.add('reveal', 'waiting');
  observer.observe(element);
}

function menu(open) {
  $('#navigation').classList.toggle('open', open);
  $('#menu').setAttribute('aria-expanded', open);
}
function toggleSearch(open) {
  menu(false);
  search.hidden = !open;
  $('#find').setAttribute('aria-expanded', open);
  if (open) {
    input.focus({preventScroll: true});
    shop.scrollIntoView();
  }
}
$('#menu').onclick = () => {
  const open = !$('#navigation').classList.contains('open');
  toggleSearch(false);
  menu(open);
};
$('#find').onclick = () => toggleSearch(search.hidden);
search.querySelector('button').onclick = () => toggleSearch(false);
search.onsubmit = event => {
  event.preventDefault();
  toggleSearch(false);
  shop.scrollIntoView();
};
input.oninput = () => {
  category = 'All';
  filterProducts();
};
document.addEventListener('click', event => {
  if (!event.target.closest('header')) toggleSearch(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !search.hidden) {
    toggleSearch(false);
    $('#find').focus();
  } else if (event.key === 'Escape') menu(false);
});
matchMedia('(min-width:800px)').onchange = () => menu(false);
function chooseCategory(name) {
  category = name;
  input.value = '';
  toggleSearch(false);
  filterProducts();
}
for (const group of [$('#navigation'), $('#filters')]) {
  for (const name of categories) {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => {
      chooseCategory(name);
      shop.scrollIntoView();
    };
    group.append(button);
  }
}
$('.actions a').onclick = $('#results button').onclick = () => chooseCategory('All');
function filterProducts() {
  const term = input.value.trim().toLowerCase();
  let count = 0;
  document.querySelectorAll('#products article').forEach((card, index) => {
    const p = products[index];
    const text = [p.name, p.category, p.shade, p.fabric, p.cut].join(' ').toLowerCase();
    card.hidden = (category !== 'All' && category !== p.category) || !text.includes(term);
    if (!card.hidden) count++;
  });
  document.querySelectorAll('nav button,#filters button').forEach(button => {
    button.setAttribute('aria-pressed', button.textContent === category);
  });
  $('#results').hidden = !term;
  $('#results span').textContent = `${count || 'No'} ${count === 1 ? 'piece' : 'pieces'} found for “${input.value.trim()}”`;
}

function photo(id) {
  const p = products[id];
  return `<img src="assets/piece-${id}.webp" alt="${p.name} in ${p.shade}">`;
}
function subtitle(p) {
  return `<div class="colour"><i style="--swatch:${p.swatch}"></i>${p.shade} · ${p.cut}</div>`;
}
function purchase(id) {
  return `<div class="purchase" data-id="${id}">
    <div class="sizes" role="group" aria-label="Select size for ${products[id].name}">
      ${sizes.map(size => `<button data-size="${size}" aria-pressed="${size === selected[id]}">${size}</button>`).join('')}
    </div>
    <button class="btn add" aria-live="polite">Add to Bag</button>
  </div>`;
}
products.forEach((p, id) => {
  const card = document.createElement('article');
  card.innerHTML = `<div class="photo">
    <button data-piece="${id}" aria-label="View ${p.name}">${photo(id)}</button>
    <button class="quick" data-piece="${id}">Quick View</button>
    </div>
    <div class="product-heading"><h3>${p.name}</h3><strong>${money(p.price)}</strong></div>
    ${subtitle(p)}${purchase(id)}`;
  $('#products').append(card);
});
filterProducts();
document.querySelectorAll('article,.reveal').forEach(reveal);

function showPiece(id) {
  const p = products[id];
  const fields = Object.keys(p.measurements);
  $('#info').innerHTML = `${photo(id)}
    <div class="description" data-id="${id}">
      <h2 id="product-title">${p.name}</h2>
      ${subtitle(p)}<strong>${money(p.price)}</strong>
      <p>${p.description}</p><p class="spec">${p.fabric} · ${p.cut}</p>
      <details><summary>Size Guide (cm)</summary>
        <table>
          <thead><tr><th>Size</th>${fields.map(field => `<th>${field}</th>`).join('')}</tr></thead>
          <tbody>${sizes.map((size,i) => `<tr data-size="${size}" class="${size === selected[id] ? 'selected' : ''}">
            <th scope="row"><button>${size}</button></th>
            ${fields.map(field => `<td>${p.measurements[field][i]}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </details>
      ${purchase(id)}
      <button id="view-bag" hidden>View bag</button>
    </div>`;
  $('#view-bag').onclick = () => {
    detail.close();
    $('#bag').click();
  };
  detail.showModal();
  detail.scrollTop = 0;
}
function chooseSize(id, size) {
  selected[id] = size;
  document.querySelectorAll(`[data-id="${id}"] [data-size]`).forEach(el => {
    const active = el.dataset.size === size;
    if (el.matches('tr')) el.classList.toggle('selected', active);
    else el.setAttribute('aria-pressed', active);
  });
  document.querySelectorAll(`[data-id="${id}"] .add`).forEach(resetButton);
}
function resetButton(button) {
  clearTimeout(button.timer);
  button.classList.remove('added');
  button.textContent = 'Add to Bag';
}
document.addEventListener('click', event => {
  const target = event.target.closest('[data-piece],[data-size],.add');
  if (!target) return;
  if (target.hasAttribute('data-piece')) return showPiece(Number(target.dataset.piece));
  const id = Number(target.closest('[data-id]').dataset.id);
  if (target.dataset.size) return chooseSize(id, target.dataset.size);
  const key = id + ':' + selected[id];
  updateBag(key, (bag.get(key) || 0) + 1);
  clearTimeout(target.timer);
  if (detail.open) $('#view-bag').hidden = false;
  target.classList.add('added');
  target.textContent = 'Added ✓';
  target.timer = setTimeout(() => resetButton(target), 1500);
});

// Store only product keys and quantities. Prices always come from the catalogue.
const bag = new Map();
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
  for (const [key, quantity] of Object.entries(saved)) {
    if (/^[0-9]+:(S|M|L|XL)$/.test(key) && products[key.split(':')[0]] &&
        Number.isSafeInteger(quantity) && quantity > 0) bag.set(key, quantity);
  }
} catch { /* Storage may be unavailable in private browsing. */ }

function updateBag(key, quantity) {
  if (quantity > 0) bag.set(key, quantity);
  else bag.delete(key);
  try {
    localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(bag)));
  } catch { /* The current session still works without persistence. */ }
  renderBag();
}
function renderBag() {
  const items = $('#items');
  const lines = ['Hello SAHEL STUDIO!', 'I’d like to order from Drop 01 — Harmattan Capsule.', ''];
  let total = 0;
  let count = 0;
  const scroll = items.scrollTop;
  items.replaceChildren();
  for (const [key, quantity] of bag) {
    const [id, size] = key.split(':');
    const p = products[id];
    const amount = money(quantity * p.price);
    count += quantity;
    total += quantity * p.price;
    lines.push(`${quantity} × ${p.name} — ${p.shade} / ${size} — ${amount}`);
    const row = document.createElement('div');
    row.className = 'row';
    row.innerHTML = `${photo(id)}<div><h3>${p.name}</h3>
      ${p.shade} · Size ${size} · <strong>${amount}</strong>
      <div class="qty">
        <button aria-label="Decrease ${p.name} ${size}">−</button>${quantity}
        <button aria-label="Increase ${p.name} ${size}">+</button>
        <button class="remove" aria-label="Remove ${p.name} ${size}">Remove</button>
      </div></div>`;
    row.querySelectorAll('button').forEach((button, index) => {
      button.onclick = () => {
        updateBag(key, [quantity - 1, quantity + 1, 0][index]);
        const next = items.querySelector(`[aria-label="${button.getAttribute('aria-label')}"]`);
        (next || $('#drawer .close')).focus({preventScroll: true});
      };
    });
    items.append(row);
  }
  items.scrollTop = scroll;
  $('#count').textContent = count;
  $('#bag').setAttribute('aria-label', `Shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`);
  $('.summary strong').textContent = money(total);
  const qualifies = total > shippingThreshold;
  $('.shipping div').textContent = qualifies
    ? 'Free express shipping to Lagos & Abuja unlocked.'
    : `Add ${money(shippingThreshold + 1 - total)} for free Lagos & Abuja express shipping.`;
  $('progress').value = total;
  if (count) {
    lines.push('', 'Subtotal: ' + money(total));
    if (qualifies) lines.push('Free express shipping to Lagos & Abuja.');
    lines.push('Please confirm availability and delivery details.');
    $('#checkout').href = 'https://wa.me/?text=' + encodeURIComponent(lines.join('\n'));
  } else {
    items.textContent = 'Your bag is empty.';
    $('#checkout').removeAttribute('href');
  }
}
renderBag();

function closeDrawer() {
  drawer.classList.remove('visible');
  Promise.allSettled(drawer.getAnimations().map(animation => animation.finished))
    .then(() => drawer.close());
}
$('#bag').onclick = () => {
  toggleSearch(false);
  drawer.showModal();
  drawer.getBoundingClientRect();
  drawer.classList.add('visible');
};
$('#continue').onclick = () => {
  closeDrawer();
  shop.scrollIntoView();
};
$('#drawer .close').onclick = closeDrawer;
drawer.oncancel = event => {
  event.preventDefault();
  closeDrawer();
};
drawer.onclick = event => { if (event.target === drawer) closeDrawer(); };
$('#detail .close').onclick = () => detail.close();
detail.onclick = event => { if (event.target === detail) detail.close(); };
