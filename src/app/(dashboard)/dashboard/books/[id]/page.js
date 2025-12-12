'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { bookApi } from '@/lib/api'

const statusConfig = {
  'want-to-read': {
    label: 'Want to Read',
    emoji: '📖',
    className: 'status-want-to-read',
  },
  'reading': {
    label: 'Reading',
    emoji: '📘',
    className: 'status-reading',
  },
  'completed': {
    label: 'Completed',
    emoji: '✅',
    className: 'status-completed',
  },
}

export default function BookDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await bookApi.getOne(id)
        setBook(response.data.data || response.data.book || response.data)
      } catch (err) {
        setError('Book not found')
      } finally {
        setLoading(false)
      }
    }
    
    fetchBook()
  }, [id])

  const handleStatusChange = async (newStatus) => {
    try {
      await bookApi.updateStatus(id, newStatus)
      setBook((prev) => ({ ...prev, status: newStatus }))
    } catch (err) {
      console.error('Failed to update status:', err)
    }
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await bookApi.delete(id)
        router.push('/dashboard/books')
      } catch (err) {
        console.error('Failed to delete book:', err)
      }
    }
  }

  if (loading) {
    return (
      <div className="loading-container" style={{minHeight: '60vh'}}>
        <div className="spinner" />
        <p style={{color: 'var(--color-ink-600)'}}>Loading book details...</p>
      </div>
    )
  }

  if (error || !book) {
    return (
      <div className="loading-container" style={{minHeight: '60vh'}}>
        <div style={{textAlign: 'center'}}>
          <h2 className="page-title">Book Not Found</h2>
          <p className="page-description">The book you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/dashboard/books" className="btn btn-primary">
            Back to Books
          </Link>
        </div>
      </div>
    )
  }

  const status = statusConfig[book.status] || statusConfig['want-to-read']

  return (
    <div className="content-container-medium">
      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link href="/dashboard" className="breadcrumb-link">
          Dashboard
        </Link>
        <svg style={{width: '1rem', height: '1rem'}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <Link href="/dashboard/books" className="breadcrumb-link">
          My Books
        </Link>
        <svg style={{width: '1rem', height: '1rem'}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="breadcrumb-current">{book.title}</span>
      </nav>

      <div className="card" style={{overflow: 'hidden'}}>
        {/* Book Spine Decoration */}
        <div style={{
          height: '0.5rem',
          background: 'linear-gradient(to right, var(--color-terracotta), var(--color-mustard), var(--color-sage))'
        }} />
        
        <div style={{padding: '1.5rem'}}>
          {/* Header */}
          <div className="book-detail-header">
            <div>
              <h1 className="book-detail-title">
                {book.title}
              </h1>
              <p className="book-detail-author">by {book.author}</p>
            </div>
            
            <div className="book-detail-actions">
              <Link
                href={`/dashboard/books/${id}/edit`}
                className="btn btn-outline"
                style={{padding: '0.5rem 1rem'}}
              >
                <svg style={{width: '1rem', height: '1rem'}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit
              </Link>
              <button
                onClick={handleDelete}
                className="btn btn-ghost"
                style={{padding: '0.5rem 1rem', color: 'var(--color-terracotta)'}}
              >
                <svg style={{width: '1rem', height: '1rem'}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete
              </button>
            </div>
          </div>

          <div className="divider" style={{margin: '1.5rem 0'}} />

          {/* Status */}
          <div style={{marginBottom: '1.5rem'}}>
            <h3 className="detail-section-title">Reading Status</h3>
            <div className="detail-status-buttons">
              {Object.entries(statusConfig).map(([key, config]) => (
                <button
                  key={key}
                  onClick={() => handleStatusChange(key)}
                  className={`badge ${
                    book.status === key
                      ? config.className
                      : 'badge-inactive'
                  }`}
                >
                  <span style={{marginRight: '0.25rem'}}>{config.emoji}</span>
                  {config.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tags */}
          {book.tags && book.tags.length > 0 && (
            <div style={{marginBottom: '1.5rem'}}>
              <h3 className="detail-section-title">Tags</h3>
              <div className="detail-tags">
                {book.tags.map((tag, index) => (
                  <span key={index} className="detail-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Notes */}
          {book.notes && (
            <div style={{marginBottom: '1.5rem'}}>
              <h3 className="detail-section-title">Notes</h3>
              <div className="detail-notes">
                <p style={{whiteSpace: 'pre-wrap'}}>{book.notes}</p>
              </div>
            </div>
          )}

          {/* Metadata */}
          <div className="detail-metadata">
            <div className="detail-metadata-grid">
              <div>
                <span className="detail-metadata-label">Added:</span>{' '}
                {new Date(book.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
              {book.updatedAt !== book.createdAt && (
                <div>
                  <span className="detail-metadata-label">Last updated:</span>{' '}
                  {new Date(book.updatedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <div style={{marginTop: '1.5rem'}}>
        <Link
          href="/dashboard/books"
          className="back-link"
        >
          <svg style={{width: '1rem', height: '1rem'}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to all books
        </Link>
      </div>
    </div>
  )
}
