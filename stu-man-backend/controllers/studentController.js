const Student = require("../models/Student");

// GET Students
const getStudents = async (req, res) => {

  try {

    const students = await Student.find();

    res.json(students);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

// POST Student
const addStudent = async (req, res) => {

  try {
    const { name, rollNo } = req.body;
    const existingStudent = await Student.findOne({ rollNo });

    if (existingStudent) {
    return res.status(400).json({
    message: "Roll Number already exists."
   });
}
    if (!name || !rollNo) {
      return res.status(400).json({
         message: "Name and Roll Number are required."
         });
    }
    const newStudent = await Student.create(req.body);

    res.json({
      message: "Student added successfully",
      student: newStudent
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

// DELETE Student
const deleteStudent = async (req, res) => {

  try {

    const rollNo = req.params.rollNo;

    await Student.findOneAndDelete({ rollNo });

    res.json({
      message: "Student deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

// PUT Student
const updateStudent = async (req, res) => {

  try {

    const rollNo = req.params.rollNo;

    const updatedStudent = req.body;

    await Student.findOneAndUpdate(
      { rollNo },
      updatedStudent
    );

    res.json({
      message: "Student updated successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

module.exports = {
  getStudents,
  addStudent,
  deleteStudent,
  updateStudent
};
