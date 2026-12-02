const express = require('express');
const router = express.Router();
const { register, login, getPerfil } = require('../controllers/authController');
const verifyToken = require('../middleware/verifyToken');

// Rutas públicas
router.post('/register', register);
router.post('/login', login);

// Ruta protegida con JWT
router.get('/perfil', verifyToken, getPerfil);

module.exports = router;