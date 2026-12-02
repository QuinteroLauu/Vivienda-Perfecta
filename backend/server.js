// backend/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importar conexión a la base de datos para verificar arranque
const db = require('./config/db');

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const inmuebleRoutes = require('./routes/inmuebleRoutes');
const catalogoRoutes = require('./routes/catalogoRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares globales
app.use(cors({
  origin: 'http://localhost:5173', // Puerto estándar de Vite/React
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de prueba / salud del servidor
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    data: null,
    message: 'API de Vivienda Perfecta funcionando correctamente'
  });
});

// Registro de rutas principales de la API
app.use('/api/auth', authRoutes);
app.use('/api/inmuebles', inmuebleRoutes);
app.use('/api/catalogos', catalogoRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/usuarios', usuarioRoutes);

// Manejo de rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    data: null,
    message: `Ruta no encontrada: ${req.originalUrl}`
  });
});

// Manejo global de errores inesperados (500)
app.use((err, req, res, next) => {
  console.error('Error no controlado:', err.stack);
  res.status(500).json({
    success: false,
    data: null,
    message: 'Error interno del servidor'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});