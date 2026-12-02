// backend/controllers/usuarioController.js
const db = require('../config/db');

const getUsuarios = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, usuario, rol, imagen, creado_en FROM usuarios ORDER BY id DESC');
    res.status(200).json({ success: true, data: rows, message: 'Usuarios obtenidos' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, data: null, message: 'Error al listar usuarios' });
  }
};

const cambiarRolUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { rol } = req.body;
    await db.query('UPDATE usuarios SET rol = ? WHERE id = ?', [rol, id]);
    res.status(200).json({ success: true, data: { id, rol }, message: 'Rol actualizado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, data: null, message: 'Error al actualizar rol' });
  }
};

const deleteUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM usuarios WHERE id = ?', [id]);
    res.status(200).json({ success: true, data: null, message: 'Usuario eliminado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, data: null, message: 'Error al eliminar usuario' });
  }
};

module.exports = { getUsuarios, cambiarRolUsuario, deleteUsuario };