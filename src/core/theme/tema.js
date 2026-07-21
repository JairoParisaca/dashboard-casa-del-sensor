import {
  ALMACENAMIENTO_LOCAL,
  escribirAlmacenamiento,
  leerAlmacenamiento,
} from '../utilities/almacenamiento-seguro.js'

export const TEMA_CLARO = 'claro'
export const TEMA_OSCURO = 'oscuro'

const CLAVE_TEMA = 'casa-sensores:tema'

/**
 * Comprueba que un valor representa uno de los temas soportados.
 *
 * @param {unknown} tema Valor que se desea validar.
 * @returns {tema is typeof TEMA_CLARO | typeof TEMA_OSCURO} Confirmación del tema.
 */
export function esTemaValido(tema) {
  return tema === TEMA_CLARO || tema === TEMA_OSCURO
}

/**
 * Obtiene el tema guardado o utiliza la preferencia del sistema como valor inicial.
 *
 * @returns {typeof TEMA_CLARO | typeof TEMA_OSCURO} Tema inicial de la aplicación.
 */
export function obtenerTemaPreferido() {
  if (typeof window === 'undefined') {
    return TEMA_CLARO
  }

  const temaGuardado = leerAlmacenamiento(ALMACENAMIENTO_LOCAL, CLAVE_TEMA)

  if (esTemaValido(temaGuardado)) {
    return temaGuardado
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? TEMA_OSCURO : TEMA_CLARO
}

/**
 * Aplica el tema al documento y guarda una preferencia no sensible para próximas visitas.
 *
 * @param {typeof TEMA_CLARO | typeof TEMA_OSCURO} tema Tema confirmado.
 * @returns {void}
 */
export function aplicarTema(tema) {
  if (typeof document === 'undefined' || !esTemaValido(tema)) {
    return
  }

  document.documentElement.dataset.tema = tema

  escribirAlmacenamiento(ALMACENAMIENTO_LOCAL, CLAVE_TEMA, tema)
}

/**
 * Devuelve el tema opuesto para atender la acción del selector visual.
 *
 * @param {typeof TEMA_CLARO | typeof TEMA_OSCURO} temaActual Tema activo.
 * @returns {typeof TEMA_CLARO | typeof TEMA_OSCURO} Tema alternativo.
 */
export function obtenerTemaAlternativo(temaActual) {
  return temaActual === TEMA_OSCURO ? TEMA_CLARO : TEMA_OSCURO
}
