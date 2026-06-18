const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
const themeToggle = document.getElementById('themeToggle');
const navLinks = document.querySelectorAll('.nav a, .footer-links a');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuBtn.innerHTML = nav.classList.contains('open')
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  const isLight = document.body.classList.contains('light-theme');
  themeToggle.innerHTML = isLight
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
});

const sections = document.querySelectorAll('section[id]');
const mainNavLinks = document.querySelectorAll('.nav a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 160;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });

  mainNavLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});

const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.18 });

revealElements.forEach(element => observer.observe(element));

const carousel = document.getElementById('certCarousel');
const prevCert = document.getElementById('prevCert');
const nextCert = document.getElementById('nextCert');
const dotsContainer = document.getElementById('certDots');
const certCards = document.querySelectorAll('.cert-card');
let currentSlide = 0;

function cardsPerView() {
  if (window.innerWidth <= 820) return 1;
  if (window.innerWidth <= 1100) return 2;
  return 3;
}

function maxSlide() {
  return Math.max(0, certCards.length - cardsPerView());
}

function createDots() {
  dotsContainer.innerHTML = '';
  for (let i = 0; i <= maxSlide(); i++) {
    const dot = document.createElement('button');
    dot.className = 'dot';
    dot.setAttribute('aria-label', `Ir a certificación ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
  updateDots();
}

function updateDots() {
  const dots = dotsContainer.querySelectorAll('.dot');
  dots.forEach((dot, index) => dot.classList.toggle('active', index === currentSlide));
}

function goToSlide(index) {
  currentSlide = Math.min(Math.max(index, 0), maxSlide());
  const cardWidth = certCards[0].offsetWidth + 20;
  carousel.scrollTo({ left: currentSlide * cardWidth, behavior: 'smooth' });
  updateDots();
}

prevCert.addEventListener('click', () => goToSlide(currentSlide - 1));
nextCert.addEventListener('click', () => goToSlide(currentSlide + 1));

window.addEventListener('resize', () => {
  currentSlide = Math.min(currentSlide, maxSlide());
  createDots();
  goToSlide(currentSlide);
});

createDots();

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage.textContent = 'Mensaje preparado. Conecta EmailJS, Formspree o Web3Forms para enviarlo realmente.';
  contactForm.reset();
});
