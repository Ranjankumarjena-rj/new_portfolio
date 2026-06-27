// Active nav on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
  const y = window.scrollY + 80;
  sections.forEach(s => {
    const link = document.querySelector(`nav a[href="#${s.id}"]`);
    if (!link) return;
    link.style.color = (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight)
      ? 'var(--text)' : '';
  });
}, { passive: true });

// Fade-in on scroll (Kapstan-style entrance)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-section, .project-card, .timeline-item, .about-grid')
  .forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    observer.observe(el);
  });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.visible').forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  });
});

// Add visible class handler
const style = document.createElement('style');
style.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(style);
