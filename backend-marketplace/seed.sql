-- Catálogo de electrodomésticos de Voltio (datos de demostración)
-- 1) Desplegar/levantar el backend primero: crea las categorías nuevas y las columnas marca y PrecioRegular.
-- 2) Ejecutar este script en Railway (Database > Data > Query).
-- OJO: borra TODOS los productos actuales y las categorías de tecnología anteriores.

DELETE FROM products;
DELETE FROM categories WHERE nombre IN ('Laptops', 'Periféricos', 'Monitores', 'Smartwatches', 'Almacenamiento');

INSERT INTO products (nombre, marca, precio, PrecioRegular, descripcion, CategoryId, ImageUrl, createdAt, updatedAt) VALUES
('Refrigeradora 3 puertas 470 L Inox', 'Samsung', 3299.00, 3899.00, 'Refrigeradora No Frost de tres puertas en acero inoxidable, 470 litros, compresor inverter y dispensador de agua.', (SELECT id FROM categories WHERE nombre = 'Refrigeración'), 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=900&q=80', NOW(), NOW()),
('Refrigeradora Top Freezer 312 L Blanca', 'LG', 1599.00, NULL, 'Refrigeradora con congelador superior, 312 litros, tecnología Smart Inverter y bandejas de vidrio templado.', (SELECT id FROM categories WHERE nombre = 'Refrigeración'), 'https://images.unsplash.com/photo-1721563927724-74b1a0ddef33?w=900&q=80', NOW(), NOW()),
('Lavadora carga frontal 12 kg', 'LG', 2199.00, 2599.00, 'Lavadora AI DD de 12 kg con motor inverter directo, 14 programas de lavado y función vapor.', (SELECT id FROM categories WHERE nombre = 'Lavado'), 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=900&q=80', NOW(), NOW()),
('Lavaseca 10.5 kg / 6 kg', 'Samsung', 2799.00, NULL, 'Lavadora y secadora en un solo equipo: lava 10.5 kg y seca 6 kg, con tecnología EcoBubble.', (SELECT id FROM categories WHERE nombre = 'Lavado'), 'https://images.unsplash.com/photo-1622473590925-e3616c0a41bf?w=900&q=80', NOW(), NOW()),
('Cocina a gas 6 hornillas 30"', 'Mabe', 1499.00, 1799.00, 'Cocina de pie con 6 quemadores, horno con grill, encendido eléctrico y parrillas de fierro fundido.', (SELECT id FROM categories WHERE nombre = 'Cocina'), 'https://images.unsplash.com/photo-1607324772107-8ad6740ca195?w=900&q=80', NOW(), NOW()),
('Horno microondas 30 L', 'Panasonic', 449.00, 529.00, 'Microondas de 30 litros con grill, 10 niveles de potencia y menú automático.', (SELECT id FROM categories WHERE nombre = 'Cocina'), 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=900&q=80', NOW(), NOW()),
('Licuadora 1.5 L 600 W', 'Oster', 239.00, NULL, 'Licuadora de 10 velocidades con vaso de vidrio de 1.5 litros y cuchillas de acero inoxidable.', (SELECT id FROM categories WHERE nombre = 'Cocina'), 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=900&q=80', NOW(), NOW()),
('Televisor 55" 4K UHD Smart TV', 'Samsung', 2299.00, 2799.00, 'Pantalla Crystal UHD 4K de 55 pulgadas con HDR, Tizen OS y control por voz.', (SELECT id FROM categories WHERE nombre = 'Televisores'), 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=900&q=80', NOW(), NOW()),
('Televisor 50" 4K webOS', 'LG', 1799.00, NULL, 'Smart TV LED 4K de 50 pulgadas con webOS, ThinQ AI y procesador α5.', (SELECT id FROM categories WHERE nombre = 'Televisores'), 'https://images.unsplash.com/photo-1646861039459-fd9e3aabf3fb?w=900&q=80', NOW(), NOW()),
('Parlante portátil Go 3', 'JBL', 149.00, 189.00, 'Parlante Bluetooth resistente al agua y al polvo (IP67) con 5 horas de batería.', (SELECT id FROM categories WHERE nombre = 'Audio'), 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900&q=80', NOW(), NOW()),
('Parlante XBOOM Go', 'LG', 399.00, NULL, 'Parlante Bluetooth con sonido Meridian, luces y hasta 18 horas de batería.', (SELECT id FROM categories WHERE nombre = 'Audio'), 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=900&q=80', NOW(), NOW()),
('Aire acondicionado split 12 000 BTU', 'Midea', 1699.00, 1999.00, 'Aire acondicionado inverter frío/calor de 12 000 BTU, ideal para ambientes de hasta 20 m².', (SELECT id FROM categories WHERE nombre = 'Climatización'), 'https://images.unsplash.com/photo-1759772238012-9d5ad59ae637?w=900&q=80', NOW(), NOW());
