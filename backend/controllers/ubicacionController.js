const Ubicacion = require('../models/Ubicacion');

// Crear ubicación
exports.crearUbicacion = async (req, res) => {
  try {
    const ubicacion = await Ubicacion.create(req.body);
    res.status(201).json(ubicacion);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar todas las ubicaciones
exports.listarUbicaciones = async (req, res) => {
  try {
    const ubicaciones = await Ubicacion.findAll();
    res.json(ubicaciones);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener una ubicación por ID
exports.obtenerUbicacion = async (req, res) => {
  try {
    const ubicacion = await Ubicacion.findByPk(req.params.id);
    if (!ubicacion) return res.status(404).json({ error: 'Ubicación no encontrada' });
    res.json(ubicacion);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar ubicación
exports.actualizarUbicacion = async (req, res) => {
  try {
    const ubicacion = await Ubicacion.findByPk(req.params.id);
    if (!ubicacion) return res.status(404).json({ error: 'Ubicación no encontrada' });
    await ubicacion.update(req.body);
    res.json(ubicacion);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar ubicación
exports.eliminarUbicacion = async (req, res) => {
  try {
    const ubicacion = await Ubicacion.findByPk(req.params.id);
    if (!ubicacion) return res.status(404).json({ error: 'Ubicación no encontrada' });
    await ubicacion.destroy();
    res.json({ mensaje: 'Ubicación eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
