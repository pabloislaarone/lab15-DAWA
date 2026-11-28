-- Datos de prueba para la tabla products
-- Ejecutar DESPUÉS de levantar el backend una vez (crea las tablas, roles, categorías y usuarios)

INSERT INTO products (nombre, precio, descripcion, CategoryId, ImageUrl, createdAt, updatedAt) VALUES
('Laptop Lenovo IdeaPad 3', 2499.90, 'Laptop 15.6" Ryzen 5, 8GB RAM, 512GB SSD', (SELECT id FROM categories WHERE nombre = 'Laptops'), 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800', NOW(), NOW()),
('Mouse Logitech M185', 49.90, 'Mouse inalámbrico compacto con receptor USB', (SELECT id FROM categories WHERE nombre = 'Periféricos'), 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800', NOW(), NOW()),
('Teclado Redragon Kumara', 159.00, 'Teclado mecánico TKL con retroiluminación roja', (SELECT id FROM categories WHERE nombre = 'Periféricos'), 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800', NOW(), NOW()),
('Monitor Samsung 24"', 599.00, 'Monitor IPS Full HD de 75Hz', (SELECT id FROM categories WHERE nombre = 'Monitores'), 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800', NOW(), NOW()),
('Audífonos Sony WH-CH520', 229.90, 'Audífonos inalámbricos on-ear con 50h de batería', (SELECT id FROM categories WHERE nombre = 'Audio'), 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', NOW(), NOW()),
('Parlante JBL Go 3', 149.90, 'Parlante bluetooth portátil resistente al agua', (SELECT id FROM categories WHERE nombre = 'Audio'), 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800', NOW(), NOW()),
('Smartwatch Xiaomi Mi Band 8', 179.90, 'Pulsera inteligente con monitoreo de actividad', (SELECT id FROM categories WHERE nombre = 'Smartwatches'), 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800', NOW(), NOW()),
('Disco SSD Kingston 1TB', 299.00, 'Unidad de estado sólido NVMe M.2', (SELECT id FROM categories WHERE nombre = 'Almacenamiento'), 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800', NOW(), NOW());
