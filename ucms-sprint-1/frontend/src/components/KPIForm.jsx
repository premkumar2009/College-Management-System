import { useState } from 'react'
import { X, Plus, Minus } from 'lucide-react'

const KPIForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    academicYear: '2024-25',
    semester: '1',
    teachingHours: 0,
    researchPublications: 0,
    mentoringActivities: 0,
    adminDuties: 0,
    labWorkHours: 0,
    fdpWorkshops: 0
  })

  const handleInputChange = (field, value) => {
    const numValue = Math.max(0, parseInt(value) || 0)
    setFormData(prev => ({
      ...prev,
      [field]: numValue
    }))
  }

  const increment = (field) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field] + 1
    }))
  }

  const decrement = (field) => {
    setFormData(prev => ({
      ...prev,
      [field]: Math.max(0, prev[field] - 1)
    }))
  }

  const calculateTotalScore = () => {
    return (
      (formData.teachingHours * 2.0) +
      (formData.researchPublications * 10.0) +
      (formData.mentoringActivities * 5.0) +
      (formData.adminDuties * 3.0) +
      (formData.labWorkHours * 1.5) +
      (formData.fdpWorkshops * 8.0)
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const totalScore = calculateTotalScore()
    onSubmit({ ...formData, totalScore })
  }

  const inputFields = [
    {
      field: 'teachingHours',
      label: 'Teaching Hours',
      description: 'Total hours spent on teaching activities'
    },
    {
      field: 'researchPublications',
      label: 'Research Publications',
      description: 'Number of research papers published'
    },
    {
      field: 'mentoringActivities',
      label: 'Mentoring Activities',
      description: 'Number of students mentored'
    },
    {
      field: 'adminDuties',
      label: 'Administrative Duties',
      description: 'Number of administrative tasks completed'
    },
    {
      field: 'labWorkHours',
      label: 'Laboratory Work Hours',
      description: 'Hours spent on laboratory supervision'
    },
    {
      field: 'fdpWorkshops',
      label: 'FDP/Workshops',
      description: 'Number of faculty development programs attended'
    }
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Academic Year
          </label>
          <select
            value={formData.academicYear}
            onChange={(e) => setFormData(prev => ({ ...prev, academicYear: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="2024-25">2024-25</option>
            <option value="2023-24">2023-24</option>
            <option value="2022-23">2022-23</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Semester
          </label>
          <select
            value={formData.semester}
            onChange={(e) => setFormData(prev => ({ ...prev, semester: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="1">Semester 1</option>
            <option value="2">Semester 2</option>
          </select>
        </div>
      </div>

      {/* Input Fields */}
      {inputFields.map((field) => (
        <div key={field.field} className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              {field.label}
            </label>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => decrement(field.field)}
                className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <Minus className="h-4 w-4 text-gray-600" />
              </button>
              <input
                type="number"
                min="0"
                value={formData[field.field]}
                onChange={(e) => handleInputChange(field.field, e.target.value)}
                className="w-16 px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button
                type="button"
                onClick={() => increment(field.field)}
                className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <Plus className="h-4 w-4 text-gray-600" />
              </button>
            </div>
          </div>
          <p className="text-xs text-gray-500">{field.description}</p>
        </div>
      ))}

      {/* Total Score */}
      <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-primary-700">Total Score</p>
            <p className="text-2xl font-bold text-primary-900">
              {calculateTotalScore().toFixed(1)}
            </p>
          </div>
          <div className="p-3 bg-primary-100 rounded-full">
            <Award className="h-6 w-6 text-primary-600" />
          </div>
        </div>
        <p className="text-xs text-primary-600 mt-2">
          Calculated based on: Teaching (2x) + Research (10x) + Mentoring (5x) + Admin (3x) + Lab (1.5x) + FDP (8x)
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end space-x-4">
        <button
          type="button"
          onClick={onCancel}
          className="btn-secondary"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn-primary"
        >
          Submit KPI
        </button>
      </div>
    </form>
  )
}

export default KPIForm