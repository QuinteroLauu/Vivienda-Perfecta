const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const checkRole = require('../middleware/checkRole');
const {
  getInmuebles,
  getInmuebleById,
  createInmueble,
  updateInmueble,
  deleteInmueble
} = require('../controllers/inmuebleController');

router.get('/', verifyToken, getInmuebles);
router.get('/:id', verifyToken, getInmuebleById);
router.post('/', verifyToken, checkRole(['admin', 'moderador']), createInmueble);
router.put('/:id', verifyToken, checkRole(['admin', 'moderador']), updateInmueble);
router.delete('/:id', verifyToken, checkRole(['admin']), deleteInmueble);

module.exports = router;