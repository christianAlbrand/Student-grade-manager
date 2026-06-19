function StudentForm({
    name,
    setName,
    course,
    setCourse,
    grade,
    setGrade,
    addStudent,
    error,
}) {
    return (
        <form onSubmit={addStudent}>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Student Name"
            />

            <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
            >
                <option>React</option>
                <option>JavaScript</option>
                <option>HTML/CSS</option>
            </select>

            <input
                type="number"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                placeholder="Grade"
            />

            <button className="add-btn" type="submit">
                Add Student
            </button>

            {error && <p className="error">{error}</p>}
        </form>
    );
}

export default StudentForm;