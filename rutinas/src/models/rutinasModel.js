const mysql = require('mysql2/promise');

const connection = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',  
  database: 'gym'
});

//listar todas las rutinas
async function obtenerRutinas() {
  const [rows] = await connection.query('SELECT * FROM rutinas');
  return rows;
}

//crear una nueva rutina
async function crearRutina(descripcion, tipoCambioPeso, gramosCambio) {
  const sql = 'INSERT INTO rutinas VALUES (NULL, ?, ?, ?)';
  const params = [descripcion, tipoCambioPeso, gramosCambio];
  const [result] = await connection.query(sql, params);
  return result;
}

//obtener una rutina por id
async function obtenerRutinaPorId(idRutina) {
  const sql = 'SELECT * FROM rutinas WHERE idRutina = ?';
  const [rows] = await connection.query(sql, [idRutina]);
  if (rows.length === 0) return null;
  return rows[0];
}

module.exports = {
  obtenerRutinas,
  crearRutina,
  obtenerRutinaPorId
};