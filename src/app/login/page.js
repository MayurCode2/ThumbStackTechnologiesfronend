'use client'

import { useState } from 'react'
import Link from 'next/link'

import { useAuth } from '@/context/AuthContext'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    const result = await login(email, password)
    
    if (!result.success) {
      setError(result.error)
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-page">
      {/* Left Panel - Decorative */}
      <div className="decorative-panel dark">
        <div className="pattern-overlay-dark pattern-lines" />
        
        {/* Decorative Book Stack */}
        <div className="decorative-books">
          <div className="decorative-book" style={{height: '180px', backgroundColor: 'var(--color-terracotta)'}} />
          <div className="decorative-book" style={{height: '220px', backgroundColor: 'var(--color-sage)'}} />
          <div className="decorative-book" style={{height: '160px', backgroundColor: 'var(--color-mustard)'}} />
          <div className="decorative-book" style={{height: '200px', backgroundColor: 'var(--color-navy)'}} />
          <div className="decorative-book" style={{height: '140px', backgroundColor: 'var(--color-parchment-400)'}} />
        </div>

        <div className="decorative-content">
          <div>
            <h2 className="decorative-title">
              Welcome Back,
              <br />
              Fellow Reader
            </h2>
            <p className="decorative-parchment-text">
              Your collection awaits. Pick up where you left off and continue your reading journey.
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="auth-form-panel">
        <div className="auth-form-container">
          {/* Logo */}
          <Link href="/" className="auth-logo">
            <div className="auth-logo-icon">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <span className="auth-logo-text">Bibliofile</span>
          </Link>

          <h1 className="auth-title">
            Sign In
          </h1>
          <p className="auth-subtitle">
            Enter your credentials to access your collection
          </p>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div>
              <label htmlFor="email" className="input-label">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="input-label">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary w-full"
              style={{padding: '1rem', fontSize: '1rem'}}
            >
              {isLoading ? (
                <>
                  <div className="spinner-button" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Don&apos;t have an account?{' '}
              <Link href="/register" className="auth-link">
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
