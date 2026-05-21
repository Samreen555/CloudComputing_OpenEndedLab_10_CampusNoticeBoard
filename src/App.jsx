import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import Auth from './components/Auth'
import NoticeBoard from './components/NoticeBoard'
import './App.css'

function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showAuthModal, setShowAuthModal] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      setShowAuthModal(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div className="app">
      <Navbar session={session} onAuthClick={() => setShowAuthModal(true)} />
      
      <NoticeBoard session={session} />
      
      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}
    </div>
  )
}

// Navbar Component
function Navbar({ session, onAuthClick }) {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <div className="logo-icon">📢</div>
          <div className="logo-text">
            <span className="logo-title">Campus Notice Board</span>
            <span className="logo-subtitle">Bahria University</span>
          </div>
        </div>
        
        <div className="nav-actions">
          {session ? (
            <div className="user-menu">
              <div className="user-avatar">
                {session.user.email.charAt(0).toUpperCase()}
              </div>
              <div className="user-info">
                <span className="user-name">{session.user.email.split('@')[0]}</span>
                <span className="user-role">Student</span>
              </div>
              <button onClick={() => supabase.auth.signOut()} className="logout-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Sign Out
              </button>
            </div>
          ) : (
            <button onClick={onAuthClick} className="signin-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}

// Auth Modal Component
function AuthModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <Auth onSuccess={onClose} />
      </div>
    </div>
  )
}

export default App