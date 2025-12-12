const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Usuario = require('./Usuario');

const Auditoria = sequelize.define('Auditoria', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  accion: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  fecha: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  ip: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  dispositivo: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'auditorias',
  timestamps: true,
});

// Relación
Auditoria.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });

module.exports = Auditoria;
