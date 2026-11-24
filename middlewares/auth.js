exports.carregarUsuario = (req, res, next) => {
  req.usuario = req.session.usuario || null;
  res.locals.usuario = req.usuario;
  next();
};

exports.exigirLogin = (req, res, next) => {
  if (!req.usuario) return res.redirect('/login');
  next();
};