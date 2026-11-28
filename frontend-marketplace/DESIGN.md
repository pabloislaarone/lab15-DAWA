---
name: Puesto 404
description: Catálogo de tecnología con precios en soles, como un stand de galería en Lima
colors:
  sign: "#ff6a1a"
  sign-deep: "#e0520a"
  ink: "#141513"
  ink-soft: "#4a4d46"
  ink-mute: "#6b6f66"
  ground: "#f2f4f5"
  panel: "#ffffff"
  shelf: "#e6e9ea"
  line: "#d3d7d9"
  tag-naranja: "#ff8a3d"
  tag-lima: "#c8f03c"
  tag-amarillo: "#ffe14d"
  tag-rosa: "#ff7eb6"
  tag-celeste: "#6fe0ff"
  tag-lila: "#c9a8ff"
  ok: "#1f7a3d"
  ok-bg: "#e6f4ea"
  error: "#b42318"
  error-bg: "#fdecea"
typography:
  page-title:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  section-title:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
  price:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.025em"
rounded:
  plate: "3px"
  sm: "4px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.panel}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "#2a2c28"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  input:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  chip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "6px 14px"
  chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.panel}"
  nav-band:
    backgroundColor: "{colors.sign}"
    textColor: "{colors.ink}"
    height: "64px"
  brand-plate:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.panel}"
    rounded: "{rounded.plate}"
    typography: "{typography.price}"
  price-tag:
    textColor: "{colors.ink}"
    typography: "{typography.price}"
    height: "40px"
---

# Design System: Puesto 404

## Overview

**Creative North Star: "El stand de la galería"**

Puesto 404 se lee como un stand de tecnología en una galería de Lima: un letrero naranja arriba, una vitrina ordenada y precios escritos en cartulinas fosforescentes que se ven antes que cualquier otra cosa. Es una pantalla para trabajar (encontrar un producto, comparar precios, administrar el catálogo), así que la estructura es la de cualquier tienda: navegación, filtros, tarjetas y tabla estándar. El mundo del stand aporta solo el tipo de letra, los colores, la densidad y un gesto propio: la cartulina de precio.

El fondo es blanco melamina frío; el color fuerte vive en dos lugares: la franja del letrero y las cartulinas, una por categoría. Todo lo demás es tinta casi negra sobre blanco.

**Key Characteristics:**
- Franja naranja de letrero con placa negra "PUESTO 404" en condensada negra.
- Precio como cartulina recortada con perforación, en el color de la categoría.
- Una sola familia tipográfica (Archivo) con dos anchos: normal para la interfaz, condensada para precios y placa.
- Interfaz estándar: chips, tabla, inputs y botones que cualquier comprador ya sabe usar.

## Colors

### Primary
- **Letrero** (`sign`, #ff6a1a): solo la franja superior y el número de la placa. Nunca en botones ni texto.

### Tertiary
- **Cartulinas** (`tag-naranja`, `tag-lima`, `tag-amarillo`, `tag-rosa`, `tag-celeste`, `tag-lila`): una por categoría (Laptops, Periféricos, Monitores, Audio, Smartwatches, Almacenamiento). Aparecen en la etiqueta de precio, en el chip activo del filtro y en la muestra de color junto al nombre de la categoría. Un producto sin categoría usa amarillo.

### Neutral
- **Tinta** (`ink`, #141513): texto, botón principal, chip "Todas" activo, placa.
- **Tinta suave / tenue** (`ink-soft`, `ink-mute`): descripciones, metadatos, conteos.
- **Melamina** (`ground`, #f2f4f5): fondo de página, blanco frío.
- **Panel** (`panel`, #ffffff): tarjetas, formularios, tabla.
- **Repisa** (`shelf`) y **línea** (`line`): fondos secundarios y bordes.

### Named Rules
**The Una Cartulina Rule.** Cada categoría tiene un solo color de cartulina y ese color la acompaña en todas las pantallas; no se usan los colores de cartulina como decoración fuera de categoría y precio.

**The Letrero Rule.** El naranja del letrero es de la franja superior; dentro de la página la acción principal es tinta negra.

## Typography

Archivo Variable (autohospedada con @fontsource) en todos los textos. El eje de ancho hace el trabajo de la "display": precios y placa usan `font-stretch: 68%` con peso 900 y cifras tabulares.

### Hierarchy
- **Título de página** (700, 2.25rem en escritorio, 1.875rem en móvil): "Catálogo", nombre de la categoría, "Administrar productos".
- **Título de producto** (700, 2.25rem en detalle; 600, 15px en tarjeta).
- **Etiqueta** (600, 0.875rem): labels de formulario, chips, navegación.
- **Cuerpo** (400, 0.875rem a 1rem, interlineado 1.6): descripciones, máximo 65ch.
- **Precio** (900 condensada, tabular): 17px en tabla, 24px en tarjeta, 48px en detalle; "S/" en 600 más pequeño.

### Named Rules
**The Condensada Solo Para Cifras Rule.** La condensada negra se reserva para precios, la placa y el 404; títulos, botones y etiquetas usan el ancho normal.

## Layout

Contenedor de 80rem (7xl) con márgenes de 16/24/32px. Vitrina en grilla: 2 columnas en móvil, 3 en tablet, 4 en escritorio, 16px entre columnas y 24px entre filas. Detalle en dos columnas (foto cuadrada y datos) que se apilan en móvil. Admin: formulario de 22rem pegajoso a la izquierda y tabla a la derecha; en móvil se apilan y la tabla oculta la miniatura y la columna de categoría (la categoría pasa bajo el nombre). En móvil la navegación baja a una segunda fila del letrero y los chips se desplazan en horizontal.

## Elevation & Depth

Plano por defecto: bordes de 1px en `line`. Profundidad solo en tres casos: la cartulina (sombra suave con desplazamiento, aplicada con `drop-shadow` porque el recorte la cortaría), la tarjeta al pasar el mouse (sube 2px y gana sombra difusa) y la tarjeta de acceso (sombra amplia y suave).

### Shadow Vocabulary
- **Cartulina:** `drop-shadow(0 2px 3px rgba(20,21,19,0.22))`.
- **Tarjeta hover:** `0 8px 20px -8px rgba(20,21,19,0.25)`.
- **Panel de acceso:** `0 10px 30px -18px rgba(20,21,19,0.35)`.

## Shapes

Esquinas casi rectas: 4px en tarjetas, inputs y botones; 3px en placa y enlaces de navegación; chips en píldora. La cartulina es la única forma propia: rectángulo con punta recortada a la izquierda (clip-path de 5 puntos) y una perforación circular del color del fondo.

## Components

### Buttons
Principal en tinta con texto blanco, hover a #2a2c28; secundario blanco con borde `line` que pasa a tinta en hover. Deshabilitados al 60% de opacidad. Acciones de tabla como botones de texto con ícono (Lucide, trazo 2.25); en móvil solo el ícono, con etiqueta accesible.

### Chips
Filtro de categorías: píldora blanca con muestra de color; activa se rellena con su cartulina y borde tinta; "Todas" activa va en tinta.

### Cards / Containers
Tarjeta de producto: foto 4:3, cartulina montada sobre el borde inferior de la foto, nombre, descripción en 2 líneas y categoría con muestra al pie. Sin foto: repisa gris con ícono y "Sin foto".

### Inputs / Fields
Blancos con borde `line`, hover más oscuro, foco con borde tinta y anillo naranja translúcido; cursor de texto naranja.

### Navigation
Franja naranja de 64px con placa, enlaces (activo en tinta con texto blanco), nombre del usuario y su rol (o su correo si el nombre ya es el rol) y botón "Salir".

### Cartulina de precio
`PriceTag` en tres tamaños (sm, md, lg). Recibe el color de la categoría. Aparece en tarjeta, detalle, tabla del admin y en la vista previa del formulario ("Así se verá").

## Do's and Don'ts

### Do:
- **Do** mostrar todo precio con la cartulina de su categoría y "S/" con dos decimales.
- **Do** mantener navegación, filtros, tabla y formularios como controles estándar.
- **Do** usar tinta negra para la acción principal de cada pantalla.
- **Do** escribir errores que digan el problema y cómo seguir.

### Don't:
- **Don't** rotar cartulinas, añadir texturas de papel ni efectos de marcador: el gesto es la forma, no un disfraz.
- **Don't** usar el naranja del letrero en botones o textos.
- **Don't** poner etiquetas pequeñas encima de los títulos (kickers).
- **Don't** usar la condensada negra en títulos o botones.
- **Don't** inventar stock, reseñas, descuentos ni envíos: la tienda no los tiene.
