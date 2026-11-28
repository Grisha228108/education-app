const mysql = require('mysql')

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'education_app_v5',
});

connection.connect()
module.exports = connection