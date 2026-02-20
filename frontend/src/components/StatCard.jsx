// Simple stat card component
function StatCard({ title, count, icon, color }) {
  return (
    <div className="stat-card" style={{ borderTop: `4px solid ${color}` }}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <p className="stat-title">{title}</p>
        <h2 className="stat-count" style={{ color }}>{count}</h2>
      </div>
    </div>
  )
}

export default StatCard