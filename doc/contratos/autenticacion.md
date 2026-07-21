# Contrato consumido: autenticación

## Versión

Ejemplo confirmado el 2026-07-20.

## Fuente y evidencia

- Fuente: solicitud proporcionada y llamada HTTP real verificada contra el entorno configurado.
- Fecha de verificación: 2026-07-20.
- Supuestos pendientes: estructura de errores, códigos `401` y `403`, CORS productivo, renovación y cierre de sesión en backend.

## Operaciones

| Operación | Método/evento | Entrada | Salida | Permiso |
|---|---|---|---|---|
| Iniciar sesión | `POST /api/autenticacion/login` | `usuario`, `contrasena` | `exito`, token, tipo, expiración y usuario | Público |

La solicitud usa `Content-Type: application/json`.

La operación `POST` respondió correctamente durante la verificación. El preflight `OPTIONS` respondió `405`, aunque incluyó encabezados CORS; por ello el entorno de desarrollo usa el proxy de Vite y el soporte CORS directo permanece pendiente para producción.

## Errores

El formato de errores del backend no fue proporcionado. El cliente traduce `401` a credenciales incorrectas, `403` a falta de permiso y otros estados a un mensaje general, conservando el código HTTP para diagnóstico. Una respuesta `200` con contrato incompleto produce un error observable de contrato.

## Campos obligatorios y opcionales

- Obligatorios: `exito=true`, `datos.token`, `datos.tipo`, `datos.expiraEn`, `datos.usuario.id`, `nombre`, `apellidoPaterno`, `apellidoMaterno`, `usuario`, `rol`, `sucursalId` y `sucursal`.
- Opcionales: ninguno confirmado.

## Transformación

El adaptador conserva los nombres de dominio en español y copia únicamente la lista explícita de campos obligatorios. Campos adicionales de la respuesta no se propagan al estado de la aplicación.
