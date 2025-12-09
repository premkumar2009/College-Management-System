import { useState, useEffect } from 'react'
import { 
  Users, 
  UserCheck, 
  UserX, 
  DollarSign, 
  TrendingUp, 
  Award,
  Calendar,
  BookOpen
} from 'lucide-react'
import StatCard from '../components/StatCard'
import Chart from '../components/Chart'
import { dashboardService } from '../services/api'

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const data = await dashboardService.getOverview()
      setDashboardData(data)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="spinner"></div>
        <span className="ml-2 text-gray-600">Loading dashboard...</span>
      </div>
    )
  }

  if (!dashboardData) {
    return (
      <div className="text-center text-gray-600">
        No data available
      </div>
    )
  }

  const { attendance, fees, topPerformers, totalStudents, totalFaculty, totalHODs } = dashboardData

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Management Dashboard</h1>
          <p className="text-gray-600 mt-1">Overview of college operations</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={totalStudents || 0}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Total Faculty"
          value={totalFaculty || 0}
          icon={Users}
          color="green"
        />
        <StatCard
          title="Total HODs"
          value={totalHODs || 0}
          icon={Users}
          color="purple"
        />
        <StatCard
          title="Today's Collection"
          value={`₹${fees?.todayCollection || 0}`}
          icon={DollarSign}
          color="yellow"
        />
      </div>

      {/* Attendance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Attendance Overview</h2>
            <Calendar className="h-5 w-5 text-gray-500" />
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <UserCheck className="h-8 w-8 text-green-500 mr-2" />
                <span className="text-2xl font-bold text-gray-900">
                  {attendance?.totalStudentsPresent || 0}
                </span>
              </div>
              <p className="text-sm text-gray-600">Students Present</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <UserX className="h-8 w-8 text-red-500 mr-2" />
                <span className="text-2xl font-bold text-gray-900">
                  {attendance?.totalStudentsAbsent || 0}
                </span>
              </div>
              <p className="text-sm text-gray-600">Students Absent</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <UserCheck className="h-6 w-6 text-green-500 mr-2" />
                <span className="text-xl font-semibold text-gray-900">
                  {attendance?.totalFacultyPresent || 0}
                </span>
              </div>
              <p className="text-sm text-gray-600">Faculty Present</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <UserX className="h-6 w-6 text-red-500 mr-2" />
                <span className="text-xl font-semibold text-gray-900">
                  {attendance?.totalFacultyAbsent || 0}
                </span>
              </div>
              <p className="text-sm text-gray-600">Faculty Absent</p>
            </div>
          </div>
        </div>

        {/* Fee Statistics */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Fee Statistics</h2>
            <DollarSign className="h-5 w-5 text-gray-500" />
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Today's Collection:</span>
              <span className="font-semibold text-green-600">
                ₹{fees?.todayCollection || 0}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Monthly Collection:</span>
              <span className="font-semibold text-blue-600">
                ₹{fees?.monthlyCollection || 0}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Pending Dues:</span>
              <span className="font-semibold text-red-600">
                {fees?.pendingDuesCount || 0} students
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Today's Transactions:</span>
              <span className="font-semibold text-gray-900">
                {fees?.todayTransactions || 0}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performers */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Top KPI Performers</h2>
          <Award className="h-5 w-5 text-gray-500" />
        </div>
        
        {topPerformers && topPerformers.length > 0 ? (
          <div className="space-y-3">
            {topPerformers.slice(0, 5).map((performer, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-primary-100 text-primary-700 rounded-full font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {performer.user?.firstName} {performer.user?.lastName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {performer.user?.department}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary-600">
                    {performer.totalScore?.toFixed(1)} points
                  </p>
                  <p className="text-sm text-gray-600">
                    {performer.academicYear} - Sem {performer.semester}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-8">
            <Award className="h-12 w-12 mx-auto mb-2 text-gray-300" />
            <p>No performance data available</p>
          </div>
        )}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Attendance Trends</h3>
          <Chart type="line" data={generateAttendanceChartData()} />
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fee Collection Distribution</h3>
          <Chart type="pie" data={generateFeeChartData()} />
        </div>
      </div>
    </div>
  )
}

// Helper functions for chart data
const generateAttendanceChartData = () => {
  // Mock data - in real app, this would come from API
  return {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [
      {
        label: 'Students Present',
        data: [120, 115, 125, 118, 122],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4
      },
      {
        label: 'Faculty Present',
        data: [45, 42, 48, 44, 46],
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4
      }
    ]
  }
}

const generateFeeChartData = () => {
  // Mock data - in real app, this would come from API
  return {
    labels: ['Tuition Fees', 'Exam Fees', 'Library Fees', 'Other Fees'],
    datasets: [
      {
        data: [65, 20, 10, 5],
        backgroundColor: [
          'rgb(59, 130, 246)',
          'rgb(16, 185, 129)',
          'rgb(245, 158, 11)',
          'rgb(239, 68, 68)'
        ]
      }
    ]
  }
}

export default Dashboard