const mysql = require('mysql2/promise');
const axios = require('axios'); 

const connection = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',    
  database: 'gym'
});

//crear notificación cuando un usuario termina una rutina
async function crearNotificacion(idUsuario, idRutina) {
  //obtener datos del usuario desde usuarios
  console.log('Llamando usuarios para obtener usuario', idUsuario);
  const respUsuario = await axios.get(`http://localhost:3001/api/usuarios/${idUsuario}`);
  const usuario = respUsuario.data;
  const pesoActual = usuario.pesoActual;

  //obtener datos de la rutina desde rutinas
  console.log('Llamando a rutinas para obtener rutina', idRutina);
  const respRutina = await axios.get(`http://localhost:3002/api/rutinas/${idRutina}`);
  const rutina = respRutina.data;
  const tipoCambioPeso = rutina.tipoCambioPeso;
  const gramosCambio = rutina.gramosCambio;

  //calcular el nuevo peso
  let nuevoPeso = pesoActual;
  if (tipoCambioPeso === 'aumentar') {
    nuevoPeso = pesoActual + gramosCambio;
  } else if (tipoCambioPeso === 'reducir') {
    nuevoPeso = pesoActual - gramosCambio;
  }

  if (nuevoPeso < 0) nuevoPeso = 0;

  console.log(`Peso actual: ${pesoActual}, tipo: ${tipoCambioPeso}, gramos: ${gramosCambio}, nuevo peso: ${nuevoPeso}`);

  //actualizar peso del usuario llamando al ms-usuarios (PUT)
  console.log('Llamando a usuarios para actualizar peso');
  await axios.put(`http://localhost:3001/api/usuarios/${idUsuario}/peso`, {
    nuevoPeso
  });

  //insertar notificación en la tabla notificaciones
  const [resultNotif] = await connection.query(
    'INSERT INTO notificaciones VALUES (NULL, ?, ?, ?, NOW())',
    [idUsuario, idRutina, nuevoPeso]
  );

  const idNotificacion = resultNotif.insertId;

  return {
    idNotificacion,
    idUsuario,
    idRutina,
    nuevoPeso
  };
}

//listar todas las notificaciones
async function obtenerNotificaciones() {
  const [rows] = await connection.query(
    `SELECT n.idNotificacion,
            n.idUsuario,
            u.nombreCompleto,
            n.idRutina,
            r.descripcion,
            n.nuevoPeso,
            n.fechaHora
     FROM notificaciones n
     LEFT JOIN usuarios u ON n.idUsuario = u.idUsuario
     LEFT JOIN rutinas r ON n.idRutina = r.idRutina
     ORDER BY n.fechaHora DESC`
  );
  return rows;
}

//listar notificaciones por usuario
async function obtenerNotificacionesPorUsuario(idUsuario) {
  const [rows] = await connection.query(
    `SELECT n.idNotificacion,
            n.idUsuario,
            u.nombreCompleto,
            n.idRutina,
            r.descripcion,
            n.nuevoPeso,
            n.fechaHora
     FROM notificaciones n
     LEFT JOIN usuarios u ON n.idUsuario = u.idUsuario
     LEFT JOIN rutinas r ON n.idRutina = r.idRutina
     WHERE n.idUsuario = ?
     ORDER BY n.fechaHora DESC`,
    [idUsuario]
  );
  return rows;
}

module.exports = {
  crearNotificacion,
  obtenerNotificaciones,
  obtenerNotificacionesPorUsuario
};
