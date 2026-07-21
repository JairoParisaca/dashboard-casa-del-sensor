<script>
  import { tick } from 'svelte'
  import IdentidadMarca from '../design/IdentidadMarca.svelte'

  /** @type {{ abierto: boolean, alCerrarMenu: () => void, alCerrarSesion: () => void }} */
  let { abierto, alCerrarMenu, alCerrarSesion } = $props()

  /** @type {HTMLElement | null} */
  let referenciaSidebar = null
  /** @type {HTMLAnchorElement | null} */
  let primerEnlace = null
  let seccionActiva = $state(obtenerSeccionInicial())

  /**
   * Obtiene la sección representada por el hash actual para mantener navegación y estado visual sincronizados.
   *
   * @returns {'resumen' | 'mi-sesion'} Sección reconocida por el sidebar.
   */
  function obtenerSeccionInicial() {
    return typeof window !== 'undefined' && window.location.hash === '#mi-sesion'
      ? 'mi-sesion'
      : 'resumen'
  }

  /**
   * Devuelve el foco al control que abrió el sidebar móvil.
   *
   * @returns {void}
   */
  function enfocarActivador() {
    document.getElementById('boton-menu-principal')?.focus()
  }

  /**
   * Cierra la navegación superpuesta y restaura el foco al navbar.
   *
   * @returns {void}
   */
  function cerrarMenuConFoco() {
    alCerrarMenu()
    queueMicrotask(enfocarActivador)
  }

  /**
   * Enfoca el primer enlace cuando el sidebar móvil termina de mostrarse.
   *
   * @returns {Promise<void>}
   */
  async function enfocarPrimerEnlace() {
    await tick()
    primerEnlace?.focus()
  }

  /**
   * Marca el resumen como sección actual y cierra la navegación móvil.
   *
   * @returns {void}
   */
  function mostrarResumen() {
    seccionActiva = 'resumen'
    cerrarMenuConFoco()
  }

  /**
   * Marca los datos de sesión como sección actual y cierra la navegación móvil.
   *
   * @returns {void}
   */
  function mostrarSesion() {
    seccionActiva = 'mi-sesion'
    cerrarMenuConFoco()
  }

  /**
   * Sincroniza la opción activa cuando el historial o el hash cambian fuera de los enlaces del sidebar.
   *
   * @returns {void}
   */
  function sincronizarSeccionConUrl() {
    seccionActiva = obtenerSeccionInicial()
  }

  /**
   * Mantiene el foco dentro del sidebar móvil y permite cerrarlo mediante Escape.
   *
   * @param {KeyboardEvent} evento Evento de teclado global.
   * @returns {void}
   */
  function manejarTeclaGlobal(evento) {
    if (!abierto) {
      return
    }

    if (evento.key === 'Escape') {
      evento.preventDefault()
      cerrarMenuConFoco()
      return
    }

    if (evento.key !== 'Tab' || !referenciaSidebar) {
      return
    }

    const elementos = Array.from(
      referenciaSidebar.querySelectorAll('a[href], button:not(:disabled)'),
    )
    const primero = elementos[0]
    const ultimo = elementos[elementos.length - 1]

    if (evento.shiftKey && document.activeElement === primero) {
      evento.preventDefault()
      ultimo?.focus()
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault()
      primero?.focus()
    }
  }

  /** Enfoca la navegación únicamente al convertirse en panel superpuesto visible. */
  $effect(() => {
    if (abierto) {
      enfocarPrimerEnlace()
    }
  })
</script>

<svelte:window onkeydown={manejarTeclaGlobal} onhashchange={sincronizarSeccionConUrl} />
<svelte:body class:menu-lateral-abierto={abierto} />

{#if abierto}
  <button
    class="capa-menu"
    type="button"
    onclick={cerrarMenuConFoco}
    aria-label="Cerrar menú"
  ></button>
{/if}

<aside id="navegacion-principal" class:abierto class="sidebar" bind:this={referenciaSidebar}>
  <div class="encabezado-sidebar">
    <IdentidadMarca subtitulo="Panel administrativo" />
  </div>

  <nav class="menu-principal" aria-label="Navegación principal">
    <span class="titulo-menu">Navegación</span>
    <a
      bind:this={primerEnlace}
      class:activo={seccionActiva === 'resumen'}
      href="#resumen"
      aria-current={seccionActiva === 'resumen' ? 'page' : undefined}
      onclick={mostrarResumen}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9Z"></path>
      </svg>
      <span>Inicio</span>
    </a>
    <a
      class:activo={seccionActiva === 'mi-sesion'}
      href="#mi-sesion"
      aria-current={seccionActiva === 'mi-sesion' ? 'page' : undefined}
      onclick={mostrarSesion}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="4"></circle>
        <path d="M4.5 21a7.5 7.5 0 0 1 15 0"></path>
      </svg>
      <span>Mi sesión</span>
    </a>
  </nav>

  <div class="pie-sidebar">
    <button class="boton-cerrar-sesion" type="button" onclick={alCerrarSesion}>
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M10 17l5-5-5-5M15 12H3"></path>
        <path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"></path>
      </svg>
      <span>Cerrar sesión</span>
    </button>
  </div>
</aside>

<style>
  :global(body.menu-lateral-abierto) {
    overflow: hidden;
  }

  .capa-menu {
    position: fixed;
    inset: 0;
    z-index: var(--capa-menu);
    padding: 0;
    cursor: pointer;
    background: var(--color-capa);
    border: 0;
  }

  .sidebar {
    position: fixed;
    inset: 0 auto 0 0;
    z-index: var(--capa-sidebar);
    display: flex;
    width: min(18rem, calc(100vw - 2rem));
    padding: var(--espacio-5);
    color: var(--color-sidebar-texto);
    overflow-y: auto;
    background: var(--color-sidebar);
    border-right: 1px solid var(--color-sidebar-borde);
    flex-direction: column;
    transform: translateX(-100%);
    visibility: hidden;
    transition:
      transform var(--duracion-corta) ease,
      visibility 0s linear var(--duracion-corta);
    --color-identidad-texto: var(--color-sidebar-texto);
    --color-identidad-texto-secundario: var(--color-sidebar-texto-secundario);
    --color-identidad-icono: var(--color-sidebar-activo-texto);
    --color-identidad-superficie: var(--color-sidebar-activo);
    --tamano-identidad: 2.25rem;
  }

  .sidebar.abierto {
    transform: translateX(0);
    visibility: visible;
    transition-delay: 0s;
  }

  .encabezado-sidebar {
    padding: var(--espacio-1) 0 var(--espacio-6);
    border-bottom: 1px solid var(--color-sidebar-borde);
  }

  .menu-principal {
    display: grid;
    padding: var(--espacio-6) 0;
    gap: var(--espacio-2);
  }

  .titulo-menu {
    padding: 0 var(--espacio-3) var(--espacio-2);
    color: var(--color-sidebar-texto-secundario);
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  .menu-principal a {
    display: flex;
    align-items: center;
    min-height: 2.9rem;
    padding: 0 var(--espacio-3);
    color: var(--color-sidebar-texto-secundario);
    font-size: 0.88rem;
    font-weight: 700;
    text-decoration: none;
    border-radius: var(--radio-control);
    gap: var(--espacio-3);
  }

  .menu-principal a:hover,
  .menu-principal a.activo {
    color: var(--color-sidebar-activo-texto);
    background: var(--color-sidebar-activo);
  }

  .menu-principal svg,
  .boton-cerrar-sesion svg {
    width: 1.25rem;
    height: 1.25rem;
  }

  .pie-sidebar {
    padding-top: var(--espacio-4);
    margin-top: auto;
    border-top: 1px solid var(--color-sidebar-borde);
  }

  .boton-cerrar-sesion {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 2.75rem;
    padding: 0 var(--espacio-4);
    color: var(--color-texto-sobre-peligro);
    font-size: 0.8rem;
    font-weight: 800;
    cursor: pointer;
    background: var(--color-peligro-boton);
    border: 1px solid var(--color-peligro-boton);
    border-radius: var(--radio-control);
    gap: var(--espacio-2);
  }

  .boton-cerrar-sesion:hover {
    background: var(--color-peligro-boton-hover);
    border-color: var(--color-peligro-boton-hover);
  }

  @media (min-width: 64rem) {
    :global(body.menu-lateral-abierto) {
      overflow: auto;
    }

    .capa-menu {
      display: none;
    }

    .sidebar {
      width: 17.5rem;
      transform: none;
      visibility: visible;
    }
  }
</style>
