import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [editingNote, setEditingNote] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')

  // Fetch all notes
  const fetchNotes = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('http://localhost:5000/api/notes')
      const data = await response.json()
      setNotes(data)
    } catch (error) {
      console.error('Error fetching notes:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Load notes on component mount
  useEffect(() => {
    fetchNotes()
  }, [])

  // Handle form submission (create new note)
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!title.trim() || !content.trim()) {
      alert('Please fill in both title and content')
      return
    }

    try {
      const response = await fetch('http://localhost:5000/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: title.trim(), content: content.trim() }),
      })

      if (response.ok) {
        setTitle('')
        setContent('')
        // Refresh notes from database
        await fetchNotes()
      } else {
        const errorData = await response.json()
        alert(`Error: ${errorData.error || 'Failed to create note'}`)
      }
    } catch (error) {
      console.error('Error creating note:', error)
      alert('Failed to create note. Please check if the server is running.')
    }
  }

  // Handle edit button click
  const handleEditClick = (note, e) => {
    e.stopPropagation()
    setEditingNote(note._id)
    setEditTitle(note.title)
    setEditContent(note.content)
  }

  // Handle update note
  const handleUpdate = async (e) => {
    e.preventDefault()
    
    if (!editTitle.trim() || !editContent.trim()) {
      alert('Please fill in both title and content')
      return
    }

    try {
      const response = await fetch(`http://localhost:5000/api/notes/${editingNote}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          title: editTitle.trim(), 
          content: editContent.trim() 
        }),
      })

      if (response.ok) {
        setEditingNote(null)
        setEditTitle('')
        setEditContent('')
        // Refresh notes from database
        await fetchNotes()
      } else {
        const errorData = await response.json()
        alert(`Error: ${errorData.error || 'Failed to update note'}`)
      }
    } catch (error) {
      console.error('Error updating note:', error)
      alert('Failed to update note. Please check if the server is running.')
    }
  }

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingNote(null)
    setEditTitle('')
    setEditContent('')
  }

  // Handle delete note
  const handleDelete = async (id, e) => {
    e.stopPropagation()
    
    if (!window.confirm('Are you sure you want to delete this note?')) {
      return
    }

    try {
      const response = await fetch(`http://localhost:5000/api/notes/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        // Refresh notes from database
        await fetchNotes()
      } else {
        const errorData = await response.json()
        alert(`Error: ${errorData.error || 'Failed to delete note'}`)
      }
    } catch (error) {
      console.error('Error deleting note:', error)
      alert('Failed to delete note. Please check if the server is running.')
    }
  }

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="app-container">
      <div className="header">
        <h1>📝 Notes App</h1>
      </div>
      
      <div className="form-container">
        <h2>{editingNote ? 'Edit Note' : 'Create New Note'}</h2>
        <form className="note-form" onSubmit={editingNote ? handleUpdate : handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              value={editingNote ? editTitle : title}
              onChange={(e) => editingNote ? setEditTitle(e.target.value) : setTitle(e.target.value)}
              placeholder="Enter note title..."
            />
          </div>
          <div className="form-group">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              value={editingNote ? editContent : content}
              onChange={(e) => editingNote ? setEditContent(e.target.value) : setContent(e.target.value)}
              placeholder="Write your note here..."
            />
          </div>
          <div className="form-actions">
            {editingNote ? (
              <>
                <button type="submit" className="submit-btn update-btn">
                  💾 Update Note
                </button>
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>
              </>
            ) : (
              <button type="submit" className="submit-btn">
                ➕ Add Note
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="notes-section">
        <h2>Your Notes ({notes.length})</h2>
        {isLoading ? (
          <div className="empty-state">Loading notes...</div>
        ) : notes.length === 0 ? (
          <div className="empty-state">
            📋 No notes yet. Add your first note above!
          </div>
        ) : (
          <div className="notes-grid">
            {notes.map((note) => (
              <div key={note._id} className="note-card">
                <h3>{note.title}</h3>
                <p>{note.content}</p>
                {note.createdAt && (
                  <div className="note-date">
                    Created: {formatDate(note.createdAt)}
                  </div>
                )}
                <div className="note-actions">
                  <button 
                    className="edit-btn"
                    onClick={(e) => handleEditClick(note, e)}
                  >
                    ✏️ Edit
                  </button>
                  <button 
                    className="delete-btn"
                    onClick={(e) => handleDelete(note._id, e)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
