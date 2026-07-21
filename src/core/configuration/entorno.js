/**
 * Obtiene y normaliza la URL base del servicio HTTP configurada por Vite.
 *
 * @returns {string} URL absoluta terminada en `/`.
 * @throws {Error} Cuando `VITE_API_URL` no existe o no contiene una URL válida.
 */
function obtenerUrlApi() {
  const valorConfigurado = import.meta.env.VITE_API_URL

  if (typeof valorConfigurado !== 'string' || valorConfigurado.trim() === '') {
    throw new Error('La variable VITE_API_URL no está configurada.')
  }

  const url = new URL(valorConfigurado.trim())
  return url.href.endsWith('/') ? url.href : `${url.href}/`
}

/**
 * Selecciona el origen de las solicitudes sin dejar de validar la URL del backend.
 * En desarrollo usa el origen de Vite para que su proxy evite el preflight CORS defectuoso.
 *
 * @param {string} urlApiConfigurada URL absoluta declarada en el archivo de entorno.
 * @returns {string} URL base que debe utilizar el cliente HTTP.
 */
function obtenerUrlSolicitudes(urlApiConfigurada) {
  if (import.meta.env.DEV && typeof window !== 'undefined') {
    return new URL('/', window.location.origin).href
  }

  return urlApiConfigurada
}

const urlApiConfigurada = obtenerUrlApi()

export const configuracion = Object.freeze({
  urlApi: obtenerUrlSolicitudes(urlApiConfigurada),
  urlApiConfigurada,
  usaProxyDesarrollo: import.meta.env.DEV,
})
