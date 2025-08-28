require('dotenv').config();

const express = require('express');
const pool = require('./db');
const app = express();
app.use(express.json());

const port = process.env.port || 3001;

const handleError = (res, error) => {
console.error('Error en la base de datos:', error);
res.status(500).json({ error: 'Error interno en el servicio'});
};

//GET Listar
app.get('/mascotas', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM mascotas');
    res.status(200).json(rows);
  } catch (error) {
    handleError(res, error);
  }
});

//GET Buscador
app.get('/mascotas/:id', async (req, res) => {
  const {id} = req.params;
  try {
    const [result] = await pool.query('SELECT * FROM mascotas WHERE id = ?', [id]);
    res.status(200).json(result);
    if (result.length === '[]') {
      return res.status(404).json({ error: 'Mascota no encontrada' });
    }
  } catch (error) {
    handleError(res, error);
  }
});

// POST (Registrar)
app.post('/mascotas', async (req, res) => {
  const { nombre, tipo, raza, color, peso, genero} = req.body;

  if (!nombre || !tipo || !raza || !color || !peso || !genero) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios'});
    }

  try {
  const [result] = await pool.query('INSERT INTO mascotas (nombre, tipo, raza, color, peso, genero) VALUES (?, ?, ?, ?, ?, ?)', [nombre, tipo, raza, color, peso, genero]);
  const nuevoRegistro = {id: result.insertId};
  res.status(201).json(nuevoRegistro);
  } catch (error) {
    handleError(res, error);
  }
});

//PUT
app.put('/mascotas/:id', async (req, res) => {
  const {id} = req.params;
  const {nombre, tipo, raza, color, peso, genero } = req.body;

  if (!nombre || !tipo || !raza || !color || !peso || !genero) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  try {
    const [result] = await pool.query('UPDATE mascotas SET nombre = ?, tipo = ?, raza = ?, color = ?, peso = ?, genero = ? WHERE id = ?', [nombre, tipo, raza, color, peso, genero, id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Mascota no encontrada' });
    }
    res.status(200).json({ message: 'Mascota actualizada correctamente' });
  } catch (error) {
    handleError(res, error);
  }
});



app.delete('/mascotas/:id', async (req, res) => {
  const {id} = req.params;
  
  try {
    const [result] = await pool.query('DELETE FROM mascotas WHERE id = ?', [id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Mascota no encontrada' });
    }
    res.status(200).json({ message: 'Mascota eliminada correctamente' });
  } catch (error) {
    handleError(res, error);
  }  
});


app.listen(port, () => {
  console.log(`Servidor iniciado en http://localhost:${port}`);
});