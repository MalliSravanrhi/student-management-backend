const express = require("express");
const router = express.Router();
const Student = require("../models/studentModel");


router.get("/", (req, res) => {
  Student.getAllStudents((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});


router.post("/", (req, res) => {
  const newStudent = req.body;
  Student.addStudent(newStudent, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, ...newStudent });
  });
});


router.put("/:id", (req, res) => {
  const studentId = req.params.id;
  const updatedData = req.body;
  Student.updateStudent(studentId, updatedData, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: studentId, ...updatedData });
  });
});


router.delete("/:id", (req, res) => {
  const studentId = req.params.id;
  Student.deleteStudent(studentId, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Student deleted" });
  });
});

module.exports = router;
