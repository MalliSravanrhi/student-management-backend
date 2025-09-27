const db = require("../db");


exports.getAllStudents = (callback) => {
  db.query("SELECT * FROM students", callback);
};


exports.addStudent = (student, callback) => {
  student.age = parseInt(student.age, 10); 
  db.query("INSERT INTO students SET ?", student, callback);
};



exports.updateStudent = (student, callback) => {
  student.age = parseInt(student.age, 10); 
  db.query("INSERT INTO students SET ?", student, callback);
};



exports.deleteStudent = (id, callback) => {
  db.query("DELETE FROM students WHERE id = ?", [id], callback);
};
