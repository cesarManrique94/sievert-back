const { Empresa } = require('../models/empresa');

module.exports = {
  // Crear una nueva empresa
  async create(req, res) {
    try {
      const empresa = await Empresa.create(req.body);
      return res.status(201).json(empresa);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  // Obtener todas las empresas
  async getAll(req, res) {
    try {
      const empresas = await Empresa.findAll();
      return res.status(200).json(empresas);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  // Obtener una empresa por su RUC
  async getByRuc(req, res) {
    const { ruc } = req.params;
    try {
      const empresa = await Empresa.findOne({ where: { ruc } });
      if (!empresa) {
        return res.status(404).json({ error: 'Empresa no encontrada' });
      }
      return res.status(200).json(empresa);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
};