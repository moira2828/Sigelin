const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Equipo = require('./Equipo');
const Usuario = require('./Usuario');

const Ticket = sequelize.define('Ticket', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  fecha: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  estado: {
    type: DataTypes.ENUM('detectada', 'diagnóstico', 'en_reparación', 'cerrada'),
    defaultValue: 'detectada',
  },
  comentarios: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'tickets',
  timestamps: true,
});

// Relaciones
Ticket.belongsTo(Equipo, { foreignKey: 'equipoId', as: 'equipo' });
Ticket.belongsTo(Usuario, { foreignKey: 'tecnicoId', as: 'tecnico' });

module.exports = Ticket;
