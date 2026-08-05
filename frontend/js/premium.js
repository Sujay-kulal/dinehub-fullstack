/* Ensures the shared visual layer is last in the cascade on pages with local styles. */
(() => {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = '/css/premium.css';
  stylesheet.dataset.dinehubPremium = 'true';
  document.head.append(stylesheet);
})();
