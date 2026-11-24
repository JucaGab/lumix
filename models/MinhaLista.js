const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const MinhaLista = sequelize.define('MinhaLista', {
  usuario_id: { type: DataTypes.INTEGER, primaryKey: true },
  titulo_id: { type: DataTypes.INTEGER, primaryKey: true },
  assistido: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
}, {
  tableName: 'lista',
  timestamps: false
});

module.exports = MinhaLista;