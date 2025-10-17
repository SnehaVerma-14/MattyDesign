import { useState } from 'react'
import { isSupabaseConfigured } from '../../lib/supabase'

function AuthBanner() {
  const [isVisible, setIsVisible] = useState(true)

  // Don't show banner if Supabase is configured
  if (isSupabaseConfigured || !isVisible) {
    return null
  }

  return (
    <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white py-2 px-4 flex items-center justify-between shadow-lg">
      <div className="flex items-center gap-3">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <div>
          <p className="font-semibold text-sm">Authentication Disabled</p>
          <p className="text-xs opacity-90">
            Configure Supabase to enable login/register. See <code className="bg-white/20 px-1 rounded">SUPABASE_SETUP.md</code>
          </p>
        </div>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="text-white/80 hover:text-white transition-colors"
        aria-label="Dismiss"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}

export default AuthBanner
