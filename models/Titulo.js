const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.js');

const titulos = sequelize.define('titulos', {
  nome: { type: DataTypes.STRING(100), allowNull: false },
  sinopse: { type: DataTypes.TEXT, allowNull: false },
  tipo: { type: DataTypes.ENUM('filme', 'serie'), allowNull: false },
  nota: { type: DataTypes.DECIMAL(3, 1)},
  imagem: { type: DataTypes.STRING(255) },
  trailer_url: { type: DataTypes.STRING(255) },
  ano_lancamento: { type: DataTypes.INTEGER, allowNull: false }
}, {
  tableName: 'titulos',
  timestamps: false
});

module.exports = titulos;