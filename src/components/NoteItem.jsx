import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import NoteForm from './NoteForm'

export default function NoteItem({ note, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [deleting, setDeleting] = useState(false)

  return (
    <Card>
      <CardContent className="space-y-3">
        <div>
          <CardTitle className="break-words">{note.title}</CardTitle>
          <CardDescription>{new Date(note.createdAt).toLocaleString()}</CardDescription>
        </div>
        <p className="whitespace-pre-wrap break-words text-sm text-slate-700">{note.content}</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setEditing(true)}>Edit</Button>
          <Button variant="destructive" size="sm" onClick={() => setDeleting(true)}>Delete</Button>
        </div>
      </CardContent>

      <Dialog open={editing} onOpenChange={setEditing}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit note</DialogTitle>
            <DialogDescription>Change the title or content, then save.</DialogDescription>
          </DialogHeader>
          <NoteForm
            initialTitle={note.title}
            initialContent={note.content}
            submitLabel="Save changes"
            onSubmit={(title, content) => {
              onUpdate(note.id, title, content)
              setEditing(false)
            }}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={deleting} onOpenChange={setDeleting}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this note?</DialogTitle>
            <DialogDescription>"{note.title}" will be removed. This cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleting(false)}>Cancel</Button>
            <Button variant="destructive" onClick={() => onDelete(note.id)}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
