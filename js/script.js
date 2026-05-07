'use strict';

const root = document.documentElement;
const preloader = document.getElementById('preloader');
const progress = document.getElementById('scrollProgress');
const nav = document.getElementById('mainNav');
const hoverSound = document.getElementById('hoverSound');
const clickSound = document.getElementById('clickSound');

window.addEventListener('load', () => {
  setTimeout(() => preloader?.classList.add('hidden'), 350);
});

const savedTheme = localStorage.getItem('gastro-theme');
if (savedTheme) root.setAttribute('data-theme', savedTheme);

document.getElementById('themeToggle')?.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('gastro-theme', next);
  playSound(clickSound);
});

window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const percent = total > 0 ? (window.scrollY / total) * 100 : 0;

  if (progress) progress.style.width = `${percent}%`;
  nav?.classList.toggle('nav-scrolled', window.scrollY > 24);
});

function playSound(audio) {
  if (!audio) return;
  audio.currentTime = 0;
  audio.volume = 0.15;
  audio.play().catch(() => {});
}

document.querySelectorAll('a, button, .dish-card, .gallery-item').forEach((el) => {
  el.addEventListener('mouseenter', () => playSound(hoverSound));
});

document.querySelectorAll('.sound-click, .nav-link').forEach((el) => {
  el.addEventListener('click', () => playSound(clickSound));
});

document.querySelectorAll('.navbar-collapse .nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    const collapse = document.querySelector('.navbar-collapse.show');
    if (collapse && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(collapse).hide();
    }
  });
});

if (window.AOS) {
  AOS.init({ duration: 750, once: true, offset: 70 });
}

if (window.VanillaTilt) {
  VanillaTilt.init(document.querySelectorAll('.tilt-card'), {
    max: 8,
    speed: 500,
    glare: true,
    'max-glare': 0.18
  });
}

const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;
    menuItems.forEach((item) => {
      const visible = filter === 'all' || item.dataset.category === filter;
      item.classList.toggle('hidden', !visible);
    });
  });
});

const randomMeals = [
  ['Smoky Burger', 'Dark Coffee', 'Berry Dessert'],
  ['Pasta Basilico', 'Italian Table', 'Dark Coffee'],
  ['Lunch Combo', 'Berry Dessert', 'Лимонад'],
  ['Italian Table', 'Pasta Basilico', 'Berry Dessert'],
  ['Smoky Burger', 'Lunch Combo', 'Dark Coffee']
];

const randomResult = document.getElementById('randomResult');
document.getElementById('randomBtn')?.addEventListener('click', () => {
  const meal = randomMeals[Math.floor(Math.random() * randomMeals.length)];
  if (randomResult) randomResult.textContent = meal.join(' · ');
  playSound(clickSound);
});

document.getElementById('contactForm')?.addEventListener('submit', (event) => {
  event.preventDefault();

  const toastEl = document.getElementById('liveToast');
  if (!toastEl || !window.bootstrap) return;

  toastEl.querySelector('.toast-body').textContent = 'Заявка отправлена. Мы скоро свяжемся с вами.';
  bootstrap.Toast.getOrCreateInstance(toastEl).show();
});
