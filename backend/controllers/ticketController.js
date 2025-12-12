const Ticket = require('../models/Ticket');
const Equipo = require('../models/Equipo');
const Usuario = require('../models/Usuario');

// Crear ticket
exports.crearTicket = async (req, res) => {
  try {
    const ticket = await Ticket.create(req.body);
    res.status(201).json(ticket);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar todos los tickets
exports.listarTickets = async (req, res) => {
  try {
    const tickets = await Ticket.findAll({
      include: ['equipo', 'tecnico']
    });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener ticket por ID
exports.obtenerTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id, {
      include: ['equipo', 'tecnico']
    });
    if (!ticket) return res.status(404).json({ error: 'Ticket no encontrado' });
    res.json(ticket);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar ticket
exports.actualizarTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);
    if (!ticket) return res.status(404).json({ error: 'Ticket no encontrado' });
    await ticket.update(req.body);
    res.json(ticket);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar ticket
exports.eliminarTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);
    if (!ticket) return res.status(404).json({ error: 'Ticket no encontrado' });
    await ticket.destroy();
    res.json({ mensaje: 'Ticket eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
