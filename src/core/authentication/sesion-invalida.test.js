import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import {
  notificarSesionInvalida,
  registrarManejadorSesionInvalida,
} from './sesion-invalida.js'

/** Retira el callback global para mantener cada prueba aislada. */
afterEach(() => {
  registrarManejadorSesionInvalida(null)
})

/** Verifica que un rechazo de sesión llegue al único manejador registrado. */
test('notifica una sesión inválida una sola vez', () => {
  let notificaciones = 0

  registrarManejadorSesionInvalida(() => {
    notificaciones += 1
  })
  notificarSesionInvalida()

  assert.equal(notificaciones, 1)
})

/** Verifica que retirar el manejador desactive la reacción global. */
test('permite retirar el manejador de sesión inválida', () => {
  let notificaciones = 0

  registrarManejadorSesionInvalida(() => {
    notificaciones += 1
  })
  registrarManejadorSesionInvalida(null)
  notificarSesionInvalida()

  assert.equal(notificaciones, 0)
})

/** Verifica que un fallo del callback no reemplace el error HTTP que debe propagar el cliente. */
test('aísla los errores producidos por el manejador', () => {
  registrarManejadorSesionInvalida(() => {
    throw new Error('fallo de interfaz')
  })

  assert.doesNotThrow(notificarSesionInvalida)
})
