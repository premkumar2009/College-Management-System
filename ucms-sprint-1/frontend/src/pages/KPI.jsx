import { useState, useEffect } from 'react'
import { Award, TrendingUp, Users, FileText, CheckCircle, XCircle, Clock } from 'lucide-react'
import { kpiService } from '../services/api'
import KPIForm from '../components/KPIForm'
import KPIApproval from '../components/KPIApproval'

const KPI = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [kpis, setKpis] = useState([])
  const [topPerformers, setTopPerformers] = useState([])
  const [pendingKPIs, setPendingKPIs] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [showApproval, setShowApproval] = useState(false)

  useEffect(() => {
    fetchKPIData()
  }, [])

  const fetchKPIData = async () => {
    try {
      const [myKPIs, summary, pending] = await Promise.all([
        kpiService.getMyKPIs(),
        kpiService.getSummary(),
        kpiService.getPending()
      ])
      
      setKpis(myKPIs)
      setTopPerformers(summary.topPerformers || [])
      setPendingKPIs(pending)
    } catch (error) {
      console.error('Error fetching KPI data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleKPIsubmit = async (kpiData) => {
    try {
      await kpiService.submit(kpiData)
      setShowForm(false)
      fetchKPIData()
    } catch (error) {
      console.error('Error submitting KPI:', error)
    }
  }

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Award },
    { id: 'my-kpis', name: 'My KPIs', icon: FileText },
    { id: 'submit', name: 'Submit KPI', icon: TrendingUp },
    { id: 'approval', name: 'Approval', icon: CheckCircle }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="spinner"></div>
        <span className="ml-2 text-gray-600">Loading KPI data...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">KPI Management</h1>
          <p className="text-gray-600 mt-1">Track and evaluate faculty performance</p>
        </div>
        <div className="flex items-center space-x-2">
          <Award className="h-5 w-5 text-gray-500" />
          <span className="text-sm text-gray-600">Academic Year 2024-25</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4 mr-2" />
                {tab.name}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* KPI Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total KPIs Submitted</p>
                    <p className="text-2xl font-bold text-blue-600 mt-1">{kpis.length}</p>
                  </div>
                  <FileText className="h-8 w-8 text-blue-500" />
                </div>
              </div>

              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Approved KPIs</p>
                    <p className="text-2xl font-bold text-green-600 mt-1">
                      {kpis.filter(k => k.status === 'APPROVED').length}
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-500" />
                </div>
              </div>

              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Pending Review</p>
                    <p className="text-2xl font-bold text-yellow-600 mt-1">
                      {kpis.filter(k => k.status === 'PENDING').length}
                    </p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-500" />
                </div>
              </div>

              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Average Score</p>
                    <p className="text-2xl font-bold text-purple-600 mt-1">
                      {kpis.length > 0 
                        ? (kpis.reduce((sum, k) => sum + (k.totalScore || 0), 0) / kpis.length).toFixed(1)
                        : '0'
                      }
                    </p>
                  </div>
                  <Award className="h-8 w-8 text-purple-500" />
                </div>
              </div>
            </div>

            {/* Top Performers */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Top Performers</h3>
                <Award className="h-5 w-5 text-gray-500" />
              </div>
              
              {topPerformers.length > 0 ? (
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
                <div className="text-center py-8">
                  <Award className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p className="text-gray-500">No performance data available</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'my-kpis' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">My KPI Submissions</h3>
            </div>

            {kpis.length > 0 ? (
              <div className="space-y-4">
                {kpis.map((kpi) => (
                  <div key={kpi.id} className="card">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900">
                          {kpi.academicYear} - Semester {kpi.semester}
                        </h4>
                        <p className="text-sm text-gray-600">
                          Submitted on {new Date(kpi.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                          kpi.status === 'APPROVED' 
                            ? 'bg-green-100 text-green-800'
                            : kpi.status === 'REJECTED'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {kpi.status === 'APPROVED' && <CheckCircle className="h-4 w-4 mr-1" />}
                          {kpi.status === 'REJECTED' && <XCircle className="h-4 w-4 mr-1" />}
                          {kpi.status === 'PENDING' && <Clock className="h-4 w-4 mr-1" />}
                          {kpi.status}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-blue-600">{kpi.teachingHours}</p>
                        <p className="text-xs text-gray-600">Teaching Hours</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">{kpi.researchPublications}</p>
                        <p className="text-xs text-gray-600">Publications</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-purple-600">{kpi.mentoringActivities}</p>
                        <p className="text-xs text-gray-600">Mentoring</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-yellow-600">{kpi.adminDuties}</p>
                        <p className="text-xs text-gray-600">Admin Duties</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-indigo-600">{kpi.labWorkHours}</p>
                        <p className="text-xs text-gray-600">Lab Hours</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-pink-600">{kpi.fdpWorkshops}</p>
                        <p className="text-xs text-gray-600">FDP/Workshops</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">
                          Total Score: <span className="font-semibold text-primary-600">{kpi.totalScore?.toFixed(1)}</span>
                        </p>
                        {kpi.reviewComments && (
                          <p className="text-sm text-gray-600 mt-1">
                            Review: <span className="text-gray-800">{kpi.reviewComments}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p className="text-gray-500">No KPI submissions found</p>
                <button
                  onClick={() => setActiveTab('submit')}
                  className="mt-4 btn-primary"
                >
                  Submit Your First KPI
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'submit' && (
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Submit New KPI</h3>
            <KPIForm onSubmit={handleKPIsubmit} onCancel={() => setActiveTab('overview')} />
          </div>
        )}

        {activeTab === 'approval' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Pending Approvals</h3>
              <span className="bg-yellow-100 text-yellow-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
                {pendingKPIs.length} pending
              </span>
            </div>

            {pendingKPIs.length > 0 ? (
              <div className="space-y-4">
                {pendingKPIs.map((kpi) => (
                  <KPIApproval
                    key={kpi.id}
                    kpi={kpi}
                    onApprove={async (comments) => {
                      await kpiService.approve(kpi.id, comments)
                      fetchKPIData()
                    }}
                    onReject={async (comments) => {
                      await kpiService.reject(kpi.id, comments)
                      fetchKPIData()
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p className="text-gray-500">No pending approvals</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default KPI