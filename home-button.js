(() => {
  const page2NavigationKey = 'preschool-page2-navigation';

  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link) return;

    const destination = new URL(link.href, window.location.href);
    if (destination.origin === window.location.origin && destination.pathname.toLowerCase().endsWith('/page2.html')) {
      try { sessionStorage.setItem(page2NavigationKey, '1'); } catch (_) { /* Navigation remains available. */ }
    }
  }, true);

  function addHomeButton() {
    const currentPage = window.location.pathname.split('/').pop().toLowerCase();
    if (currentPage === 'page2.html') return;
    if (!document.body || document.querySelector('.home-button')) return;

    const home = document.createElement('a');
    home.className = 'home-button';
    home.href = 'page2.html';
    home.setAttribute('aria-label', 'Home: Afri’s nine panels');
    home.title = 'Home';

    const icon = document.createElement('img');
    icon.src = 'assets/home-button.png';
    icon.alt = '';
    icon.width = 512;
    icon.height = 512;
    icon.decoding = 'async';
    home.append(icon);
    document.body.append(home);

    if (/^page(?:[4-9]|1\d|2\d|30)\.html$/.test(currentPage)) {
      const mapBack = document.createElement('a');
      mapBack.className = 'activity-map-back';
      mapBack.href = 'early-literacy-adventure-map.html';
      mapBack.textContent = '← Back to Adventure Map';
      mapBack.setAttribute('aria-label', 'Back to Adventure Map');
      mapBack.title = 'Back to Adventure Map';
      if (document.querySelector('.game')) mapBack.classList.add('activity-map-back--game');
      document.body.append(mapBack);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addHomeButton, { once: true });
  } else {
    addHomeButton();
  }
})();
