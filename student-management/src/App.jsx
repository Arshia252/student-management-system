import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editRollNo, setEditRollNo] = useState("");

  // Fetch students
  const fetchStudents = () => {
    axios
      .get("http://localhost:5000/students")
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add Student
  const handleSubmit = () => {
    if (name === "" || rollNo === "") {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      name,
      rollNo,
    };

    axios
      .post("http://localhost:5000/students", newStudent)
      .then(() => {
        fetchStudents();
        setName("");
        setRollNo("");
      })
      .catch((error) => {
        alert(error.response.data.message);
      });
  };

  // Delete Student
  const deleteStudent = (rollNo) => {
    axios
      .delete(`http://localhost:5000/students/${rollNo}`)
      .then(() => {
        fetchStudents();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Edit Student
  const editStudent = (student) => {
    setName(student.name);
    setRollNo(student.rollNo);
    setEditRollNo(student.rollNo);
    setIsEditing(true);
  };

  // Update Student
  const updateStudent = () => {
    if (name === "" || rollNo === "") {
      alert("Please fill all fields");
      return;
    }

    const updatedStudent = {
      name,
      rollNo,
    };

    axios
      .put(
        `http://localhost:5000/students/${editRollNo}`,
        updatedStudent
      )
      .then(() => {
        fetchStudents();
        setName("");
        setRollNo("");
        setIsEditing(false);
        setEditRollNo("");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Sort Students
  const sortStudents = () => {
    const sortedStudents = [...students].sort((a, b) =>
      a.name.localeCompare(b.name)
    );

    setStudents(sortedStudents);
  };

  // Filtered Students
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.rollNo.includes(search)
  );

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Enter Roll Number"
        value={rollNo}
        onChange={(e) => setRollNo(e.target.value)}
      />

      <br />
      <br />

      {isEditing ? (
        <button onClick={updateStudent}>Update Student</button>
      ) : (
        <button onClick={handleSubmit}>Add Student</button>
      )}

      <button onClick={sortStudents}>Sort by Name</button>

      <hr />

      <input
        type="text"
        placeholder="Search by Name or Roll Number"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      <h3>Total Students: {filteredStudents.length}</h3>

      <h2>Student List</h2>

      {filteredStudents.length === 0 ? (
        <p>No Students Found</p>
      ) : (
        filteredStudents.map((student, index) => (
          <div key={index} className="student-card">
            <h3>{student.name}</h3>

            <p>Roll No: {student.rollNo}</p>

            <button
              onClick={() => editStudent(student)}
              style={{ marginRight: "10px" }}
            >
              Edit
            </button>

            <button
              onClick={() => {
                if (
                  window.confirm(
                    "Are you sure you want to delete this student?"
                  )
                ) {
                  deleteStudent(student.rollNo);
                }
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;