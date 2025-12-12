const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Compra = require('./Compra');
const Repuesto = require('./Repuesto');

const CompraRepuesto = sequelize.define('CompraRepuesto', {
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName: 'compra_repuestos',
  timestamps: true,
});

// Relaciones muchos a muchos
Compra.belongsToMany(Repuesto, {
  through: CompraRepuesto,
  foreignKey: 'compraId',
  otherKey: 'repuestoId',
  as: 'repuestos',
});

Repuesto.belongsToMany(Compra, {
  through: CompraRepuesto,
  foreignKey: 'repuestoId',
  otherKey: 'compraId',
  as: 'compras',
});

module.exports = CompraRepuesto;
