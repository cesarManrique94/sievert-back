module.exports = (sequelize, DataTypes) => {
  const Ejecutivo = sequelize.define('Ejecutivo', {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    apellido: {
      type: DataTypes.STRING,
      allowNull: false
    },
    telefono: {
      type: DataTypes.STRING,
      allowNull: false
    },
    correo: {
      type: DataTypes.STRING,
      allowNull: true
    },
    cargo: {
      type: DataTypes.STRING,
      allowNull: false
    }
  });

  Ejecutivo.associate = models => {
    // Relacionando el ejecutivo con la empresa
    Ejecutivo.belongsTo(models.Empresa, {
      foreignKey: 'empresa_id',
      as: 'empresa'
    });
  };

  return Ejecutivo;
};