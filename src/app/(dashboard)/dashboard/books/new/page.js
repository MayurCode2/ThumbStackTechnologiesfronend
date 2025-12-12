'use client'

import Link from 'next/link'

import BookForm from '@/components/books/BookForm'

export default function NewBookPage() {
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
        <span className="breadcrumb-current">Add Book</span>
      </nav>

      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">
          Add a New Book
        </h1>
        <p className="page-description">
          Add a book to your personal collection and start tracking your reading journey.
        </p>
      </div>

      {/* Form */}
      <div className="card" style={{padding: '1.5rem'}}>
        <BookForm />
      </div>
    </div>
  )
}
