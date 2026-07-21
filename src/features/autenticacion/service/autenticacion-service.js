import { solicitarJson } from '../../../core/communication/cliente-http.js'
import { normalizarRespuestaLogin } from '../models/respuesta-login.js'

/**
 * Envía las credenciales al servicio SOA de autenticación y adapta su respuesta.
 *
 * @param {{ usuario: string, contrasena: string, signal?: AbortSignal }} credenciales
 * @returns {Promise<import('../../../core/types/autenticacion').SesionAutenticada>} Sesión confirmada y normalizada.
 * @throws {import('../../../core/communication/error-aplicacion.js').ErrorAplicacion | DOMException}
 */
export async function autenticarCredenciales({ usuario, contrasena, signal }) {
  const respuesta = await solicitarJson({
    ruta: '/api/autenticacion/login',
    metodo: 'POST',
    cuerpo: {
      usuario,
      contrasena,
    },
    signal,
  })

  return normalizarRespuestaLogin(respuesta)
}
