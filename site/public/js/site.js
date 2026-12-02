// Mierco site behaviour. Progressive enhancement only: every page works without JavaScript.
// Served as an external file so the Content-Security-Policy can be script-src 'self' (DD-07).
(function () {
  'use strict';

  // 1. Mobile menu (AC-04, AC-05): toggle, Esc closes and returns focus, reset at desktop width.
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.querySelector('[data-menu]');
  var label = toggle ? toggle.querySelector('[data-menu-label]') : null;

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    if (label) label.textContent = (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) || '';
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });

  var desktop = window.matchMedia('(min-width: 900px)');
  var onDesktopChange = function (e) {
    if (e.matches) setMenu(false);
  };
  if (desktop.addEventListener) desktop.addEventListener('change', onDesktopChange);

  // 2. Remember the chosen language for the root redirect (FR-12). Stored only in this browser.
  document.querySelectorAll('[data-set-lang]').forEach(function (link) {
    link.addEventListener('click', function () {
      try {
        localStorage.setItem('lang', link.dataset.setLang || '');
      } catch (e) {
        /* storage may be blocked: the link still works */
      }
    });
  });

  // 3. Reveal-on-scroll animation; skipped when the user prefers reduced motion.
  var items = document.querySelectorAll('[data-reveal]');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window) || items.length === 0) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px' }
  );
  items.forEach(function (item) {
    if (item.getBoundingClientRect().top < window.innerHeight) item.classList.add('is-visible');
    else observer.observe(item);
  });
  document.documentElement.classList.add('reveal-ready');
})();
