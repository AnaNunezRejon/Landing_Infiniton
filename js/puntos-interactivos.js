// Puntos «+» sobre el frigorífico: al pasar por encima (o tocar) la imagen se oscurece
// y aparecen el título, el texto y la imagen de ese punto.
export function iniciarPuntosInteractivos() {
  const diapositiva = document.querySelector('[data-puntos-interactivos]');
  if (!diapositiva) return;
  const zonaDeInformacion = diapositiva.querySelector('.informacion-del-punto');
  const puntos = [...diapositiva.querySelectorAll('.punto-interactivo-con-mas')];
  const dispositivoConRaton = window.matchMedia('(hover:hover)').matches;

  function mostrarInformacionDelPunto(punto) {
    zonaDeInformacion.textContent = '';
    const bloqueDeTextos = document.createElement('div'); bloqueDeTextos.className = 'textos-del-punto';
    const titulo = document.createElement('h3'); titulo.textContent = punto.dataset.titulo;
    const descripcion = document.createElement('p'); descripcion.textContent = punto.dataset.descripcion;
    bloqueDeTextos.append(titulo, descripcion);
    const imagen = new Image(); imagen.className = 'imagen-informacion-punto'; imagen.alt = punto.dataset.titulo;
    imagen.onerror = () => imagen.remove(); imagen.src = punto.dataset.imagen;
    zonaDeInformacion.append(bloqueDeTextos, imagen);
    diapositiva.dataset.hayPuntoAbierto = '1';
    puntos.forEach((otro) => otro.classList.toggle('punto-activo', otro === punto));
  }
  function cerrarInformacion() {
    delete diapositiva.dataset.hayPuntoAbierto;
    puntos.forEach((punto) => punto.classList.remove('punto-activo'));
  }

  puntos.forEach((punto) => {
    if (dispositivoConRaton) { punto.addEventListener('mouseenter', () => mostrarInformacionDelPunto(punto)); punto.addEventListener('mouseleave', cerrarInformacion); }
    punto.addEventListener('focus', () => { if (punto.matches(':focus-visible')) mostrarInformacionDelPunto(punto); });
    punto.addEventListener('blur', cerrarInformacion);
    punto.addEventListener('click', () => { (!dispositivoConRaton && punto.classList.contains('punto-activo')) ? cerrarInformacion() : mostrarInformacionDelPunto(punto); });
  });
  diapositiva.querySelector('.capa-oscura-de-los-puntos-interactivos').addEventListener('click', cerrarInformacion);
}
