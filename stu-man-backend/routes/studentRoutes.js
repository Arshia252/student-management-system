const express = require("express");

const router = express.Router();

const {
  getStudents,
  addStudent,
  deleteStudent,
  updateStudent
} = require("../controllers/studentController");

router.get("/students", getStudents);

router.post("/students", addStudent);

router.put("/students/:rollNo", updateStudent);

router.delete("/students/:rollNo", deleteStudent);

module.exports = router;