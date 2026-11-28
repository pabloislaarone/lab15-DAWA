# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Compradores peruanos de tecnología (laptops, periféricos, monitores, audio, smartwatches, almacenamiento) que revisan el catálogo para estudio o trabajo y comparan precios en soles. Un administrador de la tienda mantiene el catálogo.

## Product Purpose

Mini marketplace del Laboratorio 15 de Desarrollo de Aplicaciones Web Avanzado (TECSUP): catálogo con filtro por categoría y detalle de producto para clientes, y un panel de administración con CRUD de productos. Éxito: un cliente encuentra un producto por categoría y ve su precio y descripción; el administrador crea, edita y elimina productos sin fricción.

## Operating Context

Acceso solo con sesión iniciada (login y registro). Roles: CUSTOMER ve "/" y "/products/[id]"; ADMIN además ve "/admin". Backend Express en Render, base MySQL en Railway, frontend Next.js en Vercel.

## Capabilities and Constraints

- Productos con nombre, precio (S/), descripción, categoría e imagen por URL.
- Categorías fijas sembradas por el backend; el filtro del inicio usa `?categoryId=`.
- Las páginas, rutas y permisos de la tarea no cambian con el diseño.
- No hay carrito, pagos ni stock: no se muestran ni se prometen.
- Nombre de la tienda: pendiente, el usuario pidió una propuesta.

## Evidence on Hand

Productos reales cargados por el usuario y los de `backend-marketplace/seed.sql` (imágenes de Unsplash). No hay reseñas, clientes, logos ni cifras de ventas: no se inventan.

## Product Principles

- Encontrar por categoría primero; el precio en soles siempre visible.
- El panel de administración es una herramienta: claridad sobre adorno.
- Mismo nivel de cuidado en catálogo, detalle, login y admin.
