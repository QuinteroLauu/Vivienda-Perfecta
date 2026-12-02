// backend/routes/dashboardRoutes.js
const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const { getMetricasDashboard } = require('../controllers/dashboardController');

router.get('/metricas', verifyToken, getMetricasDashboard);

module.exports = router;