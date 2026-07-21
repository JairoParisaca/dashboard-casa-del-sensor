# Decisión: sesión JWT temporal en el navegador

## Contexto

El contrato actual de login devuelve un JWT en el cuerpo JSON y no entrega una cookie de sesión ni un endpoint confirmado de renovación.

## Decisión tomada

Guardar la sesión normalizada en `sessionStorage`, validar `expiraEn` al recuperarla y programar su eliminación al expirar. La contraseña nunca se persiste. El encabezado `Authorization` se construirá desde `core/authentication` para futuras solicitudes autenticadas.

## Alternativas consideradas

- Cookie `HttpOnly`, `Secure` y `SameSite`: alternativa preferida, pero requiere un cambio de contrato en el backend.
- `localStorage`: descartado porque mantiene el token después de cerrar el navegador y amplía el tiempo de exposición.
- Solo memoria: más restrictivo, pero obliga a iniciar sesión después de cada recarga de la pestaña.

## Consecuencias

- Positivas: la sesión sobrevive recargas, expira automáticamente y queda centralizada.
- Negativas o riesgos: el token sigue siendo accesible para JavaScript y, por tanto, vulnerable ante XSS. No existe renovación automática. Producción debe usar HTTPS.

## Alcance

`core/authentication`, el feature `autenticacion`, el cliente HTTP y todas las futuras rutas protegidas.
