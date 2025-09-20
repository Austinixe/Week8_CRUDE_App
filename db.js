const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // change this if your MySQL username is different
  password: 'MYSW@25@4eva',       // put your actual MySQL password here
  database: 'ecommerceDB'
});

connection.connect((err) => {
  if (err) {
    console.error('Database connection failed: ' + err.stack);
    return;
  }
  console.log('Connected to MySQL database.');
});

module.exports = connection;
