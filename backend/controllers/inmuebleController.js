const db = require('../config/db');

// 1. Listar inmuebles con filtros y detalles de subtipo (GET /api/inmuebles)
const getInmuebles = async (req, res) => {
  try {
    const { search, tipo, ciudad_id, municipio_id, zona_id, estado, precio_min, precio_max } = req.query;
    const filtroCiudad = ciudad_id || municipio_id;

    let query = `
      SELECT 
        i.*,
        z.nombre AS zona,
        c.id AS ciudad_id,
        c.nombre AS ciudad,
        a.codigo AS agencia_codigo,
        COALESCE(v.superficie, l.area, f.superficie) AS superficie_total,
        v.habitaciones,
        v.banos,
        v.incluye_garaje,
        v.descripcion,
        l.uso_anterior,
        f.urbanizada
      FROM inmuebles i
      INNER JOIN zonas z ON i.zona_id = z.id
      INNER JOIN ciudades c ON z.ciudad_id = c.id
      INNER JOIN agencias a ON i.agencia_id = a.id
      LEFT JOIN viviendas v ON i.id = v.inmueble_id
      LEFT JOIN locales l ON i.id = l.inmueble_id
      LEFT JOIN fincas f ON i.id = f.inmueble_id
      WHERE 1=1
    `;
    const params = [];

    if (search) {
      query += ' AND (i.codigo LIKE ? OR i.direccion LIKE ? OR v.descripcion LIKE ?)';
      const term = `%${search}%`;
      params.push(term, term, term);
    }
    if (tipo) {
      query += ' AND i.tipo = ?';
      params.push(tipo);
    }
    if (filtroCiudad) {
      query += ' AND c.id = ?';
      params.push(filtroCiudad);
    }
    if (zona_id) {
      query += ' AND i.zona_id = ?';
      params.push(zona_id);
    }
    if (estado) {
      query += ' AND i.estado = ?';
      params.push(estado);
    }
    if (precio_min) {
      query += ' AND i.precio_venta >= ?';
      params.push(precio_min);
    }
    if (precio_max) {
      query += ' AND i.precio_venta <= ?';
      params.push(precio_max);
    }

    query += ' ORDER BY i.id DESC';

    const [rows] = await db.query(query, params);
    res.status(200).json({ success: true, data: rows, message: 'Inmuebles listados correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, data: null, message: 'Error al listar inmuebles' });
  }
};

// 2. Ver detalle de un inmueble (GET /api/inmuebles/:id)
const getInmuebleById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query(
      `SELECT 
        i.*,
        z.nombre AS zona,
        c.id AS ciudad_id,
        c.nombre AS ciudad,
        a.codigo AS agencia_codigo,
        cl.nombre AS propietario_cliente_nombre,
        COALESCE(v.superficie, l.area, f.superficie) AS superficie_total,
        v.habitaciones,
        v.banos,
        v.incluye_garaje,
        v.descripcion,
        l.uso_anterior,
        f.urbanizada
      FROM inmuebles i
      INNER JOIN zonas z ON i.zona_id = z.id
      INNER JOIN ciudades c ON z.ciudad_id = c.id
      INNER JOIN agencias a ON i.agencia_id = a.id
      LEFT JOIN clientes cl ON i.propietario_cliente_id = cl.id
      LEFT JOIN viviendas v ON i.id = v.inmueble_id
      LEFT JOIN locales l ON i.id = l.inmueble_id
      LEFT JOIN fincas f ON i.id = f.inmueble_id
      WHERE i.id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, data: null, message: 'Inmueble no encontrado' });
    }

    res.status(200).json({ success: true, data: rows[0], message: 'Detalle del inmueble obtenido' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, data: null, message: 'Error al obtener detalle' });
  }
};

// 3. Crear inmueble + tabla hija (POST /api/inmuebles)
const createInmueble = async (req, res) => {
  const connection = await db.getConnection();
  try {
    const {
      codigo, direccion, precio_venta, tipo, estado, zona_id, agencia_id,
      propietario_tipo, propietario_agencia_id, propietario_cliente_id, fecha_disponibilidad,
      // Campos específicos según tipo
      superficie, habitaciones, banos, incluye_garaje, descripcion,
      area, uso_anterior, urbanizada
    } = req.body;

    if (!codigo || !direccion || !precio_venta || !tipo || !zona_id || !agencia_id) {
      connection.release();
      return res.status(400).json({ success: false, data: null, message: 'Faltan campos obligatorios' });
    }

    // Cumplir exactamente con el CHECK constraint de propietario_tipo
    const propTipo = propietario_tipo || 'agencia';
    const propAgenciaId = propTipo === 'agencia' ? (propietario_agencia_id || agencia_id) : null;
    const propClienteId = propTipo === 'cliente' ? propietario_cliente_id : null;

    await connection.beginTransaction();

    const [result] = await connection.query(
      `INSERT INTO inmuebles 
       (codigo, direccion, precio_venta, tipo, estado, zona_id, agencia_id, propietario_tipo, propietario_agencia_id, propietario_cliente_id, fecha_disponibilidad)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [codigo, direccion, precio_venta, tipo, estado || 'disponible', zona_id, agencia_id, propTipo, propAgenciaId, propClienteId, fecha_disponibilidad || null]
    );

    const inmuebleId = result.insertId;

    // Insertar en tabla especializada según el ENUM 'tipo'
    if (tipo === 'vivienda') {
      await connection.query(
        'INSERT INTO viviendas (inmueble_id, superficie, habitaciones, banos, incluye_garaje, descripcion) VALUES (?, ?, ?, ?, ?, ?)',
        [inmuebleId, superficie || 0, habitaciones || 0, banos || 0, incluye_garaje ? 1 : 0, descripcion || '']
      );
    } else if (tipo === 'local') {
      await connection.query(
        'INSERT INTO locales (inmueble_id, area, uso_anterior) VALUES (?, ?, ?)',
        [inmuebleId, area || superficie || 0, uso_anterior || null]
      );
    } else if (tipo === 'finca') {
      await connection.query(
        'INSERT INTO fincas (inmueble_id, superficie, urbanizada) VALUES (?, ?, ?)',
        [inmuebleId, superficie || 0, urbanizada ? 1 : 0]
      );
    }

    await connection.commit();
    res.status(201).json({
      success: true,
      data: { id: inmuebleId, ...req.body },
      message: 'Inmueble registrado exitosamente'
    });
  } catch (error) {
    await connection.rollback();
    console.error(error);
    res.status(500).json({ success: false, data: null, message: 'Error al crear el inmueble: ' + error.message });
  } finally {
    connection.release();
  }
};

// 4. Actualizar inmueble + tabla hija (PUT /api/inmuebles/:id)
const updateInmueble = async (req, res) => {
  const connection = await db.getConnection();
  try {
    const { id } = req.params;
    const {
      codigo, direccion, precio_venta, tipo, estado, zona_id, agencia_id,
      propietario_tipo, propietario_agencia_id, propietario_cliente_id, fecha_disponibilidad,
      superficie, habitaciones, banos, incluye_garaje, descripcion,
      area, uso_anterior, urbanizada
    } = req.body;

    const propTipo = propietario_tipo || 'agencia';
    const propAgenciaId = propTipo === 'agencia' ? (propietario_agencia_id || agencia_id) : null;
    const propClienteId = propTipo === 'cliente' ? propietario_cliente_id : null;

    await connection.beginTransaction();

    const [result] = await connection.query(
      `UPDATE inmuebles SET 
       codigo = ?, direccion = ?, precio_venta = ?, tipo = ?, estado = ?, zona_id = ?, agencia_id = ?,
       propietario_tipo = ?, propietario_agencia_id = ?, propietario_cliente_id = ?, fecha_disponibilidad = ?
       WHERE id = ?`,
      [codigo, direccion, precio_venta, tipo, estado, zona_id, agencia_id, propTipo, propAgenciaId, propClienteId, fecha_disponibilidad || null, id]
    );

    if (result.affectedRows === 0) {
      await connection.rollback();
      return res.status(404).json({ success: false, data: null, message: 'Inmueble no encontrado' });
    }

    // Limpiar subtablas previas por si cambió el tipo de inmueble y reinsertar
    await connection.query('DELETE FROM viviendas WHERE inmueble_id = ?', [id]);
    await connection.query('DELETE FROM locales WHERE inmueble_id = ?', [id]);
    await connection.query('DELETE FROM fincas WHERE inmueble_id = ?', [id]);

    if (tipo === 'vivienda') {
      await connection.query(
        'INSERT INTO viviendas (inmueble_id, superficie, habitaciones, banos, incluye_garaje, descripcion) VALUES (?, ?, ?, ?, ?, ?)',
        [id, superficie || 0, habitaciones || 0, banos || 0, incluye_garaje ? 1 : 0, descripcion || '']
      );
    } else if (tipo === 'local') {
      await connection.query(
        'INSERT INTO locales (inmueble_id, area, uso_anterior) VALUES (?, ?, ?)',
        [id, area || superficie || 0, uso_anterior || null]
      );
    } else if (tipo === 'finca') {
      await connection.query(
        'INSERT INTO fincas (inmueble_id, superficie, urbanizada) VALUES (?, ?, ?)',
        [id, superficie || 0, urbanizada ? 1 : 0]
      );
    }

    await connection.commit();
    res.status(200).json({ success: true, data: { id, ...req.body }, message: 'Inmueble actualizado' });
  } catch (error) {
    await connection.rollback();
    console.error(error);
    res.status(500).json({ success: false, data: null, message: 'Error al actualizar el inmueble' });
  } finally {
    connection.release();
  }
};

// 5. Eliminar inmueble (DELETE /api/inmuebles/:id)
const deleteInmueble = async (req, res) => {
  const connection = await db.getConnection();
  try {
    const { id } = req.params;
    await connection.beginTransaction();

    // Eliminar registros hijos primero por restricción de llave foránea (sin ON DELETE CASCADE)
    await connection.query('DELETE FROM viviendas WHERE inmueble_id = ?', [id]);
    await connection.query('DELETE FROM locales WHERE inmueble_id = ?', [id]);
    await connection.query('DELETE FROM fincas WHERE inmueble_id = ?', [id]);
    await connection.query('DELETE FROM visitas WHERE inmueble_id = ?', [id]);
    await connection.query('DELETE FROM reservas WHERE inmueble_id = ?', [id]);

    const [result] = await connection.query('DELETE FROM inmuebles WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      await connection.rollback();
      return res.status(404).json({ success: false, data: null, message: 'Inmueble no encontrado' });
    }

    await connection.commit();
    res.status(200).json({ success: true, data: null, message: 'Inmueble eliminado correctamente' });
  } catch (error) {
    await connection.rollback();
    console.error(error);
    res.status(500).json({ success: false, data: null, message: 'Error al eliminar el inmueble' });
  } finally {
    connection.release();
  }
};

module.exports = {
  getInmuebles,
  getInmuebleById,
  createInmueble,
  updateInmueble,
  deleteInmueble
};