import StudentCard from "./StudentCard";

function StudentList({ students, deleteStudent }) {
    if (students.length === 0) {
        return (
            <div className="empty-message">
                No students registered yet.
            </div>
        );
    }

    return (
        <div className="students-container">
            {students.map((student) => (
                <StudentCard
                    key={student.id}
                    student={student}
                    deleteStudent={deleteStudent}
                />
            ))}
        </div>
    );
}

export default StudentList;