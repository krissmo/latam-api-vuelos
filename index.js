const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Datos simulados de vuelos
const vuelos = [
  {
    id: 1,
    aerolinea: "LATAM",
    vuelo: "LA123",
    origen: "Quito",
    destino: "Guayaquil",
    disponible: true
  },
  {
    id: 2,
    aerolinea: "LATAM",
    vuelo: "LA456",
    origen: "Quito",
    destino: "Lima",
    disponible: false
  },
  {
    id: 3,
    aerolinea: "AVIANCA",
    vuelo: "AV789",
    origen: "Bogotá",
    destino: "Quito",
    disponible: true
  }
];

// Ruta raíz
app.get('/', (req, res) => {
  res.send('API de Vuelos Latam funcionando');
});

// Obtener todos los vuelos
app.get('/api/vuelos', (req, res) => {
  res.json(vuelos);
});

// Obtener vuelos por aerolínea
app.get('/api/vuelos/aerolinea/:nombre', (req, res) => {
  const aerolinea = req.params.nombre.toUpperCase();
  const resultado = vuelos.filter(v => v.aerolinea === aerolinea);

  if (resultado.length === 0) {
    return res.status(404).json({
      mensaje: "No hay vuelos para esa aerolínea"
    });
  }

  res.json(resultado);
});

// Levantar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
