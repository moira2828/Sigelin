const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Compra = sequelize.define('Compra', {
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
    type: DataTypes.ENUM('solicitada', 'aprobada', 'en_proceso', 'recibida', 'rechazada'),
    defaultValue: 'solicitada',
  },
  proveedor: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  factura: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'compras',
  timestamps: true,
});

module.exports = Compra;
