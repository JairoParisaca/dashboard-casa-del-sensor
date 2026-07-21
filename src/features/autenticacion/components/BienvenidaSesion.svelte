<script>
  /** @type {{ usuario: import('../../../core/types/autenticacion').UsuarioAutenticado }} */
  let { usuario } = $props()
</script>

<section id="resumen" class="bienvenida" aria-labelledby="titulo-bienvenida">
  <div class="texto-bienvenida">
    <span class="contexto-bienvenida">Cuenta autenticada</span>
    <h1 id="titulo-bienvenida">Hola, {usuario.nombre}</h1>
    <p>Iniciaste sesión en {usuario.sucursal}.</p>
  </div>

  <div class="identidad-bienvenida" aria-label="Rol y usuario de la sesión">
    <span>Rol actual</span>
    <strong>{usuario.rol}</strong>
    <small>@{usuario.usuario}</small>
  </div>
</section>

<style>
  .bienvenida {
    display: grid;
    padding: var(--espacio-6);
    background: var(--color-superficie);
    border: 1px solid var(--color-borde-suave);
    border-left: 0.3rem solid var(--color-primario);
    border-radius: var(--radio-medio);
    scroll-margin-top: 6rem;
    gap: var(--espacio-6);
  }

  .texto-bienvenida {
    max-width: 48rem;
  }

  .contexto-bienvenida {
    color: var(--color-primario);
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  h1 {
    margin: var(--espacio-3) 0 var(--espacio-2);
    color: var(--color-texto);
    font-size: clamp(1.8rem, 5vw, 2.8rem);
    line-height: 1.08;
    letter-spacing: -0.04em;
  }

  .texto-bienvenida p {
    margin: 0;
    color: var(--color-texto-secundario);
    font-size: 0.96rem;
    line-height: 1.65;
  }

  .identidad-bienvenida {
    display: grid;
    align-content: center;
    min-width: 10rem;
    padding: var(--espacio-4);
    background: var(--color-primario-suave);
    border: 1px solid var(--color-borde-suave);
    border-radius: var(--radio-control);
  }

  .identidad-bienvenida span,
  .identidad-bienvenida small {
    color: var(--color-texto-secundario);
    font-size: 0.72rem;
  }

  .identidad-bienvenida strong {
    margin: var(--espacio-1) 0;
    color: var(--color-primario);
    font-size: 1.05rem;
    text-transform: capitalize;
  }

  @media (min-width: 40rem) {
    .bienvenida {
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      padding: var(--espacio-7);
    }
  }

  @media (max-width: 28rem) {
    .bienvenida {
      padding: var(--espacio-4);
    }

    .identidad-bienvenida {
      min-width: 0;
    }
  }
</style>
