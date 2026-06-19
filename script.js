const header = document.querySelector('[data-header]');
const nav = document.querySelector('[data-nav]');
const navToggle = document.querySelector('[data-nav-toggle]');
const cursor = document.querySelector('.cursor-glow');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  navToggle.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

window.addEventListener('pointermove', event => {
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
}, { passive: true });

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const counters = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    const duration = 1200;
    const start = performance.now();
    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.round(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });
counters.forEach(counter => counterObserver.observe(counter));

const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('.car-card');
filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const value = button.dataset.filter;
    cards.forEach(card => {
      const visible = value === 'all' || card.dataset.kind.includes(value);
      card.classList.toggle('hidden', !visible);
    });
  });
});

const tiltTargets = document.querySelectorAll('.car-card, .hero-card');
tiltTargets.forEach(card => {
  card.addEventListener('pointermove', event => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${y * -7}deg) translateY(-6px)`;
  });
  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });
});

const modes = [
  ['Street', 'Daily-clean, functional, and ready for late-night ramen runs.'],
  ['Touge', 'Suspension, brakes, cooling, and tire confidence before ego.'],
  ['Track', 'Heat management, alignment data, lap consistency, and zero excuses.'],
  ['Show', 'Paint depth, carbon weave, wheel face, lighting, and story-first details.']
];
let modeIndex = 0;
const dial = document.querySelector('[data-dial]');
const mode = document.querySelector('[data-mode]');
const copy = document.querySelector('[data-mode-copy]');
dial.addEventListener('click', () => {
  modeIndex = (modeIndex + 1) % modes.length;
  mode.textContent = modes[modeIndex][0];
  copy.textContent = modes[modeIndex][1];
});
