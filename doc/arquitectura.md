# Arquitectura del dashboard

## Estado actual

La aplicación conserva una base mínima de Svelte + Vite, sin funcionalidades de negocio implementadas todavía. La pantalla inicial es temporal y se reemplazará al incorporar el flujo de inicio de sesión.

## Organización

El crecimiento seguirá una estructura `feature-first`: `core` para capacidades transversales, `components` para UI reutilizable, `features` para módulos de negocio, `routes` para composición de pantallas y `styles` para tokens y temas.

## Configuración

La URL del backend se obtiene desde `VITE_API_URL`. No se deben guardar secretos en el frontend ni en archivos versionados.

## Siguiente paso

El login debe centralizar sesión, permisos, expiración y manejo de errores dentro de `core`, preferentemente con cookies de sesión gestionadas por el backend.
