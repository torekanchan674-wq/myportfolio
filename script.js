// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver(
  entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  }),
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 0.1}s`;
  revealObserver.observe(el);
});

// Also reveal child cards with stagger
const cardObserver = new IntersectionObserver(
  entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll(
        '.skill-category, .project-card, .edu-card, .timeline-item, .contact-item'
      ).forEach((card, i) => {
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, i * 100);
      });
      cardObserver.unobserve(entry.target);
    }
  }),
  { threshold: 0.05 }
);

document.querySelectorAll('.skills-grid, .projects-grid, .edu-grid, .timeline, .contact-info').forEach(el => {
  el.querySelectorAll('.skill-category, .project-card, .edu-card, .timeline-item, .contact-item').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.3s ease, box-shadow 0.3s ease';
  });
  cardObserver.observe(el);
});

// ===== FORM VALIDATION =====
const form = document.getElementById('contactForm');

function validate(id, errorId, msg) {
  const el = document.getElementById(id);
  const err = document.getElementById(errorId);
  const val = el.value.trim();
  if (!val) { err.textContent = msg; return false; }
  if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    err.textContent = 'Enter a valid email address.';
    return false;
  }
  err.textContent = '';
  return true;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const ok = [
    validate('name', 'nameError', 'Name is required.'),
    validate('email', 'emailError', 'Email is required.'),
    validate('subject', 'subjectError', 'Subject is required.'),
    validate('message', 'messageError', 'Message is required.')
  ].every(Boolean);

  if (ok) {
    document.getElementById('formSuccess').textContent = '✅ Message sent! I\'ll get back to you soon.';
    form.reset();
    setTimeout(() => document.getElementById('formSuccess').textContent = '', 4000);
  }
});

// Clear errors on input
['name', 'email', 'subject', 'message'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => {
    document.getElementById(id + 'Error').textContent = '';
  });
});

// ===== ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const activeObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(a => a.style.color = '');
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.style.color = 'var(--text)';
      }
    });
  },
  { threshold: 0.5 }
);

sections.forEach(s => activeObserver.observe(s));
