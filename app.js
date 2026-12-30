const products = [
  {
    name: 'Heavyweight Boxy Tee', price: 28000, color: '#292827',
    shape: 'M110 51Q150 59 190 51L254 77L291 146L238 174L225 146L229 287Q150 295 71 287L75 146L62 174L9 146L46 77Z',
    detail: `<path fill="#111" d="M110 51Q150 59 190 51Q150 112 110 51"/>
      <path d="M102 55Q150 126 198 55M46 77L75 146L55 104M254 77L225 146L249 98M72 281Q150 289 228 281M13 139L65 166M286 139L235 166"/>
      <path fill="#0004" stroke="none" d="M75 147L108 94L82 178L85 270ZM225 140L206 107L212 210ZM211 251L165 281L216 263Z"/>
      <text x="172" y="132" fill="#e3d3b3" stroke="none" font-family="Anton" font-size="14">SAHEL</text>`
  },
  {
    name: 'Raw Selvedge Cargo Pants', price: 55000, color: '#595743',
    shape: 'M78 21H222L235 111L250 313L158 317L150 151L142 317L50 313L65 111Z',
    detail: `<path d="M77 37H223M151 37V107Q168 106 168 87V37M105 37Q100 65 70 77M195 37Q200 65 230 77M53 301L142 305M247 301L158 305M72 299L86 79M228 299L214 79"/>
      <circle cx="149" cy="29" r="4" fill="#bbb"/>
      <path stroke-width="7" d="M101 20V41M199 20V41"/>
      <path fill="#0003" stroke="none" d="M66 198L122 216L81 216L131 239L71 223L59 296ZM230 193L171 217L220 210L177 244L228 224L242 302Z"/>
      <path fill="#565442" d="M58 115H115V188L54 184ZM242 115H185V188L246 184Z"/>
      <path fill="#686650" d="M56 114H116V132L84 141L55 131ZM244 114H184V132L216 141L245 131Z"/>
      <path d="M80 139L78 184M220 139L222 184M87 139L85 184M213 139L215 184"/>`
  },
  {
    name: 'Structured Corduroy Cap', price: 18000, color: '#99421e',
    shape: 'M51 201Q41 81 160 76Q274 77 279 194Q254 221 200 228Q117 299 16 242Q9 236 51 201Z',
    detail: `<ellipse cx="159" cy="76" rx="10" ry="5" fill="#743215"/>
      <path d="M160 76Q74 106 89 196M160 76Q222 99 204 226M160 76Q267 90 254 208"/>
      <path fill="#0002" d="M51 201Q144 179 204 226Q111 305 16 242Q9 236 51 201Z"/>
      <path d="M18 234Q102 282 197 221M24 229Q102 270 190 217M31 223Q101 259 182 212"/>
      <circle cx="227" cy="127" r="4"/><circle cx="154" cy="112" r="4"/>
      <text transform="rotate(6 125 163) skewX(-8)" x="150" y="173" font-size="36" font-family="Anton" text-anchor="middle" fill="#f4e5c5" stroke="none">SAHEL</text>`
  },
  {
    name: 'Distressed Zip Hoodie', price: 65000, color: '#494644',
    shape: 'M95 84Q87 23 150 16Q213 23 205 84L252 107Q270 122 294 272L280 305L240 299L220 172L225 305H75L80 172L60 299L20 305L6 272Q30 122 48 107Z',
    detail: `<path d="M95 84L150 108L205 84M150 16L150 42M48 107L80 172M252 107L220 172M10 271L63 265M290 271L237 265M75 283H225"/>
      <path fill="#181716" d="M150 108Q58 47 150 42Q242 47 150 108"/>
      <path fill="#0003" d="M84 248Q111 241 115 209H142V276H84ZM216 248Q189 241 185 209H158V276H216Z"/>
      <path stroke="#b3aca3" stroke-width="3" d="M150 105V305"/>
      <path stroke="#141414" stroke-width="3" d="M130 103L125 173M170 103L176 164"/>
      <path stroke="#ada79b" stroke-dasharray="5 3 2 6" d="M77 299H176M205 153L186 156M208 158H186M26 202L57 207M235 192L261 185"/>`
  }
];

const select = selector => document.querySelector(selector);
const money = amount => '₦' + amount.toLocaleString('en-US');
const sizes = ['S','M','L','XL'];
let serial = 0;

function artwork(product) {
  const id = 'cloth' + serial++;
  return `<svg viewBox="0 0 300 340" aria-hidden="true">
    <defs>
      <linearGradient id="${id}">
        <stop stop-color="#000" stop-opacity=".35"/>
        <stop offset=".18" stop-color="#fff" stop-opacity=".09"/>
        <stop offset=".29" stop-opacity=".45"/>
        <stop offset=".4" stop-color="#fff" stop-opacity=".05"/>
        <stop offset=".67" stop-opacity=".15"/>
        <stop offset=".74" stop-opacity=".48"/>
        <stop offset=".83" stop-color="#fff" stop-opacity=".1"/>
        <stop offset="1" stop-opacity=".4"/>
      </linearGradient>
      <filter id="${id}grain"><feTurbulence baseFrequency=".64" numOctaves="3" stitchTiles="stitch"/></filter>
      <clipPath id="${id}clip"><path d="${product.shape}"/></clipPath>
    </defs>
    <g transform="translate(21 24) scale(.86)">
      <path fill="${product.color}" style="filter:drop-shadow(2px 6px 5px #0004)" d="${product.shape}"/>
      <path fill="url(#${id})" d="${product.shape}"/>
      <g stroke="#0007" stroke-width="1.5" fill="none">${product.detail}</g>
      <g clip-path="url(#${id}clip)"><rect width="300" height="340" filter="url(#${id}grain)" opacity=".25"/></g>
    </g></svg>`;
}

const drawer = select('dialog');
const bag = new Map();
const nav = select('nav');
function toggleNav(open) {
  nav.classList.toggle('open', open);
  select('#menu').setAttribute('aria-expanded', open);
}
select('#menu').onclick = () => toggleNav(!nav.classList.contains('open'));
nav.onclick = () => toggleNav(false);
window.matchMedia('(min-width:760px)').onchange = () => toggleNav(false);

function renderBag() {
  let total = 0, count = 0;
  const lines = ['Hello SAHEL STUDIO! I’d like to order from Drop 01:', ''];
  const items = select('#items');
  items.replaceChildren();
  for (const [key, item] of bag) {
    const {product, size, qty} = item;
    const subtotal = product.price * qty;
    count += qty;
    total += subtotal;
    lines.push(`${qty} × ${product.name} (Size ${size}) — ${money(subtotal)}`);
    const row = document.createElement('div');
    row.className = 'row';
    row.innerHTML = `${artwork(product)}<div><h3>${product.name}</h3>Size ${size} · ${money(subtotal)}
      <div class="controls"><button aria-label="Decrease ${product.name} ${size}">−</button>${qty}<button aria-label="Increase ${product.name} ${size}">+</button></div></div>`;
    row.querySelectorAll('button').forEach((button, i) => {
      button.onclick = () => {
        item.qty += i ? 1 : -1;
        if (!item.qty) bag.delete(key);
        renderBag();
        (items.querySelector(`[aria-label="${button.ariaLabel}"]`) || select('#close')).focus();
      };
    });
    items.append(row);
  }
  select('#count').textContent = count;
  select('#price').textContent = money(total);
  if (count) {
    lines.push('', 'Total: ' + money(total), 'Please confirm availability and delivery details.');
    select('#order').href = 'https://wa.me/?text=' + encodeURIComponent(lines.join('\n'));
  } else {
    items.textContent = 'Your bag is empty.';
    select('#order').removeAttribute('href');
  }
}

function openBag() {
  toggleNav(false);
  drawer.showModal();
  drawer.getBoundingClientRect();
  drawer.classList.add('visible');
}
function closeBag() {
  drawer.classList.remove('visible');
  Promise.allSettled(drawer.getAnimations().map(animation => animation.finished)).then(() => drawer.close());
}
select('#bag').onclick = openBag;
select('#close').onclick = closeBag;
drawer.oncancel = event => { event.preventDefault(); closeBag(); };
drawer.onclick = event => { if (event.target === drawer) closeBag(); };

products.forEach((product, index) => {
  const card = document.createElement('article');
  card.dataset.number = '/ 0' + (index + 1);
  card.innerHTML = `${artwork(product)}<h3>${product.name}</h3>${money(product.price)}
    <div class="sizes" role="group" aria-label="Size for ${product.name}">
      ${sizes.map(size => `<button aria-pressed="${size === 'M'}">${size}</button>`).join('')}
    </div><button class="add">Add to Bag +</button>`;
  const pills = card.querySelectorAll('.sizes button');
  pills.forEach(pill => pill.onclick = () => {
    pills.forEach(button => button.setAttribute('aria-pressed', button === pill));
  });
  card.querySelector('.add').onclick = () => {
    const size = card.querySelector('[aria-pressed=true]').textContent;
    const key = index + size;
    if (!bag.has(key)) bag.set(key, {product, size, qty: 0});
    bag.get(key).qty++;
    renderBag();
    openBag();
  };
  select('#products').append(card);
});
renderBag();
