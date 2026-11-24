const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Genero = sequelize.define('Genero', {
  nome: { type: DataTypes.STRING(100), allowNull: false }
}, {
  tableName: 'generos',
  timestamps: false
});

module.exports = Genero;