import { ctaButton } from '../CTA/cta-button.js';

const MENU = [

  {
    label: 'Store',
    href: '/store',
    mega: {
      columns: [
        {
          title: 'Clothing',
          links: [
            { text: 'All Clothing', href: '/' },
            { text: 'New Arrivals', href: '/' },
            { text: 'T-Shirts', href: '/' },
            { text: 'Denim', href: '/' },
            { text: 'Shirts', href: '/' },
            { text: 'Knitwear', href: '/' },
            { text: 'Sweaters & Hoodies', href: '/' },
            { text: 'Shorts', href: '/' },
            { text: 'Trousers', href: '/' },
            { text: 'Jackets', href: '/' },
            { text: 'Sale', href: '/', sale: true },
          ],
        },
        {
          title: 'Accessories',
          links: [
            { text: 'All Accessories', href: '/' },
            { text: 'Candles', href: '/' },
            { text: 'Ceramics', href: '/' },
            { text: 'Socks', href: '/' },
            { text: 'Footwear', href: '/' },
            { text: 'Beanies', href: '/' },
          ],
        },
      ],
      promos: [
        { text: 'Shop New Arrivals', href: '/', image: 'assets/img/mega-menu-store1.jpg' },
        { text: 'Shop Accessories', href: '/', image: 'assets/img/mega-menu-store2.jpg' },
      ],
    },
  },

  {
    label: 'Our Story',
    href: '/our-story',
    feature: {
      eyebrow: 'Style & Sustainability',
      title: 'The Modern Essentials',
      text: 'All our styles are made from either 100% Organic Cotton or 100% Recycled Extra-Fine Merino Wool. Re-imagine modern day dressing.',
      buttons: [
        { text: 'Our story', href: '/our-story', style: 'outline' },
        { text: 'Shop new', href: '/', style: 'solid' },
      ],
      image: 'assets/img/mega-menu-our-story.jpg',
    },
  },

  {
    label: 'Magazine',
    href: '/magazine',},

  {
    label: 'About',
    href: '/about',
    cards: [
      { text: 'About Us', href: '/', image: 'assets/img/about-nav-1.webp' },
      { text: 'Contact Us', href: '/', image: 'assets/img/about-nav-2.webp' },
      { text: 'Our Story', href: '/', image: 'assets/img/about-nav-3.webp' },
      { text: 'Customer Help', href: '/', image: 'assets/img/about-nav-4.jxl' },
    ],
  },

  { label: 'Presets', href: '/presets',
       cards: {
        ratio: 'square',
        items: [
      { text: 'Clothing and Beauty', href: '/', image: 'assets/img/Group_1.webp' },
      { text: 'Jewelry and Accessories', href: '/', image: 'assets/img/Group_2.webp' },
      { text: 'Clothing and Fashion', href: '/', image: 'assets/img/Group_3.webp' },
      { text: 'Sports and Clothing', href: '/', image: 'assets/img/Group_4.webp' },
      { text: 'Jewelry', href: '/', image: 'assets/img/Group_5.webp' },
        ]
       },
   },
];

class SiteHeader extends HTMLElement {
  constructor() {
    super();
    this.onScroll = this.onScroll.bind(this);
    this.onKeydown = this.onKeydown.bind(this);
  }

  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.render();
    this.bindMenu();

    window.addEventListener('scroll', this.onScroll, { passive: true });
    document.addEventListener('keydown', this.onKeydown);
    this.onScroll();
  }

  disconnectedCallback() {
    window.removeEventListener('scroll', this.onScroll);
    document.removeEventListener('keydown', this.onKeydown);
    clearTimeout(this.closeTimer);
  }

  render() {
    const nav = MENU.map((item) => {
      const hasSub = item.mega || item.dropdown || item.feature || item.cards;
      return `
        <div class="sh-item ${hasSub ? 'has-sub' : ''} ${item.dropdown ? 'has-dropdown' : ''}">
          <a href="${item.href}" class="sh-link"
             ${hasSub ? 'aria-haspopup="true" aria-expanded="false"' : ''}>${item.label}</a>
          ${item.mega ? this.megaHTML(item.mega) : ''}
          ${item.dropdown ? this.dropdownHTML(item.dropdown) : ''}
          ${item.feature ? this.featureHTML(item.feature) : ''}
          ${item.cards ? this.cardsHTML(item.cards) : ''}
        </div>
      `;
    }).join('');

    this.innerHTML = `
      <div class="sh">
        <div class="container-full sh-inner">
        <div class="sh-left">
          <nav class="sh-nav d-none xl:d-flex">${nav}</nav>

          <div class="sh-mobile-tools d-flex xl:d-none">
            <button type="button" class="sh-icon-btn d-inline-flex sh-burger" aria-label="Open menu">
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="1.5" fill="none"></path></svg>
            </button>
            <a href="/" class="sh-icon-btn d-inline-flex" aria-label="Search">
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g transform="translate(3 3)" stroke="currentColor" stroke-width="1.5" fill="none" fill-rule="evenodd"><circle cx="7.824" cy="7.824" r="7.824"></circle><path stroke-linecap="square" d="m13.971 13.971 4.47 4.47"></path></g></svg>
            </a>
          </div>
        </div>

        <a href="/" class="sh-logo">
          <img class="logo-img" src="/assets/img/saltyard-logo-new3.avif" alt="Saltyard">
          <img class="logo-img-transparent" src="/assets/img/saltyard-logo-new4.webp" alt="Saltyard">
        </a>

        <div class="sh-actions">
          <a href="/" class="d-none xl:d-flex">Account</a>
          <a href="/" class="sh-icon-btn d-inline-flex xl:d-none" aria-label="Account">
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g stroke="currentColor" stroke-width="1.5" fill="none"><circle cx="12" cy="8" r="4.25"></circle><path d="M4 21c0-4.4 3.6-7.25 8-7.25s8 2.85 8 7.25"></path></g></svg>
          </a>
          <a href="/" class="d-none xl:d-flex"><span>Search</span><svg class="icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation"><g transform="translate(3 3)" stroke="currentColor" stroke-width="1.5" fill="none" fill-rule="evenodd"><circle cx="7.824" cy="7.824" r="7.824"></circle><path stroke-linecap="square" d="m13.971 13.971 4.47 4.47"></path></g></svg></a>
          <a href="/" class="sh-cart d-flex" aria-label="Cart"><span class="d-none xl:d-inline">Cart</span><svg class="icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation"><g fill="none" fill-rule="evenodd"><path d="M0 0h24v24H0z"></path><path d="M15.321 9.5V5.321a3.321 3.321 0 0 0-6.642 0V9.5" stroke="currentColor" stroke-width="1.5"></path><path stroke="currentColor" stroke-width="1.5" d="M5.357 7.705h13.286l1.107 13.563H4.25z"></path></g></svg></a>
        </div>
        </div>
      </div>
    `;
  }

  dropdownHTML(links) {
    return `
      <div class="sh-dropdown">
        <ul class="list-unstyled mb-0">
          ${links.map((l) => `<li><a href="${l.href}">${l.text}</a></li>`).join('')}
        </ul>
      </div>
    `;
  }

  megaHTML(mega) {
    const columns = (mega.columns || []).map((col) => `
      <div class="lg:col-3">
        <p class="sh-mega-title">${col.title}</p>
        <ul class="list-unstyled mb-0">
          ${col.links.map((l) => `
            <li><a href="${l.href}" class="${l.sale ? 'is-sale' : ''}">${l.text}</a></li>
          `).join('')}
        </ul>
      </div>
    `).join('');

    const promos = (mega.promos || []).map((p) => `
      <div class="col-6">${this.cardHTML(p, 'square')}</div>
    `).join('');

    return `
      <div class="sh-mega">
        <div class="container py-4">
          <div class="row">
            ${columns}
            ${promos ? `<div class="lg:col-6 ms-auto"><div class="row g-4">${promos}</div></div>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  featureHTML(f) {
    const buttons = (f.buttons || []).map((b) =>
      ctaButton({ text: b.text, href: b.href, variant: b.style })
    ).join('');


  

    return `
      <div class="sh-mega">
        <div class="sh-feature">
          <div class="sh-feature-content">
            <p class="sh-feature-eyebrow">${f.eyebrow}</p>
            <h3 class="sh-feature-title">${f.title}</h3>
            <p class="sh-feature-text">${f.text}</p>
            <div class="d-flex gap-3 ">${buttons}</div>
          </div>
          <div class="sh-feature-image" style="background-image: url('${f.image}')"></div>
        </div>
      </div>
    `;
  }

cardsHTML(cards) {
  const items = Array.isArray(cards) ? cards : cards.items;   
  const ratio = cards.ratio || 'wide';                     
  const perRow = Math.min(items.length, 6);               

  return `
    <div class="sh-mega">
      <div class="container py-4">
        <div class="row lg:row-cols-${perRow} g-4">
          ${items.map((c) => `<div class="col">${this.cardHTML(c, ratio)}</div>`).join('')}
        </div>
      </div>
    </div>
  `;
}

  cardHTML(c, ratio) {
    return `
      <a href="${c.href}" class="sh-card sh-card--${ratio}">
        <img src="${c.image}" alt="${c.text}" loading="lazy">
        <span>${c.text}</span>
      </a>
    `;
  }
 

  bindMenu() {
    this.querySelectorAll('.sh-item').forEach((item) => {
      if (item.classList.contains('has-sub')) {
        item.addEventListener('mouseenter', () => this.openMenu(item));
        item.addEventListener('mouseleave', () => this.scheduleClose());
        item.addEventListener('focusin', () => this.openMenu(item));
      } else {
        item.addEventListener('mouseenter', () => this.closeMenu());
      }
    });

    this.addEventListener('focusout', (e) => {
      if (!this.contains(e.relatedTarget)) this.closeMenu();
    });
  }

  openMenu(item) {
    clearTimeout(this.closeTimer);
    if (this.openItem && this.openItem !== item) this.setOpen(this.openItem, false);
    this.setOpen(item, true);
    this.openItem = item;
    this.classList.add('menu-open');
  }

  scheduleClose() {
    clearTimeout(this.closeTimer);
    this.closeTimer = setTimeout(() => this.closeMenu(), 150);
  }

  closeMenu() {
    clearTimeout(this.closeTimer);
    if (this.openItem) this.setOpen(this.openItem, false);
    this.openItem = null;
    this.classList.remove('menu-open');
  }

  setOpen(item, open) {
    item.classList.toggle('is-open', open);
    item.querySelector('.sh-link').setAttribute('aria-expanded', open);
  }

  onKeydown(e) {
    if (e.key === 'Escape') this.closeMenu();
  }


  onScroll() {
    if (this.ticking) return;
    this.ticking = true;
    requestAnimationFrame(() => {
      this.classList.toggle('is-scrolled', window.scrollY > 10);
      this.ticking = false;
    });
  }
}

if (!customElements.get('site-header')) customElements.define('site-header', SiteHeader);
