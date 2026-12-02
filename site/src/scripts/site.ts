// Progressive enhancement only: the site works without JavaScript.

// 1. Mobile menu (AC-04, AC-05): toggle, Esc closes and returns focus, reset on desktop width.
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
const label = toggle?.querySelector<HTMLElement>('[data-menu-label]');

function setMenu(open: boolean) {
  if (!toggle || !menu) return;
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
  if (label) label.textContent = (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? '';
}

toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => {
  if (e.matches) setMenu(false);
});

// 2. Remember the chosen language for the root redirect (FR-12). Stored only in this browser.
document.querySelectorAll<HTMLAnchorElement>('[data-set-lang]').forEach((link) => {
  link.addEventListener('click', () => {
    try {
      localStorage.setItem('lang', link.dataset.setLang ?? '');
    } catch {
      /* storage may be blocked: the link still works */
    }
  });
});

// 3. Reveal-on-scroll animation; skipped when the user prefers reduced motion.
const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion && 'IntersectionObserver' in window && revealItems.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  revealItems.forEach((item) => {
    const box = item.getBoundingClientRect();
    if (box.top < window.innerHeight) item.classList.add('is-visible');
    else observer.observe(item);
  });
  document.documentElement.classList.add('reveal-ready');
}
