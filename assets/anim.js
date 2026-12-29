// Animaciones del portafolio: aparición al hacer scroll, cabecera con sombra
// y transición suave al cambiar de página. Si el navegador pide menos movimiento, no hace nada visible.
{
  const tranquilo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Escalonar las tarjetas de una misma grilla
  document.querySelectorAll('.grilla').forEach(g => [...g.children].forEach((c, i) => c.style.setProperty('--d', (i % 3) * 0.1 + 's')));

  // Aparición al hacer scroll
  const els = document.querySelectorAll('[data-aparece]');
  if ('IntersectionObserver' in window && !tranquilo) {
    const obs = new IntersectionObserver(entradas => {
      for (const e of entradas) if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(el => obs.observe(el));
  } else {
    els.forEach(el => el.classList.add('visible'));
  }

  // Cabecera con fondo al bajar
  const cab = document.querySelector('header.top');
  const revisar = () => cab && cab.classList.toggle('con-sombra', scrollY > 8);
  addEventListener('scroll', revisar, { passive: true });
  revisar();

  // Transición al salir hacia otra página del mismo sitio
  if (!tranquilo) {
    document.addEventListener('click', e => {
      const a = e.target.closest('a');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault();
      document.body.classList.add('saliendo');
      setTimeout(() => { location.href = url.href; }, 260);
    });
    // Al volver con el botón atrás, que la página no quede invisible
    addEventListener('pageshow', ev => { if (ev.persisted) document.body.classList.remove('saliendo'); });
  }
}
