/** @type {(() => void) | null} */
let manejadorSesionInvalida = null

/**
 * Registra el único manejador de aplicación que reacciona cuando el backend rechaza la sesión.
 *
 * @param {(() => void) | null} manejador Callback de cierre de sesión o `null` para retirarlo.
 * @returns {void}
 */
export function registrarManejadorSesionInvalida(manejador) {
  manejadorSesionInvalida = typeof manejador === 'function' ? manejador : null
}

/**
 * Notifica un rechazo `401` sin permitir que un fallo de la interfaz oculte el error HTTP original.
 *
 * @returns {void}
 */
export function notificarSesionInvalida() {
  try {
    manejadorSesionInvalida?.()
  } catch {
    // El cliente HTTP debe conservar y propagar el error original del servicio.
  }
}
