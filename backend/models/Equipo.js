const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Usuario = require('./Usuario');
const Ubicacion = require('./Ubicacion');

const Equipo = sequelize.define('Equipo', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  codigoQR: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  tipo: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: 'equipos',
  timestamps: true,
});

// Relaciones
Equipo.belongsTo(Ubicacion, { foreignKey: 'ubicacionId', as: 'ubicacion' });
Equipo.belongsTo(Usuario, { foreignKey: 'responsableId', as: 'responsable' });

module.exports = Equipo;
