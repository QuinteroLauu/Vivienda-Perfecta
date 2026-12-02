const db = require('../config/db');

// Obtener ciudades (GET /api/catalogos/municipios o /ciudades)
const getMunicipios = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM ciudades ORDER BY nombre ASC');
    res.status(200).json({ success: true, data: rows, message: 'Ciudades obtenidas' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, data: null, message: 'Error al obtener ciudades' });
  }
};

// Obtener zonas (GET /api/catalogos/barrios?municipio_id=X o ?ciudad_id=X)
const getBarrios = async (req, res) => {
  try {
    const ciudadId = req.query.ciudad_id || req.query.municipio_id;
    let query = 'SELECT * FROM zonas';
    const params = [];

    if (ciudadId) {
      query += ' WHERE ciudad_id = ?';
      params.push(ciudadId);
    }
    query += ' ORDER BY nombre ASC';

    const [rows] = await db.query(query, params);
    res.status(200).json({ success: true, data: rows, message: 'Zonas obtenidas' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, data: null, message: 'Error al obtener zonas' });
  }
};

// Obtener tipos, estados, agencias y clientes para formularios (GET /api/catalogos/generales)
const getCatalogosGenerales = async (req, res) => {
  try {
    const [agencias] = await db.query('SELECT id, codigo, direccion FROM agencias ORDER BY codigo ASC');
    const [clientes] = await db.query('SELECT id, codigo_cliente, nif, nombre FROM clientes ORDER BY nombre ASC');

    res.status(200).json({
      success: true,
      data: {
        tipos: [
          { id: 'vivienda', nombre: 'Vivienda' },
          { id: 'local', nombre: 'Local Comercial' },
          { id: 'finca', nombre: 'Finca' }
        ],
        estados: [
          { id: 'disponible', nombre: 'Disponible' },
          { id: 'reservado', nombre: 'Reservado' }
        ],
        agencias,
        clientes
      },
      message: 'Catálogos cargados correctamente'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, data: null, message: 'Error al cargar catálogos' });
  }
};

module.exports = { getMunicipios, getBarrios, getCatalogosGenerales };