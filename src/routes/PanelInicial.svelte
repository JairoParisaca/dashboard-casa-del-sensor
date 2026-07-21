<script>
  import Navbar from '../components/navigation/Navbar.svelte'
  import Sidebar from '../components/navigation/Sidebar.svelte'
  import {
    BienvenidaSesion,
    DatosSesion,
    ResumenCuenta,
  } from '../features/autenticacion/index.js'

  /** @type {{ sesion: import('../core/types/autenticacion').SesionAutenticada, tema: 'claro' | 'oscuro', alCambiarTema: () => void, alCerrarSesion: () => void }} */
  let { sesion, tema, alCambiarTema, alCerrarSesion } = $props()

  let menuAbierto = $state(false)

  /**
   * Alterna el sidebar superpuesto desde la cabecera móvil.
   *
   * @returns {void}
   */
  function alternarMenu() {
    menuAbierto = !menuAbierto
  }

  /**
   * Cierra el sidebar móvil después de navegar, tocar la capa o presionar Escape.
   *
   * @returns {void}
   */
  function cerrarMenu() {
    menuAbierto = false
  }
</script>

<svelte:head>
  <title>Inicio | Casa de Sensores</title>
  <meta name="description" content="Panel administrativo de Casa de Sensores." />
</svelte:head>

<div class="estructura-panel">
  <Sidebar abierto={menuAbierto} alCerrarMenu={cerrarMenu} {alCerrarSesion} />

  <main class="contenido-panel">
    <Navbar
      {sesion}
      {tema}
      {menuAbierto}
      alAlternarMenu={alternarMenu}
      alCambiarTema={alCambiarTema}
    />

    <div class="lienzo-panel">
      <BienvenidaSesion usuario={sesion.usuario} />
      <ResumenCuenta usuario={sesion.usuario} />
      <DatosSesion usuario={sesion.usuario} />
    </div>
  </main>
</div>

<style>
  .estructura-panel,
  .contenido-panel {
    min-height: 100svh;
  }

  .estructura-panel {
    background: var(--color-fondo);
  }

  .contenido-panel {
    min-width: 0;
  }

  .lienzo-panel {
    display: grid;
    width: min(100%, 90rem);
    padding: var(--espacio-5);
    margin: 0 auto;
    gap: var(--espacio-5);
  }

  @media (min-width: 40rem) {
    .lienzo-panel {
      padding: var(--espacio-7);
      gap: var(--espacio-6);
    }
  }

  @media (min-width: 64rem) {
    .contenido-panel {
      margin-left: 17.5rem;
    }
  }

  @media (max-width: 28rem) {
    .lienzo-panel {
      padding: var(--espacio-4);
    }
  }
</style>
