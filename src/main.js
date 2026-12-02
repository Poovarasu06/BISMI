import '@fontsource-variable/bricolage-grotesque/wght.css';
import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/noto-sans-tamil/wght.css';
import './style.css';
import logo from './hotel-bismi-logo.png';
import { restaurant, menu } from './restaurant.js';
import { strings } from './strings.js';
import { icon } from './icons.js';
import { escape, photo } from './markup.js';
import { connectShop } from './shop.js';

const app = document.querySelector('#app');
const dishes = [...menu.lunch, ...menu.night];
const filters = ['all', 'chicken', 'egg', 'veg'];
const tabs = ['lunch', 'night'];
const maxQuantity = 99;

function read(key) {
  try {
    return localStorage.getItem(`hotel-bismi-${key}`);
  } catch {
    return null;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(`hotel-bismi-${key}`, value);
  } catch {
    // The list and the language switch still work when storage is unavailable.
  }
}

function readList() {
  const list = new Map();
  try {
    for (const [id, amount] of JSON.parse(read('takeaway') || '[]')) {
      if (dishes.some((dish) => dish.id === id) && Number.isInteger(amount) && amount > 0) {
        list.set(id, Math.min(amount, maxQuantity));
      }
    }
  } catch {
    // Ignore stored data from an unsupported format.
  }
  return list;
}

let language = read('language') === 'ta' ? 'ta' : 'en';
let tab = 'lunch';
let filter = 'all';
const list = readList();
const number = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2, minimumFractionDigits: 0 });
const local = (value) => value[language] || value.en;
const label = (key) => strings[language][key];
const dishLabel = (key, dish) => label(key).replace('{dish}', local(dish));
const em = (key) => escape(label(key));
const select = (selector) => app.querySelector(selector);
const external = 'target="_blank" rel="noopener noreferrer"';
const directionsLink = (className, text = 'directions') =>
  `<a class="${className}" href="${escape(restaurant.directions)}" ${external}>${icon('pin')}${em(text)}</a>`;
const phoneLink = (className, text, destination = restaurant.call) =>
  `<a class="${className}" href="${escape(destination)}">${icon('phone')}${em(text)}</a>`;

function brand() {
  return `<a class="brand" href="#home"><img class="brand-mark" src="${escape(logo)}" alt="" width="36" height="36"><span>${escape(local(restaurant.name))}</span></a>`;
}

function sign() {
  return `<div class="sign-art" aria-hidden="true">
    <div class="sign-grid"></div><i class="corner top-left"></i><i class="corner top-right"></i>
    <i class="corner bottom-left"></i><i class="corner bottom-right"></i>
    <div class="sign-plate"><span class="sign-star"></span><span class="sign-name" lang="ta">${escape(restaurant.name.ta)}</span><span class="sign-star"></span></div>
    <div class="sign-awning"></div><div class="sign-door"><b></b><b></b><b></b></div>
  </div>`;
}

function render() {
  document.documentElement.lang = language;
  document.title = `${local(restaurant.name)} · ${local(restaurant.locality)}`;
  document.querySelector('meta[name="description"]').content = local(restaurant.description);

  const names = local(restaurant.name).split(' ');
  const nameEnd = names.pop();
  const navItems = [['home', 'home'], ['menu', 'menu'], ['shop', 'shop'], ['contact', 'contact']];
  const storefront = restaurant.storefrontPhoto ? photo(restaurant.storefrontPhoto, label('storefront')) : '';
  app.innerHTML = `
    <a class="skip" href="#main">${em('skip')}</a>
    <header class="header">
      <div class="wrap header-inner">
        ${brand()}
        <nav class="navigation" aria-label="${em('nav')}">${navItems.map(([id, key]) => `<a href="#${id}">${em(key)}</a>`).join('')}</nav>
        <div class="language" role="group" aria-label="${em('language')}">
          ${icon('globe')}
          <button type="button" lang="en" data-language="en" aria-pressed="${language === 'en'}">English</button>
          <button type="button" lang="ta" data-language="ta" aria-pressed="${language === 'ta'}">தமிழ்</button>
        </div>
      </div>
    </header>
    <main id="main" tabindex="-1">
      <section id="home" class="hero wrap" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow locality"><span class="signal"></span>${escape(local(restaurant.locality))}</p>
          <h1 id="hero-title">${escape(names.join(' '))} <span>${escape(nameEnd)}</span></h1>
          <p class="tagline">${em('tagline')}</p>
          <div class="hero-actions">
            <a class="button primary" href="#menu">${em('seeMenu')}${icon('arrow')}</a>
            <a class="button secondary" href="#shop">${icon('cube')}${em('explore')}</a>
          </div>
          ${directionsLink('text-link hero-directions')}
        </div>
        <div class="hero-art${storefront ? ' has-photo' : ''}">
          ${storefront ? photo(restaurant.storefrontPhoto, label('storefront'), false) : sign()}
          <div class="art-footer"><span>${icon('pin')}${escape(local(restaurant.locality))}</span><span class="art-dot"></span></div>
        </div>
      </section>

      <div class="service-strip">
        <div class="wrap service-inner">
          ${restaurant.services.map((service) => `<span>${icon(service.icon)}${escape(local(service))}</span>`).join('<span class="strip-dot"></span>')}
        </div>
      </div>

      <section id="menu" class="wrap section" aria-labelledby="menu-title">
        <div class="section-heading">
          <span class="heading-line" aria-hidden="true"></span>
          <h2 id="menu-title">${em('menuTitle')}</h2>
        </div>
        <div class="menu-layout">
          <div class="menu-browser">
            <div class="tabs" role="tablist" aria-label="${em('menu')}">
              ${tabs.map((id) => `<button type="button" id="tab-${id}" role="tab" data-tab="${id}" aria-controls="menu-panel" aria-selected="${id === tab}" tabindex="${id === tab ? '0' : '-1'}">${icon(id === 'lunch' ? 'sun' : 'moon')}${em(id)}</button>`).join('')}
            </div>
            <div id="menu-panel" role="tabpanel" aria-labelledby="tab-${tab}">
              <div class="filters" role="group" aria-labelledby="filter-label">
                <span id="filter-label">${em('find')}</span>
                <div class="filter-options">${filters.map((id) => `<button type="button" data-filter="${id}" aria-pressed="${id === filter}">${em(id)}</button>`).join('')}</div>
              </div>
              <div id="dish-results"></div>
            </div>
          </div>
          <aside class="takeaway" aria-labelledby="list-title">
            <div class="takeaway-title"><span class="tile-icon">${icon('bag')}</span><h3 id="list-title">${em('list')}</h3><span id="list-count" class="count"></span></div>
            <div id="order-items"></div>
            <p id="order-total" class="order-total" aria-live="polite" aria-atomic="true"></p>
            <p class="order-note">${em('confirmOrder')}</p>
            <p class="order-contact">${escape(local(restaurant.orderContact.name))} · <a href="${escape(restaurant.orderContact.call)}">${escape(restaurant.orderContact.phone)}</a></p>
            <div class="list-actions">
              <button id="copy-list" type="button" class="button secondary">${icon('copy')}${em('copyList')}</button>
              ${phoneLink('button primary', 'callOrder', restaurant.orderContact.call)}
            </div>
          </aside>
        </div>
      </section>

      <section id="shop" class="shop-band" aria-labelledby="shop-title">
        <div class="wrap section shop-layout">
          <div class="shop-copy">
            <p class="eyebrow"><span class="heading-line"></span>${em('shop')}</p>
            <h2 id="shop-title">${em('shopTitle')}</h2>
            <p id="shop-status" role="status">${restaurant.modelNote ? escape(local(restaurant.modelNote)) : em('coming')}</p>
            <button id="view-model" class="button primary" type="button">${icon('cube')}${em('view')}</button>
            <div id="viewer-controls" hidden>
              <p id="viewer-help">${em('controls')}</p>
              <button id="reset-view" class="button secondary" type="button">${icon('reset')}${em('reset')}</button>
            </div>
          </div>
          <div class="shop-media">
            <div id="shop-fallback" class="shop-fallback">${storefront || sign()}</div>
            <div id="viewer-stage" hidden></div>
          </div>
        </div>
      </section>

      <section id="contact" class="wrap section" aria-labelledby="contact-title">
        <div class="section-heading">
          <p class="eyebrow"><span class="heading-line"></span>${escape(local(restaurant.locality))}</p>
          <h2 id="contact-title">${em('contact')}</h2>
        </div>
        <div class="contact-grid">
          <div class="contact-card">
            <span class="tile-icon">${icon('pin')}</span><h3>${em('address')}</h3>
            <address>${escape(local(restaurant.address))}</address>
            <a class="text-link" href="${escape(restaurant.maps)}" ${external}>${em('maps')}${icon('diagonal')}</a>
          </div>
          <div class="contact-card">
            <span class="tile-icon">${icon('phone')}</span><h3>${em('phone')}</h3>
            <a class="phone-number" href="${escape(restaurant.call)}">${escape(restaurant.phone)}</a>
          </div>
          <div class="contact-card">
            <span class="tile-icon">${icon('utensils')}</span><h3>${em('service')}</h3>
            <p>${escape(new Intl.ListFormat(language).format(restaurant.services.map(local)))}</p>
            ${restaurant.hours.length ? `<h3>${em('hours')}</h3><ul>${restaurant.hours.map((entry) => `<li>${escape(local(entry))}</li>`).join('')}</ul>` : ''}
          </div>
        </div>
        <div class="contact-actions">
          ${phoneLink('button primary', 'callHotel')}
          ${directionsLink('button secondary')}
          <button id="copy-address" class="button secondary" type="button">${icon('copy')}${em('copyAddress')}</button>
        </div>
      </section>
    </main>
    <footer class="footer"><div class="wrap footer-inner">
      ${brand()}
      <a class="text-link" href="#home">${em('back')}${icon('up')}</a>
    </div></footer>
    <nav class="quick-actions" aria-label="${em('quick')}">
      ${phoneLink('button secondary', 'call')}
      ${directionsLink('button primary', 'shortDirections')}
    </nav>
    <div id="announcer" class="sr-only" role="status" aria-atomic="true"></div>
    <div id="toast" class="toast" aria-hidden="true" hidden></div>
    <dialog id="copy-dialog" aria-labelledby="copy-dialog-title">
      <h3 id="copy-dialog-title">${em('copyText')}</h3><p>${em('copyFailed')}</p>
      <textarea aria-label="${em('copyText')}" readonly></textarea>
      <form method="dialog"><button type="submit" class="button secondary">${icon('close')}${em('done')}</button></form>
    </dialog>`;

  renderDishes();
  renderList();
  connectShop(select('#shop'), strings[language], language);
  select('#copy-list').addEventListener('click', () => {
    if (!list.size) return;
    const lines = [...list].map(([id, amount]) => `${amount} × ${local(dishes.find((dish) => dish.id === id))}`);
    copy([local(restaurant.name), label('list'), ...lines].join('\n'), 'listCopied');
  });
  select('#copy-address').addEventListener('click', () => copy(local(restaurant.address), 'addressCopied'));
  syncNavigation();
}

function renderDishes() {
  for (const button of app.querySelectorAll('[data-tab]')) {
    const selected = button.dataset.tab === tab;
    button.setAttribute('aria-selected', selected);
    button.tabIndex = selected ? 0 : -1;
  }
  select('#menu-panel').setAttribute('aria-labelledby', `tab-${tab}`);
  for (const button of app.querySelectorAll('[data-filter]')) {
    button.setAttribute('aria-pressed', button.dataset.filter === filter);
  }
  const matches = menu[tab].filter((dish) => filter === 'all' || dish.category === filter);
  select('#dish-results').innerHTML = matches.length
    ? `<ul class="dish-list">${matches.map((dish) => `<li class="dish">
        <span class="dish-icon">${dish.photo ? photo(dish.photo, local(dish)) : icon('bowl')}</span>
        <div class="dish-info"><h3>${escape(local(dish))}</h3><p>${em(dish.category)}</p></div>
        ${typeof dish.price === 'number' ? `<span class="price">${escape(number.format(dish.price))}</span>` : ''}
        <button class="add" type="button" data-add="${escape(dish.id)}" aria-label="${escape(dishLabel('addDish', dish))}">${icon('plus')}<span>${em('add')}</span></button>
      </li>`).join('')}</ul>`
    : `<div class="empty-results"><p>${em('noDishes')}</p><button type="button" class="button secondary" data-filter="all">${em('showAll')}</button></div>`;
}

function renderList() {
  const orderItems = [...list].map(([id, amount]) => ({
    dish: dishes.find((item) => item.id === id),
    amount,
  }));
  select('#list-count').textContent = orderItems.reduce((sum, item) => sum + item.amount, 0);
  select('#copy-list').disabled = list.size === 0;
  select('#order-items').innerHTML = list.size
    ? `<ul class="order-list">${orderItems.map(({ dish, amount }) => {
      const button = (action, glyph, key, inactive) =>
        `<button type="button" class="icon-button" data-item="${escape(dish.id)}" data-action="${action}" aria-label="${escape(dishLabel(key, dish))}" ${inactive ? 'aria-disabled="true"' : ''}>${icon(glyph)}</button>`;
      return `<li class="order-item"><span class="order-name">${escape(local(dish))}</span>
          <div class="quantity">
            ${button('less', 'minus', 'less', amount === 1)}
            <span aria-label="${escape(dishLabel('quantity', dish))}">${amount}</span>
            ${button('more', 'plus', 'more', amount === maxQuantity)}
          </div>
          ${button('remove', 'close', 'remove')}
        </li>`;
    }).join('')}</ul>`
    : `<p class="list-empty">${em('listEmpty')}</p>`;

  const total = select('#order-total');
  total.replaceChildren();
  if (!orderItems.length) return;
  if (orderItems.some(({ dish }) => !Number.isFinite(dish.price))) {
    total.textContent = label('confirmPrice');
    return;
  }
  const amount = orderItems.reduce((sum, item) => sum + item.dish.price * item.amount, 0);
  total.innerHTML = `<span>${em('orderTotal')}</span><strong>${escape(number.format(amount))}</strong>`;
}

let toastTimer;
function announce(message, toast = false) {
  select('#announcer').textContent = message;
  if (toast) {
    clearTimeout(toastTimer);
    const notice = select('#toast');
    notice.textContent = message;
    notice.hidden = false;
    toastTimer = setTimeout(() => { notice.hidden = true; }, 2500);
  }
}

async function copy(message, success) {
  try {
    await navigator.clipboard.writeText(message);
    announce(label(success), true);
  } catch {
    const dialog = select('#copy-dialog');
    const field = dialog.querySelector('textarea');
    field.value = message;
    dialog.showModal();
    field.focus();
    field.select();
  }
}

function updateList(id, action, control) {
  const dish = dishes.find((item) => item.id === id);
  const amount = list.get(id) || 0;
  if (!dish || control.getAttribute('aria-disabled') === 'true') return;
  const rowHadFocus = control === document.activeElement && action !== 'add';
  if (action === 'remove') {
    list.delete(id);
    announce(dishLabel('removed', dish));
  } else {
    list.set(id, action === 'less' ? amount - 1 : Math.min(amount + 1, maxQuantity));
    if (action === 'add') announce(dishLabel('added', dish), true);
    else announce(`${local(dish)}: ${list.get(id)}`);
  }
  save('takeaway', JSON.stringify([...list]));
  renderList();
  if (rowHadFocus) {
    const next = select(`[data-item="${id}"][data-action="${action}"]`)
      || select('[data-item]') || select(`[data-add="${id}"]`) || select(`#tab-${tab}`);
    next.focus();
  }
}

function syncNavigation() {
  const current = ['#home', '#menu', '#shop', '#contact'].includes(location.hash) ? location.hash : '#home';
  for (const link of app.querySelectorAll('.navigation a')) {
    if (link.hash === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

app.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.language && data.language !== language) {
    language = data.language;
    save('language', language);
    render();
    select(`[data-language="${language}"]`).focus({ preventScroll: true });
  } else if (data.tab) {
    tab = data.tab;
    renderDishes();
  } else if (data.filter) {
    filter = data.filter;
    renderDishes();
    if (!button.isConnected) select('.filter-options [data-filter="all"]').focus();
  } else if (data.add || data.item) {
    updateList(data.add || data.item, data.action || 'add', button);
  }
});

app.addEventListener('keydown', (event) => {
  if (!event.target.matches('[role="tab"]')) return;
  const key = event.key;
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)) return;
  event.preventDefault();
  tab = key === 'Home' ? 'lunch' : key === 'End' ? 'night' : tabs[1 - tabs.indexOf(tab)];
  renderDishes();
  select(`#tab-${tab}`).focus();
});

window.addEventListener('hashchange', syncNavigation);
render();
