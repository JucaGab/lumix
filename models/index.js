const sequelize = require('../config/database');
const Usuario = require('./Usuario');
const Titulo = require('./Titulo');
const Temporada = require('./Temporada');
const Episodio = require('./Episodio');
const Genero = require('./Genero');
const TituloGenero = require('./TituloGenero');
const MinhaLista = require('./MinhaLista');

Titulo.hasMany(Temporada, { foreignKey: 'titulo_id', as: 'temporadas' });
Temporada.belongsTo(Titulo, { foreignKey: 'titulo_id', as: 'titulo' });

Temporada.hasMany(Episodio, { foreignKey: 'temporada_id', as: 'episodios' });
Episodio.belongsTo(Temporada, { foreignKey: 'temporada_id', as: 'temporada' });

Titulo.belongsToMany(Genero, {
  through: TituloGenero, foreignKey: 'titulo_id', otherKey: 'genero_id', as: 'generos'
});
Genero.belongsToMany(Titulo, {
  through: TituloGenero, foreignKey: 'genero_id', otherKey: 'titulo_id', as: 'titulos'
});

MinhaLista.belongsTo(Titulo, { foreignKey: 'titulo_id', as: 'titulo' });
Titulo.hasMany(MinhaLista, { foreignKey: 'titulo_id', as: 'salvos' });
MinhaLista.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'usuario' });
Usuario.hasMany(MinhaLista, { foreignKey: 'usuario_id', as: 'lista' });

module.exports = { sequelize, Usuario, Titulo, Temporada, Episodio, Genero, TituloGenero, MinhaLista };