import assert from 'node:assert/strict'
import test from 'node:test'
import { ErrorAplicacion } from '../../../core/communication/error-aplicacion.js'
import { normalizarRespuestaLogin } from '../models/respuesta-login.js'

/**
 * @typedef {object} RespuestaLoginPrueba
 * @property {boolean} exito
 * @property {{
 *   token?: string,
 *   tipo: string,
 *   expiraEn: number,
 *   usuario: {
 *     id: number,
 *     nombre: string,
 *     apellidoPaterno: string,
 *     apellidoMaterno: string,
 *     usuario: string,
 *     rol: string,
 *     sucursalId: number,
 *     sucursal: string,
 *     campoNoContratado: string
 *   }
 * }} datos
 * @property {boolean} metadatoNoContratado
 */

/**
 * Construye una respuesta válida representativa del contrato confirmado para reutilizarla en pruebas.
 *
 * @returns {RespuestaLoginPrueba} Respuesta externa completa.
 */
function crearRespuestaValida() {
  return {
    exito: true,
    datos: {
      token: 'token-de-prueba',
      tipo: 'Bearer',
      expiraEn: 2_000_000_000,
      usuario: {
        id: 1,
        nombre: 'Jairo',
        apellidoPaterno: 'Parisaca',
        apellidoMaterno: 'Lequipe',
        usuario: 'admin',
        rol: 'admin',
        sucursalId: 1,
        sucursal: 'Sucursal Santa Cruz',
        campoNoContratado: 'no debe propagarse',
      },
    },
    metadatoNoContratado: true,
  }
}

test('normaliza únicamente los campos públicos del contrato de login', () => {
  const sesion = normalizarRespuestaLogin(crearRespuestaValida())

  assert.deepEqual(sesion, {
    token: 'token-de-prueba',
    tipo: 'Bearer',
    expiraEn: 2_000_000_000,
    usuario: {
      id: 1,
      nombre: 'Jairo',
      apellidoPaterno: 'Parisaca',
      apellidoMaterno: 'Lequipe',
      usuario: 'admin',
      rol: 'admin',
      sucursalId: 1,
      sucursal: 'Sucursal Santa Cruz',
    },
  })
})

test('rechaza una respuesta sin token obligatorio', () => {
  const respuesta = crearRespuestaValida()
  delete respuesta.datos.token

  assert.throws(
    () => normalizarRespuestaLogin(respuesta),
    (error) => error instanceof ErrorAplicacion && error.codigo === 'CONTRATO_AUTENTICACION_INVALIDO',
  )
})

test('rechaza una respuesta que no confirma el acceso', () => {
  const respuesta = crearRespuestaValida()
  respuesta.exito = false

  assert.throws(
    () => normalizarRespuestaLogin(respuesta),
    (error) => error instanceof ErrorAplicacion && error.codigo === 'AUTENTICACION_NO_CONFIRMADA',
  )
})
