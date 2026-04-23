const mysql = require('mysql2');

// Crear la conexión a la base de datos
const conexion = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password123',
  database: 'db_usuarios'
});

conexion.connect((err) => {
  if (err) {
    console.error('Error conectando a MySQL:', err);
    return;
  }
  console.log('¡Express conectado a MySQL exitosamente!');
});

module.exports = conexion;