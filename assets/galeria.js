// Galería deslizable: botones anterior/siguiente, flechas del teclado y contador.
{
  for (const g of document.querySelectorAll('.galeria')) {
    const c = g.querySelector('.carrusel');
    const items = [...c.querySelectorAll('figure')];
    const cont = g.querySelector('.contador');
    let i = 0;
    const ir = n => {
      i = Math.max(0, Math.min(items.length - 1, n));
      c.scrollTo({ left: items[i].offsetLeft - c.offsetLeft });
    };
    const actual = () => {
      const w = c.clientWidth || 1;
      i = Math.round(c.scrollLeft / (items[0].offsetWidth + 12 || w));
      if (cont) cont.textContent = (i + 1) + ' / ' + items.length;
    };
    g.querySelector('.ant').addEventListener('click', () => ir(i - 1));
    g.querySelector('.sig').addEventListener('click', () => ir(i + 1));
    c.addEventListener('scroll', actual, { passive: true });
    c.tabIndex = 0;
    c.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); ir(i + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); ir(i - 1); }
    });
    actual();
  }
}
