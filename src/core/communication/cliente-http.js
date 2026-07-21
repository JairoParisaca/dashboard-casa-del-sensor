import { configuracion } from '../configuration/entorno.js'
import { notificarSesionInvalida } from '../authentication/sesion-invalida.js'
import { ErrorAplicacion } from './error-aplicacion.js'

/**
 * Intenta convertir el cuerpo de una respuesta HTTP a JSON sin ocultar respuestas inválidas.
 *
 * @param {Response} respuesta Respuesta entregada por `fetch`.
 * @returns {Promise<unknown>} Cuerpo JSON o `null` cuando la respuesta no contiene cuerpo.
 * @throws {ErrorAplicacion} Cuando existe contenido pero no es JSON válido.
 */
async function leerJson(respuesta) {
  const texto = await respuesta.text()

  if (texto.trim() === '') {
    return null
  }

  try {
    return JSON.parse(texto)
  } catch (error) {
    throw new ErrorAplicacion('El servicio devolvió una respuesta que no es JSON válido.', {
      codigo: 'RESPUESTA_NO_JSON',
      estadoHttp: respuesta.status,
      causa: error,
    })
  }
}

/**
 * Extrae un mensaje legible de una respuesta de error sin asumir un único contrato de fallos.
 *
 * @param {unknown} contenido Cuerpo recibido desde el servicio.
 * @param {number} estadoHttp Código HTTP de la respuesta.
 * @returns {string} Mensaje seguro para la interfaz.
 */
function obtenerMensajeError(contenido, estadoHttp) {
  if (contenido && typeof contenido === 'object') {
    const mensaje = Reflect.get(contenido, 'mensaje')
    const error = Reflect.get(contenido, 'error')

    if (typeof mensaje === 'string' && mensaje.trim() !== '') {
      return mensaje
    }

    if (typeof error === 'string' && error.trim() !== '') {
      return error
    }
  }

  if (estadoHttp === 401) {
    return 'El usuario o la contraseña no son correctos.'
  }

  if (estadoHttp === 403) {
    return 'No tienes permiso para realizar esta acción.'
  }

  return 'No fue posible completar la solicitud.'
}

/**
 * Ejecuta una solicitud JSON contra el servicio configurado y normaliza errores de transporte y HTTP.
 *
 * @param {{ ruta: string, metodo?: string, cuerpo?: unknown, token?: string, signal?: AbortSignal }} opciones
 * @returns {Promise<unknown>} Contenido JSON confirmado por el servicio.
 * @throws {ErrorAplicacion | DOMException} Ante fallos de red, HTTP o cancelación.
 */
export async function solicitarJson({ ruta, metodo = 'GET', cuerpo, token, signal }) {
  const url = new URL(ruta.replace(/^\/+/, ''), configuracion.urlApi)
  const encabezados = new Headers({ Accept: 'application/json' })

  if (cuerpo !== undefined) {
    encabezados.set('Content-Type', 'application/json')
  }

  if (token) {
    encabezados.set('Authorization', token)
  }

  let respuesta

  try {
    respuesta = await fetch(url, {
      method: metodo,
      headers: encabezados,
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
      signal,
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error
    }

    throw new ErrorAplicacion('No se pudo conectar con el servicio. Revisa tu conexión e inténtalo nuevamente.', {
      codigo: 'ERROR_RED',
      causa: error,
    })
  }

  if (respuesta.status === 401) {
    notificarSesionInvalida()
  }

  const contenido = await leerJson(respuesta)

  if (!respuesta.ok) {
    throw new ErrorAplicacion(obtenerMensajeError(contenido, respuesta.status), {
      codigo: `HTTP_${respuesta.status}`,
      estadoHttp: respuesta.status,
    })
  }

  return contenido
}
