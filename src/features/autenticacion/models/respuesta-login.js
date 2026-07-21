import { ErrorAplicacion } from '../../../core/communication/error-aplicacion.js'

/**
 * Exige un objeto en un punto específico del contrato del servicio.
 *
 * @param {unknown} valor Valor recibido.
 * @param {string} campo Ruta del campo para el mensaje de diagnóstico.
 * @returns {Record<string, unknown>} Objeto validado.
 * @throws {ErrorAplicacion} Cuando el campo no contiene un objeto.
 */
function exigirObjeto(valor, campo) {
  if (typeof valor !== 'object' || valor === null || Array.isArray(valor)) {
    throw new ErrorAplicacion(`El campo obligatorio "${campo}" no es un objeto válido.`, {
      codigo: 'CONTRATO_AUTENTICACION_INVALIDO',
    })
  }

  return valor
}

/**
 * Exige una cadena no vacía en el contrato de autenticación.
 *
 * @param {unknown} valor Valor recibido.
 * @param {string} campo Ruta del campo para el mensaje de diagnóstico.
 * @returns {string} Cadena validada.
 * @throws {ErrorAplicacion} Cuando falta el campo o está vacío.
 */
function exigirCadena(valor, campo) {
  if (typeof valor !== 'string' || valor.trim() === '') {
    throw new ErrorAplicacion(`El campo obligatorio "${campo}" no es una cadena válida.`, {
      codigo: 'CONTRATO_AUTENTICACION_INVALIDO',
    })
  }

  return valor
}

/**
 * Exige un entero positivo en el contrato de autenticación.
 *
 * @param {unknown} valor Valor recibido.
 * @param {string} campo Ruta del campo para el mensaje de diagnóstico.
 * @returns {number} Entero validado.
 * @throws {ErrorAplicacion} Cuando el campo no contiene un entero positivo.
 */
function exigirEnteroPositivo(valor, campo) {
  if (!Number.isInteger(valor) || valor <= 0) {
    throw new ErrorAplicacion(`El campo obligatorio "${campo}" no es un entero positivo.`, {
      codigo: 'CONTRATO_AUTENTICACION_INVALIDO',
    })
  }

  return valor
}

/**
 * Convierte el usuario externo al modelo explícito consumido por el frontend.
 *
 * @param {unknown} valor Usuario incluido en la respuesta del servicio.
 * @returns {import('../../../core/types/autenticacion').UsuarioAutenticado} Usuario normalizado.
 * @throws {ErrorAplicacion} Cuando falta un campo obligatorio.
 */
function normalizarUsuario(valor) {
  const usuario = exigirObjeto(valor, 'datos.usuario')

  return {
    id: exigirEnteroPositivo(usuario.id, 'datos.usuario.id'),
    nombre: exigirCadena(usuario.nombre, 'datos.usuario.nombre'),
    apellidoPaterno: exigirCadena(usuario.apellidoPaterno, 'datos.usuario.apellidoPaterno'),
    apellidoMaterno: exigirCadena(usuario.apellidoMaterno, 'datos.usuario.apellidoMaterno'),
    usuario: exigirCadena(usuario.usuario, 'datos.usuario.usuario'),
    rol: exigirCadena(usuario.rol, 'datos.usuario.rol'),
    sucursalId: exigirEnteroPositivo(usuario.sucursalId, 'datos.usuario.sucursalId'),
    sucursal: exigirCadena(usuario.sucursal, 'datos.usuario.sucursal'),
  }
}

/**
 * Valida y normaliza la respuesta de `POST /api/autenticacion/login` sin propagar campos desconocidos.
 *
 * @param {unknown} respuesta Respuesta JSON del backend.
 * @returns {import('../../../core/types/autenticacion').SesionAutenticada} Sesión normalizada.
 * @throws {ErrorAplicacion} Cuando el contrato no coincide con los campos obligatorios esperados.
 */
export function normalizarRespuestaLogin(respuesta) {
  const raiz = exigirObjeto(respuesta, 'respuesta')

  if (raiz.exito !== true) {
    throw new ErrorAplicacion('El servicio no confirmó el inicio de sesión.', {
      codigo: 'AUTENTICACION_NO_CONFIRMADA',
    })
  }

  const datos = exigirObjeto(raiz.datos, 'datos')

  return {
    token: exigirCadena(datos.token, 'datos.token'),
    tipo: exigirCadena(datos.tipo, 'datos.tipo'),
    expiraEn: exigirEnteroPositivo(datos.expiraEn, 'datos.expiraEn'),
    usuario: normalizarUsuario(datos.usuario),
  }
}
