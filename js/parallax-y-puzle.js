// Efectos ligados al scroll: parallax del fondo del boletín y montaje de las piezas del puzle.
export function iniciarParallaxYPuzle() {
  const fondosParallax = [...document.querySelectorAll('[data-fondo-parallax]')];
  const tablerosDePuzle = [...document.querySelectorAll('[data-tablero-puzle]')];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { tablerosDePuzle.forEach((tablero) => tablero.style.setProperty('--progreso-del-puzle', 1)); return; }
  let actualizacionPendiente = false;

  function actualizarEfectos() {
    actualizacionPendiente = false;
    const alturaDeLaVentana = window.innerHeight;
    fondosParallax.forEach((fondo) => {
      const caja = fondo.parentElement.getBoundingClientRect();
      if (caja.bottom > 0 && caja.top < alturaDeLaVentana) fondo.style.transform = `translate3d(0,${(caja.top + caja.height / 2 - alturaDeLaVentana / 2) * -0.45}px,0)`;
    });
    tablerosDePuzle.forEach((tablero) => {
      const caja = tablero.getBoundingClientRect();
      const progreso = Math.min(1, Math.max(0, (alturaDeLaVentana * 0.9 - caja.top) / (alturaDeLaVentana * 0.5)));
      tablero.style.setProperty('--progreso-del-puzle', progreso.toFixed(3));
    });
  }
  window.addEventListener('scroll', () => { if (!actualizacionPendiente) { actualizacionPendiente = true; requestAnimationFrame(actualizarEfectos); } }, { passive: true });
  window.addEventListener('resize', actualizarEfectos);
  actualizarEfectos();
}
