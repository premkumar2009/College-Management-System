import { useState, useEffect } from 'react'
import { Award, BookOpen, TrendingUp, Calendar, Clock } from 'lucide-react'
import { dashboardService, kpiService } from '../services/api'
import StatCard from '../components/StatCard'
import Chart from '../components/Chart'

const FacultyDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null)
  const [kpis, setKpis] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [dashboard, kpiData] = await Promise.all([
        dashboardService.getMyKPI(),
        kpiService.getMyKPIs()
      ])
      setDashboardData(dashboard)
      setKpis(kpiData)
    } catch (error) {
      console.error('Error fetching faculty dashboard data:', error)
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

  const latestKPI = kpis.length > 0 ? kpis[0] : null
  const totalScore = kpis.length > 0 
    ? (kpis.reduce((sum, k) => sum + (k.totalScore || 0), 0) / kpis.length).toFixed(1)
    : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Faculty Dashboard</h1>
          <p className="text-gray-600 mt-1">Your performance overview and resources</p>
        </div>
        <div className="flex items-center space-x-2">
          <Calendar className="h-5 w-5 text-gray-500" />
          <span className="text-sm text-gray-600">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total KPIs Submitted"
          value={kpis.length}
          icon={Award}
          color="blue"
        />
        <StatCard
          title="Average Score"
          value={totalScore}
          icon={TrendingUp}
          color="green"
        />
        <StatCard
          title="Pending Reviews"
          value={kpis.filter(k => k.status === 'PENDING').length}
          icon={Clock}
          color="yellow"
        />
        <StatCard
          title="Approved KPIs"
          value={kpis.filter(k => k.status === 'APPROVED').length}
          icon={Award}
          color="green"
        />
      </div>

      {/* Latest KPI Performance */}
      {latestKPI && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Latest KPI Performance</h2>
            <Award className="h-5 w-5 text-gray-500" />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{latestKPI.teachingHours}</p>
              <p className="text-xs text-gray-600">Teaching Hours</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{latestKPI.researchPublications}</p>
              <p className="text-xs text-gray-600">Publications</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">{latestKPI.mentoringActivities}</p>
              <p className="text-xs text-gray-600">Mentoring</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-600">{latestKPI.adminDuties}</p>
              <p className="text-xs text-gray-600">Admin Duties</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-indigo-600">{latestKPI.labWorkHours}</p>
              <p className="text-xs text-gray-600">Lab Hours</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-pink-600">{latestKPI.fdpWorkshops}</p>
              <p className="text-xs text-gray-600">FDP/Workshops</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">
                Academic Year: <span className="font-semibold">{latestKPI.academicYear}</span>
              </p>
              <p className="text-sm text-gray-600">
                Semester: <span className="font-semibold">{latestKPI.semester}</span>
              </p>
              <p className="text-sm text-gray-600">
                Status: <span className="font-semibold text-primary-600">{latestKPI.status}</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-primary-600">
                {latestKPI.totalScore?.toFixed(1)} points
              </p>
              <p className="text-sm text-gray-600">Total Score</p>
            </div>
          </div>
        </div>
      )}

      {/* Performance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Trend</h3>
          <Chart
            type="line"
            data={{
              labels: ['Sem 1 2023', 'Sem 2 2023', 'Sem 1 2024', 'Sem 2 2024'],
              datasets: [
                {
                  label: 'KPI Score',
                  data: [75, 82, 88, 95],
                  borderColor: 'rgb(59, 130, 246)',
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  tension: 0.4
                }
              ]
            }}
          />
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Resource Access</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <BookOpen className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-gray-900">Training Materials</span>
              </div>
              <span className="text-sm text-blue-600 font-semibold">45 accessed</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Award className="h-5 w-5 text-green-600" />
                <span className="font-medium text-gray-900">KPI Submissions</span>
              </div>
              <span className="text-sm text-green-600 font-semibold">{kpis.length} submitted</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-5 w-5 text-purple-600" />
                <span className="font-medium text-gray-900">Performance Rank</span>
              </div>
              <span className="text-sm text-purple-600 font-semibold">Top 15%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all cursor-pointer">
            <div className="flex items-center space-x-3">
              <Award className="h-8 w-8 text-primary-600" />
              <div>
                <h4 className="font-semibold text-gray-900">Submit KPI</h4>
                <p className="text-sm text-gray-600">Add new performance metrics</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer">
            <div className="flex items-center space-x-3">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <div>
                <h4 className="font-semibold text-gray-900">View Materials</h4>
                <p className="text-sm text-gray-600">Access training resources</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-all cursor-pointer">
            <div className="flex items-center space-x-3">
              <TrendingUp className="h-8 w-8 text-green-600" />
              <div>
                <h4 className="font-semibold text-gray-900">View Progress</h4>
                <p className="text-sm text-gray-600">Track your performance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="p-2 bg-green-100 rounded-full">
              <Award className="h-4 w-4 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                KPI submitted for {latestKPI?.academicYear} - Sem {latestKPI?.semester}
              </p>
              <p className="text-xs text-gray-600">
                Score: {latestKPI?.totalScore?.toFixed(1)} points
              </p>
            </div>
            <span className="text-xs text-gray-500">
              {new Date(latestKPI?.submittedAt).toLocaleDateString()}
            </span>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="p-2 bg-blue-100 rounded-full">
              <BookOpen className="h-4 w-4 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                Accessed training materials
              </p>
              <p className="text-xs text-gray-600">
                Downloaded 3 new resources
              </p>
            </div>
            <span className="text-xs text-gray-500">
              {new Date().toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FacultyDashboard