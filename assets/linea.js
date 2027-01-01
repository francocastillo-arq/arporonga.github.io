// Manto: la línea roja recorre las copas del parque y luego se transforma en la cubierta de la maqueta.
{
  const escena = document.querySelector('.insp-escena');
  const pasos = document.querySelector('.insp-pasos');
  if (escena && pasos) {
    const PARQUE = [[0,700],[160,668],[320,650],[470,628],[620,590],[760,596],[900,612],[1060,566],[1250,550],[1420,574],[1600,655]];
    const MAQUETA = [[0,719],[133,705],[320,688],[440,632],[560,683],[733,661],[933,609],[1133,576],[1333,605],[1470,630],[1600,652]];
    const tranquilo = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onda = escena.querySelector('.insp-onda');
    const botones = pasos.querySelectorAll('button');

    // Curva suave que pasa por los puntos (Catmull-Rom a Bézier)
    const curva = p => {
      const P = [p[0], ...p, p[p.length - 1]], r = n => Math.round(n * 10) / 10;
      let d = `M${r(p[0][0])} ${r(p[0][1])}`;
      for (let i = 1; i < P.length - 2; i++) {
        const [a, b, c, e] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
        d += `C${r(b[0] + (c[0] - a[0]) / 6)} ${r(b[1] + (c[1] - a[1]) / 6)} ${r(c[0] - (e[0] - b[0]) / 6)} ${r(c[1] - (e[1] - b[1]) / 6)} ${r(c[0])} ${r(c[1])}`;
      }
      return d;
    };

    let actual = PARQUE, anim = 0, espera = 0;
    const suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const transformar = destino => {
      cancelAnimationFrame(anim);
      if (tranquilo) { actual = destino; onda.setAttribute('d', curva(destino)); return; }
      const desde = actual, t0 = performance.now(), dur = 1400;
      const paso = ahora => {
        const t = Math.min(1, (ahora - t0) / dur), k = suave(t);
        actual = desde.map((p, i) => [p[0] + (destino[i][0] - p[0]) * k, p[1] + (destino[i][1] - p[1]) * k]);
        onda.setAttribute('d', curva(actual));
        if (t < 1) anim = requestAnimationFrame(paso);
      };
      anim = requestAnimationFrame(paso);
    };

    const irA = fase => {
      if (escena.dataset.fase === fase) return;
      escena.dataset.fase = fase;
      pasos.classList.toggle('en-maqueta', fase === 'maqueta');
      botones.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ir === fase)));
      transformar(fase === 'maqueta' ? MAQUETA : PARQUE);
    };

    botones.forEach(b => b.addEventListener('click', () => {
      clearTimeout(espera);
      escena.classList.add('dibujar');
      irA(b.dataset.ir);
    }));

    if (tranquilo || !('IntersectionObserver' in window)) {
      escena.classList.add('dibujar');
    } else {
      const obs = new IntersectionObserver(entradas => {
        if (!entradas.some(e => e.isIntersecting)) return;
        obs.disconnect();
        escena.classList.add('dibujar');
        // Tras dibujar las copas y los troncos, pasa sola a la maqueta
        espera = setTimeout(() => irA('maqueta'), 4600);
      }, { threshold: 0.5 });
      obs.observe(escena);
    }
  }
}
