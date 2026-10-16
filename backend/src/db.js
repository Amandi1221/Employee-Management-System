require('dotenv').config();
const mysql = require('mysql2/promise');

const { DB_HOST = 'localhost', DB_PORT = 3306, DB_USER = 'root', DB_PASSWORD = '', DB_NAME = 'employee_management' } = process.env;

let pool;

// Creates the database and table if they do not exist, then opens a pool.
async function initDb() {
  const bootstrap = await mysql.createConnection({
    host: DB_HOST, port: DB_PORT, user: DB_USER, password: DB_PASSWORD,
  });
  await bootstrap.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
  await bootstrap.end();

  pool = mysql.createPool({
    host: DB_HOST, port: DB_PORT, user: DB_USER, password: DB_PASSWORD,
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    dateStrings: true, // return DATE columns as 'YYYY-MM-DD' strings
  });

  await pool.query(`
    CREATE TABLE IF NOT EXISTS employees (
      id           INT AUTO_INCREMENT PRIMARY KEY,
      name         VARCHAR(100) NOT NULL,
      email        VARCHAR(150) NOT NULL UNIQUE,
      phone        VARCHAR(20)  NOT NULL,
      department   VARCHAR(50)  NOT NULL,
      position     VARCHAR(100) NOT NULL,
      joining_date DATE         NOT NULL,
      created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);
}

const getPool = () => pool;

module.exports = { initDb, getPool };
