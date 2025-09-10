const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "PavBhaji_31@",
  database: "mern_intern",
});

module.exports = pool;
