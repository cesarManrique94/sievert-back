// routes/empresaRoutes.js
const express = require('express');
const router = express.Router();
const empresaController = require('../controllers/empresaController');

// Ruta para obtener todas las empresas
router.get('/v1/empresas', empresaController.getEmpresas);

// Ruta para obtener una empresa por su RUC
//router.get('/v1/empresa/:ruc', empresaController.getEmpresaByRuc);

module.exports = router;