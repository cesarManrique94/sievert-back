const { Ejecutivo } = require('../models/ejecutivo');

module.exports = {
  // Crear un nuevo ejecutivo
  async create(req, res) {
    try {
      const ejecutivo = await Ejecutivo.create(req.body);
      return res.status(201).json(ejecutivo);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  // Obtener todos los ejecutivos de una empresa
  async getAll(req, res) {
    const { empresa_id } = req.params;
    try {
      const ejecutivos = await Ejecutivo.findAll({ where: { empresa_id } });
      return res.status(200).json(ejecutivos);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  // Obtener un ejecutivo por su ID
  async getById(req, res) {
    const { id } = req.params;
    try {
      const ejecutivo = await Ejecutivo.findOne({ where: { id } });
      if (!ejecutivo) {
        return res.status(404).json({ error: 'Ejecutivo no encontrado' });
      }
      return res.status(200).json(ejecutivo);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
};