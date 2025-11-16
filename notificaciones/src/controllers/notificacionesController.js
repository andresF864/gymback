const { Router } = require('express');
const router = Router();

const notificacionesModel = require('../models/notificacionesModel');

//POST /api/notificaciones - crear notificación
router.post('/api/notificaciones', async (req, res) => {
  try {
    const { idUsuario, idRutina } = req.body;

    if (!idUsuario || !idRutina) {
      return res.status(400).json({ error: 'Faltan idUsuario o idRutina' });
    }

    const notif = await notificacionesModel.crearNotificacion(
      Number(idUsuario),
      Number(idRutina)
    );

    res.status(201).json({
      mensaje: 'Notificación creada, peso actualizado',
      notificacion: notif
    });
  } catch (error) {
    console.error('Error al crear notificación:', error.message);
    res.status(500).json({ error: 'Error del servidor al crear notificación' });
  }
});

//GET /api/notificaciones - listar todas
router.get('/api/notificaciones', async (req, res) => {
  try {
    const notifs = await notificacionesModel.obtenerNotificaciones();
    res.status(200).json(notifs);
  } catch (error) {
    console.error('Error al obtener notificaciones:', error);
    res.status(500).json({ error: 'Error del servidor al obtener notificaciones' });
  }
});

//GET /api/notificaciones/usuario/:id - listar notificaciones de un usuario
router.get('/api/notificaciones/usuario/:id', async (req, res) => {
  try {
    const idUsuario = Number(req.params.id);
    const notifs = await notificacionesModel.obtenerNotificacionesPorUsuario(idUsuario);
    res.status(200).json(notifs);
  } catch (error) {
    console.error('Error al obtener notificaciones por usuario:', error);
    res.status(500).json({ error: 'Error del servidor al obtener notificaciones por usuario' });
  }
});

module.exports = router;