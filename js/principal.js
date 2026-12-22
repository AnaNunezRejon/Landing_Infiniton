// Archivo principal: arranca todas las partes de la página cuando se carga.
import { iniciarCarruselDePantallaCompleta } from './carrusel-pantalla-completa.js';
import { iniciarInterruptoresHogarTecnologia } from './interruptor-hogar-tecnologia.js';
import { iniciarDesplegablesDeCaracteristicas } from './acordeones-caracteristicas.js';
import { iniciarPuntosInteractivos } from './puntos-interactivos.js';
import { iniciarParallaxYPuzle } from './parallax-y-puzle.js';

const EXPRESION_DE_CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Formulario del boletín: valida el correo y muestra mensajes de error o confirmación.
// Si no hay servicio conectado (data-direccion-de-envio vacío) NO finge que la suscripción se ha hecho.
function iniciarFormularioDelBoletin() {
  const formulario = document.getElementById('formulario-boletin');
  if (!formulario) return;
  const campoCorreo = formulario.email;
  const mensaje = document.getElementById('mensaje-del-formulario-boletin');
  const mostrarMensaje = (texto, tipo) => { mensaje.textContent = texto; mensaje.className = 'mensaje-del-formulario ' + tipo; };

  formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    if (!EXPRESION_DE_CORREO_VALIDO.test(campoCorreo.value.trim())) {
      campoCorreo.setAttribute('aria-invalid', 'true');
      mostrarMensaje('Introduce un correo válido, por ejemplo nombre@correo.com.', 'mensaje-de-error');
      campoCorreo.focus();
      return;
    }
    campoCorreo.removeAttribute('aria-invalid');
    const direccionDeEnvio = formulario.dataset.direccionDeEnvio;
    if (!direccionDeEnvio) {
      mostrarMensaje('El boletín aún no está conectado a ningún servicio, así que no hemos guardado tu correo. Inténtalo más adelante.', 'mensaje-de-error');
      return;
    }
    try { // Integración futura: se envía el correo en formato JSON a la dirección configurada.
      const respuesta = await fetch(direccionDeEnvio, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: campoCorreo.value.trim() }) });
      if (!respuesta.ok) throw new Error(respuesta.status);
      mostrarMensaje('Gracias. Te hemos enviado un correo para confirmar la suscripción.', 'mensaje-correcto');
      formulario.reset();
    } catch {
      mostrarMensaje('No hemos podido completar la suscripción. Inténtalo de nuevo en unos minutos.', 'mensaje-de-error');
    }
  });
}

// Buscador de tiendas: abre Google Maps con la búsqueda «tiendas Infiniton + lo escrito».
function iniciarBuscadorDeTiendas() {
  const formulario = document.getElementById('formulario-buscador-de-tiendas');
  if (!formulario) return;
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const busqueda = formulario.querySelector('input').value.trim();
    if (busqueda) window.open('https://www.google.com/maps/search/' + encodeURIComponent('tiendas Infiniton ' + busqueda), '_blank', 'noopener');
  });
}

// Si una imagen no carga, se oculta y se ve el degradado de fondo en su lugar.
function ocultarImagenesQueNoCargan() {
  document.querySelectorAll('.capa-de-imagen img').forEach((imagen) => imagen.addEventListener('error', () => { imagen.style.visibility = 'hidden'; }));
}

// Cabecera: transparente sobre la primera pantalla y con fondo al hacer scroll.
function iniciarCabeceraFijaConFondoAlHacerScroll() {
  const cabecera = document.querySelector('.cabecera-fija');
  if (!cabecera) return;
  const actualizar = () => cabecera.classList.toggle('cabecera-con-fondo', window.scrollY > 40);
  window.addEventListener('scroll', actualizar, { passive: true });
  actualizar();
}

iniciarInterruptoresHogarTecnologia();
iniciarCarruselDePantallaCompleta(document.querySelector('[data-carrusel]'));
iniciarDesplegablesDeCaracteristicas(document.querySelector('[data-desplegables]'));
iniciarFormularioDelBoletin();
iniciarBuscadorDeTiendas();
ocultarImagenesQueNoCargan();
iniciarParallaxYPuzle();
iniciarPuntosInteractivos();
iniciarCabeceraFijaConFondoAlHacerScroll();
