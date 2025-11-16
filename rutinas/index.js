const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const rutinasController = require('./src/controllers/rutinasController');

const app = express();

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

app.use(rutinasController);

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`rutinas ejecutándose en el puerto ${PORT}`);
});