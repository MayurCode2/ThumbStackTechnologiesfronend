'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { bookApi } from '@/lib/api'
import './BookForm.css'

const statusOptions = [
  { value: 'want-to-read', label: 'Want to Read', emoji: '📖' },
  { value: 'reading', label: 'Reading', emoji: '📘' },
  { value: 'completed', label: 'Completed', emoji: '✅' },
]

export default function BookForm({ book, isEditing = false }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    status: 'want-to-read',
    tags: [],
    notes: '',
  })
  const [tagInput, setTagInput] = useState('')

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || '',
        author: book.author || '',
        status: book.status || 'want-to-read',
        tags: book.tags || [],
        notes: book.notes || '',
      })
    }
  }, [book])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleAddTag = (e) => {
    e.preventDefault()
    const tag = tagInput.trim().toLowerCase()
    if (tag && !formData.tags.includes(tag)) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, tag],
      }))
    }
    setTagInput('')
  }

  const handleRemoveTag = (tagToRemove) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddTag(e)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      if (isEditing) {
        await bookApi.update(book._id, formData)
      } else {
        await bookApi.create(formData)
      }
      router.push('/dashboard/books')
      router.refresh()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save book')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="book-form">
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="title" className="input-label">
          Book Title <span className="required">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="input"
          placeholder="e.g., The Great Gatsby"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="author" className="input-label">
          Author <span className="required">*</span>
        </label>
        <input
          type="text"
          id="author"
          name="author"
          value={formData.author}
          onChange={handleChange}
          className="input"
          placeholder="e.g., F. Scott Fitzgerald"
          required
        />
      </div>

      <div className="form-group">
        <label className="input-label">Reading Status</label>
        <div className="status-options">
          {statusOptions.map((option) => (
            <label
              key={option.value}
              className={`status-option ${formData.status === option.value ? 'active' : ''}`}
            >
              <input
                type="radio"
                name="status"
                value={option.value}
                checked={formData.status === option.value}
                onChange={handleChange}
                className="radio-input"
              />
              <span className="status-emoji">{option.emoji}</span>
              <span className="status-label">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="tags" className="input-label">
          Tags
        </label>
        <div className="tag-input-group">
          <input
            type="text"
            id="tags"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="input"
            placeholder="Add a tag and press Enter"
          />
          <button
            type="button"
            onClick={handleAddTag}
            className="btn btn-outline"
          >
            Add
          </button>
        </div>
        <p className="input-help">
          Press Enter or click Add to add tags (e.g., fiction, classic, favorite)
        </p>
        
        {formData.tags.length > 0 && (
          <div className="tags-list">
            {formData.tags.map((tag, index) => (
              <span key={index} className="tag-item">
                {tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  className="tag-remove"
                >
                  <svg className="icon-small" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="notes" className="input-label">
          Notes (Optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          className="input textarea"
          placeholder="Add your thoughts, reviews, or notes about this book..."
        />
      </div>

      <div className="form-actions">
        <button
          type="submit"
          disabled={isLoading}
          className="btn btn-primary flex-1"
        >
          {isLoading ? (
            <>
              <div className="spinner-small"></div>
              Saving...
            </>
          ) : (
            <>
              <svg className="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {isEditing ? 'Update Book' : 'Add Book'}
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="btn btn-ghost"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
