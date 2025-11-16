const { Router } = require('express');
const router = Router();

const usuariosModel = require('../models/usuariosModel');

// GET /api/usuarios - obtener todos los usuarios
router.get('/api/usuarios', async (req, res) => {
  try {
    const usuarios = await usuariosModel.obtenerUsuarios();
    res.status(200).json(usuarios);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ error: 'Error del servidor al obtener usuarios' });
  }
});

// POST /api/usuarios - crear usuario nuevo
router.post('/api/usuarios', async (req, res) => {
  try {
    const { nombreCompleto, pesoActual, meta, usuario, password, rol } = req.body;
    await usuariosModel.crearUsuario(nombreCompleto, pesoActual, meta, usuario, password, rol);
    res.status(201).json({ mensaje: 'Usuario creado con éxito' });
  } catch (error) {
    console.error('Error al crear usuario:', error);
    res.status(500).json({ error: 'Error del servidor al crear usuario' });
  }
});

// POST /api/usuarios/login - validar credenciales
router.post('/api/usuarios/login', async (req, res) => {
  try {
    const { usuario, password } = req.body;
    const u = await usuariosModel.login(usuario, password);
    if (!u) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    // datos básicos para saber rol y id
    res.status(200).json({
      idUsuario: u.idUsuario,
      nombreCompleto: u.nombreCompleto,
      rol: u.rol,
      pesoActual: u.pesoActual,
      meta: u.meta
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error del servidor en login' });
  }
});

// GET /api/usuarios/:id - traer usuario por id
router.get('/api/usuarios/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const u = await usuariosModel.obtenerUsuarioPorId(id);
    if (!u) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.status(200).json(u);
  } catch (error) {
    console.error('Error al obtener usuario por id:', error);
    res.status(500).json({ error: 'Error del servidor al obtener usuario' });
  }
});

// PUT /api/usuarios/:id/peso - actualizar peso
router.put('/api/usuarios/:id/peso', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nuevoPeso } = req.body;
    await usuariosModel.actualizarPeso(id, nuevoPeso);
    res.status(200).json({ mensaje: 'Peso actualizado con éxito' });
  } catch (error) {
    console.error('Error al actualizar peso:', error);
    res.status(500).json({ error: 'Error del servidor al actualizar peso' });
  }
});

module.exports = router;