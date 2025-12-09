import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Attendance from './pages/Attendance'
import Fees from './pages/Fees'
import KPI from './pages/KPI'
import Materials from './pages/Materials'
import FacultyDashboard from './pages/FacultyDashboard'
import StudentDashboard from './pages/StudentDashboard'
import AdminPanel from './pages/AdminPanel'
import Layout from './components/Layout'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (token && userData) {
      setUser(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  const handleLogin = (userData, token) => {
    setUser(userData)
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  const getDashboardComponent = () => {
    switch (user.role) {
      case 'ADMIN':
      case 'DIRECTOR':
      case 'PRINCIPAL':
      case 'VP':
        return <Dashboard />
      case 'HOD':
        return <Dashboard />
      case 'FACULTY':
        return <FacultyDashboard />
      case 'STUDENT':
        return <StudentDashboard />
      default:
        return <Dashboard />
    }
  }

  return (
    <Layout user={user} onLogout={handleLogout}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={getDashboardComponent()} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/fees" element={<Fees />} />
        <Route path="/kpi" element={<KPI />} />
        <Route path="/materials" element={<Materials />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </Layout>
  )
}

export default App