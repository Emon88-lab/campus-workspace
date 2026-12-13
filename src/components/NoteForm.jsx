import { useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

// Used for both adding (empty) and editing (prefilled via initialTitle/initialContent).
export default function NoteForm({ initialTitle = '', initialContent = '', submitLabel, onSubmit }) {
  const [title, setTitle] = useState(initialTitle)
  const [content, setContent] = useState(initialContent)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setMessage('')
    if (!title.trim() || !content.trim()) {
      setError('Title and content are required.')
      return
    }
    setError('')
    onSubmit(title.trim(), content.trim())
    if (!initialTitle) {
      // adding: clear the form; editing: the dialog closes itself
      setTitle('')
      setContent('')
      setMessage('Note added.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {message && (
        <Alert>
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      )}
      <div className="space-y-2">
        <Label htmlFor="note-title">Title</Label>
        <Input id="note-title" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="note-content">Content</Label>
        <Textarea id="note-content" value={content} onChange={(e) => setContent(e.target.value)} />
      </div>
      <Button type="submit" className="w-full sm:w-auto">{submitLabel}</Button>
    </form>
  )
}
