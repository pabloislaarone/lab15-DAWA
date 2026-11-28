const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { verifyToken, requireRole } = require('../middlewares/auth');
const ROLES = require('../config/roles');

// Lectura pública: el catálogo se ve sin iniciar sesión
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

// Escritura: solo ADMIN
router.post('/', verifyToken, requireRole(ROLES.ADMIN), productController.createProduct);
router.put('/:id', verifyToken, requireRole(ROLES.ADMIN), productController.updateProduct);
router.delete('/:id', verifyToken, requireRole(ROLES.ADMIN), productController.deleteProduct);

module.exports = router;
