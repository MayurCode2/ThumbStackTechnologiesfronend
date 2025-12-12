'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

import { useAuth } from '@/context/AuthContext'
import { bookApi } from '@/lib/api'
import BookCard from '@/components/books/BookCard'

export default function DashboardPage() {
  const { user } = useAuth()
  const [books, setBooks] = useState([])
  const [stats, setStats] = useState({
    total: 0,
    wantToRead: 0,
    reading: 0,
    completed: 0,
  })
  const [loading, setLoading] = useState(true)
  const [recentBooks, setRecentBooks] = useState([])

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    try {
      const response = await bookApi.getAll()
      const allBooks = response.data.data || response.data.books || response.data || []
      setBooks(allBooks)
      
      // Calculate stats
      setStats({
        total: allBooks.length,
        wantToRead: allBooks.filter(b => b.status === 'want-to-read').length,
        reading: allBooks.filter(b => b.status === 'reading').length,
        completed: allBooks.filter(b => b.status === 'completed').length,
      })

      // Get recent books (last 6)
      const sorted = [...allBooks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      setRecentBooks(sorted.slice(0, 6))
    } catch (error) {
      console.error('Failed to fetch books:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (bookId, newStatus) => {
    try {
      await bookApi.updateStatus(bookId, newStatus)
      fetchBooks() // Refresh data
    } catch (error) {
      console.error('Failed to update status:', error)
    }
  }

  const handleDelete = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await bookApi.delete(bookId)
        fetchBooks() 
      } catch (error) {
        console.error('Failed to delete book:', error)
      }
    }
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  if (loading) {
    return (
      <div className="loading-container" style={{minHeight: '60vh'}}>
        <div className="spinner-large" />
        <p style={{color: 'var(--color-ink-600)'}}>Loading your collection...</p>
      </div>
    )
  }

  return (
    <div className="content-container">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">
          {getGreeting()}, {user?.name?.split(' ')[0]}!
        </h1>
        <p className="page-subtitle">
          Here&apos;s an overview of your reading journey.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <StatCard
          label="Total Books"
          value={stats.total}
          icon={
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          }
          color="terracotta"
        />
        <StatCard
          label="Want to Read"
          value={stats.wantToRead}
          icon={
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          }
          color="mustard"
        />
        <StatCard
          label="Currently Reading"
          value={stats.reading}
          icon={
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          }
          color="navy"
        />
        <StatCard
          label="Completed"
          value={stats.completed}
          icon={
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          color="sage"
        />
      </div>

      {/* Recent Books Section */}
      <div>
        <div className="section-header">
          <h2 className="section-title">
            Recent Books
          </h2>
          <Link
            href="/dashboard/books"
            className="section-link"
          >
            View all
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {recentBooks.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="books-grid">
            {recentBooks.map((book) => (
              <BookCard
                key={book._id}
                book={book}
                onStatusChange={handleStatusChange}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      {/* Currently Reading Highlight */}
      {stats.reading > 0 && (
        <div className="reading-section">
          <h2 className="section-title">
            Continue Reading
          </h2>
          <div className="reading-grid">
            {books
              .filter(b => b.status === 'reading')
              .slice(0, 2)
              .map((book) => (
                <div
                  key={book._id}
                  className="reading-card"
                >
                  <div className="reading-book-icon">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div className="reading-info">
                    <h3 className="reading-title">
                      {book.title}
                    </h3>
                    <p className="reading-author">by {book.author}</p>
                    <button
                      onClick={() => handleStatusChange(book._id, 'completed')}
                      className="mark-complete-button"
                    >
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Mark as completed
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}

function StatCard({ label, value, icon, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        {icon}
      </div>
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </div>
      <h3 className="empty-title">
        Your collection is empty
      </h3>
      <p className="empty-description">
        Start building your personal library by adding your first book.
      </p>
      <Link href="/dashboard/books/new" className="btn btn-primary">
        <svg style={{width: '1.25rem', height: '1.25rem'}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Add Your First Book
      </Link>
    </div>
  )
}
