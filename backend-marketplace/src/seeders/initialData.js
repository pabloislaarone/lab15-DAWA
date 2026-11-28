const bcrypt = require('bcryptjs');
const { Role, User, Category } = require('../models');
const ROLES = require('../config/roles');

const CATEGORIES = ['Laptops', 'Periféricos', 'Monitores', 'Audio', 'Smartwatches', 'Almacenamiento'];

// Crea roles, categorías y los usuarios de prueba si todavía no existen
const seedInitialData = async () => {
  const [adminRole] = await Role.findOrCreate({ where: { nombre: ROLES.ADMIN } });
  const [customerRole] = await Role.findOrCreate({ where: { nombre: ROLES.CUSTOMER } });

  for (const nombre of CATEGORIES) {
    await Category.findOrCreate({ where: { nombre } });
  }

  const users = [
    {
      nombre: 'Administrador',
      email: process.env.ADMIN_EMAIL || 'admin@marketplace.com',
      password: process.env.ADMIN_PASSWORD || 'Admin123*',
      roleId: adminRole.id
    },
    {
      nombre: 'Cliente Demo',
      email: process.env.CUSTOMER_EMAIL || 'cliente@marketplace.com',
      password: process.env.CUSTOMER_PASSWORD || 'Cliente123*',
      roleId: customerRole.id
    }
  ];

  for (const u of users) {
    const exists = await User.findOne({ where: { email: u.email } });
    if (!exists) {
      await User.create({ ...u, password: await bcrypt.hash(u.password, 10) });
      console.log(`Usuario de prueba creado: ${u.email}`);
    }
  }
};

module.exports = seedInitialData;
