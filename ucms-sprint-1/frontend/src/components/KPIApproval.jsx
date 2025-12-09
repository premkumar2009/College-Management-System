import { useState } from 'react'
import { Award, User, MessageCircle, Check, X } from 'lucide-react'

const KPIApproval = ({ kpi, onApprove, onReject }) => {
  const [showApprovalForm, setShowApprovalForm] = useState(false)
  const [showRejectionForm, setShowRejectionForm] = useState(false)
  const [comments, setComments] = useState('')

  const handleApprove = () => {
    if (comments.trim()) {
      onApprove(comments)
      setShowApprovalForm(false)
      setComments('')
    }
  }

  const handleReject = () => {
    if (comments.trim()) {
      onReject(comments)
      setShowRejectionForm(false)
      setComments('')
    }
  }

  const calculateExpectedScore = () => {
    return (
      (kpi.teachingHours * 2.0) +
      (kpi.researchPublications * 10.0) +
      (kpi.mentoringActivities * 5.0) +
      (kpi.adminDuties * 3.0) +
      (kpi.labWorkHours * 1.5) +
      (kpi.fdpWorkshops * 8.0)
    )
  }

  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary-100 text-primary-700 rounded-full">
            <User className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">
              {kpi.user?.firstName} {kpi.user?.lastName}
            </h4>
            <p className="text-sm text-gray-600">{kpi.user?.department}</p>
            <p className="text-xs text-gray-500">
              {kpi.academicYear} - Semester {kpi.semester}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-primary-600">
            {kpi.totalScore?.toFixed(1)} points
          </p>
          <p className="text-sm text-gray-600">Calculated: {calculateExpectedScore().toFixed(1)}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
        <div className="text-center p-2 bg-blue-50 rounded-lg">
          <p className="text-lg font-bold text-blue-600">{kpi.teachingHours}</p>
          <p className="text-xs text-blue-700">Teaching</p>
        </div>
        <div className="text-center p-2 bg-green-50 rounded-lg">
          <p className="text-lg font-bold text-green-600">{kpi.researchPublications}</p>
          <p className="text-xs text-green-700">Research</p>
        </div>
        <div className="text-center p-2 bg-purple-50 rounded-lg">
          <p className="text-lg font-bold text-purple-600">{kpi.mentoringActivities}</p>
          <p className="text-xs text-purple-700">Mentoring</p>
        </div>
        <div className="text-center p-2 bg-yellow-50 rounded-lg">
          <p className="text-lg font-bold text-yellow-600">{kpi.adminDuties}</p>
          <p className="text-xs text-yellow-700">Admin</p>
        </div>
        <div className="text-center p-2 bg-indigo-50 rounded-lg">
          <p className="text-lg font-bold text-indigo-600">{kpi.labWorkHours}</p>
          <p className="text-xs text-indigo-700">Lab</p>
        </div>
        <div className="text-center p-2 bg-pink-50 rounded-lg">
          <p className="text-lg font-bold text-pink-600">{kpi.fdpWorkshops}</p>
          <p className="text-xs text-pink-700">FDP</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Submitted on: {new Date(kpi.submittedAt).toLocaleDateString()}
        </p>
        <div className="flex items-center space-x-2">
          {!showApprovalForm && !showRejectionForm && (
            <>
              <button
                onClick={() => setShowRejectionForm(true)}
                className="flex items-center px-3 py-1.5 text-sm font-medium text-red-600 bg-red-100 rounded-lg hover:bg-red-200 transition-colors"
              >
                <X className="h-4 w-4 mr-1" />
                Reject
              </button>
              <button
                onClick={() => setShowApprovalForm(true)}
                className="flex items-center px-3 py-1.5 text-sm font-medium text-green-600 bg-green-100 rounded-lg hover:bg-green-200 transition-colors"
              >
                <Check className="h-4 w-4 mr-1" />
                Approve
              </button>
            </>
          )}
        </div>
      </div>

      {/* Approval Form */}
      {showApprovalForm && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center mb-3">
            <MessageCircle className="h-5 w-5 text-green-600 mr-2" />
            <h5 className="font-medium text-green-800">Approval Comments</h5>
          </div>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Add your approval comments..."
            className="w-full px-3 py-2 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
            rows={3}
          />
          <div className="flex items-center justify-end space-x-2 mt-3">
            <button
              onClick={() => {
                setShowApprovalForm(false)
                setComments('')
              }}
              className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleApprove}
              disabled={!comments.trim()}
              className="px-3 py-1.5 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Approve KPI
            </button>
          </div>
        </div>
      )}

      {/* Rejection Form */}
      {showRejectionForm && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center mb-3">
            <MessageCircle className="h-5 w-5 text-red-600 mr-2" />
            <h5 className="font-medium text-red-800">Rejection Comments</h5>
          </div>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Add your rejection comments..."
            className="w-full px-3 py-2 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
            rows={3}
          />
          <div className="flex items-center justify-end space-x-2 mt-3">
            <button
              onClick={() => {
                setShowRejectionForm(false)
                setComments('')
              }}
              className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleReject}
              disabled={!comments.trim()}
              className="px-3 py-1.5 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Reject KPI
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default KPIApproval