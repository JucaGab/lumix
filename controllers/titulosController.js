const { Titulo, Temporada, Episodio, Genero, MinhaLista } = require('../models');

exports.listar = async (req, res) => {
  const titulos = await Titulo.findAll({
    include: [{ model: Genero, as: 'generos', through: { attributes: [] } }],
    order: [['nome', 'ASC']]
  });
  res.render('titulos/index', {
    titulo: 'Catálogo',
    titulos: titulos.map(t => t.get({ plain: true }))
  });
};

exports.mostrar = async (req, res) => {
  const item = await Titulo.findOne({
    where: { id: req.params.id },
    include: [
      { model: Genero, as: 'generos', through: { attributes: [] } },
      { model: Temporada, as: 'temporadas', include: [{ model: Episodio, as: 'episodios' }] }
    ],
    order: [
      [{ model: Temporada, as: 'temporadas' }, 'numero', 'ASC'],
      [{ model: Temporada, as: 'temporadas' }, { model: Episodio, as: 'episodios' }, 'numero', 'ASC']
    ]
  });
  if (!item) return res.status(404).send('Título não encontrado');

  let naLista = false;
  if (req.usuario) {
    naLista = !!(await MinhaLista.findOne({
      where: { usuario_id: req.usuario.id, titulo_id: item.id }
    }));
  }

  res.render('titulos/mostrar', { titulo: item.nome, item: item.get({ plain: true }), naLista });
};

// GET /titulos/:id/trailer — página para assistir ao trailer
exports.trailer = async (req, res) => {
  const item = await Titulo.findByPk(req.params.id);
  if (!item) return res.status(404).send('Título não encontrado');
  if (!item.trailer_url) return res.status(404).send('Trailer ainda não cadastrado para este título.');
  res.render('titulos/trailer', { titulo: `Trailer de ${item.nome}`, item: item.get({ plain: true }) });
};
