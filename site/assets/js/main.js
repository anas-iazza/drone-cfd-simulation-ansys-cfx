const navMenu = document.getElementById('nav-menu'),
  navToggle = document.getElementById('nav-toggle'),
  navClose = document.getElementById('nav-close');

if (navToggle) navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'));
if (navClose) navClose.addEventListener('click', () => navMenu.classList.remove('show-menu'));

document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => navMenu.classList.remove('show-menu'));
});

const header = document.getElementById('header');
const scrollUp = document.getElementById('scroll-up');
function handleScroll(){
  header.classList.toggle('shadow-header', window.scrollY >= 50);
  scrollUp.classList.toggle('show-scroll', window.scrollY >= 350);
}
window.addEventListener('scroll', handleScroll);

const sections = document.querySelectorAll('section[id]');
function activeLink(){
  const scrollY = window.pageYOffset;
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 90;
    const sectionId = section.getAttribute('id');
    const link = document.querySelector('.nav__menu a[href*=' + sectionId + ']');
    if(link){
      if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) link.classList.add('active-link');
      else link.classList.remove('active-link');
    }
  });
}
window.addEventListener('scroll', activeLink);

const themeButton = document.getElementById('theme-button');
const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');
const getCurrentTheme = () => document.body.classList.contains('dark-theme') ? 'dark' : 'light';
const getCurrentIcon = () => themeButton.classList.contains('ri-sun-line') ? 'ri-sun-line' : 'ri-moon-line';
if (selectedTheme) {
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove']('dark-theme');
  themeButton.classList[selectedIcon === 'ri-sun-line' ? 'add' : 'remove']('ri-sun-line');
  themeButton.classList[selectedIcon === 'ri-sun-line' ? 'remove' : 'add']('ri-moon-line');
}
themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  themeButton.classList.toggle('ri-sun-line');
  themeButton.classList.toggle('ri-moon-line');
  localStorage.setItem('selected-theme', getCurrentTheme());
  localStorage.setItem('selected-icon', getCurrentIcon());
});

const langButtons = document.querySelectorAll('.language-switcher__btn');
function setLanguage(lang){
  document.querySelectorAll('[data-fr][data-en]').forEach(el => {
    el.textContent = el.dataset[lang];
  });
  langButtons.forEach(btn => btn.classList.toggle('is-active', btn.dataset.lang === lang));
  document.documentElement.lang = lang;
  localStorage.setItem('selected-lang', lang);
}
langButtons.forEach(btn => btn.addEventListener('click', () => setLanguage(btn.dataset.lang)));
setLanguage(localStorage.getItem('selected-lang') || 'fr');

const tabs = document.querySelectorAll('.result-tab');
const shots = document.querySelectorAll('.shot');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(item => item.classList.remove('is-active'));
    tab.classList.add('is-active');
    const filter = tab.dataset.filter;
    shots.forEach(shot => shot.classList.toggle('is-hidden', filter !== 'all' && shot.dataset.category !== filter));
  });
});

const modal = document.getElementById('image-modal');
const modalImage = document.getElementById('modal-image');
const modalClose = document.getElementById('modal-close');
shots.forEach(shot => {
  shot.addEventListener('click', () => {
    const img = shot.querySelector('img');
    modalImage.src = img.src;
    modalImage.alt = img.alt;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  });
});
function closeModal(){
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  modalImage.src = '';
}
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if(e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeModal(); });

if (typeof ScrollReveal !== 'undefined') {
  const sr = ScrollReveal({origin:'top', distance:'45px', duration:900, delay:120, reset:false});
  sr.reveal('.home__content, .section__heading, .services__intro, .projects__header');
  sr.reveal('.home__visual, .about__visual, .repository__info, .contact__panel', {origin:'right'});
  sr.reveal('.about__info, .repo-card, .contact__data', {origin:'left'});
  sr.reveal('.services__card, .shot, .step', {interval:90});
}
