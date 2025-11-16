const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const usuariosController = require('./src/controllers/usuariosController');

const app = express();

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

//rutas
app.use(usuariosController);

//puerto
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`usuarios ejecutándose en el puerto ${PORT}`);
});