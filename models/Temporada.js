const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Temporada = sequelize.define('Temporada', {
 numero: { type: DataTypes.INTEGER, allowNull: false },
 titulo_id: { type: DataTypes.INTEGER, allowNull: false }
}, {
 tableName: 'temporadas',
 timestamps: false
});

module.exports = Temporada;