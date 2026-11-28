const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category.controller');
const { verifyToken, requireRole } = require('../middlewares/auth');
const ROLES = require('../config/roles');

router.get('/', verifyToken, categoryController.getAllCategories);
router.post('/', verifyToken, requireRole(ROLES.ADMIN), categoryController.createCategory);

module.exports = router;
