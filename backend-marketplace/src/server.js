require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');
const seedInitialData = require('./seeders/initialData');

const PORT = process.env.PORT || 3001;

const startServer = async () => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error('Falta la variable de entorno JWT_SECRET');
    }

    await sequelize.authenticate();
    console.log('Conexión a la base de datos establecida');

    await sequelize.sync({ alter: true });
    console.log('Modelos sincronizados');

    await seedInitialData();
    console.log('Datos iniciales verificados');

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

startServer();
