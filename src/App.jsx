import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { isSupabaseConfigured } from './lib/supabase'
import ProtectedRoute from './components/auth/ProtectedRoute'
import Login from './components/auth/Login'
import Register from './components/auth/Register'
import Editor from './pages/Editor'

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          {/* Only show auth routes if Supabase is configured */}
          {isSupabaseConfigured && (
            <>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </>
          )}
          
          <Route 
            path="/editor/:id?" 
            element={
              isSupabaseConfigured ? (
                <ProtectedRoute>
                  <Editor />
                </ProtectedRoute>
              ) : (
                <Editor />
              )
            } 
          />
          <Route path="/" element={<Navigate to="/editor" />} />
        </Routes>
      </div>
    </AuthProvider>
  )
}

export default App
