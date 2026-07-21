<script>
  import SelectorTema from '../design/SelectorTema.svelte'

  /** @type {{ sesion: import('../../core/types/autenticacion').SesionAutenticada, tema: 'claro' | 'oscuro', menuAbierto: boolean, alAlternarMenu: () => void, alCambiarTema: () => void }} */
  let { sesion, tema, menuAbierto, alAlternarMenu, alCambiarTema } = $props()

  const iniciales = $derived(
    `${sesion.usuario.nombre.charAt(0)}${sesion.usuario.apellidoPaterno.charAt(0)}`.toUpperCase(),
  )
</script>

<header class="navbar">
  <div class="encabezado-principal">
    <button
      id="boton-menu-principal"
      class="boton-abrir-menu"
      type="button"
      onclick={alAlternarMenu}
      aria-controls="navegacion-principal"
      aria-expanded={menuAbierto}
      aria-label={menuAbierto ? 'Cerrar menú principal' : 'Abrir menú principal'}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M4 7h16M4 12h16M4 17h16"></path>
      </svg>
    </button>

    <div class="ruta-actual">
      <span>Panel administrativo</span>
      <strong>Inicio</strong>
    </div>
  </div>

  <div class="acciones-superiores">
    <SelectorTema {tema} alCambiar={alCambiarTema} soloIcono />

    <div
      class="usuario-barra"
      aria-label={`Usuario conectado: ${sesion.usuario.nombre} ${sesion.usuario.apellidoPaterno}`}
    >
      <span class="avatar-usuario" aria-hidden="true">{iniciales}</span>
      <span class="datos-usuario-barra">
        <strong>{sesion.usuario.nombre}</strong>
        <small>@{sesion.usuario.usuario}</small>
      </span>
    </div>
  </div>
</header>

<style>
  .navbar {
    position: sticky;
    top: 0;
    z-index: var(--capa-barra-superior);
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 4rem;
    padding: var(--espacio-2) var(--espacio-3);
    background: var(--color-superficie);
    border-bottom: 1px solid var(--color-borde-suave);
    gap: var(--espacio-3);
  }

  .encabezado-principal,
  .acciones-superiores,
  .usuario-barra {
    display: flex;
    align-items: center;
    min-width: 0;
  }

  .encabezado-principal {
    gap: var(--espacio-3);
  }

  .acciones-superiores {
    gap: var(--espacio-2);
  }

  .boton-abrir-menu {
    display: grid;
    flex: 0 0 auto;
    width: 2.75rem;
    height: 2.75rem;
    padding: 0;
    color: var(--color-texto);
    cursor: pointer;
    background: transparent;
    border: 0;
    border-radius: 0;
    place-items: center;
  }

  .boton-abrir-menu:hover {
    color: var(--color-primario);
  }

  .boton-abrir-menu svg {
    width: 1.25rem;
    height: 1.25rem;
  }

  .ruta-actual {
    display: grid;
    gap: var(--espacio-1);
  }

  .ruta-actual span {
    color: var(--color-texto-terciario);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .ruta-actual strong {
    font-size: 1rem;
  }

  .usuario-barra {
    min-height: 2.75rem;
    padding: var(--espacio-1) var(--espacio-3) var(--espacio-1) var(--espacio-1);
    background: var(--color-superficie-secundaria);
    border: 1px solid var(--color-borde-suave);
    border-radius: var(--radio-control);
    gap: var(--espacio-2);
  }

  .avatar-usuario {
    display: grid;
    flex: 0 0 auto;
    width: 2.25rem;
    height: 2.25rem;
    color: var(--color-primario);
    font-size: 0.72rem;
    font-weight: 800;
    background: var(--color-primario-suave);
    border-radius: 50%;
    place-items: center;
  }

  .datos-usuario-barra {
    display: grid;
    min-width: 0;
    max-width: 10rem;
  }

  .datos-usuario-barra strong,
  .datos-usuario-barra small {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .datos-usuario-barra strong {
    color: var(--color-texto);
    font-size: 0.78rem;
  }

  .datos-usuario-barra small {
    color: var(--color-texto-terciario);
    font-size: 0.68rem;
  }

  @media (min-width: 64rem) {
    .navbar {
      min-height: 4.75rem;
      padding-right: var(--espacio-7);
      padding-left: var(--espacio-7);
    }

    .boton-abrir-menu {
      display: none;
    }
  }

  @media (max-width: 40rem) {
    .usuario-barra {
      width: 2.75rem;
      padding: var(--espacio-1);
      justify-content: center;
    }

    .datos-usuario-barra {
      display: none;
    }
  }

  @media (max-width: 28rem) {
    .ruta-actual span {
      display: none;
    }
  }
</style>
