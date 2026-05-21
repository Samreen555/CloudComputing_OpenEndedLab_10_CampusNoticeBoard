import { useState } from 'react'
import { supabase } from '../supabaseClient'
import '../Auth.css'

function Auth({ onSuccess }) {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('') // 'success' or 'error'
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setMessageType('')

    let result
    if (isSignUp) {
      result = await supabase.auth.signUp({ 
        email, 
        password,
        options: {
          data: {
            email: email
          }
        }
      })
      if (!result.error) {
        setMessageType('success')
        setMessage('Account created successfully! Please sign in.')
        setIsSignUp(false)
        setPassword('')
        setEmail('')
      } else {
        setMessageType('error')
        setMessage(result.error.message)
      }
    } else {
      result = await supabase.auth.signInWithPassword({ email, password })
      if (!result.error) {
        if (onSuccess) onSuccess()
      } else {
        setMessageType('error')
        setMessage(result.error.message)
      }
    }
    setLoading(false)
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        {/* Header */}
        <div className="auth-header">
          <div className="auth-icon">📢</div>
          <h2>{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
          <p>{isSignUp ? 'Join the campus community' : 'Sign in to post and manage notices'}</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <label>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Email Address
            </label>
            <input
              type="email"
              placeholder="student@bahria.edu.pk"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="input-group">
            <label>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              Password
            </label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete={isSignUp ? "new-password" : "current-password"}
                minLength={6}
              />
              <button 
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
            {isSignUp && (
              <span className="password-hint">Password must be at least 6 characters</span>
            )}
          </div>

          {!isSignUp && (
            <div className="forgot-password">
              <a href="#">Forgot password?</a>
            </div>
          )}

          <button type="submit" disabled={loading} className="auth-submit">
            {loading ? (
              <>
                <span className="loading-spinner"></span>
                {isSignUp ? 'Creating Account...' : 'Signing In...'}
              </>
            ) : (
              <>
                {isSignUp ? 'Sign Up' : 'Sign In'}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </>
            )}
          </button>
        </form>

        {/* Message Display */}
        {message && (
          <div className={`auth-message ${messageType}`}>
            <span className="message-icon">
              {messageType === 'success' ? '✓' : '⚠'}
            </span>
            <span className="message-text">{message}</span>
          </div>
        )}

        {/* Toggle between Sign In and Sign Up */}
        <div className="auth-footer">
          <div className="divider">
            <span>or</span>
          </div>
          <p>
            {isSignUp ? 'Already have an account?' : "Need an account?"}
            <button 
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp)
                setMessage('')
                setMessageType('')
                setPassword('')
              }}
              className="toggle-mode"
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </p>
        </div>

        {/* Demo Credentials Hint */}
        <div className="demo-hint">
          <div className="demo-icon">📝</div>
          <div className="demo-text">
            <strong>Demo Mode</strong>
            <span>Use any email & password (min 6 characters)</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Auth