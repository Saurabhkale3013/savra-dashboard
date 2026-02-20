// Main App — Principal ka dashboard
import { useState, useEffect } from 'react'
import axios from 'axios'
import StatCard from './components/StatCard'
import WeeklyChart from './components/WeeklyChart'
import TeacherTable from './components/TeacherTable'
import TeacherDetail from './components/TeacherDetail'
import './index.css'

// Backend ka URL — development mein localhost, production mein apna Render URL daal dena
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function App() {
  const [teachersData, setTeachersData] = useState([])  // Sab teachers ka data
  const [weeklyData, setWeeklyData] = useState([])       // Weekly chart data
  const [selectedTeacher, setSelectedTeacher] = useState(null) // Selected teacher ID
  const [teacherDetail, setTeacherDetail] = useState(null)     // Selected teacher detail
  const [loading, setLoading] = useState(true)

  // Page load hote hi data fetch karo
  useEffect(() => {
    fetchAllData()
  }, [])

  // Jab teacher select ho tab detail fetch karo
  useEffect(() => {
    if (selectedTeacher) {
      fetchTeacherDetail(selectedTeacher)
    } else {
      setTeacherDetail(null)
    }
  }, [selectedTeacher])

  async function fetchAllData() {
    try {
      setLoading(true)
      // Dono APIs ek saath call karo (faster)
      const [statsRes, weeklyRes] = await Promise.all([
        axios.get(`${API_URL}/teachers/stats`),
        axios.get(`${API_URL}/teachers/weekly`)
      ])
      setTeachersData(statsRes.data)
      setWeeklyData(weeklyRes.data)
    } catch (err) {
      console.error('Error fetching data:', err)
    } finally {
      setLoading(false)
    }
  }

  async function fetchTeacherDetail(teacherId) {
    try {
      const res = await axios.get(`${API_URL}/teachers/${teacherId}`)
      setTeacherDetail(res.data)
    } catch (err) {
      console.error('Error fetching teacher detail:', err)
    }
  }

  // Overall totals calculate karo (sab teachers ka sum)
  const totalLessons = teachersData.reduce((sum, t) => sum + t.lessons, 0)
  const totalQuizzes = teachersData.reduce((sum, t) => sum + t.quizzes, 0)
  const totalQP = teachersData.reduce((sum, t) => sum + t.questionPapers, 0)

  if (loading) return <div className="loading">Loading Dashboard...</div>

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <h1 className="logo">SAVRA</h1>
          <span className="subtitle">Admin Dashboard</span>
        </div>
        <div className="header-right">
          <span>👤 Principal View</span>
        </div>
      </header>

      <main className="main">
        <h2 className="page-title">Teacher Insights</h2>

        {/* Overall Stats Cards */}
        <div className="stats-grid">
          <StatCard title="Total Lesson Plans" count={totalLessons} icon="📚" color="#6366f1" />
          <StatCard title="Total Quizzes" count={totalQuizzes} icon="📝" color="#10b981" />
          <StatCard title="Total Question Papers" count={totalQP} icon="📄" color="#f59e0b" />
          <StatCard title="Active Teachers" count={teachersData.length} icon="👩‍🏫" color="#ef4444" />
        </div>

        {/* Weekly Chart */}
        <div className="card">
          <h3>Weekly Activity Trends</h3>
          <WeeklyChart data={weeklyData} />
        </div>

        {/* Teacher Filter Dropdown */}
        <div className="card">
          <div className="filter-row">
            <h3>Per Teacher Analysis</h3>
            <select
              className="teacher-select"
              value={selectedTeacher || ''}
              onChange={(e) => setSelectedTeacher(e.target.value || null)}
            >
              <option value="">-- Select a Teacher --</option>
              {teachersData.map(t => (
                <option key={t.teacher_id} value={t.teacher_id}>
                  {t.teacher_name}
                </option>
              ))}
            </select>
          </div>

          {/* Agar teacher selected hai toh detail show karo, warna table */}
          {teacherDetail ? (
            <TeacherDetail data={teacherDetail} onClose={() => setSelectedTeacher(null)} />
          ) : (
            <TeacherTable data={teachersData} onSelect={setSelectedTeacher} />
          )}
        </div>
      </main>
    </div>
  )
}

export default App