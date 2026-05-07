const siteHeader = document.getElementById('siteHeader');
const revealElements = document.querySelectorAll('.reveal-on-scroll');
const heroContent = document.querySelector('.hero-content');
const currentYearEl = document.getElementById('currentYear');

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.18,
    rootMargin: '0px 0px -10% 0px',
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

const handleScrollEffects = () => {
  const scrolled = window.scrollY > 44;
  siteHeader.classList.toggle('scrolled', scrolled);

  const parallaxShift = Math.min(window.scrollY * 0.24, 50);
  heroContent.style.setProperty('--parallax-offset', `${parallaxShift}px`);
};

window.addEventListener('scroll', handleScrollEffects, { passive: true });
window.addEventListener('load', handleScrollEffects);

if (currentYearEl) {
  currentYearEl.textContent = new Date().getFullYear();
}
