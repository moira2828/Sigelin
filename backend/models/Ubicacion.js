const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Ubicacion = sequelize.define('Ubicacion', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  laboratorio: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  piso: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  sala: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  puesto: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'ubicaciones',
  timestamps: true,
});

module.exports = Ubicacion;
