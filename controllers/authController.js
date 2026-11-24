const bcrypt = require('bcryptjs');
const { Usuario } = require('../models');

exports.formLogin = (req, res) => {
  res.render('auth/login', { titulo: 'Entrar', retorno: req.query.retorno || '' });
};

exports.login = async (req, res) => {
  const { email, senha } = req.body;
  const usuario = await Usuario.findOne({ where: { email: (email || '').trim().toLowerCase() } });
  const senhaConfere = usuario && await bcrypt.compare(senha || '', usuario.senha);
  if (!senhaConfere) {
    return res.render('auth/login', { titulo: 'Entrar', erro: 'E-mail ou senha inválidos.', email, retorno: req.body.retorno || '' });
  }
  req.session.usuario = { id: usuario.id, nome: usuario.nome };
  res.redirect(req.body.retorno || '/titulos');
};

exports.formCadastro = (req, res) => {
  res.render('auth/cadastro', { titulo: 'Criar conta' });
};

exports.cadastrar = async (req, res) => {
  const nome = (req.body.nome || '').trim();
  const email = (req.body.email || '').trim().toLowerCase();
  const { senha, confirmacao } = req.body;

  let erro = null;
  if (!nome || !email || !senha) erro = 'Preencha todos os campos.';
  else if (senha.length < 6) erro = 'A senha precisa ter pelo menos 6 caracteres.';
  else if (senha !== confirmacao) erro = 'As senhas não conferem.';
  else if (await Usuario.findOne({ where: { email } })) erro = 'Este e-mail já está cadastrado.';

  if (erro) return res.render('auth/cadastro', { titulo: 'Criar conta', erro, nome, email });

  const hash = await bcrypt.hash(senha, 10);
  const usuario = await Usuario.create({ nome, email, senha: hash });
  req.session.usuario = { id: usuario.id, nome: usuario.nome };
  res.redirect('/titulos');
};

exports.sair = (req, res) => {
  req.session.destroy(() => res.redirect('/titulos'));
};