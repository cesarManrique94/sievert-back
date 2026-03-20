const { Contacto } = require('../models/contacto');

module.exports = {
  // Crear un nuevo contacto
  async create(req, res) {
    try {
      const contacto = await Contacto.create(req.body);
      return res.status(201).json(contacto);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  // Obtener todos los contactos de una empresa
  async getAll(req, res) {
    const { empresa_id } = req.params;
    try {
      const contactos = await Contacto.findAll({ where: { empresa_id } });
      return res.status(200).json(contactos);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  // Obtener un contacto por su ID
  async getById(req, res) {
    const { id } = req.params;
    try {
      const contacto = await Contacto.findOne({ where: { id } });
      if (!contacto) {
        return res.status(404).json({ error: 'Contacto no encontrado' });
      }
      return res.status(200).json(contacto);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
};