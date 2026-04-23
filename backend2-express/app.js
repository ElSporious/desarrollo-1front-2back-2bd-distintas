const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise'); // Usamos promesas para usar async/await

const app = express();
const port = 3000;

// Middlewares obligatorios
app.use(cors()); // Permite peticiones desde Vue
app.use(express.json()); // Permite leer JSON en el body de las peticiones

// Configuración de MySQL
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'password123',
  database: 'db_usuarios',
  port: 3306
};

let pool;

// Función para inicializar la BD
async function initDB() {
  try {
    pool = mysql.createPool(dbConfig);
    // Se crea la tabla automáticamente si está vacía
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS usuarios (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE
      )
    `;
    await pool.query(createTableQuery);
    console.log('Base de datos MySQL conectada y tabla de usuarios lista');
  } catch (error) {
    console.error('Error conectando a MySQL:', error.message);
  }
}

// --- RUTAS DE LA API ---

// 1. Obtener todos los usuarios
app.get('/api/usuarios', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM usuarios');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Crear un nuevo usuario
app.post('/api/usuarios', async (req, res) => {
  try {
    const { nombre, email } = req.body;
    const [result] = await pool.query(
      'INSERT INTO usuarios (nombre, email) VALUES (?, ?)', 
      [nombre, email]
    );
    res.status(201).json({ id: result.insertId, nombre, email });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Arrancar el servidor
app.listen(port, async () => {
  await initDB();
  console.log(`Servidor Express funcionando en http://localhost:${port}`);
});