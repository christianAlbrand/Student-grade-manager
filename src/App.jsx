import { useState } from "react";
import "./App.css";
import StudentCard from "./components/StudentCard";
import StudentForm from "./components/StudentForm";

function App() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("React");
  const [grade, setGrade] = useState("");

  const [students, setStudents] = useState([]);
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  const addStudent = (e) => {
    e.preventDefault();

    if (name.trim() === "") {
      setError("Student name is required.");
      return;
    }

    const gradeNumber = Number(grade);

    if (grade === "" || gradeNumber < 0 || gradeNumber > 100) {
      setError("Grade must be between 0 and 100.");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      course,
      grade: gradeNumber,
    };

    setStudents([...students, newStudent]);

    setName("");
    setCourse("React");
    setGrade("");
    setError("");
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const filteredStudents = students.filter((student) => {
    if (filter === "Passed") return student.grade >= 70;
    if (filter === "Failed") return student.grade < 70;
    return true;
  });

  const average =
    students.length === 0
      ? 0
      : (
        students.reduce((sum, student) => sum + student.grade, 0) /
        students.length
      ).toFixed(1);

  return (
    <div className="container">
      <h1>Student Grade Manager</h1>

      <StudentForm
        name={name}
        setName={setName}
        course={course}
        setCourse={setCourse}
        grade={grade}
        setGrade={setGrade}
        addStudent={addStudent}
        error={error}
      />

      <div className="info">
        <p>Total students: {students.length}</p>
        <p>Class average: {average}</p>
      </div>

      <div className="filter">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Passed</option>
          <option>Failed</option>
        </select>
      </div>

      {filteredStudents.length === 0 ? (
        <div className="empty-message">
          No students registered yet.
        </div>
      ) : (
        <div className="students-container">
          {filteredStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              deleteStudent={deleteStudent}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;