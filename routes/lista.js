const express = require('express');
const router = express.Router();
const lista = require('../controllers/listaController');

router.get('/', lista.minha);
router.post('/:id', lista.adicionar);
router.post('/:id/assistido', lista.alternarAssistido);
router.post('/:id/remover', lista.remover);

module.exports = router;