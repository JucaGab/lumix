const { MinhaLista, Titulo, Genero } = require('../models');

// GET /lista — os títulos salvos pelo usuário logado
exports.minha = async (req, res) => {
  const itens = await MinhaLista.findAll({
    where: { usuario_id: req.usuario.id },
    include: [{
      model: Titulo, as: 'titulo',
      include: [{ model: Genero, as: 'generos', through: { attributes: [] } }]
    }]
  });
  res.render('lista/index', {
    titulo: 'Minha lista',
    itens: itens.map(i => i.get({ plain: true }))
  });
};

// POST /lista/:id — adiciona o título à lista (se ainda não estiver)
exports.adicionar = async (req, res) => {
  await MinhaLista.findOrCreate({
    where: { usuario_id: req.usuario.id, titulo_id: req.params.id }
  });
  res.redirect(`/titulos/${req.params.id}`);
};

// POST /lista/:id/assistido — liga/desliga o "assistido"
exports.alternarAssistido = async (req, res) => {
  const item = await MinhaLista.findOne({
    where: { usuario_id: req.usuario.id, titulo_id: req.params.id }
  });
  if (item) await item.update({ assistido: !item.assistido });
  res.redirect('/lista');
};

exports.remover = async (req, res) => {
  await MinhaLista.destroy({
    where: { usuario_id: req.usuario.id, titulo_id: req.params.id }
  });
  res.redirect('/lista');
};