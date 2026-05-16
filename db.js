const mysql = require('mysql2/promise');
const env = require('dotenv').config();

const conn = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: ""
});

module.exports = conn;