// Animate rating bars on scroll
document.addEventListener('DOMContentLoaded', () => {
  const fills = document.querySelectorAll('.rbb-fill');
  if (!fills.length) return;

  // Store widths, reset to 0, then animate in on intersection
  const widths = Array.from(fills).map(el => el.style.width);
  fills.forEach(el => el.style.width = '0');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        fills.forEach((el, i) => {
          el.style.transition = `width 1s ease ${i * 0.1}s`;
          el.style.width = widths[i];
        });
        io.disconnect();
      }
    });
  }, { threshold: 0.3 });

  const bar = document.querySelector('.rating-bar');
  if (bar) io.observe(bar);
});
