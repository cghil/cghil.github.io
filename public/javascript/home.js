(() => {
  const figure = document.querySelector('.coast-figure');
  const toggle = document.querySelector('.motion-toggle');
  if (!figure || !toggle) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;

  function render() {
    toggle.hidden = reducedMotion.matches;
    figure.dataset.paused = String(paused || reducedMotion.matches);
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? 'Resume waves' : 'Pause waves';
  }
  toggle.addEventListener('click', () => { paused = !paused; render(); });
  reducedMotion.addEventListener('change', render);
  render();
})();
