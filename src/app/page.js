'use client'

import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'

export default function HomePage() {
  const { isAuthenticated, loading } = useAuth()

  return (
    <div className="home-page">
      {/* Background Pattern */}
      <div className="pattern-overlay pattern-dots" />
      
      {/* Decorative Floating Books */}
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden'}}>
        <div className="decorative-book-floating" 
             style={{left: '15%', top: '20%', backgroundColor: 'var(--color-terracotta)', transform: 'rotate(-12deg)'}} />
        <div className="decorative-book-floating"
             style={{left: '40%', top: '70%', backgroundColor: 'var(--color-sage)', transform: 'rotate(8deg)'}} />
        <div className="decorative-book-floating"
             style={{left: '65%', top: '20%', backgroundColor: 'var(--color-navy)', transform: 'rotate(-5deg)'}} />
        <div className="decorative-book-floating"
             style={{left: '90%', top: '70%', backgroundColor: 'var(--color-mustard)', transform: 'rotate(15deg)'}} />
      </div>

      {/* Navigation */}
      <nav className="home-nav">
        <Link href="/" className="logo">
          <div className="logo-icon">
            <svg style={{width: '1.5rem', height: '1.5rem', color: 'white'}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <span className="logo-text">Bibliofile</span>
        </Link>

        <div className="home-nav-links">
          {loading ? (
            <div className="loading-placeholder" />
          ) : isAuthenticated ? (
            <Link href="/dashboard" className="btn btn-primary">
              Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost">
                Sign In
              </Link>
              <Link href="/register" className="btn btn-primary">
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <main className="hero">
        <div className="hero-content">
          <span className="hero-badge">
            Your Personal Reading Sanctuary
          </span>
          
          <h1 className="hero-title">
            Where Every Book
            <br />
            <span className="gradient-text">Finds Its Place</span>
          </h1>
          
          <p className="hero-subtitle">
            A thoughtful space for readers to curate their collection, track their journey, 
            and rediscover the joy of organized reading.
          </p>
        </div>

        <div className="hero-buttons">
          <Link href="/register" className="btn btn-primary hero-button">
            Start Your Collection
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link href="/login" className="btn btn-outline hero-button">
            I Already Have an Account
          </Link>
        </div>

        {/* Feature Cards */}
        <div className="features-section">
          <div className="features-grid">
            <FeatureCard
              icon={
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              }
              title="Organize Effortlessly"
              description="Categorize your books with custom tags and track your reading status with ease."
              color="terracotta"
            />
            <FeatureCard
              icon={
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
              title="Gain Insights"
              description="See your reading patterns at a glance with a clean, intuitive dashboard."
              color="sage"
            />
            <FeatureCard
              icon={
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              }
              title="Rediscover Favorites"
              description="Never lose track of beloved authors and memorable reads again."
              color="navy"
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-divider" />
        <p>Built with care for book lovers everywhere</p>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description, color }) {
  return (
    <div className="feature-card">
      <div className={`feature-icon ${color}`}>
        {icon}
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
    </div>
  )
}
