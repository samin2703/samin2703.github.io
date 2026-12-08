(() => {
  const panels = [...document.querySelectorAll('.page-panel')];
  const links = [...document.querySelectorAll('.nav-link')];
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

  function showPage(scroll = false) {
    const hash = window.location.hash.slice(1);
    const page = panels.find(panel => panel.id === hash)?.id || 'home';

    panels.forEach(panel => { panel.hidden = panel.id !== page; });
    links.forEach(link => {
      if (link.hash === `#${page}`) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (scroll && hash !== 'main-content') {
      window.scrollTo({ top: 0, behavior: motionPreference.matches ? 'instant' : 'smooth' });
    }
  }

  // Keep the active panel when using the skip link from any page.
  window.addEventListener('hashchange', () => {
    if (window.location.hash !== '#main-content') showPage(true);
  });

  document.querySelectorAll('.site-name, .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (link.hash === window.location.hash) showPage(true);
    });
  });

  showPage();
})();
