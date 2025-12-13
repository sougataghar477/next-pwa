// insertData.js

const pool = require('./db'); // Adjust path as necessary

async function insertNewRecord(name, address) {
  try {
    const sql = "INSERT INTO customers (name, address) VALUES (?, ?)"; // Use '?' as placeholder for MySQL
    const values = [name, address];
let sql = "SELECT * FROM customers";

  connection.query(sql, function (err, result, fields) {
    if (err) throw err;
    // 'result' is an array of RowDataPacket objects containing the data
    console.log(result);
  });
    // Execute the query using the pool
    const [result] = await pool.execute(sql, values);

    console.log(`Inserted ${result.affectedRows} row(s)`);
    console.log(`New record ID: ${result.insertId}`); // Get the ID of the new record
  } catch (err) {
    console.error('Error inserting data:', err);
  } finally {
    // In a pool, the connection is automatically released after the query
    // but if using a single connection, you would use con.end() here
  }
}

// Example usage:
insertNewRecord('John Doe', '123 Main St');
