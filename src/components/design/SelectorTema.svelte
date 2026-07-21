<script>
  import { TEMA_OSCURO } from '../../core/theme/tema.js'

  /** @type {{ tema: 'claro' | 'oscuro', alCambiar: () => void, compacto?: boolean, soloIcono?: boolean }} */
  let { tema, alCambiar, compacto = false, soloIcono = false } = $props()

  const esOscuro = $derived(tema === TEMA_OSCURO)
  const etiquetaAccion = $derived(esOscuro ? 'Activar modo claro' : 'Activar modo oscuro')
</script>

<button
  class:compacto
  class:solo-icono={soloIcono}
  class="selector-tema"
  type="button"
  onclick={alCambiar}
  aria-label={etiquetaAccion}
  title={etiquetaAccion}
>
  <span class="icono-tema" aria-hidden="true">
    {#if esOscuro}
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>
      </svg>
    {:else}
      <svg viewBox="0 0 24 24">
        <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"></path>
      </svg>
    {/if}
  </span>
  <span class="texto-tema">
    <small>Apariencia</small>
    <strong>{esOscuro ? 'Oscuro' : 'Claro'}</strong>
  </span>
  <span class="accion-tema" aria-hidden="true">Cambiar</span>
</button>

<style>
  .selector-tema {
    display: flex;
    align-items: center;
    width: 100%;
    min-height: 3.25rem;
    padding: var(--espacio-2) var(--espacio-3);
    color: inherit;
    cursor: pointer;
    background: transparent;
    border: 1px solid var(--color-borde);
    border-radius: var(--radio-control);
    gap: var(--espacio-3);
  }

  .selector-tema:hover {
    background: var(--color-superficie-secundaria);
    border-color: var(--color-borde-activo);
  }

  .icono-tema {
    display: grid;
    flex: 0 0 auto;
    width: 2rem;
    height: 2rem;
    color: var(--color-primario);
    background: var(--color-primario-suave);
    border-radius: var(--radio-control);
    place-items: center;
  }

  svg {
    width: 1.1rem;
    height: 1.1rem;
  }

  .texto-tema {
    display: grid;
    min-width: 0;
    text-align: left;
  }

  .texto-tema small {
    color: var(--color-texto-terciario);
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  .texto-tema strong {
    color: var(--color-texto);
    font-size: 0.85rem;
  }

  .accion-tema {
    margin-left: auto;
    color: var(--color-texto-secundario);
    font-size: 0.75rem;
    font-weight: 700;
  }

  .selector-tema.compacto {
    width: auto;
    min-height: 2.75rem;
    padding: var(--espacio-1) var(--espacio-3);
    background: var(--color-superficie);
  }

  .compacto .icono-tema {
    width: 1.8rem;
    height: 1.8rem;
  }

  .compacto .texto-tema small,
  .compacto .accion-tema {
    display: none;
  }

  .selector-tema.solo-icono {
    justify-content: center;
    width: 2.75rem;
    min-height: 2.75rem;
    padding: 0;
    background: var(--color-superficie-secundaria);
  }

  .solo-icono .icono-tema {
    width: 2rem;
    height: 2rem;
    background: transparent;
  }

  .solo-icono .texto-tema,
  .solo-icono .accion-tema {
    display: none;
  }

  @media (max-width: 28rem) {
    .compacto .texto-tema {
      display: none;
    }

    .selector-tema.compacto {
      width: 2.75rem;
      padding: 0;
      justify-content: center;
    }
  }
</style>
