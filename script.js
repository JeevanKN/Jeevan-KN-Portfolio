/* ============================
   NAVBAR SCROLL EFFECT
   ============================ */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ============================
   HAMBURGER MENU
   ============================ */
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// Close nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

/* ============================
   SCROLL REVEAL
   ============================ */
const revealEls = document.querySelectorAll(
  '.about-grid, .timeline-item, .skill-card, .project-card, .achievement-card, .contact-inner, .section-title, .section-label'
);

revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ============================
   STAGGERED CARDS
   ============================ */
function staggerCards(selector) {
  const cards = document.querySelectorAll(selector);
  cards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
  });
}

staggerCards('.skill-card');
staggerCards('.achievement-card');
staggerCards('.project-card');

/* ============================
   ACTIVE NAV LINK HIGHLIGHT
   ============================ */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navItems.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${id}` ? '#e8c547' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ============================
   SMOOTH HOVER ON STAT NUMBERS
   ============================ */
document.querySelectorAll('.stat-num').forEach(el => {
  el.addEventListener('mouseenter', () => {
    el.style.transform = 'scale(1.08)';
    el.style.display = 'block';
    el.style.transition = 'transform 0.2s ease';
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = 'scale(1)';
  });
});
