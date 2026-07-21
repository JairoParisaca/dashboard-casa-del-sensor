# Arquitectura del frontend

## Propósito

El dashboard de Casa de Sensores ofrece una interfaz web administrativa para acceder a las capacidades del negocio expuestas por servicios SOA. La primera capacidad implementada es la autenticación de usuarios.

## Stack y convenciones

- Framework: Svelte 5.56 con Vite 8.1.
- Lenguaje: JavaScript con comprobación mediante JSDoc y tipos transversales `.d.ts`.
- Estilos: `styles/tokens.css` contiene escalas estructurales; `styles/themes.css` define marca, temas y roles semánticos.
- Estrategia visual: CSS propio con Variables CSS semánticas y componentes Svelte propios; no se incorpora una dependencia visual porque los patrones actuales son simples y específicos del proyecto.
- Estado: el estado remoto se adapta en cada feature, el formulario mantiene estado efímero local y la sesión se centraliza en `core/authentication`.
- Moneda, locale y zona horaria: pendientes de los contratos de los futuros módulos que manejen importes o fechas.
- Pruebas: Node Test Runner para modelos, sesión y utilidades puras; Vite para el build. No existe todavía comprobación dedicada con `svelte-check`, TypeScript ni lint.
- Soporte móvil: diseño mobile-first orientado a navegadores modernos, incluido Chrome para Android.

## Estructura de carpetas

- `src/core`: configuración de entorno, comunicación HTTP, sesión, tema, almacenamiento seguro y tipos transversales.
- `src/components`: `Navbar`, navegación lateral, identidad de marca y controles visuales reutilizables.
- `src/features/autenticacion`: formulario, componentes de sesión, contrato normalizado, servicio y comando de inicio de sesión.
- `src/routes`: composición de las pantallas de acceso y panel inicial.
- `src/styles`: tokens, temas y estilos base globales.
- `doc`: arquitectura, contratos, módulos y decisiones vigentes.

Las rutas consumen únicamente `features/autenticacion/index.js`; los detalles de servicio y modelos permanecen privados dentro del feature.

## Navegación

El panel compone un `Navbar` superior y un `Sidebar` lateral. En móvil, el sidebar funciona como panel superpuesto, mueve el foco al primer enlace, lo mantiene dentro de la navegación y lo devuelve al activador al cerrarse. La navegación actual contiene únicamente anclas de la sesión implementada. Cuando existan varios features con permisos confirmados, se reemplazará esta lista pequeña por un registro expuesto desde las APIs públicas de esos features.

## Fronteras con SOA

El frontend consume `POST /api/autenticacion/login` mediante el cliente HTTP común. El adaptador de autenticación valida explícitamente los campos obligatorios y transforma la respuesta en el modelo transversal de sesión. Las credenciales, la autorización y la emisión del token son responsabilidad exclusiva del backend.

`VITE_API_URL` es la única fuente del destino del backend. Durante desarrollo, Vite expone `/api` en el mismo origen del frontend y reenvía las solicitudes al destino configurado; esto evita que el navegador dependa del preflight CORS del servicio. En producción, el cliente usa directamente la URL configurada y el backend o proxy de despliegue debe admitir CORS y HTTPS correctamente.

La evidencia disponible es una solicitud y respuesta reales proporcionadas el 2026-07-20. Los contratos de errores y renovación de token permanecen pendientes de confirmación.

## Temas y marcas

La marca principal y los roles de color viven en `styles/themes.css`. Se soportan tema claro y oscuro mediante `data-tema`; la preferencia se inicia desde el sistema, puede cambiarse desde la interfaz y se guarda en `localStorage` como configuración no sensible. Un script previo al primer render aplica el atributo y evita parpadeos sin duplicar la paleta bajo `prefers-color-scheme`. La identidad vigente utiliza azul como color primario y una base azul marino para el modo oscuro.

La presentación usa superficies, bordes y colores planos. Los componentes no aplican degradados ni sombras decorativas; el contraste, el foco y la jerarquía dependen de roles semánticos. `Sidebar.svelte` cambia de paleta con los mismos roles y se convierte en un panel superpuesto en pantallas menores a `64rem`. En móvil existe una sola cabecera: menú a la izquierda y tema/avatar a la derecha. La acción explícita de cierre de sesión permanece al pie del sidebar.

## Dependencias permitidas

- `core` no depende de features ni rutas.
- `components` compartidos pueden depender de `core`, pero no contienen reglas de negocio.
- Un feature depende de su propio interior, `core`, componentes compartidos o la API pública de otro feature.
- `routes` importa features exclusivamente desde su `index.js` público.
- Los modelos de sesión y usuario autenticado viven en `core/types`.

## Seguridad de sesión

El backend entrega un JWT en el cuerpo JSON. El frontend lo guarda temporalmente en `sessionStorage`, nunca almacena la contraseña y valida estructura y expiración antes de restaurar una sesión. El token se elimina al cerrar sesión, cerrar la pestaña o alcanzar `expiraEn`.

El almacenamiento accesible desde JavaScript mantiene riesgo ante XSS. La opción preferida para producción es que el backend gestione una cookie `HttpOnly`, `Secure` y `SameSite`. No existe todavía un contrato confirmado para renovación. El cliente HTTP notifica cualquier respuesta `401` al único manejador registrado por `App.svelte`, que elimina la sesión y vuelve al acceso; una respuesta `403` muestra falta de permiso sin cerrar una sesión válida.

La URL actual del entorno usa HTTP dentro de la red de desarrollo. El despliegue productivo debe usar HTTPS antes de transmitir credenciales.

## Decisiones relacionadas

- [Sesión JWT temporal en el navegador](decisiones/2026-07-20-sesion-jwt-en-navegador.md)
- [Proxy de API durante desarrollo](decisiones/2026-07-20-proxy-api-desarrollo.md)
- [Navegación responsive y temas planos](decisiones/2026-07-21-navegacion-responsive-y-temas.md)

## Actualización

- Fecha: 2026-07-21
- Cambio: `Navbar` y sidebar accesible, login administrativo simplificado, tema aplicado antes del render y manejo global de sesiones rechazadas con `401`.
