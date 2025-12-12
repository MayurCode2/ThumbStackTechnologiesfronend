'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

import { bookApi } from '@/lib/api'
import BookCard from '@/components/books/BookCard'

const statusFilters = [
  { value: '', label: 'All Books' },
  { value: 'want-to-read', label: 'Want to Read', emoji: '📖' },
  { value: 'reading', label: 'Reading', emoji: '📘' },
  { value: 'completed', label: 'Completed', emoji: '✅' },
]

export default function BooksPage() {
  const searchParams = useSearchParams()
  const [books, setBooks] = useState([])
  const [filteredBooks, setFilteredBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || '')
  const [tagFilter, setTagFilter] = useState('')
  const [allTags, setAllTags] = useState([])

  const fetchBooks = useCallback(async () => {
    try {
      const response = await bookApi.getAll()
      const allBooks = response.data.data || response.data.books || response.data || []
      setBooks(allBooks)
      
      // Extract unique tags
      const tags = new Set()
      allBooks.forEach((book) => {
        book.tags?.forEach((tag) => tags.add(tag))
      })
      setAllTags([...tags].sort())
    } catch (error) {
      console.error('Failed to fetch books:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchBooks()
  }, [fetchBooks])

  // Update status filter when URL changes (from sidebar quick filters)
  useEffect(() => {
    const urlStatus = searchParams.get('status')
    if (urlStatus !== statusFilter) {
      setStatusFilter(urlStatus || '')
    }
  }, [searchParams, statusFilter])

  useEffect(() => {
    let result = [...books]

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query)
      )
    }

    // Apply status filter
    if (statusFilter) {
      result = result.filter((book) => book.status === statusFilter)
    }

    // Apply tag filter
    if (tagFilter) {
      result = result.filter((book) => book.tags?.includes(tagFilter))
    }

    setFilteredBooks(result)
  }, [books, searchQuery, statusFilter, tagFilter])

  const handleStatusChange = async (bookId, newStatus) => {
    try {
      await bookApi.updateStatus(bookId, newStatus)
      fetchBooks()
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

  const clearFilters = () => {
    setSearchQuery('')
    setStatusFilter('')
    setTagFilter('')
  }

  const hasActiveFilters = searchQuery || statusFilter || tagFilter

  if (loading) {
    return (
      <div className="loading-container" style={{minHeight: '60vh'}}>
        <div className="spinner" />
        <p style={{color: 'var(--color-ink-600)'}}>Loading your books...</p>
      </div>
    )
  }

  return (
    <div className="content-container">
      {/* Header */}
      <div className="books-header">
        <div>
          <h1 className="page-title">My Books</h1>
          <p className="page-description">
            {books.length} {books.length === 1 ? 'book' : 'books'} in your collection
          </p>
        </div>
        <Link href="/dashboard/books/new" className="btn btn-primary">
          <svg style={{width: '1.25rem', height: '1.25rem'}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Book
        </Link>
      </div>

      {/* Filters */}
      <div className="card" style={{padding: '1rem', marginBottom: '1.5rem'}}>
        <div className="books-filters">
          {/* Search */}
          <div className="search-container">
            <svg
              className="search-icon"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title or author..."
              className="input input-with-icon"
            />
          </div>

          {/* Status Filter */}
          <div className="filter-select">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input"
            >
              {statusFilters.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.emoji ? `${filter.emoji} ${filter.label}` : filter.label}
                </option>
              ))}
            </select>
          </div>

          {/* Tag Filter */}
          {allTags.length > 0 && (
            <div className="filter-select">
              <select
                value={tagFilter}
                onChange={(e) => setTagFilter(e.target.value)}
                className="input"
              >
                <option value="">All Tags</option>
                {allTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="btn btn-ghost"
              style={{color: 'var(--color-ink-600)'}}
            >
              <svg style={{width: '1rem', height: '1rem'}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Results Info */}
      {hasActiveFilters && (
        <p className="result-info">
          Showing {filteredBooks.length} of {books.length} books
        </p>
      )}

      {/* Books Grid */}
      {filteredBooks.length === 0 ? (
        <EmptyState hasFilters={hasActiveFilters} onClear={clearFilters} />
      ) : (
        <div className="books-grid">
          {filteredBooks.map((book) => (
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
  )
}

function EmptyState({ hasFilters, onClear }) {
  if (hasFilters) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 className="empty-title">
          No books found
        </h3>
        <p className="empty-description">
          Try adjusting your search or filters
        </p>
        <button onClick={onClear} className="btn btn-outline">
          Clear Filters
        </button>
      </div>
    )
  }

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
