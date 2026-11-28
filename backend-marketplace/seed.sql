-- Datos de prueba para la tabla products
-- Ejecutar DESPUÉS de levantar el backend una vez (sequelize.sync crea la tabla)

INSERT INTO products (nombre, precio, descripcion, createdAt, updatedAt) VALUES
('Laptop Lenovo IdeaPad 3', 2499.90, 'Laptop 15.6" Ryzen 5, 8GB RAM, 512GB SSD', NOW(), NOW()),
('Mouse Logitech M185', 49.90, 'Mouse inalámbrico compacto con receptor USB', NOW(), NOW()),
('Teclado Redragon Kumara', 159.00, 'Teclado mecánico TKL con retroiluminación roja', NOW(), NOW()),
('Monitor Samsung 24"', 599.00, 'Monitor IPS Full HD de 75Hz', NOW(), NOW()),
('Audífonos Sony WH-CH520', 229.90, 'Audífonos inalámbricos on-ear con 50h de batería', NOW(), NOW()),
('Parlante JBL Go 3', 149.90, 'Parlante bluetooth portátil resistente al agua', NOW(), NOW()),
('Smartwatch Xiaomi Mi Band 8', 179.90, 'Pulsera inteligente con monitoreo de actividad', NOW(), NOW()),
('Disco SSD Kingston 1TB', 299.00, 'Unidad de estado sólido NVMe M.2', NOW(), NOW());
