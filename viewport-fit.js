(() => {
  const root = document.documentElement;
  const updateVisibleViewport = () => {
    const viewport = window.visualViewport;
    root.style.setProperty('--visible-vw', (viewport?.width || root.clientWidth || window.innerWidth) + 'px');
    root.style.setProperty('--visible-vh', (viewport?.height || root.clientHeight || window.innerHeight) + 'px');
  };
  const refreshVisibleViewport = () => {
    updateVisibleViewport();
    requestAnimationFrame(updateVisibleViewport);
    [80, 240, 600].forEach(delay => window.setTimeout(updateVisibleViewport, delay));
  };
  refreshVisibleViewport();
  window.addEventListener('resize', refreshVisibleViewport, { passive: true });
  window.visualViewport?.addEventListener('resize', refreshVisibleViewport, { passive: true });
  window.visualViewport?.addEventListener('scroll', refreshVisibleViewport, { passive: true });
  window.addEventListener('orientationchange', refreshVisibleViewport, { passive: true });
  window.addEventListener('pageshow', refreshVisibleViewport, { passive: true });
  window.screen.orientation?.addEventListener?.('change', refreshVisibleViewport);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshVisibleViewport(); }, { passive: true });
  window.matchMedia('(orientation: portrait)').addEventListener?.('change', refreshVisibleViewport);
})();
