// server.js
const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');

// Cargar las variables de entorno desde el archivo .env
dotenv.config();

// Crear la aplicación de Express
const app = express();

// Middleware para parsear JSON en las solicitudes
app.use(bodyParser.json());

// Importar las rutas
const empresaRoutes = require('./routes/empresaRoutes');

// Usar las rutas de la API
app.use('/api', empresaRoutes);

// Configuración del puerto
const PORT = process.env.PORT || 5000;

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});