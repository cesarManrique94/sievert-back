// server.js
const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const cors = require('cors');


// Cargar las variables de entorno desde el archivo .env
dotenv.config();

// Crear la aplicación de Express
const app = express();

// Middleware para parsear JSON en las solicitudes
app.use(bodyParser.json(),
cors({origin: 'http://localhost:4200'}));

// Importar las rutas
const empresaRoutes = require('./routes/empresaRoutes');

// Usar las rutas de la API
app.use(express.json());
app.use('/v1', empresaRoutes);

// Configuración del puerto
const PORT = process.env.PORT || 5000;

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});