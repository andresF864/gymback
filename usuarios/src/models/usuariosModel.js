const mysql = require('mysql2/promise');

//configuración de la conexión a la base de datos
const connection = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',    
  database: 'gym'
});

//obtener todos los usuarios
async function obtenerUsuarios() {
  const result = await connection.query('SELECT * FROM usuarios');
  return result[0];
}

//crear usuario nuevo
async function crearUsuario(nombreCompleto, pesoActual, meta, usuario, password, rol) {
  const sql = 'INSERT INTO usuarios VALUES (NULL, ?, ?, ?, ?, ?, ?)';
  const params = [nombreCompleto, pesoActual, meta, usuario, password, rol];
  const result = await connection.query(sql, params);
  return result[0];
}

//login de usuario
async function login(usuario, password) {
  const sql = 'SELECT * FROM usuarios WHERE usuario = ? AND password = ?';
  const [rows] = await connection.query(sql, [usuario, password]);
  if (rows.length === 0) return null;
  return rows[0];
}

//buscar por id
async function obtenerUsuarioPorId(idUsuario) {
  const sql = 'SELECT * FROM usuarios WHERE idUsuario = ?';
  const [rows] = await connection.query(sql, [idUsuario]);
  if (rows.length === 0) return null;
  return rows[0];
}

//actualizar peso
async function actualizarPeso(idUsuario, nuevoPeso) {
  const sql = 'UPDATE usuarios SET pesoActual = ? WHERE idUsuario = ?';
  const [result] = await connection.query(sql, [nuevoPeso, idUsuario]);
  return result;
}

module.exports = {
  obtenerUsuarios,
  crearUsuario,
  login,
  obtenerUsuarioPorId,
  actualizarPeso
};