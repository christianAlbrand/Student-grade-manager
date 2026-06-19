function StudentCard({ student, deleteStudent }) {
    const passed = student.grade >= 70;

    return (
        <div className="student-card">
            <h2>{student.name}</h2>

            <p>
                <strong>Course:</strong> {student.course}
            </p>

            <p>
                <strong>Grade:</strong> {student.grade}
            </p>

            <p className={`status ${passed ? "passed" : "failed"}`}>
                Status: {passed ? "Passed" : "Failed"}
            </p>

            <button
                className="delete-btn"
                onClick={() => deleteStudent(student.id)}
            >
                Delete Student
            </button>
        </div>
    );
}

export default StudentCard;