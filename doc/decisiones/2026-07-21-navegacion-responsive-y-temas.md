# Decisión: navegación responsive y temas planos

## Contexto

El panel autenticado necesitaba una navegación estable para futuros módulos, controles de apariencia y una jerarquía visual adecuada tanto para escritorio como para celulares. La presentación anterior dependía de efectos de degradado y sombra que dificultaban mantener un tono plano y consistente.

## Decisión tomada

Usar un sidebar fijo a partir de `64rem` y convertirlo en un panel superpuesto, controlado por un botón accesible, en pantallas menores. La barra superior se implementa como componente `Navbar`. Centralizar la selección claro/oscuro en `core/theme` y representar ambas variantes mediante roles semánticos en `styles/themes.css`.

El sidebar concentra la navegación y la acción roja de cierre de sesión en su parte inferior. El único selector de apariencia y la identidad del usuario conectado permanecen agrupados en la barra superior para evitar controles duplicados y mantener visible el contexto de la sesión.

En celulares, el `Navbar` contiene un botón de icono sin fondo, borde ni contenedor visible para abrir el menú a la izquierda, evitando una segunda cabecera apilada. El área táctil conserva un tamaño accesible. El usuario se representa mediante avatar y el tema mediante un único botón de icono; los datos textuales reaparecen cuando existe ancho suficiente. El sidebar no duplica un botón de cierre en su encabezado: se cierra al tocar la capa exterior, navegar o presionar `Escape`, mantiene el foco dentro del panel y lo devuelve al activador.

El login presenta una cabecera compacta de marca y el formulario de acceso inmediatamente debajo en todos los tamaños. No incorpora frases promocionales, beneficios ni estados de conexión sin una fuente verificable.

El modo oscuro usa superficies azul marino y acentos azules. Los verdes quedan reservados a estados semánticos de éxito y no forman parte de la identidad principal.

La interfaz utiliza colores sólidos, bordes y espaciado para expresar jerarquía. No se aplican degradados ni sombras decorativas. La preferencia visual se guarda en `localStorage`; no contiene información sensible.

## Alternativas consideradas

- Navegación inferior en móvil: descartada porque el número futuro de módulos y sus permisos todavía no está confirmado.
- Sidebar visible permanentemente en celular: descartado porque reduciría demasiado el área útil.
- Paletas y estilos duplicados por componente: descartados para conservar una única fuente de cambio en Variables CSS.

## Consecuencias

- Positivas: navegación táctil y por teclado, un único `Navbar` móvil, login accesible sin desplazamiento inicial excesivo, temas consistentes y contenido legible desde 320 px.
- Negativas o riesgos: los enlaces de módulos deberán agregarse cuando existan contratos y permisos reales; no se muestran opciones ficticias por anticipado.

## Alcance

`core/theme`, `components/navigation`, `components/design`, la barra superior del panel, las rutas de acceso/panel y `styles/themes.css`.
