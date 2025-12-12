'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'


export default function Sidebar() {
  const pathname = usePathname()

  const navItems = [
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      label: 'My Books',
      href: '/dashboard/books',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      label: 'Add Book',
      href: '/dashboard/books/new',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      ),
    },
  ]

  const statusFilters = [
    { label: 'Want to Read', status: 'want-to-read', color: 'status-indicator-mustard' },
    { label: 'Reading', status: 'reading', color: 'status-indicator-navy' },
    { label: 'Completed', status: 'completed', color: 'status-indicator-sage' },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        {/* Main Navigation */}
        <div className="sidebar-section">
          <h3 className="sidebar-section-title">
            Navigation
          </h3>
          <nav className="sidebar-nav">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Quick Filters */}
        <div className="sidebar-section">
          <h3 className="sidebar-section-title">
            Quick Filters
          </h3>
          <nav className="sidebar-nav">
            {statusFilters.map((filter) => (
              <Link
                key={filter.status}
                href={`/dashboard/books?status=${filter.status}`}
                className="nav-item"
              >
                <span className={`status-indicator ${filter.color}`} />
                <span>{filter.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-tip">
          <p className="sidebar-tip-label">Pro tip</p>
          <p className="sidebar-tip-text">
            Use tags to organize your books by genre, mood, or any system that works for you.
          </p>
        </div>
      </div>
    </aside>
  )
}

