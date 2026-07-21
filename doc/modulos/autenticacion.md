# Módulo: autenticación

## Propósito

Permite que una persona usuaria valide sus credenciales y acceda al dashboard con la identidad, rol y sucursal confirmados por el backend.

## Servicios SOA

- Servicio: autenticación.
- Operaciones: inicio de sesión mediante usuario y contraseña.
- Contrato: [autenticación](../contratos/autenticacion.md).

## Rutas y permisos

- Rutas: pantalla inicial de acceso compacta en móvil y panel autenticado compuesto por `App.svelte`, con `Navbar` y navegación lateral responsive.
- Roles: el backend devuelve el rol del usuario; el ejemplo confirmado usa `admin`.
- Permisos por acción: pendientes de contratos para los siguientes módulos.

## Estructura interna

- `components/FormularioInicioSesion.svelte`: formulario y estados efímeros de interfaz.
- `components/BienvenidaSesion.svelte`, `ResumenCuenta.svelte` y `DatosSesion.svelte`: presentación de datos confirmados de la sesión.
- `service/autenticacion-service.js`: llamada al endpoint HTTP.
- `models/respuesta-login.js`: validación y normalización del contrato externo.
- `commands/iniciar-sesion.js`: coordinación del acceso y persistencia de sesión.
- `tests`: pruebas de respuesta válida y campos obligatorios ausentes.
- `index.js`: API pública consumida por `routes`.

## Estados de la interfaz

- Cargando: bloquea controles, muestra progreso y evita solicitudes duplicadas.
- Vacío: los campos requeridos usan validación nativa accesible.
- Error: muestra errores de red, HTTP o contrato mediante una región `aria-live`.
- Sin permiso: un `403` se traduce a un mensaje explícito; el endpoint de login no confirmó todavía este escenario.
- Éxito: persiste la sesión validada y muestra un panel responsive con bienvenida, usuario, rol y sucursal confirmados.

## Flujo principal

1. La persona ingresa usuario y contraseña; la contraseña permanece solo en memoria del formulario.
2. El comando solicita autenticación a través del adaptador y el cliente HTTP.
3. El adaptador valida cada campo obligatorio de la respuesta.
4. La sesión se guarda en `sessionStorage` y la pantalla muestra datos confirmados por el backend.

## Pruebas

- Normalización de una respuesta válida y filtrado de campos no contratados.
- Rechazo de una respuesta sin token.
- Rechazo de una respuesta con `exito` distinto de `true`.
- Aceptación y rechazo de sesiones según expiración.
- Almacenamiento seguro disponible y bloqueado.
- Registro, retiro y aislamiento del manejador global de `401`.
- Pendiente: pruebas de componente, cliente HTTP con respuestas reales simuladas, CORS, accesibilidad automatizada y navegador Android físico.

## Cambios recientes

El 2026-07-21 se separaron `Navbar`, sidebar y componentes de sesión, se simplificó el login, se eliminó contenido no respaldado por contratos y se centralizó la reacción ante `401`.
