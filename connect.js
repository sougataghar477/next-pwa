// db_connection.js
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',      // your MySQL server host
  user: 'yourusername',   // your MySQL username
  password: 'yourpassword', // your MySQL password
  database: 'mydb'       // your database name
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to the database:', err);
    return;
  }
  console.log('Connected to MySQL database!');
});

module.exports = connection;
