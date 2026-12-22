// Carrusel a pantalla completa tipo tarjetas: la diapositiva actual sale hacia arriba y deja ver la siguiente.
// Mientras la página está arriba del todo, la rueda, el gesto táctil o las flechas cambian de diapositiva.
// En la última diapositiva el scroll continúa como en una web normal; al volver arriba se recupera el carrusel.
export function iniciarCarruselDePantallaCompleta(elementoCarrusel) {
  if (!elementoCarrusel) return;
  const diapositivas = [...elementoCarrusel.querySelectorAll('.diapositiva')];
  const indicadores = [...elementoCarrusel.querySelectorAll('[data-indicador]')];
  const videoDePresentacion = diapositivas[0].querySelector('video');
  const indiceDeLaUltimaDiapositiva = diapositivas.length - 1;
  let indiceDeLaDiapositivaActual = 0;
  let cambioEnCurso = false;            // evita cambiar dos veces seguidas mientras dura la animación
  let momentoDelUltimoScrollNormal = 0; // evita que el impulso de un scroll anterior cambie de diapositiva

  diapositivas.forEach((diapositiva, posicion) => {
    diapositiva.style.zIndex = indiceDeLaUltimaDiapositiva + 1 - posicion;
    diapositiva.setAttribute('aria-hidden', posicion !== 0);
  });

  function irALaDiapositiva(nuevoIndice) {
    if (nuevoIndice < 0 || nuevoIndice > indiceDeLaUltimaDiapositiva || cambioEnCurso) return;
    indiceDeLaDiapositivaActual = nuevoIndice;
    cambioEnCurso = true;
    setTimeout(() => { cambioEnCurso = false; }, 1100);
    diapositivas.forEach((diapositiva, posicion) => {
      diapositiva.classList.toggle('diapositiva-activa', posicion === nuevoIndice);
      diapositiva.classList.toggle('diapositiva-que-ya-salio', posicion < nuevoIndice);
      diapositiva.setAttribute('aria-hidden', posicion !== nuevoIndice);
    });
    indicadores.forEach((indicador, posicion) => indicador.setAttribute('aria-current', posicion === nuevoIndice));
    if (videoDePresentacion) {
      if (nuevoIndice === 0) { videoDePresentacion.currentTime = 0; videoDePresentacion.play().catch(() => irALaDiapositiva(1)); }
      else videoDePresentacion.pause();
    }
  }

  const paginaEstaArriba = () => window.scrollY <= 2;
  const debeCambiarDeDiapositiva = (direccion) => paginaEstaArriba() && ((direccion > 0 && indiceDeLaDiapositivaActual < indiceDeLaUltimaDiapositiva) || (direccion < 0 && indiceDeLaDiapositivaActual > 0));
  const cambiarEnLaDireccion = (direccion) => { if (Date.now() - momentoDelUltimoScrollNormal > 350) irALaDiapositiva(indiceDeLaDiapositivaActual + Math.sign(direccion)); };

  window.addEventListener('scroll', () => { if (!paginaEstaArriba()) momentoDelUltimoScrollNormal = Date.now(); }, { passive: true });
  window.addEventListener('wheel', (evento) => {
    if (Math.abs(evento.deltaY) > 6 && debeCambiarDeDiapositiva(evento.deltaY)) { evento.preventDefault(); cambiarEnLaDireccion(evento.deltaY); }
  }, { passive: false });
  window.addEventListener('keydown', (evento) => {
    const direccion = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[evento.key];
    if (direccion && !/INPUT|TEXTAREA/.test(evento.target.tagName) && debeCambiarDeDiapositiva(direccion)) { evento.preventDefault(); cambiarEnLaDireccion(direccion); }
  });

  let posicionVerticalAlTocar = null;
  window.addEventListener('touchstart', (evento) => { posicionVerticalAlTocar = evento.touches[0].clientY; }, { passive: true });
  window.addEventListener('touchmove', (evento) => {
    if (posicionVerticalAlTocar === null) return;
    const desplazamiento = posicionVerticalAlTocar - evento.touches[0].clientY;
    if (debeCambiarDeDiapositiva(desplazamiento)) {
      evento.preventDefault();
      if (Math.abs(desplazamiento) > 40) { posicionVerticalAlTocar = null; cambiarEnLaDireccion(desplazamiento); }
    }
  }, { passive: false });

  indicadores.forEach((indicador) => indicador.addEventListener('click', () => { window.scrollTo(0, 0); irALaDiapositiva(Number(indicador.dataset.indicador)); }));

  // Vídeo: al terminar pasa a la siguiente diapositiva. Si no carga, no se puede reproducir o el usuario prefiere menos movimiento, se salta.
  const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!videoDePresentacion || prefiereMenosMovimiento) { irALaDiapositiva(1); return; }
  videoDePresentacion.addEventListener('ended', () => { if (indiceDeLaDiapositivaActual === 0) irALaDiapositiva(1); });
  videoDePresentacion.addEventListener('error', () => { if (indiceDeLaDiapositivaActual === 0) irALaDiapositiva(1); });
  videoDePresentacion.play().catch(() => irALaDiapositiva(1));
  setTimeout(() => { if (indiceDeLaDiapositivaActual === 0 && videoDePresentacion.readyState < 2) irALaDiapositiva(1); }, 6000);
}
