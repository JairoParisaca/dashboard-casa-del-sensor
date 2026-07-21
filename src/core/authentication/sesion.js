import { ErrorAplicacion } from '../communication/error-aplicacion.js'
import {
  ALMACENAMIENTO_SESION,
  eliminarAlmacenamiento,
  escribirAlmacenamiento,
  leerAlmacenamiento,
} from '../utilities/almacenamiento-seguro.js'

const CLAVE_SESION = 'casa-sensores:sesion'

/**
 * Comprueba que un valor sea un objeto utilizable como modelo.
 *
 * @param {unknown} valor Valor que se desea validar.
 * @returns {valor is Record<string, unknown>} `true` cuando es un objeto no nulo y no es un arreglo.
 */
function esObjeto(valor) {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor)
}

/**
 * Comprueba la estructura mínima del usuario autenticado antes de confiar en datos persistidos.
 *
 * @param {unknown} valor Posible usuario autenticado.
 * @returns {valor is import('../types/autenticacion').UsuarioAutenticado} Resultado de la validación estructural.
 */
function esUsuarioValido(valor) {
  if (!esObjeto(valor)) {
    return false
  }

  return (
    Number.isInteger(valor.id) &&
    typeof valor.nombre === 'string' &&
    typeof valor.apellidoPaterno === 'string' &&
    typeof valor.apellidoMaterno === 'string' &&
    typeof valor.usuario === 'string' &&
    typeof valor.rol === 'string' &&
    Number.isInteger(valor.sucursalId) &&
    typeof valor.sucursal === 'string'
  )
}

/**
 * Comprueba la estructura y vigencia de una sesión recuperada o recién creada.
 *
 * @param {unknown} valor Posible sesión.
 * @returns {valor is import('../types/autenticacion').SesionAutenticada} `true` cuando la sesión es íntegra y aún no expiró.
 */
export function esSesionVigente(valor) {
  if (!esObjeto(valor)) {
    return false
  }

  return (
    typeof valor.token === 'string' &&
    valor.token.trim() !== '' &&
    typeof valor.tipo === 'string' &&
    valor.tipo.trim() !== '' &&
    Number.isInteger(valor.expiraEn) &&
    valor.expiraEn * 1000 > Date.now() &&
    esUsuarioValido(valor.usuario)
  )
}

/**
 * Persiste una sesión válida durante la vida de la pestaña sin almacenar la contraseña.
 *
 * @param {import('../types/autenticacion').SesionAutenticada} sesion Sesión normalizada por el adaptador de autenticación.
 * @returns {void}
 * @throws {ErrorAplicacion} Cuando la sesión es inválida, expiró o el navegador impide almacenarla.
 */
export function guardarSesion(sesion) {
  if (!esSesionVigente(sesion)) {
    throw new ErrorAplicacion('El servicio entregó una sesión inválida o expirada.', {
      codigo: 'SESION_INVALIDA',
    })
  }

  if (!escribirAlmacenamiento(ALMACENAMIENTO_SESION, CLAVE_SESION, JSON.stringify(sesion))) {
    throw new ErrorAplicacion('El navegador no permitió guardar la sesión.', {
      codigo: 'ALMACENAMIENTO_NO_DISPONIBLE',
    })
  }
}

/**
 * Recupera una sesión persistida únicamente cuando su estructura y expiración son válidas.
 *
 * @returns {import('../types/autenticacion').SesionAutenticada | null} Sesión vigente o `null`.
 */
export function obtenerSesion() {
  try {
    const contenido = leerAlmacenamiento(ALMACENAMIENTO_SESION, CLAVE_SESION)

    if (!contenido) {
      return null
    }

    const sesion = JSON.parse(contenido)

    if (!esSesionVigente(sesion)) {
      eliminarSesion()
      return null
    }

    return sesion
  } catch {
    eliminarSesion()
    return null
  }
}

/**
 * Elimina del navegador toda referencia a la sesión autenticada.
 *
 * @returns {void}
 */
export function eliminarSesion() {
  eliminarAlmacenamiento(ALMACENAMIENTO_SESION, CLAVE_SESION)
}

/**
 * Construye el valor del encabezado HTTP `Authorization` para una sesión vigente.
 *
 * @param {import('../types/autenticacion').SesionAutenticada} sesion Sesión que autoriza la solicitud.
 * @returns {string} Valor formado por tipo y token.
 * @throws {ErrorAplicacion} Cuando la sesión ya no es válida.
 */
export function obtenerAutorizacion(sesion) {
  if (!esSesionVigente(sesion)) {
    throw new ErrorAplicacion('La sesión expiró. Inicia sesión nuevamente.', {
      codigo: 'SESION_EXPIRADA',
      estadoHttp: 401,
    })
  }

  return `${sesion.tipo} ${sesion.token}`
}
