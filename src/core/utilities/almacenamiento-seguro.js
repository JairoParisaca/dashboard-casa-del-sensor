const ALMACENAMIENTO_LOCAL = 'local'
const ALMACENAMIENTO_SESION = 'sesion'

/**
 * Obtiene un almacenamiento del navegador sin asumir que su acceso está permitido.
 *
 * @param {'local' | 'sesion'} tipo Tipo de almacenamiento requerido.
 * @returns {Storage | null} Almacenamiento disponible o `null` fuera del navegador y ante bloqueos.
 */
function obtenerAlmacenamiento(tipo) {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    return tipo === ALMACENAMIENTO_LOCAL ? window.localStorage : window.sessionStorage
  } catch {
    return null
  }
}

/**
 * Lee un valor del almacenamiento indicado y convierte cualquier fallo del navegador en ausencia de datos.
 *
 * @param {'local' | 'sesion'} tipo Tipo de almacenamiento que se desea consultar.
 * @param {string} clave Clave persistida.
 * @returns {string | null} Valor almacenado o `null` cuando no existe o no puede leerse.
 */
export function leerAlmacenamiento(tipo, clave) {
  try {
    return obtenerAlmacenamiento(tipo)?.getItem(clave) ?? null
  } catch {
    return null
  }
}

/**
 * Escribe un valor sin propagar excepciones propias de cuota, privacidad o disponibilidad del navegador.
 *
 * @param {'local' | 'sesion'} tipo Tipo de almacenamiento que se desea utilizar.
 * @param {string} clave Clave persistida.
 * @param {string} valor Contenido serializado.
 * @returns {boolean} `true` cuando el valor pudo guardarse.
 */
export function escribirAlmacenamiento(tipo, clave, valor) {
  try {
    const almacenamiento = obtenerAlmacenamiento(tipo)

    if (!almacenamiento) {
      return false
    }

    almacenamiento.setItem(clave, valor)
    return true
  } catch {
    return false
  }
}

/**
 * Elimina una clave del almacenamiento sin interrumpir el cierre de sesión o el desmontaje de la aplicación.
 *
 * @param {'local' | 'sesion'} tipo Tipo de almacenamiento que se desea utilizar.
 * @param {string} clave Clave que debe eliminarse.
 * @returns {boolean} `true` cuando el almacenamiento estuvo disponible y aceptó la operación.
 */
export function eliminarAlmacenamiento(tipo, clave) {
  try {
    const almacenamiento = obtenerAlmacenamiento(tipo)

    if (!almacenamiento) {
      return false
    }

    almacenamiento.removeItem(clave)
    return true
  } catch {
    return false
  }
}

export { ALMACENAMIENTO_LOCAL, ALMACENAMIENTO_SESION }
