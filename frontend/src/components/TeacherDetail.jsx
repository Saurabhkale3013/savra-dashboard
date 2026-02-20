// Ek teacher ki detailed view
function TeacherDetail({ data, onClose }) {
  return (
    <div className="teacher-detail">
      {/* Back button */}
      <button className="back-btn" onClick={onClose}>← Back to All Teachers</button>

      <h3>{data.teacher_name}</h3>
      <p className="detail-meta">
        Subjects: {data.subjects.join(', ')} &nbsp;|&nbsp;
        Grades: {data.grades.map(g => `Grade ${g}`).join(', ')}
      </p>

      {/* Stats */}
      <div className="detail-stats">
        <div className="detail-stat">
          <span>📚 Lesson Plans</span>
          <strong>{data.lessons}</strong>
        </div>
        <div className="detail-stat">
          <span>📝 Quizzes</span>
          <strong>{data.quizzes}</strong>
        </div>
        <div className="detail-stat">
          <span>📄 Question Papers</span>
          <strong>{data.questionPapers}</strong>
        </div>
        <div className="detail-stat">
          <span>🔢 Total</span>
          <strong>{data.total}</strong>
        </div>
      </div>

      {/* Recent Activity */}
      <h4>Recent Activity</h4>
      <table className="teacher-table">
        <thead>
          <tr>
            <th>Activity Type</th>
            <th>Subject</th>
            <th>Grade</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {data.recent.map((activity, index) => (
            <tr key={index}>
              <td>{activity.activity_type}</td>
              <td>{activity.subject}</td>
              <td>Grade {activity.grade}</td>
              <td>{new Date(activity.created_at).toLocaleDateString('en-IN')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TeacherDetail