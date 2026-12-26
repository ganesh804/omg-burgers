import {
  COMBOS,
  BURGER_LAYERS,
  MENU_SPREADS,
  RANGE_DATA,
  SCALE_FOODS,
  OFFERS,
  BLOCK_SCENES,
} from './data.js';

// Global Cart State
const cart = [];
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

function addToCart(item) {
  cart.push(item);
  renderCart();
  showToast(`Added ${item.name} (+${item.weight}g · ₹${item.price})`);
}

function renderCart() {
  const totalWeight = cart.reduce((sum, i) => sum + i.weight, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price, 0);

  const navPill = document.getElementById('nav-order-pill');
  if (cart.length > 0) {
    navPill.textContent = `${totalWeight}g · ₹${totalPrice}`;
    navPill.classList.remove('hidden');
  } else {
    navPill.classList.add('hidden');
  }
  document.getElementById('slip-weight').textContent = `${totalWeight} g`;
  document.getElementById('slip-price').textContent = `₹${totalPrice}`;

  const slipList = document.getElementById('slip-items');
  if (cart.length === 0) {
    slipList.innerHTML = '<li><span>No items yet — tap any burger or combo above!</span></li>';
  } else {
    slipList.innerHTML = cart
      .map((item) => `<li><span>${item.name} (${item.weight}g)</span><strong>₹${item.price}</strong></li>`)
      .join('');
  }
}

// 0. Preloader
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('done');
  }, 900);
});

// 1. Combos Hero
let comboIdx = 0;
const combosSection = document.getElementById('combos');
const comboBgText = document.getElementById('combo-bg-text');
const comboImg = document.getElementById('combo-img');
const comboWeight = document.getElementById('combo-weight');
const comboDesc = document.getElementById('combo-desc');
const comboPrice = document.getElementById('combo-price');
const comboTabs = document.querySelectorAll('.combo-tab');

function renderCombo(index) {
  comboIdx = (index + COMBOS.length) % COMBOS.length;
  const c = COMBOS[comboIdx];
  combosSection.style.setProperty('--wall-color', c.wall);
  comboBgText.textContent = c.bgText;
  comboImg.style.opacity = '0';
  setTimeout(() => {
    comboImg.src = c.img;
    comboImg.alt = c.title;
    comboImg.style.opacity = '1';
  }, 140);
  comboWeight.textContent = `${c.weight.toLocaleString()} g`;
  comboDesc.innerHTML = `<strong>${c.title}.</strong> ${c.desc}`;
  comboPrice.textContent = `₹${c.price}`;
  comboTabs.forEach((btn, i) => btn.classList.toggle('active', i === comboIdx));
}

comboTabs.forEach((btn) =>
  btn.addEventListener('click', () => renderCombo(Number(btn.dataset.index)))
);
document.getElementById('combo-prev').addEventListener('click', () => renderCombo(comboIdx - 1));
document.getElementById('combo-next').addEventListener('click', () => renderCombo(comboIdx + 1));
document.getElementById('add-combo-btn').addEventListener('click', () => {
  const c = COMBOS[comboIdx];
  addToCart({ name: c.title, weight: c.weight, price: c.price });
});

// 2. 11-Layer Burger Section
const layerListEl = document.getElementById('layer-list');
const layerSlider = document.getElementById('layer-slider');
const builderBgWeight = document.getElementById('builder-bg-weight');
const builderPrice = document.getElementById('builder-price');
const builderCaption = document.getElementById('builder-caption');
const builderBurgerImg = document.getElementById('builder-burger-img');

let currentLayers = 11;
function updateLayerUI(count) {
  currentLayers = count;
  layerSlider.value = String(count);
  const weight = BURGER_LAYERS.slice(0, count).reduce((s, l) => s + l.weight, 0);
  const price = count === 11 ? 349 : 120 + count * 20;
  builderBgWeight.textContent = `${weight} g`;
  builderPrice.textContent = `₹${price}`;

  const topLayer = BURGER_LAYERS[count - 1];
  builderCaption.innerHTML = `<strong>${topLayer.name}.</strong> ${topLayer.joke}`;
  if (builderBurgerImg) {
    const scale = 0.86 + (count / 11) * 0.14;
    builderBurgerImg.style.transform = `scale(${scale.toFixed(3)})`;
  }

  // Render top-to-bottom (Sesame crown at top, Toasted heel at bottom)
  layerListEl.innerHTML = [...BURGER_LAYERS]
    .map((l, idx) => ({ l, idx }))
    .reverse()
    .map(({ l, idx }) => {
      const isActive = idx === count - 1;
      const isIncluded = idx < count;
      return `<li class="${isActive ? 'active' : ''} ${isIncluded ? 'included' : ''}" data-count="${idx + 1}"><span>${l.name}</span><span>${l.weight} g</span></li>`;
    })
    .join('');

  layerListEl.querySelectorAll('li').forEach((li) => {
    li.addEventListener('click', () => updateLayerUI(Number(li.dataset.count)));
  });
}

updateLayerUI(11);

layerSlider.addEventListener('input', (e) => updateLayerUI(Number(e.target.value)));
document.getElementById('layer-add-btn').addEventListener('click', () => {
  updateLayerUI(Math.min(11, currentLayers + 1));
});
document.getElementById('layer-remove-btn').addEventListener('click', () => {
  updateLayerUI(Math.max(1, currentLayers - 1));
});
document.getElementById('add-custom-burger-btn').addEventListener('click', () => {
  const weight = BURGER_LAYERS.slice(0, currentLayers).reduce((s, l) => s + l.weight, 0);
  const price = currentLayers === 11 ? 349 : 120 + currentLayers * 20;
  addToCart({ name: currentLayers === 11 ? 'The Uniq Double' : `Custom ${currentLayers}-Layer Burger`, weight, price });
});

// 3. Menu Book
let spreadIdx = 1;
const stampedIds = new Set();
const bookEl = document.getElementById('menu-book-el');
const leftPageEl = document.getElementById('book-left-page');
const rightPageEl = document.getElementById('book-right-page');
const bookTabsEl = document.getElementById('book-tabs');

function renderDishHTML(item) {
  const stamped = stampedIds.has(item.id) ? 'stamped' : '';
  return `
    <div class="menu-dish ${stamped}" data-id="${item.id}" data-name="${item.name}" data-weight="${item.weight}" data-price="${item.price}">
      <img class="menu-dish-thumb" src="${item.img}" alt="${item.name}" />
      <div class="menu-dish-meta">
        <strong>${item.name}</strong>
        <p>${item.desc}</p>
      </div>
      <div class="menu-dish-price">
        <strong>₹${item.price}</strong>
        <span>${item.weight} g</span>
      </div>
      <span class="stamp">ADDED</span>
    </div>
  `;
}

function renderSpread(idx) {
  spreadIdx = (idx + MENU_SPREADS.length) % MENU_SPREADS.length;
  const s = MENU_SPREADS[spreadIdx];
  bookEl.classList.add('turning');
  setTimeout(() => bookEl.classList.remove('turning'), 240);

  leftPageEl.style.setProperty('--book-left-bg', s.leftBg);
  leftPageEl.innerHTML = `
    <div class="book-left-title">${s.leftTitle.replace('\n', '<br />')}</div>
    <div class="book-starburst">
      <img src="${s.leftImg}" alt="${s.tab}" />
    </div>
    <div class="book-left-tagline">${s.tagline}</div>
  `;

  rightPageEl.innerHTML = `
    <div class="book-right-header">
      <span>Tap a dish to add it</span>
      <span class="book-page-num">${s.pageNum}</span>
    </div>
    <div class="book-dish-list">
      ${s.items.map(renderDishHTML).join('')}
    </div>
  `;

  bookTabsEl.innerHTML = MENU_SPREADS.map(
    (sp, i) => `<button class="book-tab-btn ${i === spreadIdx ? 'active' : ''}" data-idx="${i}">${sp.tab}</button>`
  ).join('');

  bookTabsEl.querySelectorAll('.book-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => renderSpread(Number(btn.dataset.idx)));
  });

  bookEl.querySelectorAll('.menu-dish').forEach((el) => {
    el.addEventListener('click', () => {
      stampedIds.add(el.dataset.id);
      el.classList.add('stamped');
      addToCart({
        name: el.dataset.name,
        weight: Number(el.dataset.weight),
        price: Number(el.dataset.price),
      });
    });
  });
}

document.getElementById('book-prev-btn').addEventListener('click', () => renderSpread(spreadIdx - 1));
document.getElementById('book-next-btn').addEventListener('click', () => renderSpread(spreadIdx + 1));
renderSpread(1);

// 4. The Range
const rangeSection = document.getElementById('range');
const rangeGrid = document.getElementById('range-grid');
const rangeTabs = document.querySelectorAll('.range-tab');

function renderRange(cat) {
  const data = RANGE_DATA[cat];
  rangeSection.style.setProperty('--range-wall', data.wall);
  rangeTabs.forEach((t) => t.classList.toggle('active', t.dataset.cat === cat));
  rangeGrid.innerHTML = data.items
    .map(
      (item, idx) => `
      <article class="range-card flipping ${item.featured ? 'featured' : ''}" style="animation-delay:${idx * 45}ms" data-name="${item.name}" data-weight="${item.weight}" data-price="${item.price}">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
        <div>
          <h3>${item.name}</h3>
          <div class="range-card-foot">
            <span>${item.weight} g</span>
            <span>₹${item.price}</span>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  rangeGrid.querySelectorAll('.range-card').forEach((card) => {
    card.addEventListener('click', () => {
      addToCart({
        name: card.dataset.name,
        weight: Number(card.dataset.weight),
        price: Number(card.dataset.price),
      });
    });
  });
}

rangeTabs.forEach((t) => t.addEventListener('click', () => renderRange(t.dataset.cat)));
renderRange('burgers');

// 5. The Weighing Scale
const trayItems = [];
const scaleFoodButtons = document.getElementById('scale-food-buttons');
const panItemsEl = document.getElementById('pan-items');
const panAssembly = document.getElementById('scale-pan-assembly');
const scaleNeedle = document.getElementById('scale-needle');
const scaleWeightEl = document.getElementById('scale-weight');
const scalePriceEl = document.getElementById('scale-price');
const scalePriceStrikeEl = document.getElementById('scale-price-strike');
const comboMatchBanner = document.getElementById('combo-match-banner');

scaleFoodButtons.innerHTML = SCALE_FOODS.map(
  (f) => `
    <button class="tray-food-card" data-id="${f.id}">
      <img src="${f.img}" alt="${f.name}" />
      <div class="tray-card-foot">
        <span>${f.name}</span>
        <span>₹${f.price}</span>
      </div>
    </button>
  `
).join('');

function renderScale(newItem = null) {
  const totalW = trayItems.reduce((s, i) => s + i.weight, 0);
  const rawPrice = trayItems.reduce((s, i) => s + i.price, 0);
  const ids = new Set(trayItems.map((i) => i.id));
  const matchedCrunch = ids.has('bucket') && ids.has('fries') && ids.has('cola');
  const matchedDouble = ids.has('burger') && ids.has('fries') && ids.has('cola');

  let discount = 0;
  if (matchedCrunch) {
    discount = 186;
    comboMatchBanner.innerHTML = `<strong>That is The Crunch.</strong> You just saved ₹${discount}.`;
  } else if (matchedDouble) {
    discount = 80;
    comboMatchBanner.innerHTML = `<strong>That is The Double.</strong> You just saved ₹${discount}.`;
  } else if (trayItems.length === 0) {
    comboMatchBanner.textContent = 'Tap any item on the left to weigh it.';
  } else {
    comboMatchBanner.textContent = `${trayItems.length} item${trayItems.length > 1 ? 's' : ''} on the pan. Add fries + cola for a combo deal!`;
  }

  const finalPrice = Math.max(0, rawPrice - discount);
  scaleWeightEl.textContent = `${totalW.toLocaleString()} g`;
  scalePriceEl.textContent = `₹${finalPrice.toLocaleString()}`;
  if (discount > 0) {
    scalePriceStrikeEl.textContent = `₹${rawPrice.toLocaleString()}`;
    scalePriceStrikeEl.classList.remove('hidden');
  } else {
    scalePriceStrikeEl.classList.add('hidden');
  }

  // 0g = 0deg (top), 2000g = 270deg clockwise
  const deg = Math.min(315, (totalW / 2000) * 270);
  scaleNeedle.style.transform = `translateX(-50%) rotate(${deg}deg)`;

  if (newItem) {
    const imgEl = document.createElement('img');
    imgEl.src = newItem.img;
    imgEl.alt = newItem.name;
    imgEl.className = 'piled-item';
    const idx = trayItems.length - 1;
    const xOffset = ((idx % 5) - 2) * 44;
    const yOffset = Math.floor(idx / 5) * 34;
    imgEl.style.left = `calc(50% - 60px + ${xOffset}px)`;
    imgEl.style.bottom = `${yOffset}px`;
    imgEl.style.zIndex = String(10 + idx);
    panItemsEl.appendChild(imgEl);

    panAssembly.classList.add('bounce');
    setTimeout(() => panAssembly.classList.remove('bounce'), 220);
  } else if (trayItems.length === 0) {
    panItemsEl.innerHTML = '';
  }
}

scaleFoodButtons.querySelectorAll('.tray-food-card').forEach((btn) => {
  btn.addEventListener('click', () => {
    const f = SCALE_FOODS.find((x) => x.id === btn.dataset.id);
    trayItems.push(f);
    renderScale(f);
  });
});

document.getElementById('scale-clear').addEventListener('click', () => {
  trayItems.length = 0;
  renderScale();
});

document.getElementById('scale-add-order').addEventListener('click', () => {
  if (!trayItems.length) return showToast('Tap an item on the left to drop it on the scale!');
  const totalW = trayItems.reduce((s, i) => s + i.weight, 0);
  const rawPrice = trayItems.reduce((s, i) => s + i.price, 0);
  const ids = new Set(trayItems.map((i) => i.id));
  const discount = ids.has('bucket') && ids.has('fries') && ids.has('cola') ? 186 : (ids.has('burger') && ids.has('fries') && ids.has('cola') ? 80 : 0);
  addToCart({ name: `Custom Scale Tray (${trayItems.length} items)`, weight: totalW, price: Math.max(0, rawPrice - discount) });
  trayItems.length = 0;
  renderScale();
});

// 6. Tear-off Offers
const offerStack = document.getElementById('offer-poster-stack');
const offerDots = document.getElementById('offer-dots');
let offerIdx = 0;

function renderOffers() {
  offerStack.innerHTML = OFFERS.map(
    (o, i) => `
    <div class="offer-poster ${i < offerIdx ? 'torn' : ''}" style="background:${o.bg}; z-index:${OFFERS.length - i};">
      <div>
        <div class="offer-headline">${o.headline}</div>
        <p style="margin-top:16px;font-size:1.15rem;max-width:420px;">${o.sub}</p>
        <div class="offer-price-circle">${o.price}</div>
        <div style="margin-top:20px;">
          <button class="btn-cream offer-add-btn" data-idx="${i}">Grab Offer</button>
        </div>
      </div>
      <img src="${o.img}" alt="${o.headline}" />
    </div>
  `
  ).join('');

  offerDots.innerHTML = OFFERS.map(
    (_, i) => `<button class="offer-dot ${i === offerIdx ? 'active' : ''}" data-idx="${i}" aria-label="Offer ${i + 1}"></button>`
  ).join('');

  offerStack.querySelectorAll('.offer-add-btn').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(OFFERS[Number(btn.dataset.idx)].item));
  });
  offerDots.querySelectorAll('.offer-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      offerIdx = Number(dot.dataset.idx);
      renderOffers();
    });
  });
}

document.getElementById('tear-offer-btn').addEventListener('click', () => {
  offerIdx = (offerIdx + 1) % OFFERS.length;
  renderOffers();
});
renderOffers();

// 8. Photo Blocks Wall
let blockSceneIdx = 0;
const blocksWall = document.getElementById('blocks-wall');
const blocksHeadline = document.getElementById('blocks-headline');
const blocksSub = document.getElementById('blocks-sub');
const blocksPreviews = document.getElementById('blocks-previews');

for (let r = 0; r < 4; r++) {
  for (let c = 0; c < 5; c++) {
    const tile = document.createElement('div');
    tile.className = 'photo-tile';
    tile.style.backgroundPosition = `${(c / 4) * 100}% ${(r / 3) * 100}%`;
    tile.dataset.r = String(r);
    tile.dataset.c = String(c);
    tile.addEventListener('click', () => flipBlocksTo((blockSceneIdx + 1) % BLOCK_SCENES.length, r, c));
    blocksWall.appendChild(tile);
  }
}

function flipBlocksTo(idx, originR = 0, originC = 0) {
  blockSceneIdx = idx;
  const scene = BLOCK_SCENES[idx];
  blocksHeadline.textContent = scene.headline;
  blocksSub.textContent = scene.sub;

  blocksWall.querySelectorAll('.photo-tile').forEach((tile) => {
    const dist = Math.abs(Number(tile.dataset.r) - originR) + Math.abs(Number(tile.dataset.c) - originC);
    setTimeout(() => {
      tile.classList.add('flipping');
      setTimeout(() => {
        tile.style.backgroundImage = `url('${scene.img}')`;
        tile.classList.remove('flipping');
      }, 220);
    }, dist * 55);
  });

  blocksPreviews.querySelectorAll('.preview-thumb').forEach((t, i) => t.classList.toggle('active', i === idx));
}

blocksPreviews.innerHTML = BLOCK_SCENES.map(
  (s, i) => `<img class="preview-thumb ${i === 0 ? 'active' : ''}" src="${s.img}" alt="${s.headline}" data-idx="${i}" />`
).join('');
blocksPreviews.querySelectorAll('.preview-thumb').forEach((img) => {
  img.addEventListener('click', () => flipBlocksTo(Number(img.dataset.idx)));
});
document.getElementById('blocks-add-btn').addEventListener('click', () => {
  addToCart(BLOCK_SCENES[blockSceneIdx].item);
});
flipBlocksTo(0);

// 9. Order & Live Packing
document.getElementById('order-form').addEventListener('submit', (e) => {
  e.preventDefault();
  if (cart.length === 0) {
    addToCart({ name: 'The Double', weight: 1036, price: 499 });
  }
  const packing = document.getElementById('packing-visual');
  const dropZone = document.getElementById('packing-drop-zone');
  const sticker = document.getElementById('bag-sticker');
  const slipItems = document.querySelectorAll('#slip-items li');

  packing.classList.remove('packed');
  sticker.classList.add('hidden');
  dropZone.innerHTML = '';

  const dropImgs = ['images/burger-hero.png', 'images/fries.png', 'images/combo-crunch.png'];
  slipItems.forEach((li, idx) => {
    setTimeout(() => {
      li.classList.add('ticked');
      const img = document.createElement('img');
      img.src = dropImgs[idx % dropImgs.length];
      img.className = 'pack-drop-item';
      dropZone.appendChild(img);
    }, idx * 220);
  });

  setTimeout(() => {
    packing.classList.add('packed');
    sticker.textContent = `#UB-${Math.floor(100 + Math.random() * 899)}`;
    sticker.classList.remove('hidden');
    showToast('Order packed and sealed! Ready for pickup.');
  }, Math.max(550, slipItems.length * 220 + 200));
});

// 10. Interactive Footer Physics
const fCanvas = document.getElementById('footer-physics-canvas');
const fCtx = fCanvas.getContext('2d');
const foods = [];
const emojis = ['🍔', '🍟', '🍕', '🥤', '🍗', '🧀'];

function resizeFooter() {
  fCanvas.width = fCanvas.clientWidth || window.innerWidth;
  fCanvas.height = fCanvas.clientHeight || 360;
}
window.addEventListener('resize', resizeFooter);
resizeFooter();

for (let i = 0; i < 16; i++) {
  foods.push({
    x: Math.random() * fCanvas.width,
    y: Math.random() * -200,
    vx: (Math.random() - 0.5) * 2,
    vy: 0,
    emoji: emojis[i % emojis.length],
    size: 38 + Math.random() * 14,
  });
}

fCanvas.addEventListener('pointermove', (e) => {
  const rect = fCanvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;
  foods.forEach((f) => {
    const dx = f.x - mx;
    const dy = f.y - my;
    const dist = Math.hypot(dx, dy);
    if (dist < 85 && dist > 1) {
      f.vx += (dx / dist) * 5;
      f.vy += (dy / dist) * 5 - 3;
    }
  });
});

function animateFooter() {
  fCtx.clearRect(0, 0, fCanvas.width, fCanvas.height);
  foods.forEach((f) => {
    f.vy += 0.35;
    f.x += f.vx;
    f.y += f.vy;
    f.vx *= 0.985;

    if (f.y > fCanvas.height - 28) {
      f.y = fCanvas.height - 28;
      f.vy *= -0.55;
    }
    if (f.x < 24 || f.x > fCanvas.width - 24) {
      f.vx *= -0.8;
      f.x = Math.max(24, Math.min(fCanvas.width - 24, f.x));
    }

    fCtx.font = `${f.size}px serif`;
    fCtx.textAlign = 'center';
    fCtx.textBaseline = 'middle';
    fCtx.fillText(f.emoji, f.x, f.y);
  });
  requestAnimationFrame(animateFooter);
}
animateFooter();

renderCart();
