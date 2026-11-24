const express = require('express');
const session = require('express-session');
const { engine } = require('express-handlebars');
const sequelize = require('./config/database');
const { carregarUsuario, exigirLogin } = require('./middlewares/auth');
const rotasAuth = require('./routes/auth');
const rotasTitulos = require('./routes/titulos');
const rotasLista = require('./routes/lista');

const app = express();
const PORTA = 3000;

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: 'troque-esta-frase-secreta',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 2 }
}));
app.use(carregarUsuario);

app.get('/', (req, res) => res.redirect('/titulos'));
app.use('/', rotasAuth);
app.use('/titulos', rotasTitulos);
app.use('/lista', exigirLogin, rotasLista);

sequelize.authenticate()
  .then(() => app.listen(PORTA, () => console.log(`Servidor rodando em http://localhost:${PORTA}`)))
  .catch((erro) => console.error('Não conectou ao MySQL:', erro.message));