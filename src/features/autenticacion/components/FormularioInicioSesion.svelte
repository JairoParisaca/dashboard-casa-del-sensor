<script>
  import { onDestroy } from 'svelte'
  import { ErrorAplicacion } from '../../../core/communication/error-aplicacion.js'
  import { iniciarSesion } from '../commands/iniciar-sesion.js'

  /** @type {{ alCompletar: (sesion: import('../../../core/types/autenticacion').SesionAutenticada) => void }} */
  let { alCompletar } = $props()

  let usuario = $state('')
  let contrasena = $state('')
  let mostrarContrasena = $state(false)
  let estado = $state('listo')
  let mensajeError = $state('')
  /** @type {AbortController | null} */
  let controladorSolicitud = null

  const estaCargando = $derived(estado === 'cargando')

  /**
   * Alterna la visibilidad del campo de contraseña sin modificar su valor.
   *
   * @returns {void}
   */
  function alternarVisibilidadContrasena() {
    mostrarContrasena = !mostrarContrasena
  }

  /**
   * Convierte errores técnicos conocidos en un mensaje seguro para la persona usuaria.
   *
   * @param {unknown} error Error capturado durante el acceso.
   * @returns {string} Mensaje presentable.
   */
  function obtenerMensajePresentable(error) {
    if (error instanceof ErrorAplicacion) {
      return error.message
    }

    return 'Ocurrió un error inesperado. Inténtalo nuevamente.'
  }

  /**
   * Envía las credenciales, actualiza el estado visual y notifica la sesión confirmada.
   *
   * @param {SubmitEvent} evento Evento nativo del formulario.
   * @returns {Promise<void>}
   */
  async function manejarEnvio(evento) {
    evento.preventDefault()

    if (estaCargando) {
      return
    }

    controladorSolicitud?.abort()
    controladorSolicitud = new AbortController()
    estado = 'cargando'
    mensajeError = ''

    try {
      const sesion = await iniciarSesion({
        usuario,
        contrasena,
        signal: controladorSolicitud.signal,
      })

      estado = 'exito'
      contrasena = ''
      alCompletar(sesion)
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return
      }

      if (error instanceof ErrorAplicacion && error.estadoHttp === 401) {
        contrasena = ''
      }

      estado = 'error'
      mensajeError = obtenerMensajePresentable(error)
    } finally {
      controladorSolicitud = null
    }
  }

  /**
   * Cancela una autenticación pendiente al desmontar el formulario.
   *
   * @returns {void}
   */
  function cancelarSolicitudPendiente() {
    controladorSolicitud?.abort()
  }

  onDestroy(cancelarSolicitudPendiente)
</script>

<div class="bloque-acceso">
  <div class="encabezado-acceso">
    <h1>Iniciar sesión</h1>
    <p>Ingresa tus credenciales para continuar al panel administrativo.</p>
  </div>

  <form class="formulario-inicio-sesion" onsubmit={manejarEnvio}>
    <div class="campo-formulario">
      <label for="usuario">Usuario</label>
      <div class="control-con-icono">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"></path>
          <path d="M4.5 20a7.5 7.5 0 0 1 15 0"></path>
        </svg>
        <input
          id="usuario"
          name="usuario"
          type="text"
          autocomplete="username"
          placeholder="Escribe tu usuario"
          maxlength="80"
          required
          disabled={estaCargando}
          aria-describedby={estado === 'error' ? 'mensaje-acceso' : undefined}
          bind:value={usuario}
        />
      </div>
    </div>

    <div class="campo-formulario">
      <div class="fila-etiqueta">
        <label for="contrasena">Contraseña</label>
      </div>
      <div class="control-con-icono control-con-accion">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <rect x="5" y="10" width="14" height="10" rx="2"></rect>
          <path d="M8 10V7a4 4 0 0 1 8 0v3"></path>
        </svg>
        <input
          id="contrasena"
          name="contrasena"
          type={mostrarContrasena ? 'text' : 'password'}
          autocomplete="current-password"
          placeholder="Escribe tu contraseña"
          maxlength="128"
          required
          disabled={estaCargando}
          aria-describedby={estado === 'error' ? 'mensaje-acceso' : undefined}
          bind:value={contrasena}
        />
        <button
          class="accion-campo"
          type="button"
          onclick={alternarVisibilidadContrasena}
          disabled={estaCargando}
          aria-label={mostrarContrasena ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          aria-pressed={mostrarContrasena}
        >
          {#if mostrarContrasena}
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M3 3l18 18"></path>
              <path d="M10.6 10.7a2 2 0 0 0 2.7 2.7"></path>
              <path d="M9.9 4.2A10.6 10.6 0 0 1 12 4c5.5 0 9 5.5 9 5.5a15.8 15.8 0 0 1-2.1 2.7"></path>
              <path d="M6.6 6.7A16.4 16.4 0 0 0 3 9.5S6.5 15 12 15c.7 0 1.4-.1 2-.2"></path>
            </svg>
          {:else}
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M3 12s3.5-5.5 9-5.5 9 5.5 9 5.5-3.5 5.5-9 5.5S3 12 3 12Z"></path>
              <circle cx="12" cy="12" r="2.5"></circle>
            </svg>
          {/if}
        </button>
      </div>
    </div>

    <div id="mensaje-acceso" class:error={estado === 'error'} class="mensaje-formulario" aria-live="polite">
      {#if estado === 'error'}
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M12 7v6"></path>
          <path d="M12 17h.01"></path>
        </svg>
        <span>{mensajeError}</span>
      {:else}
        <span>Tu contraseña no se guarda en este dispositivo.</span>
      {/if}
    </div>

    <button class="boton-acceso" type="submit" disabled={estaCargando}>
      {#if estaCargando}
        <span class="indicador-carga" aria-hidden="true"></span>
        <span>Verificando acceso…</span>
      {:else}
        <span>Iniciar sesión</span>
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M5 12h14"></path>
          <path d="m14 7 5 5-5 5"></path>
        </svg>
      {/if}
    </button>
  </form>

</div>

<style>
  .bloque-acceso {
    width: min(100%, 29rem);
  }

  .encabezado-acceso {
    margin-bottom: var(--espacio-8);
  }

  h1 {
    margin: 0 0 var(--espacio-3);
    color: var(--color-texto);
    font-size: clamp(2rem, 6vw, 2.75rem);
    line-height: 1.05;
    letter-spacing: -0.045em;
  }

  .encabezado-acceso p {
    margin: 0;
    color: var(--color-texto-secundario);
    line-height: 1.65;
  }

  .formulario-inicio-sesion {
    display: grid;
    gap: var(--espacio-5);
  }

  .campo-formulario {
    display: grid;
    gap: var(--espacio-2);
  }

  .fila-etiqueta {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  label {
    color: var(--color-texto);
    font-size: 0.9rem;
    font-weight: 700;
  }

  .control-con-icono {
    position: relative;
  }

  .control-con-icono > svg {
    position: absolute;
    top: 50%;
    left: var(--espacio-4);
    z-index: 1;
    width: 1.2rem;
    height: 1.2rem;
    color: var(--color-icono-campo);
    pointer-events: none;
    transform: translateY(-50%);
  }

  input {
    width: 100%;
    min-height: var(--altura-control);
    padding: 0 var(--espacio-4) 0 3rem;
    color: var(--color-texto);
    background: var(--color-campo);
    border: 1px solid var(--color-borde);
    border-radius: var(--radio-control);
    outline: none;
    transition:
      border-color var(--duracion-corta) ease,
      background var(--duracion-corta) ease;
  }

  .control-con-accion input {
    padding-right: 3.25rem;
  }

  input::placeholder {
    color: var(--color-texto-terciario);
  }

  input:hover:not(:disabled) {
    border-color: var(--color-borde-activo);
  }

  input:focus-visible {
    background: var(--color-superficie);
    border-color: var(--color-primario);
    outline: 3px solid var(--color-foco-suave);
    outline-offset: 1px;
  }

  input:disabled {
    cursor: wait;
    opacity: 0.72;
  }

  .accion-campo {
    position: absolute;
    top: 50%;
    right: var(--espacio-2);
    display: grid;
    width: 2.5rem;
    height: 2.5rem;
    padding: 0;
    color: var(--color-texto-secundario);
    cursor: pointer;
    background: transparent;
    border: 0;
    border-radius: var(--radio-control);
    place-items: center;
    transform: translateY(-50%);
  }

  .accion-campo:hover:not(:disabled) {
    color: var(--color-primario);
    background: var(--color-primario-suave);
  }

  .accion-campo svg {
    width: 1.25rem;
    height: 1.25rem;
  }

  .mensaje-formulario {
    display: flex;
    min-height: 1.5rem;
    margin-top: calc(var(--espacio-2) * -1);
    color: var(--color-texto-terciario);
    font-size: 0.8rem;
    line-height: 1.45;
    gap: var(--espacio-2);
  }

  .mensaje-formulario.error {
    padding: var(--espacio-3);
    color: var(--color-error);
    background: var(--color-error-superficie);
    border: 1px solid var(--color-error-borde);
    border-radius: var(--radio-control);
  }

  .mensaje-formulario svg {
    flex: 0 0 auto;
    width: 1.1rem;
    height: 1.1rem;
    margin-top: 0.05rem;
  }

  .boton-acceso {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: var(--altura-control);
    margin-top: var(--espacio-1);
    padding: 0 var(--espacio-5);
    color: var(--color-texto-sobre-primario);
    font-weight: 800;
    cursor: pointer;
    background: var(--color-primario);
    border: 0;
    border-radius: var(--radio-control);
    gap: var(--espacio-3);
    transition:
      transform var(--duracion-corta) ease,
      background var(--duracion-corta) ease;
  }

  .boton-acceso:hover:not(:disabled) {
    background: var(--color-primario-hover);
    transform: translateY(-1px);
  }

  .boton-acceso:active:not(:disabled) {
    transform: translateY(0);
  }

  .boton-acceso:disabled {
    cursor: wait;
    opacity: 0.78;
  }

  .boton-acceso svg {
    width: 1.2rem;
    height: 1.2rem;
  }

  .indicador-carga {
    width: 1.15rem;
    height: 1.15rem;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: girar 700ms linear infinite;
  }

  @keyframes girar {
    to {
      transform: rotate(360deg);
    }
  }

  @media (max-width: 30rem) {
    .encabezado-acceso {
      margin-bottom: var(--espacio-6);
    }

    h1 {
      font-size: 2rem;
    }

    .formulario-inicio-sesion {
      gap: var(--espacio-4);
    }

  }

  @media (prefers-reduced-motion: reduce) {
    .indicador-carga {
      animation-duration: 1.4s;
    }
  }
</style>
