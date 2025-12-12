'use client'

import { useState } from 'react'
import Link from 'next/link'
import './BookCard.css'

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

export default function BookCard({ book, onStatusChange, onDelete }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  const status = statusConfig[book.status] || statusConfig['want-to-read']

  const handleStatusChange = (newStatus) => {
    onStatusChange(book._id, newStatus)
  }

  return (
    <div className={`book-card ${isMenuOpen ? 'dropdown-active' : ''}`}>
      <div className="book-spine"></div>
      
      <div className="book-card-content">
        {/* Header */}
        <div className="book-card-header">
          <div className="book-info">
            <Link href={`/dashboard/books/${book._id}`} className="book-title">
              {book.title}
            </Link>
            <p className="book-author">by {book.author}</p>
          </div>
          
          {/* Menu Button */}
          <div className="dropdown">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="menu-button"
            >
              <svg className="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
            
            {isMenuOpen && (
              <>
                <div 
                  className="dropdown-backdrop" 
                  onClick={() => setIsMenuOpen(false)} 
                />
                <div className="dropdown-menu">
                  <Link
                    href={`/dashboard/books/${book._id}/edit`}
                    className="dropdown-item"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <svg className="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </Link>
                  <button
                    onClick={() => {
                      setIsMenuOpen(false)
                      onDelete(book._id)
                    }}
                    className="dropdown-item danger"
                  >
                    <svg className="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Tags */}
        {book.tags && book.tags.length > 0 && (
          <div className="book-tags">
            {book.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="book-tag">
                {tag}
              </span>
            ))}
            {book.tags.length > 3 && (
              <span className="book-tag-more">
                +{book.tags.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Status Buttons */}
        <div className="status-buttons">
          {Object.entries(statusConfig).map(([key, config]) => (
            <button
              key={key}
              onClick={() => handleStatusChange(key)}
              className={`badge ${book.status === key ? config.className : 'badge-inactive'}`}
            >
              <span>{config.emoji}</span>
              {config.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
