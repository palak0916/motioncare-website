// ── NAVBAR SCROLL EFFECT ──
window.addEventListener('scroll', () => {
  const nb = document.getElementById('navbar');
  if (nb) nb.classList.toggle('scrolled', window.scrollY > 30);
});

// ── MOBILE MENU ──
function toggleMob() {
  const menu = document.getElementById('mobMenu');
  const ham  = document.getElementById('ham');
  const isOpen = menu.classList.toggle('open');
  ham.classList.toggle('open', isOpen);
}
function closeMob() {
  const menu = document.getElementById('mobMenu');
  const ham  = document.getElementById('ham');
  if (menu) menu.classList.remove('open');
  if (ham)  ham.classList.remove('open');
}

// ── COUNT-UP ANIMATION ──
function animateCountUp(el) {
  const target   = parseInt(el.getAttribute('data-count'));
  const duration = 1800;
  const step     = target / (duration / 16);
  let current    = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString() + (target >= 100 ? '+' : '');
  }, 16);
}

// ── INTERSECTION OBSERVER ──
document.addEventListener('DOMContentLoaded', () => {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      if (entry.target.hasAttribute('data-count')) {
        animateCountUp(entry.target);
        io.unobserve(entry.target);
      }
      if (entry.target.classList.contains('animate-in')) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  // Observe count-up elements
  document.querySelectorAll('[data-count]').forEach(el => io.observe(el));

  // Stagger-animate cards
  const cardSelectors = [
    '.why-card', '.srv-card', '.tc2', '.team-card',
    '.fac-card', '.cred-item', '.tp-card'
  ];
  cardSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(22px)';
      card.style.transition = `opacity .5s ease ${i * 0.08}s, transform .5s ease ${i * 0.08}s`;
      card.classList.add('animate-in');
      io.observe(card);
    });
  });

  // Visible class support
  const visStyle = document.createElement('style');
  visStyle.textContent = `.animate-in.visible{opacity:1!important;transform:translateY(0)!important}`;
  document.head.appendChild(visStyle);

  // Highlight active nav link based on current page
  const page = document.body.getAttribute('data-page');
  document.querySelectorAll('.nl').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-page') === page);
  });
});
