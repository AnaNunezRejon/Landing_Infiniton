// Desplegables de características: solo uno abierto a la vez y siempre se abren hacia abajo.
// Funcionan con ratón, teclado (flechas arriba/abajo, Inicio y Fin) y pantalla táctil.
export function iniciarDesplegablesDeCaracteristicas(contenedorDeDesplegables) {
  if (!contenedorDeDesplegables) return;
  const botones = [...contenedorDeDesplegables.querySelectorAll('button[aria-expanded]')];
  const abrirOCerrar = (boton, abrir) => {
    boton.setAttribute('aria-expanded', abrir);
    boton.closest('.elemento-desplegable').classList.toggle('desplegable-abierto', abrir);
  };
  botones.forEach((boton, posicion) => {
    boton.addEventListener('click', () => {
      const hayQueAbrirlo = boton.getAttribute('aria-expanded') !== 'true';
      botones.forEach((otroBoton) => abrirOCerrar(otroBoton, otroBoton === boton && hayQueAbrirlo));
    });
    boton.addEventListener('keydown', (evento) => {
      const destino = { ArrowDown: (posicion + 1) % botones.length, ArrowUp: (posicion - 1 + botones.length) % botones.length, Home: 0, End: botones.length - 1 }[evento.key];
      if (destino !== undefined) { evento.preventDefault(); botones[destino].focus(); }
    });
  });
}
