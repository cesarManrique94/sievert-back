const { Sequelize, DataTypes } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    logging: false,
  }
);

// Importar y registrar modelos
const Empresa = require('./empresa')(sequelize, DataTypes);

// Ejecutar asociaciones si existen
const models = { Empresa };

Object.values(models).forEach(model => {
  if (model.associate) {
    model.associate(models);
  }
});

// Verificar conexión
sequelize.authenticate()
  .then(() => console.log('Conexión a PostgreSQL establecida.'))
  .catch(err => console.error('Error al conectar a PostgreSQL:', err));

module.exports = { ...models, sequelize };