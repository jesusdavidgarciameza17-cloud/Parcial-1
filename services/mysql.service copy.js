const mysql = require('mysql2/promise');


const dbTalento = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'DB_talento'
});


const dbEmpleos = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'DB_empleos'
});

module.exports = {
  dbTalento,
  dbEmpleos
};