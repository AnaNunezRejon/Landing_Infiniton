// Interruptor deslizante «Hogar ⇄ Tecnología» (se puede arrastrar o tocar).
// Cada sección con data-experiencia guarda su propio estado: "hogar" o "tecnologia".
const PALABRA_DEL_INTERRUPTOR = 'Desliza';

export function iniciarInterruptoresHogarTecnologia() {
  document.querySelectorAll('[data-experiencia]').forEach((seccion) => {
    const contenedoresDeInterruptor = [...seccion.querySelectorAll('[data-interruptor]')];

    function cambiarDeModo(nuevoModo) {
      seccion.dataset.modo = nuevoModo;
      seccion.querySelectorAll('[data-modo-visible]').forEach((texto) => texto.setAttribute('aria-hidden', texto.dataset.modoVisible !== nuevoModo));
      contenedoresDeInterruptor.forEach((contenedor) => contenedor.querySelector('.boton-deslizador-del-interruptor').setAttribute('aria-checked', nuevoModo === 'tecnologia'));
    }

    contenedoresDeInterruptor.forEach((contenedor) => {
      contenedor.innerHTML = '<button type="button" class="boton-deslizador-del-interruptor" role="switch" aria-checked="false" aria-label="Hogar o tecnología"><span class="bola-del-interruptor"></span><span class="palabra-desliza-del-interruptor">' + PALABRA_DEL_INTERRUPTOR + '</span></button>';
      const boton = contenedor.querySelector('.boton-deslizador-del-interruptor');
      const bola = contenedor.querySelector('.bola-del-interruptor');
      let posicionInicialDelPuntero = 0, posicionInicialDeLaBola = 0, posicionActualDeLaBola = 0, seEstaArrastrando = false, ignorarElSiguienteClic = false;
      const recorridoMaximo = () => boton.offsetWidth - bola.offsetWidth - 6;

      boton.addEventListener('pointerdown', (evento) => {
        posicionInicialDelPuntero = evento.clientX; seEstaArrastrando = false;
        posicionInicialDeLaBola = seccion.dataset.modo === 'tecnologia' ? recorridoMaximo() : 0;
        posicionActualDeLaBola = posicionInicialDeLaBola;
        boton.setPointerCapture(evento.pointerId);
      });
      boton.addEventListener('pointermove', (evento) => {
        if (!boton.hasPointerCapture(evento.pointerId)) return;
        const desplazamiento = evento.clientX - posicionInicialDelPuntero;
        if (Math.abs(desplazamiento) > 6) seEstaArrastrando = true;
        if (seEstaArrastrando) {
          posicionActualDeLaBola = Math.min(recorridoMaximo(), Math.max(0, posicionInicialDeLaBola + desplazamiento));
          bola.style.transition = 'none';
          bola.style.transform = `translateX(${posicionActualDeLaBola}px)`;
        }
      });
      boton.addEventListener('pointerup', () => {
        if (!seEstaArrastrando) return;
        bola.style.transition = bola.style.transform = '';
        ignorarElSiguienteClic = true; setTimeout(() => { ignorarElSiguienteClic = false; });
        cambiarDeModo(posicionActualDeLaBola > recorridoMaximo() / 2 ? 'tecnologia' : 'hogar');
      });
      boton.addEventListener('click', () => { if (!ignorarElSiguienteClic) cambiarDeModo(seccion.dataset.modo === 'tecnologia' ? 'hogar' : 'tecnologia'); });
    });
    cambiarDeModo('hogar');
  });
}
