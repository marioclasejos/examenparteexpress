const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Configurar CORS para permitir cualquier origen
app.use(cors());

// Middleware para parsear JSON
app.use(express.json());

// Array en memoria para los productos
let productos = [
  { id: 1, nombre: 'Producto 1', precio: 10.5 },
  { id: 2, nombre: 'Producto 2', precio: 20.0 }
];
let nextId = 3;

// Endpoint GET /api/productos
app.get('/api/productos', (req, res) => {
  res.json(productos);
});

// Endpoint POST /api/productos
app.post('/api/productos', (req, res) => {
  const { nombre, precio } = req.body;
  if (!nombre || precio === undefined) {
    return res.status(400).json({ error: 'Nombre y precio son obligatorios' });
  }

  const nuevoProducto = {
    id: nextId++,
    nombre,
    precio
  };

  productos.push(nuevoProducto);
  res.status(201).json(nuevoProducto);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
