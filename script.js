/* Kopi Harmoni interactivity */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function setYear(){
  const el = $('#year');
  if(el) el.textContent = String(new Date().getFullYear());
}

function initNav(){
  const header = $('.site-header');
  const toggle = $('.nav-toggle');
  const menu = $('#navMenu');
  if(!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when link is clicked (mobile)
  $$('#navMenu a[data-link]').forEach(a => {
    a.addEventListener('click', () => {
      if(window.matchMedia('(max-width: 640px)').matches){
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Close menu on scroll a bit (UX)
  window.addEventListener('scroll', () => {
    if(!menu.classList.contains('is-open')) return;
    if(window.scrollY > 40){
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  }, { passive: true });
}

function initReveal(){
  const items = $$('[data-reveal]');
  if(!items.length) return;

  const io = new IntersectionObserver((entries) => {
    for(const e of entries){
      if(e.isIntersecting){
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    }
  }, { threshold: 0.12 });

  items.forEach(el => io.observe(el));
}

function initMenuFilters(){
  const grid = $('#menuGrid');
  if(!grid) return;

  const tabs = $$('.menu-tabs .tab');
  const cards = $$('.menu-card', grid);

  const apply = (filter) => {
    cards.forEach(card => {
      const cat = card.getAttribute('data-category');
      const show = filter === 'all' ? true : cat === filter;
      card.style.display = show ? '' : 'none';
    });
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      apply(tab.getAttribute('data-filter') || 'all');
    });
  });
}

function initAddButtons(){
  const toast = $('#cartToast');
  const toastItem = $('#toastItem');
  if(!toast || !toastItem) return;

  let hideTimer = null;

  function showToast(text){
    toastItem.textContent = text;
    toast.hidden = false;
    if(hideTimer) window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  $$('#menuGrid .add').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.getAttribute('data-add') || 'item';
      showToast(item);
    });
  });
}

function initSmoothAnchorOffset(){
  // With sticky header, prevent jump-by-offset
  const links = $$('a[href^="#"], a[data-link]');
  const header = $('.site-header');
  if(!header) return;

  const headerH = () => header.getBoundingClientRect().height;

  links.forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if(!href || !href.startsWith('#')) return;

      const target = document.querySelector(href);
      if(!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerH() - 10;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

function initContactForm(){
  const form = $('#contactForm');
  const hint = $('#formHint');
  if(!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = $('#name')?.value?.trim();
    const email = $('#email')?.value?.trim();
    const message = $('#message')?.value?.trim();

    const ok = name && email && message;
    if(!ok){
      if(hint) hint.textContent = 'Please complete all fields.';
      return;
    }

    if(hint) hint.textContent = 'Message sent! We’ll get back to you soon.';
    form.reset();
  });
}

function init(){
  setYear();
  initNav();
  initReveal();
  initMenuFilters();
  initAddButtons();
  initSmoothAnchorOffset();
  initContactForm();
}

document.addEventListener('DOMContentLoaded', init);

