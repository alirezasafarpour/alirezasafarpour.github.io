/* Liquid Glass helpers */
(function () {
  /* Close the certificate picker when clicking elsewhere or pressing Escape */
  document.addEventListener('click', function (e) {
    var opener = e.target.closest && e.target.closest('[data-open-certs]');
    if (opener) {
      var m = document.querySelector('details.cert-menu');
      if (m) { m.setAttribute('open', ''); var c = m.closest('.reveal'); if (c) c.classList.add('vis'); }
      return;
    }
    document.querySelectorAll('details.cert-menu[open]').forEach(function (d) {
      if (!d.contains(e.target)) d.removeAttribute('open');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('details.cert-menu[open]').forEach(function (d) {
      d.removeAttribute('open');
      var s = d.querySelector('summary'); if (s) s.focus();
    });
  });

  /* A soft light that follows the pointer across glass controls */
  if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var SEL = '.btn, .nav-cv, .btn-glass, .btn-light, .hero-socials a, a.contact-card';
  document.addEventListener('pointermove', function (e) {
    var el = e.target.closest && e.target.closest(SEL);
    if (!el) return;
    var r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });
})();
