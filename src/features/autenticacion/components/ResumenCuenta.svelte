<script>
  /** @type {{ usuario: import('../../../core/types/autenticacion').UsuarioAutenticado }} */
  let { usuario } = $props()

  const nombreCompleto = $derived(
    [usuario.nombre, usuario.apellidoPaterno, usuario.apellidoMaterno].filter(Boolean).join(' '),
  )
</script>

<section class="resumen-cuenta" aria-label="Resumen de la cuenta">
  <article>
    <span class="icono-resumen" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="4"></circle>
        <path d="M4.5 21a7.5 7.5 0 0 1 15 0"></path>
      </svg>
    </span>
    <span>
      <small>Usuario conectado</small>
      <strong>{nombreCompleto}</strong>
    </span>
  </article>

  <article>
    <span class="icono-resumen" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M12 3 5 6v5c0 4.6 2.8 8.2 7 10 4.2-1.8 7-5.4 7-10V6l-7-3Z"></path>
        <path d="m9 12 2 2 4-4"></path>
      </svg>
    </span>
    <span>
      <small>Rol asignado</small>
      <strong>{usuario.rol}</strong>
    </span>
  </article>

  <article>
    <span class="icono-resumen" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M4 21V7l8-4 8 4v14"></path>
        <path d="M9 21v-5h6v5M8 9h1M15 9h1M8 13h1M15 13h1"></path>
      </svg>
    </span>
    <span>
      <small>Sucursal asignada</small>
      <strong>{usuario.sucursal}</strong>
    </span>
  </article>
</section>

<style>
  .resumen-cuenta {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--espacio-4);
  }

  article {
    display: flex;
    align-items: center;
    min-width: 0;
    padding: var(--espacio-4);
    background: var(--color-superficie);
    border: 1px solid var(--color-borde-suave);
    border-radius: var(--radio-control);
    gap: var(--espacio-3);
  }

  .icono-resumen {
    display: grid;
    flex: 0 0 auto;
    width: 2.75rem;
    height: 2.75rem;
    color: var(--color-primario);
    background: var(--color-primario-suave);
    border-radius: var(--radio-control);
    place-items: center;
  }

  .icono-resumen svg {
    width: 1.25rem;
    height: 1.25rem;
  }

  article > span:last-child {
    display: grid;
    min-width: 0;
    gap: var(--espacio-1);
  }

  small {
    color: var(--color-texto-terciario);
    font-size: 0.72rem;
    font-weight: 700;
  }

  strong {
    overflow: hidden;
    color: var(--color-texto);
    font-size: 0.9rem;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media (min-width: 40rem) {
    .resumen-cuenta {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
</style>
