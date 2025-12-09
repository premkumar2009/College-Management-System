import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  Users, 
  Calendar, 
  DollarSign, 
  Award, 
  BookOpen, 
  Settings, 
  Menu, 
  X,
  LogOut,
  User
} from 'lucide-react'

const Layout = ({ children, user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  const getNavigationItems = () => {
    const baseItems = [
      { name: 'Dashboard', href: '/dashboard', icon: Home },
    ]

    const roleSpecificItems = {
      ADMIN: [
        { name: 'Attendance', href: '/attendance', icon: Calendar },
        { name: 'Fees', href: '/fees', icon: DollarSign },
        { name: 'KPI', href: '/kpi', icon: Award },
        { name: 'Materials', href: '/materials', icon: BookOpen },
        { name: 'Admin Panel', href: '/admin', icon: Settings },
      ],
      DIRECTOR: [
        { name: 'Attendance', href: '/attendance', icon: Calendar },
        { name: 'Fees', href: '/fees', icon: DollarSign },
        { name: 'KPI', href: '/kpi', icon: Award },
        { name: 'Materials', href: '/materials', icon: BookOpen },
      ],
      PRINCIPAL: [
        { name: 'Attendance', href: '/attendance', icon: Calendar },
        { name: 'Fees', href: '/fees', icon: DollarSign },
        { name: 'KPI', href: '/kpi', icon: Award },
        { name: 'Materials', href: '/materials', icon: BookOpen },
      ],
      VP: [
        { name: 'Attendance', href: '/attendance', icon: Calendar },
        { name: 'Fees', href: '/fees', icon: DollarSign },
        { name: 'KPI', href: '/kpi', icon: Award },
        { name: 'Materials', href: '/materials', icon: BookOpen },
      ],
      HOD: [
        { name: 'Attendance', href: '/attendance', icon: Calendar },
        { name: 'Fees', href: '/fees', icon: DollarSign },
        { name: 'KPI', href: '/kpi', icon: Award },
        { name: 'Materials', href: '/materials', icon: BookOpen },
      ],
      FACULTY: [
        { name: 'KPI', href: '/kpi', icon: Award },
        { name: 'Materials', href: '/materials', icon: BookOpen },
      ],
      STUDENT: [
        { name: 'Attendance', href: '/attendance', icon: Calendar },
        { name: 'Fees', href: '/fees', icon: DollarSign },
      ]
    }

    return [...baseItems, ...(roleSpecificItems[user.role] || [])]
  }

  const navigation = getNavigationItems()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">UCMS</h1>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
          >
            <X className="h-6 w-6 text-gray-600" />
          </button>
        </div>

        <nav className="mt-6 px-4">
          <ul className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              
              return (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className={`sidebar-link ${isActive ? 'active' : ''}`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    {item.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-6">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden"
            >
              <Menu className="h-6 w-6 text-gray-600" />
            </button>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">
                  {user.firstName} {user.lastName}
                </span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {user.role}
                </span>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                <span className="text-sm">Logout</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout