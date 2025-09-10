import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  host: "localhost",
  user: "root", // change if needed
  password: "root123", // replace with your MySQL password
  database: "gatx_nextjs",
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
