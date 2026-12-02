// backend/routes/catalogoRoutes.js
const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const { getMunicipios, getBarrios, getCatalogosGenerales } = require('../controllers/catalogoController');

router.get('/municipios', verifyToken, getMunicipios);
router.get('/barrios', verifyToken, getBarrios);
router.get('/generales', verifyToken, getCatalogosGenerales);

module.exports = router;