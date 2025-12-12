'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { bookApi } from '@/lib/api'
import BookForm from '@/components/books/BookForm'

export default function EditBookPage() {
  const { id } = useParams()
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

  if (loading) {
    return (
      <div className="loading-container" style={{minHeight: '60vh'}}>
        <div className="spinner" />
        <p style={{color: 'var(--color-ink-600)'}}>Loading book...</p>
      </div>
    )
  }

  if (error || !book) {
    return (
      <div className="loading-container" style={{minHeight: '60vh'}}>
        <div style={{textAlign: 'center'}}>
          <h2 className="page-title">Book Not Found</h2>
          <p className="page-description">The book you&apos;re trying to edit doesn&apos;t exist.</p>
          <Link href="/dashboard/books" className="btn btn-primary">
            Back to Books
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="content-container-small">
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
        <span className="breadcrumb-current">Edit</span>
      </nav>

      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">
          Edit Book
        </h1>
        <p className="page-description">
          Update the details of &quot;{book.title}&quot;
        </p>
      </div>

      {/* Form */}
      <div className="card" style={{padding: '1.5rem'}}>
        <BookForm book={book} isEditing />
      </div>
    </div>
  )
}
