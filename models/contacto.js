module.exports = (sequelize, DataTypes) => {
  const Contacto = sequelize.define('Contacto', {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    apellido: {
      type: DataTypes.STRING,
      allowNull: false
    },
    telefono_principal: {
      type: DataTypes.STRING,
      allowNull: false
    },
    telefono_secundario: {
      type: DataTypes.STRING,
      allowNull: true
    },
    correo_personal: {
      type: DataTypes.STRING,
      allowNull: true
    },
    correo_corporativo: {
      type: DataTypes.STRING,
      allowNull: true
    },
    cargo: {
      type: DataTypes.STRING,
      allowNull: false
    },
    ruc: {
      type: DataTypes.STRING,
      allowNull: true
    },
    dni: {
      type: DataTypes.STRING,
      allowNull: true
    }
  });

  Contacto.associate = models => {
    // Relacionando el contacto con la empresa
    Contacto.belongsTo(models.Empresa, {
      foreignKey: 'empresa_id',
      as: 'empresa'
    });
  };

  return Contacto;
};