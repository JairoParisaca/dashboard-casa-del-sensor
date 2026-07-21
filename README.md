# Dashboard Casa de Sensores

Aplicación web administrativa construida con Svelte y Vite, conectada al backend SOA de Casa de Sensores.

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

La URL del backend se configura mediante `VITE_API_URL` en `.env`. El login consume `POST /api/autenticacion/login`. Durante desarrollo, Vite reenvía `/api` al backend configurado para evitar problemas de CORS; después de cambiar `.env` o `vite.config.js` es necesario reiniciar `pnpm dev`.

## Estructura

- `src/core`: configuración, sesión, comunicación HTTP, tema y utilidades transversales.
- `src/components`: componentes visuales reutilizables.
- `src/features`: capacidades de negocio aisladas.
- `src/routes`: composición de pantallas y navegación.
- `src/styles`: tokens y temas compartidos.
- `doc`: documentación técnica viva.

## Validaciones

```bash
pnpm test
pnpm build
```

La sesión utiliza `sessionStorage` mientras el backend entregue el JWT en JSON. Para producción se recomienda migrar a cookies `HttpOnly` y servir frontend/backend mediante HTTPS.
