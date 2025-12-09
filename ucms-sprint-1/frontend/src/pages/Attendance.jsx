import { useState, useEffect } from 'react'
import { Calendar, UserCheck, UserX, Users, Filter } from 'lucide-react'
import { attendanceService } from '../services/api'
import Chart from '../components/Chart'

const Attendance = () => {
  const [attendanceData, setAttendanceData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  const [viewType, setViewType] = useState('students') // students or faculty

  useEffect(() => {
    fetchAttendanceData()
  }, [selectedDepartment, viewType])

  const fetchAttendanceData = async () => {
    try {
      let data
      if (selectedDepartment === 'all') {
        if (viewType === 'students') {
          data = await attendanceService.getStudentToday()
        } else {
          data = await attendanceService.getFacultyToday()
        }
      } else {
        if (viewType === 'students') {
          data = await attendanceService.getStudentByDepartment(selectedDepartment)
        } else {
          data = await attendanceService.getFacultyByDepartment(selectedDepartment)
        }
      }
      setAttendanceData(data)
    } catch (error) {
      console.error('Error fetching attendance data:', error)
    } finally {
      setLoading(false)
    }
  }

  const departments = [
    { id: 'all', name: 'All Departments' },
    { id: 'cse', name: 'Computer Science' },
    { id: 'ece', name: 'Electronics' },
    { id: 'mech', name: 'Mechanical' },
    { id: 'civil', name: 'Civil' },
    { id: 'eee', name: 'Electrical' }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="spinner"></div>
        <span className="ml-2 text-gray-600">Loading attendance data...</span>
      </div>
    )
  }

  // Calculate attendance statistics
  const totalCount = attendanceData?.length || 0
  const presentCount = attendanceData?.filter(a => a.status === 'PRESENT').length || 0
  const absentCount = attendanceData?.filter(a => a.status === 'ABSENT').length || 0
  const leaveCount = attendanceData?.filter(a => a.status === 'LEAVE').length || 0
  const attendancePercentage = totalCount > 0 ? (presentCount / totalCount * 100).toFixed(1) : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Attendance Management</h1>
          <p className="text-gray-600 mt-1">Monitor student and faculty attendance</p>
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

      {/* Filters */}
      <div className="card">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>
          
          <select
            value={viewType}
            onChange={(e) => setViewType(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="students">Students</option>
            <option value="faculty">Faculty</option>
          </select>

          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {departments.map(dept => (
              <option key={dept.id} value={dept.id}>{dept.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total {viewType === 'students' ? 'Students' : 'Faculty'}
              </p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{totalCount}</p>
            </div>
            <Users className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Present</p>
              <p className="text-2xl font-bold text-green-600 mt-1">{presentCount}</p>
              <p className="text-xs text-gray-500 mt-1">{attendancePercentage}% attendance</p>
            </div>
            <UserCheck className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Absent</p>
              <p className="text-2xl font-bold text-red-600 mt-1">{absentCount}</p>
            </div>
            <UserX className="h-8 w-8 text-red-500" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">On Leave</p>
              <p className="text-2xl font-bold text-yellow-600 mt-1">{leaveCount}</p>
            </div>
            <Calendar className="h-8 w-8 text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Charts and Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {viewType === 'students' ? 'Student' : 'Faculty'} Attendance Distribution
          </h3>
          <Chart
            type="pie"
            data={{
              labels: ['Present', 'Absent', 'On Leave'],
              datasets: [
                {
                  data: [presentCount, absentCount, leaveCount],
                  backgroundColor: ['#10b981', '#ef4444', '#f59e0b']
                }
              ]
            }}
          />
        </div>

        {/* Department Comparison */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Department-wise Attendance
          </h3>
          <Chart
            type="bar"
            data={{
              labels: ['CSE', 'ECE', 'MECH', 'CIVIL', 'EEE'],
              datasets: [
                {
                  label: 'Present',
                  data: [95, 87, 92, 89, 91],
                  backgroundColor: '#10b981'
                },
                {
                  label: 'Absent',
                  data: [5, 13, 8, 11, 9],
                  backgroundColor: '#ef4444'
                }
              ]
            }}
          />
        </div>
      </div>

      {/* Detailed List */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Detailed {viewType === 'students' ? 'Student' : 'Faculty'} List
          </h3>
          <span className="text-sm text-gray-600">
            {attendanceData?.length || 0} records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Check-in Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {attendanceData?.map((record, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {record.userName || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {record.userId || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {record.department || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      record.status === 'PRESENT' 
                        ? 'bg-green-100 text-green-800'
                        : record.status === 'ABSENT'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {record.checkInTime 
                      ? new Date(record.checkInTime).toLocaleTimeString()
                      : 'N/A'
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {(!attendanceData || attendanceData.length === 0) && (
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 mx-auto mb-2 text-gray-300" />
            <p className="text-gray-500">No attendance records found</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Attendance