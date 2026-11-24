const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const TituloGenero = sequelize.define('TituloGenero', {
  titulo_id: { type: DataTypes.INTEGER, primaryKey: true },
  genero_id: { type: DataTypes.INTEGER, primaryKey: true }
}, {
  tableName: 'titulos_generos',
  timestamps: false
});

module.exports = TituloGenero;