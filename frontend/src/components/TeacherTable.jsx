// Sab teachers ka overview table
function TeacherTable({ data, onSelect }) {
  return (
    <table className="teacher-table">
      <thead>
        <tr>
          <th>Teacher</th>
          <th>Lesson Plans</th>
          <th>Quizzes</th>
          <th>Question Papers</th>
          <th>Total</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {data.map(teacher => (
          <tr key={teacher.teacher_id}>
            <td><strong>{teacher.teacher_name}</strong></td>
            <td>{teacher.lessons}</td>
            <td>{teacher.quizzes}</td>
            <td>{teacher.questionPapers}</td>
            <td><strong>{teacher.total}</strong></td>
            <td>
              <button
                className="view-btn"
                onClick={() => onSelect(teacher.teacher_id)}
              >
                View Details
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default TeacherTable