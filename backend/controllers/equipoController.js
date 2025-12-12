const Equipo = require('../models/Equipo');
const Ubicacion = require('../models/Ubicacion');
const Usuario = require('../models/Usuario');

// Crear equipo
exports.crearEquipo = async (req, res) => {
  try {
    const equipo = await Equipo.create(req.body);
    res.status(201).json(equipo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar todos los equipos
exports.listarEquipos = async (req, res) => {
  try {
    const equipos = await Equipo.findAll({
      include: ['ubicacion', 'responsable']
    });
    res.json(equipos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener equipo por ID
exports.obtenerEquipo = async (req, res) => {
  try {
    const equipo = await Equipo.findByPk(req.params.id, {
      include: ['ubicacion', 'responsable']
    });
    if (!equipo) return res.status(404).json({ error: 'Equipo no encontrado' });
    res.json(equipo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar equipo
exports.actualizarEquipo = async (req, res) => {
  try {
    const equipo = await Equipo.findByPk(req.params.id);
    if (!equipo) return res.status(404).json({ error: 'Equipo no encontrado' });
    await equipo.update(req.body);
    res.json(equipo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar equipo
exports.eliminarEquipo = async (req, res) => {
  try {
    const equipo = await Equipo.findByPk(req.params.id);
    if (!equipo) return res.status(404).json({ error: 'Equipo no encontrado' });
    await equipo.destroy();
    res.json({ mensaje: 'Equipo eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
