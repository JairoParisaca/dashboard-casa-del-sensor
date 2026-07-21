<script>
  /** @type {{ subtitulo?: string }} */
  let { subtitulo = '' } = $props()
</script>

<div class="identidad-marca">
  <span class="simbolo-marca" aria-hidden="true">
    <svg viewBox="0 0 32 32">
      <rect x="8" y="8" width="16" height="16" rx="4"></rect>
      <path d="M12 3v5M20 3v5M12 24v5M20 24v5M3 12h5M3 20h5M24 12h5M24 20h5"></path>
      <circle cx="16" cy="16" r="3"></circle>
    </svg>
  </span>

  <span class="texto-marca">
    <strong>Casa de Sensores</strong>
    {#if subtitulo}
      <small>{subtitulo}</small>
    {/if}
  </span>
</div>

<style>
  .identidad-marca {
    display: flex;
    align-items: center;
    min-width: 0;
    color: var(--color-identidad-texto, currentColor);
    gap: var(--espacio-3);
  }

  .simbolo-marca {
    display: grid;
    flex: 0 0 auto;
    width: var(--tamano-identidad, 2.5rem);
    height: var(--tamano-identidad, 2.5rem);
    color: var(--color-identidad-icono, currentColor);
    background: var(--color-identidad-superficie, transparent);
    border: 1px solid var(--color-identidad-borde, transparent);
    border-radius: var(--radio-control);
    place-items: center;
  }

  .simbolo-marca svg {
    width: 62%;
    height: 62%;
  }

  .texto-marca {
    display: grid;
    min-width: 0;
  }

  .texto-marca strong {
    overflow: hidden;
    font-size: 0.95rem;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .texto-marca small {
    color: var(--color-identidad-texto-secundario, currentColor);
    font-size: 0.72rem;
  }
</style>
