module.exports = (sequelize, DataTypes) => {
const EmpresaSede = require('./empresaSede')(sequelize, DataTypes);
    razon_social: {
      type: DataTypes.STRING,
      allowNull: false
    },
    razon_comercial: {
      type: DataTypes.STRING,
      allowNull: false
    },
    ruc: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false
    },
    r_legal: {
      type: DataTypes.STRING,
      allowNull: false
    },
    trabajadores: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  });

  Empresa.associate = models => {
    // Relacionando la empresa con la sede
    Empresa.hasMany(models.EmpresaSede, {
      foreignKey: 'empresa_id',
      as: 'sedes'
    });
  };

  return Empresa;
};