const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares globales
app.use(cors());
app.use(express.json());

// Rutas de la API
app.use('/api/auth', authRoutes);

// Ruta de prueba para verificar conexión con la base de datos
app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT COUNT(*) AS total_tablas FROM information_schema.tables WHERE table_schema = ?',
      [process.env.DB_NAME || 'vivienda_perfecta_db']
    );
    res.status(200).json({
      success: true,
      data: {
        servidor: 'Activo',
        base_datos: process.env.DB_NAME,
        tablas_detectadas: rows[0].total_tablas
      },
      message: 'API Vivienda Perfecta conectada correctamente'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      data: null,
      message: 'Error al consultar la base de datos'
    });
  }
});

// Encender servidor
app.listen(PORT, () => {
  console.log(` Servidor Backend corriendo en http://localhost:${PORT}`);
});