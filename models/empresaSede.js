module.exports = (sequelize, DataTypes) => {
  const EmpresaSede = sequelize.define('EmpresaSede', {
    nombre_sede: {
      type: DataTypes.STRING,
      allowNull: false
    },
    direccion: {
      type: DataTypes.STRING,
      allowNull: false
    },
    departamento: {
      type: DataTypes.STRING,
      allowNull: false
    },
    provincia: {
      type: DataTypes.STRING,
      allowNull: false
    },
    distrito: {
      type: DataTypes.STRING,
      allowNull: false
    },
    telefono: {
      type: DataTypes.STRING,
      allowNull: true
    },
    correo: {
      type: DataTypes.STRING,
      allowNull: true
    }
  });

  EmpresaSede.associate = models => {
    // Relacionando la sede con la empresa
    EmpresaSede.belongsTo(models.Empresa, {
      foreignKey: 'empresa_id',
      as: 'empresa'
    });
  };

  return EmpresaSede;
};