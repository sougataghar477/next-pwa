// db.js (for a modular approach)
const mysql = require('mysql2/promise'); // use the promise-based version

const pool = mysql.createPool({
  host: 'localhost',
  user: 'your_username',
  password: 'your_password',
  database: 'your_database_name',
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;
