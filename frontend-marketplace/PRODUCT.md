# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Compradores peruanos que buscan electrodomésticos para la casa (refrigeración, lavado, cocina, televisores, audio y climatización) y comparan precios en soles. Un administrador mantiene el catálogo.

## Product Purpose

Tienda Voltio del Laboratorio 15 de Desarrollo de Aplicaciones Web Avanzado (TECSUP). Cualquier visitante navega el catálogo, busca, filtra por categoría y ve el detalle sin iniciar sesión; el administrador gestiona productos desde /admin.

## Operating Context

Login y registro con JWT. Público y CUSTOMER: "/" y "/products/[id]"; ADMIN además "/admin". Backend Express en Render, MySQL en Railway, frontend Next.js en Vercel.

## Capabilities and Constraints

- Productos con nombre, marca, precio de venta, precio regular opcional (muestra el descuento), descripción, categoría e imagen por URL.
- Búsqueda por nombre o marca (`?q=`) y filtro por categoría (`?categoryId=`).
- No hay carrito, pagos, stock, envíos ni reseñas: no se muestran ni se prometen.

## Brand Commitments

- Nombre: Voltio (elegido por el usuario).
- Estructura y nivel de acabado de una tienda real de retail peruano; referencia elegida por el usuario: Coolbox (organización y calidad, no su marca).

## Evidence on Hand

Catálogo de demostración en `backend-marketplace/seed.sql` con fotos reales de Unsplash. Productos, marcas y precios son de ejemplo y el sitio lo dice en la barra superior y el footer.

## Product Principles

- El catálogo se ve como una tienda real desde el primer segundo, con o sin sesión.
- Precio en soles siempre visible; el descuento solo aparece si existe un precio regular mayor.
- El panel de administración es una herramienta: claridad sobre adorno.
