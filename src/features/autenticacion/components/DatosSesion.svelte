<script>
  /** @type {{ usuario: import('../../../core/types/autenticacion').UsuarioAutenticado }} */
  let { usuario } = $props()

  const nombreCompleto = $derived(
    [usuario.nombre, usuario.apellidoPaterno, usuario.apellidoMaterno].filter(Boolean).join(' '),
  )
</script>

<section id="mi-sesion" class="tarjeta-sesion" aria-labelledby="titulo-sesion">
  <header>
    <span>Cuenta</span>
    <h2 id="titulo-sesion">Datos de tu sesión</h2>
  </header>

  <dl>
    <div>
      <dt>Nombre</dt>
      <dd>{nombreCompleto}</dd>
    </div>
    <div>
      <dt>Usuario</dt>
      <dd>@{usuario.usuario}</dd>
    </div>
    <div>
      <dt>Rol</dt>
      <dd>{usuario.rol}</dd>
    </div>
    <div>
      <dt>Sucursal</dt>
      <dd>{usuario.sucursal}</dd>
    </div>
  </dl>
</section>

<style>
  .tarjeta-sesion {
    min-width: 0;
    padding: var(--espacio-5);
    background: var(--color-superficie);
    border: 1px solid var(--color-borde-suave);
    border-radius: var(--radio-medio);
    scroll-margin-top: 6rem;
  }

  header {
    padding-bottom: var(--espacio-4);
    border-bottom: 1px solid var(--color-borde-suave);
  }

  header span {
    color: var(--color-texto-terciario);
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.07em;
    text-transform: uppercase;
  }

  h2 {
    margin: var(--espacio-1) 0 0;
    font-size: 1.05rem;
    letter-spacing: -0.02em;
  }

  dl {
    display: grid;
    margin: 0;
  }

  dl > div {
    display: grid;
    padding: var(--espacio-3) 0;
    border-bottom: 1px solid var(--color-borde-suave);
    gap: var(--espacio-1);
  }

  dl > div:last-child {
    padding-bottom: 0;
    border-bottom: 0;
  }

  dt {
    color: var(--color-texto-terciario);
    font-size: 0.72rem;
  }

  dd {
    margin: 0;
    color: var(--color-texto);
    font-size: 0.88rem;
    font-weight: 700;
    overflow-wrap: anywhere;
  }

  @media (min-width: 40rem) {
    dl > div {
      grid-template-columns: minmax(6rem, 0.35fr) minmax(0, 1fr);
      align-items: baseline;
      gap: var(--espacio-4);
    }
  }

  @media (max-width: 28rem) {
    .tarjeta-sesion {
      padding: var(--espacio-4);
    }
  }
</style>
