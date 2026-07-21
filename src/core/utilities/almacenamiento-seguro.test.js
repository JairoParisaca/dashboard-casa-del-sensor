import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import {
  ALMACENAMIENTO_LOCAL,
  ALMACENAMIENTO_SESION,
  eliminarAlmacenamiento,
  escribirAlmacenamiento,
  leerAlmacenamiento,
} from './almacenamiento-seguro.js'

/**
 * Instala almacenamientos controlados para probar las operaciones sin depender de un navegador real.
 *
 * @returns {{ local: Map<string, string>, sesion: Map<string, string> }} Datos persistidos por cada almacenamiento.
 */
function instalarAlmacenamientos() {
  const local = new Map()
  const sesion = new Map()

  /**
   * Crea la interfaz mínima de Storage respaldada por un mapa.
   *
   * @param {Map<string, string>} datos Mapa que conserva los valores de prueba.
   * @returns {{ getItem: (clave: string) => string | null, setItem: (clave: string, valor: string) => void, removeItem: (clave: string) => void }} Almacenamiento simulado.
   */
  function crearAlmacenamiento(datos) {
    return {
      getItem: (clave) => datos.get(clave) ?? null,
      setItem: (clave, valor) => datos.set(clave, valor),
      removeItem: (clave) => datos.delete(clave),
    }
  }

  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      localStorage: crearAlmacenamiento(local),
      sessionStorage: crearAlmacenamiento(sesion),
    },
  })

  return { local, sesion }
}

/** Elimina el navegador simulado después de cada prueba. */
afterEach(() => {
  Reflect.deleteProperty(globalThis, 'window')
})

/** Verifica lectura, escritura y eliminación en ambos almacenamientos. */
test('opera de forma uniforme sobre localStorage y sessionStorage', () => {
  const datos = instalarAlmacenamientos()

  assert.equal(escribirAlmacenamiento(ALMACENAMIENTO_LOCAL, 'tema', 'oscuro'), true)
  assert.equal(escribirAlmacenamiento(ALMACENAMIENTO_SESION, 'sesion', 'token'), true)
  assert.equal(leerAlmacenamiento(ALMACENAMIENTO_LOCAL, 'tema'), 'oscuro')
  assert.equal(leerAlmacenamiento(ALMACENAMIENTO_SESION, 'sesion'), 'token')
  assert.equal(eliminarAlmacenamiento(ALMACENAMIENTO_SESION, 'sesion'), true)
  assert.equal(datos.sesion.has('sesion'), false)
})

/** Verifica que la utilidad degrade con seguridad cuando el navegador bloquea el almacenamiento. */
test('convierte el almacenamiento no disponible en resultados seguros', () => {
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      get localStorage() {
        throw new Error('bloqueado')
      },
      get sessionStorage() {
        throw new Error('bloqueado')
      },
    },
  })

  assert.equal(leerAlmacenamiento(ALMACENAMIENTO_LOCAL, 'tema'), null)
  assert.equal(escribirAlmacenamiento(ALMACENAMIENTO_SESION, 'sesion', 'token'), false)
  assert.equal(eliminarAlmacenamiento(ALMACENAMIENTO_SESION, 'sesion'), false)
})
