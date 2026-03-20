const db = require('../models/empresa');  // apunta al index.js de models

module.exports = {
  async create(req, res) {
    try {
      const empresa = await db.Empresa.create(req.body);
      return res.status(201).json(empresa);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  async getAll(req, res) {
    try {
      const empresas = await db.Empresa.findAll();
      return res.status(200).json(empresas);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  async getByRuc(req, res) {
    const { ruc } = req.params;
    try {
      const empresa = await db.Empresa.findOne({ where: { ruc } });
      if (!empresa) {
        return res.status(404).json({ error: 'Empresa no encontrada' });
      }
      return res.status(200).json(empresa);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
};