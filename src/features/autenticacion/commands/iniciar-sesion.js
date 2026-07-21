import { guardarSesion } from '../../../core/authentication/sesion.js'
import { ErrorAplicacion } from '../../../core/communication/error-aplicacion.js'
import { autenticarCredenciales } from '../service/autenticacion-service.js'

/**
 * Valida las credenciales de forma, solicita la autenticación y persiste únicamente la sesión resultante.
 *
 * @param {{ usuario: string, contrasena: string, signal?: AbortSignal }} credenciales
 * @returns {Promise<import('../../../core/types/autenticacion').SesionAutenticada>} Sesión vigente.
 * @throws {ErrorAplicacion | DOMException} Cuando faltan datos, falla el servicio o la sesión es inválida.
 */
export async function iniciarSesion({ usuario, contrasena, signal }) {
  const usuarioNormalizado = typeof usuario === 'string' ? usuario.trim() : ''

  if (usuarioNormalizado === '') {
    throw new ErrorAplicacion('Ingresa tu usuario.', { codigo: 'USUARIO_REQUERIDO' })
  }

  if (typeof contrasena !== 'string' || contrasena === '') {
    throw new ErrorAplicacion('Ingresa tu contraseña.', { codigo: 'CONTRASENA_REQUERIDA' })
  }

  const sesion = await autenticarCredenciales({
    usuario: usuarioNormalizado,
    contrasena,
    signal,
  })

  guardarSesion(sesion)
  return sesion
}
