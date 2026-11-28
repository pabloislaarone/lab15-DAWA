const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { verifyToken, requireRole } = require('../middlewares/auth');
const ROLES = require('../config/roles');

// Lectura: cualquier usuario autenticado (CUSTOMER o ADMIN)
router.get('/', verifyToken, productController.getAllProducts);
router.get('/:id', verifyToken, productController.getProductById);

// Escritura: solo ADMIN
router.post('/', verifyToken, requireRole(ROLES.ADMIN), productController.createProduct);
router.put('/:id', verifyToken, requireRole(ROLES.ADMIN), productController.updateProduct);
router.delete('/:id', verifyToken, requireRole(ROLES.ADMIN), productController.deleteProduct);

module.exports = router;
