const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const checkRole = require('../middleware/checkRole');
const {
  getUsuarios,
  cambiarRolUsuario,
  deleteUsuario
} = require('../controllers/usuarioController');

router.get('/', verifyToken, checkRole(['admin']), getUsuarios);
router.put('/:id/rol', verifyToken, checkRole(['admin']), cambiarRolUsuario);
router.delete('/:id', verifyToken, checkRole(['admin']), deleteUsuario);

module.exports = router;