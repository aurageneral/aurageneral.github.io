// Currentin 3D-logo käynnistyy vasta, kun ruutu näkyy. Ilman JS:ää tai vähennetyllä liikkeellä näkyy paikallaan oleva kuva.
const rauha = matchMedia('(prefers-reduced-motion: reduce)');
for (const ruutu of document.querySelectorAll('.cur')) {
  const nappi = ruutu.parentElement.querySelector('.stop');
  const liike = ruutu.querySelector('source');
  let logo, lataa, kay = true, nakyy = false;
  const paivita = () => {
    ruutu.classList.toggle('js', !rauha.matches);
    const pyorii = kay && nakyy && !rauha.matches;
    logo?.[pyorii ? 'play' : 'pause']();
    liike.media = kay && !rauha.matches ? 'all' : 'not all';
    nappi.setAttribute('aria-label', kay ? 'Pysäytä liike' : 'Käynnistä liike');
    nappi.querySelector('path').setAttribute('d', kay ? 'M3 2h4v12H3zM9 2h4v12H9z' : 'M4 1.500 14 8 4 14.500z');
  };
  nappi.addEventListener('click', () => { kay = !kay; paivita(); });
  rauha.addEventListener('change', () => { if (rauha.matches) ruutu.classList.remove('on'); paivita(); });
  new IntersectionObserver(async ([e]) => {
    nakyy = e.isIntersecting;
    if (nakyy && !lataa && !rauha.matches) {
      lataa = true;
      try {
        const { start } = await import('./assets/current-3d.js');
        logo = await start(ruutu.querySelector('canvas'), 'assets/current-logo.obj');
        logo.at(1);
        ruutu.classList.add('on');
      } catch { /* kuva jää näkyviin */ }
    }
    paivita();
  }, { rootMargin: '200px' }).observe(ruutu);
}
