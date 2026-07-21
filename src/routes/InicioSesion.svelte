<script>
  import IdentidadMarca from '../components/design/IdentidadMarca.svelte'
  import SelectorTema from '../components/design/SelectorTema.svelte'
  import { FormularioInicioSesion } from '../features/autenticacion/index.js'

  /** @type {{ tema: 'claro' | 'oscuro', alCambiarTema: () => void, alCompletar: (sesion: import('../core/types/autenticacion').SesionAutenticada) => void }} */
  let { tema, alCambiarTema, alCompletar } = $props()
</script>

<svelte:head>
  <title>Iniciar sesión | Casa de Sensores</title>
  <meta name="description" content="Acceso al panel administrativo de Casa de Sensores." />
</svelte:head>

<main class="pagina-inicio-sesion">
  <header class="barra-acceso">
    <IdentidadMarca />
    <SelectorTema {tema} alCambiar={alCambiarTema} soloIcono />
  </header>

  <section class="panel-formulario" aria-label="Formulario de inicio de sesión">
    <FormularioInicioSesion {alCompletar} />
  </section>
</main>

<style>
  .pagina-inicio-sesion {
    display: grid;
    grid-template-rows: auto 1fr;
    min-height: 100svh;
    background: var(--color-fondo);
  }

  .barra-acceso {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 4.75rem;
    padding: var(--espacio-4) var(--espacio-5);
    color: var(--color-texto-panel);
    background: var(--color-panel-marca);
    border-bottom: 1px solid var(--color-trazo-panel);
    gap: var(--espacio-4);
    --color-identidad-texto: var(--color-texto-panel);
    --color-identidad-icono: var(--color-acento);
    --color-identidad-superficie: var(--color-superficie-panel);
    --color-identidad-borde: var(--color-trazo-panel);
    --tamano-identidad: 2.75rem;
  }

  .barra-acceso :global(.selector-tema) {
    color: var(--color-texto-panel);
    background: var(--color-superficie-panel);
    border-color: var(--color-trazo-panel);
  }

  .barra-acceso :global(.selector-tema:hover) {
    background: var(--color-sidebar-activo);
    border-color: var(--color-texto-secundario-panel);
  }

  .barra-acceso :global(.icono-tema) {
    color: var(--color-texto-panel);
  }

  .panel-formulario {
    display: grid;
    align-items: start;
    padding: var(--espacio-7) var(--espacio-5) var(--espacio-8);
    background: var(--color-superficie);
    justify-items: center;
  }

  @media (min-width: 48rem) {
    .barra-acceso {
      padding-right: var(--espacio-8);
      padding-left: var(--espacio-8);
    }

    .panel-formulario {
      align-items: center;
      padding: var(--espacio-9);
    }
  }

  @media (max-width: 30rem) {
    .panel-formulario {
      padding: var(--espacio-6) var(--espacio-5) var(--espacio-8);
    }
  }
</style>
