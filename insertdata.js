// insert_data.js
const connection = require('./db_connection');

const newRecord = ['John Doe', 'Highway 71']; // Data for name, address columns
const insertQuery = 'INSERT INTO customers (name, address) VALUES (?, ?)';

connection.query(insertQuery, newRecord, (err, result) => {
  if (err) {
    return console.error(err.message);
  }
  console.log(`New record inserted successfully! ID: ${result.insertId}`);
});

// Close the connection
connection.end();
// get_data.js
const connection = require('./db_connection');

const selectQuery = 'SELECT * FROM customers';

connection.query(selectQuery, (err, results) => {
  if (err) {
    return console.error(err.message);
  }
  console.log('Data from customers table:');
  console.log(results); // results is an array of objects
});

// Close the connection
connection.end();
