const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Ticket = require('./Ticket');
const Repuesto = require('./Repuesto');

const Movimiento = sequelize.define('Movimiento', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  tipo: {
    type: DataTypes.ENUM('entrada', 'salida'),
    allowNull: false,
  },
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName: 'movimientos',
  timestamps: true,
});

// Relaciones
Movimiento.belongsTo(Ticket, { foreignKey: 'ticketId', as: 'ticket' });
Movimiento.belongsTo(Repuesto, { foreignKey: 'repuestoId', as: 'repuesto' });

module.exports = Movimiento;
