const { Product, Category } = require('../models');

const includeCategory = [{ model: Category, as: 'category', attributes: ['id', 'nombre'] }];

// Convierte '' o undefined en null para la categoría
const parseCategoryId = (value) => {
  if (value === undefined) return undefined;
  if (value === null || value === '') return null;
  return Number(value);
};

const categoryExists = async (categoryId) => {
  if (categoryId === null || categoryId === undefined) return true;
  if (Number.isNaN(categoryId)) return false;
  return Boolean(await Category.findByPk(categoryId));
};

exports.getAllProducts = async (req, res) => {
  try {
    const where = {};
    if (req.query.categoryId) {
      where.categoryId = Number(req.query.categoryId);
    }

    const products = await Product.findAll({
      where,
      include: includeCategory,
      order: [['id', 'ASC']]
    });
    res.json({
      success: true,
      message: 'Productos obtenidos correctamente',
      data: products
    });
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener productos',
      data: null
    });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, { include: includeCategory });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    res.json({
      success: true,
      message: 'Producto obtenido correctamente',
      data: product
    });
  } catch (error) {
    console.error('Error al obtener producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener producto',
      data: null
    });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { nombre, precio, descripcion, imageUrl } = req.body;
    const categoryId = parseCategoryId(req.body.categoryId);

    if (!nombre || !precio) {
      return res.status(400).json({
        success: false,
        message: 'Nombre y precio son requeridos',
        data: null
      });
    }

    if (precio <= 0) {
      return res.status(400).json({
        success: false,
        message: 'El precio debe ser mayor a 0',
        data: null
      });
    }

    if (!(await categoryExists(categoryId))) {
      return res.status(400).json({
        success: false,
        message: 'La categoría no existe',
        data: null
      });
    }

    const created = await Product.create({
      nombre,
      precio,
      descripcion,
      categoryId: categoryId ?? null,
      imageUrl: imageUrl || null
    });
    const product = await Product.findByPk(created.id, { include: includeCategory });

    res.status(201).json({
      success: true,
      message: 'Producto creado correctamente',
      data: product
    });
  } catch (error) {
    console.error('Error al crear producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear producto',
      data: null
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { nombre, precio, descripcion, imageUrl } = req.body;
    const categoryId = parseCategoryId(req.body.categoryId);
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    if (precio !== undefined && precio <= 0) {
      return res.status(400).json({
        success: false,
        message: 'El precio debe ser mayor a 0',
        data: null
      });
    }

    if (!(await categoryExists(categoryId))) {
      return res.status(400).json({
        success: false,
        message: 'La categoría no existe',
        data: null
      });
    }

    // Solo se actualizan los campos que llegan en el body
    const changes = {};
    if (nombre !== undefined) changes.nombre = nombre;
    if (precio !== undefined) changes.precio = precio;
    if (descripcion !== undefined) changes.descripcion = descripcion;
    if (categoryId !== undefined) changes.categoryId = categoryId;
    if (imageUrl !== undefined) changes.imageUrl = imageUrl || null;

    await product.update(changes);
    await product.reload({ include: includeCategory });

    res.json({
      success: true,
      message: 'Producto actualizado correctamente',
      data: product
    });
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar producto',
      data: null
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    await product.destroy();

    res.json({
      success: true,
      message: 'Producto eliminado correctamente',
      data: null
    });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar producto',
      data: null
    });
  }
};
