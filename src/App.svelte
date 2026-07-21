<script>
  import { onDestroy, onMount } from 'svelte'
  import {
    eliminarSesion,
    esSesionVigente,
    obtenerSesion,
  } from './core/authentication/sesion.js'
  import { registrarManejadorSesionInvalida } from './core/authentication/sesion-invalida.js'
  import {
    aplicarTema,
    obtenerTemaAlternativo,
    obtenerTemaPreferido,
  } from './core/theme/tema.js'
  import InicioSesion from './routes/InicioSesion.svelte'
  import PanelInicial from './routes/PanelInicial.svelte'

  /** @type {import('./core/types/autenticacion').SesionAutenticada | null} */
  let sesion = $state(obtenerSesion())
  let tema = $state(obtenerTemaPreferido())
  /** @type {number | null} */
  let temporizadorExpiracion = null

  /**
   * Cancela el temporizador que controla la expiración de la sesión activa.
   *
   * @returns {void}
   */
  function cancelarTemporizadorExpiracion() {
    if (temporizadorExpiracion !== null) {
      window.clearTimeout(temporizadorExpiracion)
      temporizadorExpiracion = null
    }
  }

  /**
   * Elimina la sesión persistida y devuelve la aplicación a la pantalla de acceso.
   *
   * @returns {void}
   */
  function cerrarSesion() {
    cancelarTemporizadorExpiracion()
    eliminarSesion()
    sesion = null
  }

  /**
   * Revalida la sesión al activarse el temporizador y la elimina solo cuando realmente expiró.
   *
   * @returns {void}
   */
  function verificarExpiracionProgramada() {
    if (sesion && esSesionVigente(sesion)) {
      programarExpiracion(sesion)
      return
    }

    cerrarSesion()
  }

  /**
   * Programa una comprobación basada en la expiración Unix confirmada por el backend.
   *
   * @param {import('./core/types/autenticacion').SesionAutenticada | null} sesionActual Sesión a vigilar.
   * @returns {void}
   */
  function programarExpiracion(sesionActual) {
    cancelarTemporizadorExpiracion()

    if (!sesionActual) {
      return
    }

    const milisegundosRestantes = sesionActual.expiraEn * 1000 - Date.now()
    const esperaMaxima = 2_147_483_647
    const espera = Math.min(Math.max(milisegundosRestantes, 0), esperaMaxima)
    temporizadorExpiracion = window.setTimeout(verificarExpiracionProgramada, espera)
  }

  /**
   * Actualiza la aplicación con la sesión confirmada por el flujo de autenticación.
   *
   * @param {import('./core/types/autenticacion').SesionAutenticada} nuevaSesion Sesión recién creada.
   * @returns {void}
   */
  function manejarSesionIniciada(nuevaSesion) {
    sesion = nuevaSesion
    programarExpiracion(nuevaSesion)
  }

  /**
   * Alterna y persiste el tema visual de toda la aplicación.
   *
   * @returns {void}
   */
  function alternarTemaAplicacion() {
    tema = obtenerTemaAlternativo(tema)
    aplicarTema(tema)
  }

  /**
   * Inicia la vigilancia de la sesión restaurada cuando la aplicación ya está montada en el navegador.
   *
   * @returns {void}
   */
  function inicializarControlExpiracion() {
    registrarManejadorSesionInvalida(cerrarSesion)
    aplicarTema(tema)
    programarExpiracion(sesion)
  }

  /**
   * Libera los recursos globales registrados por la aplicación al desmontarse.
   *
   * @returns {void}
   */
  function limpiarAplicacion() {
    cancelarTemporizadorExpiracion()
    registrarManejadorSesionInvalida(null)
  }

  onMount(inicializarControlExpiracion)
  onDestroy(limpiarAplicacion)
</script>

{#if sesion}
  <PanelInicial
    {sesion}
    {tema}
    alCambiarTema={alternarTemaAplicacion}
    alCerrarSesion={cerrarSesion}
  />
{:else}
  <InicioSesion
    {tema}
    alCambiarTema={alternarTemaAplicacion}
    alCompletar={manejarSesionIniciada}
  />
{/if}
