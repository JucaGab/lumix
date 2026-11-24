const express = require('express');
const router = express.Router();
const titulos = require('../controllers/titulosController');

router.get('/', titulos.listar);
router.get('/:id/trailer', titulos.trailer);
router.get('/:id', titulos.mostrar);

module.exports = router;