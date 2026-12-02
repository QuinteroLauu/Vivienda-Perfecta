const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'vivienda_perfecta_db',
  enableKeepAlive: true,
  flags: ['+FOUND_ROWS'],
  ssl: undefined,
  allowPublicKeyRetrieval: true
});

pool.getConnection()
  .then((connection) => {
    console.log(' Conexión exitosa a MySQL (vivienda_perfecta_db)');
    connection.release();
  })
  .catch((error) => {
    console.error(' Error al conectar a MySQL:', error.message);
  });

module.exports = pool;