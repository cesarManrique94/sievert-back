const { EmpresaSede } = require('../models/empresaSede');

module.exports = {
  // Crear una nueva sede
  async create(req, res) {
    try {
      const sede = await EmpresaSede.create(req.body);
      return res.status(201).json(sede);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  // Obtener todas las sedes de una empresa
  async getAll(req, res) {
    const { empresa_id } = req.params;
    try {
      const sedes = await EmpresaSede.findAll({ where: { empresa_id } });
      return res.status(200).json(sedes);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  // Obtener una sede por su ID
  async getById(req, res) {
    const { id } = req.params;
    try {
      const sede = await EmpresaSede.findOne({ where: { id } });
      if (!sede) {
        return res.status(404).json({ error: 'Sede no encontrada' });
      }
      return res.status(200).json(sede);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
};