import assert from 'node:assert/strict'
import test from 'node:test'
import { esSesionVigente } from './sesion.js'

/**
 * Construye una sesión estructuralmente válida con la expiración indicada.
 *
 * @param {number} expiraEn Marca de tiempo Unix expresada en segundos.
 * @returns {import('../types/autenticacion').SesionAutenticada} Sesión para la prueba.
 */
function crearSesion(expiraEn) {
  return {
    token: 'token-de-prueba',
    tipo: 'Bearer',
    expiraEn,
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
  }
}

test('acepta una sesión íntegra que aún no expiró', () => {
  const expiraEn = Math.floor(Date.now() / 1000) + 60
  assert.equal(esSesionVigente(crearSesion(expiraEn)), true)
})

test('rechaza una sesión expirada', () => {
  const expiraEn = Math.floor(Date.now() / 1000) - 1
  assert.equal(esSesionVigente(crearSesion(expiraEn)), false)
})
