import assert from 'node:assert/strict'
import test from 'node:test'
import {
  esTemaValido,
  obtenerTemaAlternativo,
  TEMA_CLARO,
  TEMA_OSCURO,
} from './tema.js'

test('reconoce únicamente los temas disponibles', () => {
  assert.equal(esTemaValido(TEMA_CLARO), true)
  assert.equal(esTemaValido(TEMA_OSCURO), true)
  assert.equal(esTemaValido('automatico'), false)
})

test('alterna entre modo claro y oscuro', () => {
  assert.equal(obtenerTemaAlternativo(TEMA_CLARO), TEMA_OSCURO)
  assert.equal(obtenerTemaAlternativo(TEMA_OSCURO), TEMA_CLARO)
})
