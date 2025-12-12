const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define('Usuario', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  correo: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  contraseña: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  rol: {
    type: DataTypes.ENUM(
      'adminTI',
      'coordinador',
      'tecnico',
      'bodega',
      'compras',
      'direccion'
    ),
    allowNull: false,
    defaultValue: 'tecnico',
  },
}, {
  tableName: 'usuarios',
  timestamps: true,
});

module.exports = Usuario;


const hooks = require('./hooks');
Usuario.addHook('beforeCreate', hooks.beforeCreate);
