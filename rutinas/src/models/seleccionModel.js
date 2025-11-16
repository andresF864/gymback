const mysql = require('mysql2/promise');

const connection = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'gym'
});

//cliente selecciona una rutina
async function crearSeleccion(idCliente, idRutina) {
  const sql = 'INSERT INTO seleccion_rutinas VALUES (NULL, ?, ?, NOW(), ?)';
  const params = [idCliente, idRutina, 'pendiente'];
  const [result] = await connection.query(sql, params);
  return result;
}

//listar rutinas seleccionadas por un cliente
async function obtenerSeleccionesPorCliente(idCliente) {
  const sql = `
    SELECT sr.idSeleccion,
           sr.idCliente,
           sr.idRutina,
           sr.fechaSeleccion,
           sr.estado,
           r.descripcion,
           r.tipoCambioPeso,
           r.gramosCambio
    FROM seleccion_rutinas sr
    JOIN rutinas r ON sr.idRutina = r.idRutina
    WHERE sr.idCliente = ?
  `;
  const [rows] = await connection.query(sql, [idCliente]);
  return rows;
}

//obtener una selección por id de selección
async function obtenerSeleccionPorId(idSeleccion) {
  const sql = 'SELECT * FROM seleccion_rutinas WHERE idSeleccion = ?';
  const [rows] = await connection.query(sql, [idSeleccion]);
  if (rows.length === 0) return null;
  return rows[0];
}

//marcar una selección como terminada
async function terminarSeleccion(idSeleccion) {
  const sql = 'UPDATE seleccion_rutinas SET estado = ? WHERE idSeleccion = ?';
  const params = ['terminada', idSeleccion];
  const [result] = await connection.query(sql, params);
  return result;
}

module.exports = {
  crearSeleccion,
  obtenerSeleccionesPorCliente,
  obtenerSeleccionPorId,
  terminarSeleccion
};
