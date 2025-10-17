import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { isSupabaseConfigured } from '../../lib/supabase'

function ProfileMenu() {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [userName, setUserName] = useState(() => {
    // Get from localStorage first, then from Supabase user if available
    const localName = localStorage.getItem('matty_username')
    if (localName) return localName
    return user?.user_metadata?.username || user?.email?.split('@')[0] || 'User'
  })
  const [isEditingName, setIsEditingName] = useState(false)
  const [tempName, setTempName] = useState(userName)
  const menuRef = useRef(null)

  // Update username when user changes (only if Supabase is configured)
  useEffect(() => {
    if (isSupabaseConfigured && user) {
      const newUserName = user?.user_metadata?.username || user?.email?.split('@')[0] || 'User'
      setUserName(newUserName)
      localStorage.setItem('matty_username', newUserName)
    }
  }, [user])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const saveName = () => {
    if (tempName.trim()) {
      setUserName(tempName.trim())
      localStorage.setItem('matty_username', tempName.trim())
      setIsEditingName(false)
    }
  }

  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const clearAllData = () => {
    if (confirm('Clear all designs and settings? This cannot be undone.')) {
      localStorage.removeItem('matty_designs')
      localStorage.removeItem('matty_username')
      setUserName('User')
      alert('All data cleared!')
      setIsOpen(false)
    }
  }

  const handleSignOut = async () => {
    if (!isSupabaseConfigured) {
      alert('Authentication is not configured. No need to sign out!')
      return
    }
    if (confirm('Are you sure you want to sign out?')) {
      await signOut()
      navigate('/login')
    }
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"
      >
        <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold">
          {getInitials(userName)}
        </div>
        <span className="hidden md:block font-medium text-gray-700">{userName}</span>
        <svg
          className={`w-4 h-4 text-gray-600 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
          {/* Profile Section */}
          <div className="px-4 py-3 border-b border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg">
                {getInitials(userName)}
              </div>
              <div className="flex-1">
                {isEditingName ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && saveName()}
                      className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-primary"
                      autoFocus
                    />
                    <button
                      onClick={saveName}
                      className="px-2 py-1 bg-primary text-white rounded text-sm hover:bg-primary-dark"
                    >
                      ✓
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{userName}</p>
                      <p className="text-xs text-gray-500">Matty Designer</p>
                    </div>
                    <button
                      onClick={() => {
                        setIsEditingName(true)
                        setTempName(userName)
                      }}
                      className="text-primary hover:text-primary-dark"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="px-4 py-3 border-b border-gray-200">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">
                  {isSupabaseConfigured && user 
                    ? (user.user_metadata?.total_designs || 0)
                    : JSON.parse(localStorage.getItem('matty_designs') || '[]').length
                  }
                </p>
                <p className="text-xs text-gray-500">Designs</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-accent">
                  {Math.floor(Math.random() * 50) + 10}
                </p>
                <p className="text-xs text-gray-500">Hours Designed</p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            <button
              onClick={() => {
                alert('Settings feature coming soon!')
                setIsOpen(false)
              }}
              className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3 text-gray-700"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Settings
            </button>

            <button
              onClick={() => {
                window.open('https://github.com/yourusername/matty-design', '_blank')
              }}
              className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3 text-gray-700"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Help & Support
            </button>

            <button
              onClick={clearAllData}
              className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3 text-red-600"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Clear All Data
            </button>

            {isSupabaseConfigured && (
              <button
                onClick={handleSignOut}
                className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3 text-gray-700 border-t border-gray-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Sign Out
              </button>
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-2 border-t border-gray-200 text-center">
            <p className="text-xs text-gray-500">Matty Design Tool v1.0</p>
            {isSupabaseConfigured && user?.email && (
              <p className="text-xs text-gray-400 mt-1">{user.email}</p>
            )}
            {!isSupabaseConfigured && (
              <p className="text-xs text-orange-500 mt-1">⚠️ Auth disabled</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProfileMenu
