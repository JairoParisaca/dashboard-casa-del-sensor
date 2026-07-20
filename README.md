# Dashboard Casa de Sensores

Aplicación web administrativa construida con Svelte y Vite.

## Desarrollo

```bash
pnpm install
pnpm dev
```

## Producción

```bash
pnpm build
pnpm preview
```

La URL del backend se configura mediante `VITE_API_URL` en `.env`.

## Estructura prevista

- `src/core`: configuración, sesión, permisos y utilidades transversales.
- `src/components`: componentes visuales reutilizables.
- `src/features`: capacidades de negocio aisladas.
- `src/routes`: composición de pantallas y navegación.
- `src/styles`: tokens y temas compartidos.
- `doc`: documentación técnica viva.
