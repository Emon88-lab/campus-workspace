import { Alert, AlertDescription } from '@/components/ui/alert'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import NoteForm from '@/components/NoteForm'
import NoteItem from '@/components/NoteItem'
import PageHeading from '@/components/PageHeading'

export default function Notes({ notes, loading, error, onAdd, onUpdate, onDelete }) {
  return (
    <>
      <PageHeading title="Notes" subtitle="Add, edit and delete your notes." />
      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <Card className="mb-8">
        <CardContent>
          <CardTitle className="mb-4">New note</CardTitle>
          <NoteForm submitLabel="Add note" onSubmit={onAdd} />
        </CardContent>
      </Card>
      {loading && <p className="text-slate-600">Loading notes...</p>}
      {!loading && notes.length === 0 && (
        <p className="text-slate-600">No notes yet. Add your first one above.</p>
      )}
      <div className="space-y-3">
        {notes.map((n) => (
          <NoteItem key={n.id} note={n} onUpdate={onUpdate} onDelete={onDelete} />
        ))}
      </div>
    </>
  )
}
