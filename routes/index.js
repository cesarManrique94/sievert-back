const express = require('express');
const router = express.Router();

const empresaController = require('../controllers/empresaController');
const empresaSedeController = require('../controllers/empresaSedeController');
const contactoController = require('../controllers/contactoController');
const ejecutivoController = require('../controllers/ejecutivoController');

// Rutas de Empresa
router.post('/empresa', empresaController.create);
router.get('/empresa', empresaController.getAll);
router.get('/empresa/:ruc', empresaController.getByRuc);

// Rutas de EmpresaSede
router.post('/empresa-sede', empresaSedeController.create);
router.get('/empresa-sede/:empresa_id', empresaSedeController.getAll);
router.get('/empresa-sede/:id', empresaSedeController.getById);

// Rutas de Contacto
router.post('/contacto', contactoController.create);
router.get('/contacto/:empresa_id', contactoController.getAll);
router.get('/contacto/:id', contactoController.getById);

// Rutas de Ejecutivo
router.post('/ejecutivo', ejecutivoController.create);
router.get('/ejecutivo/:empresa_id', ejecutivoController.getAll);
router.get('/ejecutivo/:id', ejecutivoController.getById);

module.exports = router;