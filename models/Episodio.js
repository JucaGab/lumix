const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Episodio = sequelize.define('Episodio', {
 nome: { type: DataTypes.STRING(100), allowNull: false },
 numero: { type: DataTypes.INTEGER, allowNull: false },
 duracao_min: { type: DataTypes.INTEGER, allowNull: false },
 sinopse: { type: DataTypes.TEXT, allowNull: false },
 temporada_id: { type: DataTypes.INTEGER, allowNull: false }
}, {
 tableName: 'episodios',
 timestamps: false
});

module.exports = Episodio;