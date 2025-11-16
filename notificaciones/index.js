const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const notificacionesController = require('./src/controllers/notificacionesController');

const app = express();

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

//rutas
app.use(notificacionesController);

const PORT = 3003;
app.listen(PORT, () => {
  console.log(`notificaciones ejecutándose en el puerto ${PORT}`);
});