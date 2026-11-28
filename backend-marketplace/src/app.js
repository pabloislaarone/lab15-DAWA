const express = require('express');
const cors = require('cors');
const authRouter = require('./routes/auth');
const productsRouter = require('./routes/products');
const categoriesRouter = require('./routes/categories');

const app = express();

// CORS: localhost para desarrollo + dominios del frontend (Vercel) desde FRONTEND_URL
// FRONTEND_URL puede tener varios dominios separados por coma
const allowedOrigins = [
  'http://localhost:3000',
  ...(process.env.FRONTEND_URL || '')
    .split(',')
    .map((url) => url.trim().replace(/\/$/, ''))
    .filter(Boolean)
];

app.use(cors({
  origin: (origin, callback) => {
    // Peticiones sin origin (curl, Postman, servidor de Next) se permiten
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`Origen no permitido por CORS: ${origin}`));
  }
}));
app.use(express.json());

// Rutas
app.use('/api/auth', authRouter);
app.use('/api/products', productsRouter);
app.use('/api/categories', categoriesRouter);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({ message: 'API E-commerce funcionando' });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Manejo de errores (por ejemplo, origen bloqueado por CORS)
app.use((err, req, res, next) => {
  const status = err.message?.startsWith('Origen no permitido') ? 403 : 500;
  res.status(status).json({ success: false, message: err.message, data: null });
});

module.exports = app;
