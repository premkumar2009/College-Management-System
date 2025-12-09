import { useState, useEffect } from 'react'
import { User, DollarSign, Calendar, TrendingUp, BookOpen, Clock } from 'lucide-react'
import { dashboardService } from '../services/api'
import StatCard from '../components/StatCard'

const StudentDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const data = await dashboardService.getMyAttendance()
      setDashboardData(data)
    } catch (error) {
      console.error('Error fetching student dashboard data:', error)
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

  const attendanceData = dashboardData?.myAttendance || []
  const totalDays = attendanceData.length
  const presentDays = attendanceData.filter(a => a.status === 'PRESENT').length
  const attendancePercentage = totalDays > 0 ? (presentDays / totalDays * 100).toFixed(1) : 0

  const feesData = dashboardData?.myFees || []
  const totalFees = feesData.reduce((sum, fee) => sum + (fee.amount || 0), 0)
  const paidFees = feesData.reduce((sum, fee) => sum + (fee.paidAmount || 0), 0)
  const pendingFees = totalFees - paidFees

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
          <p className="text-gray-600 mt-1">Your academic progress and status</p>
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
          title="Attendance Rate"
          value={`${attendancePercentage}%`}
          icon={User}
          color="blue"
        />
        <StatCard
          title="Present Days"
          value={presentDays}
          icon={Calendar}
          color="green"
        />
        <StatCard
          title="Total Fees"
          value={`₹${totalFees}`}
          icon={DollarSign}
          color="yellow"
        />
        <StatCard
          title="Pending Fees"
          value={`₹${pendingFees}`}
          icon={Clock}
          color="red"
        />
      </div>

      {/* Attendance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Attendance Overview</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-gray-900">Total Working Days</span>
              </div>
              <span className="text-lg font-bold text-blue-600">{totalDays}</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <User className="h-5 w-5 text-green-600" />
                <span className="font-medium text-gray-900">Days Present</span>
              </div>
              <span className="text-lg font-bold text-green-600">{presentDays}</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-red-600" />
                <span className="font-medium text-gray-900">Days Absent</span>
              </div>
              <span className="text-lg font-bold text-red-600">{totalDays - presentDays}</span>
            </div>
          </div>

          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Attendance Progress</span>
              <span className="text-sm font-bold text-gray-900">{attendancePercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${attendancePercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fee Status</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <DollarSign className="h-5 w-5 text-yellow-600" />
                <span className="font-medium text-gray-900">Total Fees</span>
              </div>
              <span className="text-lg font-bold text-yellow-600">₹{totalFees}</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <span className="font-medium text-gray-900">Paid Fees</span>
              </div>
              <span className="text-lg font-bold text-green-600">₹{paidFees}</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-red-600" />
                <span className="font-medium text-gray-900">Pending Fees</span>
              </div>
              <span className="text-lg font-bold text-red-600">₹{pendingFees}</span>
            </div>
          </div>

          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Payment Progress</span>
              <span className="text-sm font-bold text-gray-900">
                {totalFees > 0 ? ((paidFees / totalFees) * 100).toFixed(1) : 0}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${totalFees > 0 ? (paidFees / totalFees) * 100 : 0}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Attendance</h3>
          
          {attendanceData.length > 0 ? (
            <div className="space-y-2">
              {attendanceData.slice(0, 5).map((record, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      record.status === 'PRESENT' ? 'bg-green-500' : 'bg-red-500'
                    }`}></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {new Date(record.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </p>
                      <p className="text-xs text-gray-600">
                        {record.checkInTime ? 
                          `Check-in: ${new Date(record.checkInTime).toLocaleTimeString()}` : 
                          'No check-in recorded'
                        }
                      </p>
                    </div>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    record.status === 'PRESENT' 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {record.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 mx-auto mb-2 text-gray-300" />
              <p className="text-gray-500">No attendance records found</p>
            </div>
          )}
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fee Details</h3>
          
          {feesData.length > 0 ? (
            <div className="space-y-3">
              {feesData.map((fee, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{fee.feeType}</p>
                    <p className="text-xs text-gray-600">
                      Due: {new Date(fee.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">₹{fee.amount}</p>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      fee.paymentStatus === 'PAID' 
                        ? 'bg-green-100 text-green-800'
                        : fee.paymentStatus === 'PENDING'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {fee.paymentStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <DollarSign className="h-12 w-12 mx-auto mb-2 text-gray-300" />
              <p className="text-gray-500">No fee records found</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all">
            <div className="flex flex-col items-center space-y-2">
              <Calendar className="h-8 w-8 text-blue-600" />
              <span className="font-medium text-gray-900">View Attendance</span>
              <p className="text-xs text-gray-600">Check your attendance record</p>
            </div>
          </button>
          
          <button className="p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-all">
            <div className="flex flex-col items-center space-y-2">
              <DollarSign className="h-8 w-8 text-green-600" />
              <span className="font-medium text-gray-900">Pay Fees</span>
              <p className="text-xs text-gray-600">Make fee payments online</p>
            </div>
          </button>
          
          <button className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all">
            <div className="flex flex-col items-center space-y-2">
              <BookOpen className="h-8 w-8 text-purple-600" />
              <span className="font-medium text-gray-900">Study Materials</span>
              <p className="text-xs text-gray-600">Access course resources</p>
            </div>
          </button>
          
          <button className="p-4 border border-gray-200 rounded-lg hover:border-yellow-300 hover:bg-yellow-50 transition-all">
            <div className="flex flex-col items-center space-y-2">
              <TrendingUp className="h-8 w-8 text-yellow-600" />
              <span className="font-medium text-gray-900">Progress Report</span>
              <p className="text-xs text-gray-600">View academic progress</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard