# Decisión: proxy de API durante desarrollo

## Contexto

El backend configurado responde correctamente a `POST /api/autenticacion/login`, pero responde `405 Method Not Allowed` al preflight `OPTIONS`. Los navegadores realizan ese preflight antes de enviar un `POST` JSON entre orígenes y, al no recibir un estado exitoso, bloquean la solicitud.

## Decisión tomada

Configurar el proxy de desarrollo de Vite para reenviar `/api` al origen declarado en `VITE_API_URL`. El cliente usa el origen del frontend durante desarrollo y conserva la URL configurada para compilaciones de producción.

## Alternativas consideradas

- Corregir `OPTIONS` en el backend: solución preferida para acceso directo y producción, pero pertenece al servicio externo.
- Cambiar el tipo de contenido para evitar preflight: descartado porque incumple el contrato JSON del endpoint.
- Escribir la IP en el cliente o en `vite.config.js`: descartado porque duplicaría configuración y rompería la separación por entorno.

## Consecuencias

- Positivas: el login funciona en desarrollo, el destino sigue centralizado en `.env` y no se duplican URLs.
- Negativas o riesgos: producción todavía requiere HTTPS y una política CORS válida o un proxy inverso equivalente.

## Alcance

Configuración de Vite, cliente HTTP común y todas las rutas bajo `/api` durante desarrollo.
