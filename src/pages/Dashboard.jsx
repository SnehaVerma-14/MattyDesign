import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { logout } from '../redux/slices/authSlice'

function Dashboard() {
  const dispatch = useDispatch()
  const { user } = useAuth()

  const handleLogout = () => {
    dispatch(logout())
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-primary">Matty</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Welcome back, {user?.username}!
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Your Online Graphic Design Tool - One Tool for Multiple Graphic Designs
          </p>

          <div className="mt-10">
            <Link
              to="/editor"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Launch Editor
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white overflow-hidden shadow rounded-lg p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">✏️</div>
              <h3 className="text-lg font-medium text-gray-900">Draw & Design</h3>
              <p className="mt-2 text-sm text-gray-500">
                Create stunning graphics with our intuitive canvas editor
              </p>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">💾</div>
              <h3 className="text-lg font-medium text-gray-900">Save & Load</h3>
              <p className="mt-2 text-sm text-gray-500">
                Your designs are automatically saved and synced
              </p>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">📱</div>
              <h3 className="text-lg font-medium text-gray-900">Fully Responsive</h3>
              <p className="mt-2 text-sm text-gray-500">
                Design anywhere, on any device with our responsive interface
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard
