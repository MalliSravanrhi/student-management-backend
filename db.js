// const mysql = require("mysql2");

// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",     
//   password: "", 
//   database: "student_db"
// });

// db.connect(err => {
//   if (err) throw err;
//   console.log("MySQL Connected...");
// });

// module.exports = db;



const mysql = require("mysql2");

const db = mysql.createConnection({
  host: process.env.DB_HOST,       // Cloud DB host
  user: process.env.DB_USER,       // Cloud DB user
  password: process.env.DB_PASSWORD, // Cloud DB password
  database: process.env.DB_NAME    // Cloud DB name
});

db.connect(err => {
  if (err) {
    console.error("MySQL connection error:", err.message);
    return;
  }
  console.log("MySQL Connected...");
});

module.exports = db;
