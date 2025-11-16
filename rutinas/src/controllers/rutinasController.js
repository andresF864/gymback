const { Router } = require('express');
const axios = require('axios'); 
const router = Router();

const rutinasModel = require('../models/rutinasModel');
const seleccionModel = require('../models/seleccionModel');

// =============== RUTINAS =======================

// GET /api/rutinas - listar todas las rutinas
router.get('/api/rutinas', async (req, res) => {
  try {
    const rutinas = await rutinasModel.obtenerRutinas();
    res.status(200).json(rutinas);
  } catch (error) {
    console.error('Error al obtener rutinas:', error);
    res.status(500).json({ error: 'Error del servidor al obtener rutinas' });
  }
});

// GET /api/rutinas/:id - obtener una rutina por id
router.get('/api/rutinas/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const rutina = await rutinasModel.obtenerRutinaPorId(id);

    if (!rutina) {
      return res.status(404).json({ error: 'Rutina no encontrada' });
    }

    res.status(200).json(rutina);
  } catch (error) {
    console.error('Error al obtener rutina por id:', error);
    res.status(500).json({ error: 'Error del servidor al obtener rutina por id' });
  }
});

// POST /api/rutinas - crear rutina nueva
router.post('/api/rutinas', async (req, res) => {
  try {
    const { descripcion, tipoCambioPeso, gramosCambio } = req.body;

    if (!descripcion || !tipoCambioPeso || !gramosCambio) {
      return res.status(400).json({ error: 'Faltan datos de la rutina' });
    }

    await rutinasModel.crearRutina(descripcion, tipoCambioPeso, gramosCambio);
    res.status(201).json({ mensaje: 'Rutina creada con éxito' });
  } catch (error) {
    console.error('Error al crear rutina:', error);
    res.status(500).json({ error: 'Error del servidor al crear rutina' });
  }
});

// =============== SELECCIÓN DE RUTINAS =======================

// POST /api/selecciones - cliente selecciona una rutina
router.post('/api/selecciones', async (req, res) => {
  try {
    const { idCliente, idRutina } = req.body;

    if (!idCliente || !idRutina) {
      return res.status(400).json({ error: 'Faltan idCliente o idRutina' });
    }

    await seleccionModel.crearSeleccion(idCliente, idRutina);
    res.status(201).json({ mensaje: 'Rutina seleccionada con éxito' });
  } catch (error) {
    console.error('Error al crear selección de rutina:', error);
    res.status(500).json({ error: 'Error del servidor al seleccionar rutina' });
  }
});

// GET /api/clientes/:id/rutinas - ver rutinas seleccionadas por un cliente
router.get('/api/clientes/:id/rutinas', async (req, res) => {
  try {
    const idCliente = Number(req.params.id);
    const selecciones = await seleccionModel.obtenerSeleccionesPorCliente(idCliente);
    res.status(200).json(selecciones);
  } catch (error) {
    console.error('Error al obtener selecciones:', error);
    res.status(500).json({ error: 'Error del servidor al obtener rutinas del cliente' });
  }
});

// PUT /api/selecciones/:id/terminar - marcar rutina como terminada y crear notificación
router.put('/api/selecciones/:id/terminar', async (req, res) => {
  try {
    const idSeleccion = Number(req.params.id);

    //Obtener la selección para saber idCliente y idRutina
    const seleccion = await seleccionModel.obtenerSeleccionPorId(idSeleccion);
    if (!seleccion) {
      return res.status(404).json({ error: 'Selección no encontrada' });
    }

    //Marcar la selección como terminada
    await seleccionModel.terminarSeleccion(idSeleccion);

    //Llamar a notificaciones para crear la notificación
    const idCliente = seleccion.idCliente;
    const idRutina = seleccion.idRutina;

    console.log('Llamando a notificaciones para crear notificación');

    await axios.post('http://localhost:3003/api/notificaciones', {
      idUsuario: idCliente,
      idRutina: idRutina
    });

    res.status(200).json({
      mensaje: 'Rutina marcada como terminada y notificación creada'
    });
  } catch (error) {
    console.error('Error al terminar selección de rutina:', error);
    res.status(500).json({ error: 'Error del servidor al terminar rutina' });
  }
});

module.exports = router;