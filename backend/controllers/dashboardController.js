const db = require('../config/db');

const getMetricasDashboard = async (req, res) => {
  try {
    // 1. Total general de inmuebles
    const [[{ totalInmuebles }]] = await db.query('SELECT COUNT(*) AS totalInmuebles FROM inmuebles');

    // 2. Conteo por estado ('disponible', 'reservado')
    const [porEstado] = await db.query(`
      SELECT estado, COUNT(*) AS total
      FROM inmuebles
      GROUP BY estado
    `);

    // 3. Conteo por tipo ('vivienda', 'local', 'finca')
    const [porTipo] = await db.query(`
      SELECT tipo, COUNT(*) AS total
      FROM inmuebles
      GROUP BY tipo
    `);

    // 4. Conteo por ciudad (uniendo inmuebles -> zonas -> ciudades)
    const [porCiudad] = await db.query(`
      SELECT c.nombre AS ciudad, COUNT(i.id) AS total
      FROM ciudades c
      LEFT JOIN zonas z ON z.ciudad_id = c.id
      LEFT JOIN inmuebles i ON i.zona_id = z.id
      GROUP BY c.id, c.nombre
    `);

    // 5. Total de clientes y visitas registradas
    const [[{ totalClientes }]] = await db.query('SELECT COUNT(*) AS totalClientes FROM clientes');
    const [[{ totalVisitas }]] = await db.query('SELECT COUNT(*) AS totalVisitas FROM visitas');

    res.status(200).json({
      success: true,
      data: {
        totalInmuebles,
        totalClientes,
        totalVisitas,
        porEstado,
        porTipo,
        porCiudad
      },
      message: 'Métricas del dashboard obtenidas'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, data: null, message: 'Error al obtener métricas' });
  }
};

module.exports = { getMetricasDashboard };