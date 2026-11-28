---
name: Voltio
description: Tienda de electrodomésticos con precios en soles
colors:
  night: "#0c1b33"
  night-deep: "#08142a"
  night-soft: "#1d3a66"
  volt: "#ffd23f"
  volt-deep: "#f2bd00"
  ground: "#f3f5f8"
  panel: "#ffffff"
  shelf: "#eaeef3"
  line: "#dfe4eb"
  ink: "#111a2b"
  ink-soft: "#46506a"
  ink-mute: "#6a7389"
  sale: "#d92d3a"
  ok: "#17803d"
  error: "#b42318"
typography:
  hero:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  section-title:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  price:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.2
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "10px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.night}"
    textColor: "{colors.panel}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.night-soft}"
  button-accent:
    backgroundColor: "{colors.volt}"
    textColor: "{colors.night}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-accent-hover:
    backgroundColor: "{colors.volt-deep}"
  input:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  header:
    backgroundColor: "{colors.night}"
    textColor: "{colors.panel}"
  product-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  discount-badge:
    backgroundColor: "{colors.sale}"
    textColor: "{colors.panel}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
---

# Design System: Voltio

## Overview

**Creative North Star: "La tienda del barrio, bien hecha"**

Voltio es una tienda de electrodomésticos con la estructura que el comprador peruano ya conoce del retail: barra superior, cabecera con buscador al centro, menú de categorías, banner, accesos por categoría, ofertas y un footer con columnas. Nada se reinventa; el valor está en ejecutar esa estructura con orden y acabado.

La cabecera y el footer son azul noche; el amarillo voltaje marca lo accionable de la marca (buscador, logo, botón del banner, botón Administrar). El rojo se reserva para descuentos. El resto es blanco y gris muy claro, para que las fotos de producto manden.

**Key Characteristics:**
- Cabecera azul noche con buscador central y acceso de cuenta.
- Menú de categorías blanco con subrayado amarillo en la activa.
- Tarjetas blancas con foto cuadrada, insignia de descuento y precio regular tachado sobre el precio oferta.
- El catálogo es público; /admin solo para administradores.

## Colors

### Primary
- **Azul noche** (`night`, #0c1b33): cabecera, footer, botón principal, categoría activa en la barra lateral.

### Secondary
- **Amarillo voltaje** (`volt`, #ffd23f): botón del buscador, logo, botón del banner, botón Administrar, selección de texto.

### Tertiary
- **Rojo oferta** (`sale`, #d92d3a): insignia de descuento y precio oferta. Nada más.

### Neutral
- **Fondo** (`ground`), **panel** (`panel`), **repisa** (`shelf`) y **línea** (`line`) para superficies y bordes; **tinta** (`ink`, `ink-soft`, `ink-mute`) para texto.

### Named Rules
**The Rojo Es Descuento Rule.** El rojo aparece solo cuando hay un descuento real (precio regular mayor que el de venta).

**The Amarillo Es Marca Rule.** El amarillo vive en elementos de marca y acciones destacadas; los botones de formularios son azul noche.

## Typography

Archivo Variable (autohospedada con @fontsource) en todo. Pesos 800 para títulos y precios, 600 a 700 para etiquetas y navegación, 400 para texto. Cifras tabulares en precios y conteos.

### Hierarchy
- **Hero** (800, 3rem en escritorio): titular del banner.
- **Título de página** (800, 1.875rem): listados, detalle, Administrar productos.
- **Título de sección** (700, 1.5rem): Compra por categoría, Ofertas de la semana, Todos los productos.
- **Cuerpo** (400, 15px, interlineado 1.6): descripciones, máximo 65ch.
- **Precio** (800): 16px en tabla, 20px en tarjeta, 36px en detalle; regular tachado más pequeño encima.

## Layout

Contenedor de 80rem con márgenes de 16/24/32px. Cabecera en grilla: logo, buscador y cuenta en una fila en escritorio; en móvil el buscador baja a una segunda fila. Inicio: banner, 6 accesos de categoría (3 por fila en móvil), ofertas (4) y todos los productos en grilla de 2/3/4 columnas. Listado y búsqueda: migas de pan, título con conteo, barra lateral de categorías en escritorio y grilla de 3 columnas. Detalle: panel blanco con foto y datos en dos columnas, luego "Más en" la categoría.

## Elevation & Depth

Plano con bordes de 1px. Sombra solo al pasar el mouse por tarjetas (`0 10px 24px -12px rgba(12,27,51,0.35)`) y en el panel de acceso. El banner usa un velo azul noche degradado sobre la foto para que el texto se lea.

## Shapes

Radios suaves: 4px en insignias, 6px en botones e inputs, 8px en tarjetas, 10px en banner y paneles grandes; logo e íconos de categoría en círculo.

## Components

### Buttons
Principal azul noche con texto blanco (hover azul más claro). Acento amarillo con texto azul noche para el banner y Administrar. Secundario blanco con borde. Acciones de tabla como botones de texto con ícono Lucide; en móvil solo ícono con etiqueta accesible.

### Cards / Containers
Tarjeta de producto: foto cuadrada con leve zoom al pasar el mouse, insignia "-X%" arriba a la izquierda, nombre en 2 líneas, marca y categoría, y precio al pie.

### Inputs / Fields
Blancos con borde `line`, foco con borde azul y anillo azul translúcido. El buscador es blanco con botón amarillo pegado.

### Navigation
Barra superior azul más oscura con aviso de demostración y estado de sesión; cabecera azul noche; menú de categorías blanco con desplazamiento horizontal en móvil.

## Do's and Don'ts

### Do:
- **Do** mostrar el precio regular tachado y la insignia solo cuando hay descuento real.
- **Do** mantener el aviso de tienda de demostración en la barra superior y el footer.
- **Do** usar fotos reales de producto en formato cuadrado.

### Don't:
- **Don't** mostrar carrito, envíos, cuotas ni reseñas: la tienda no los tiene.
- **Don't** usar el rojo fuera de descuentos ni el amarillo en botones de formulario.
- **Don't** poner etiquetas pequeñas encima de los títulos (kickers): la marca va debajo del nombre en las tarjetas.
