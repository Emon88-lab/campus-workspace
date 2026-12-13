import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card'
import PageHeading from '@/components/PageHeading'

const features = [
  { title: 'Quick notes', text: 'Write down class notes and ideas in one place.' },
  { title: 'Edit and delete', text: 'Fix a note or remove it whenever you want.' },
  { title: 'Dashboard', text: 'See your note count and latest notes at a glance.' },
]

export default function Home({ user, notes = [] }) {
  const recentNotes = notes.slice(0, 6)

  return (
    <>
      <PageHeading
        title="Campus Workspace"
        subtitle={
          user
            ? `Signed in as ${user}`
            : 'A small workspace for IIUC students to keep their study notes organised.'
        }
      />
      <div className="mb-8 flex flex-col gap-3 sm:flex-row">
        {user ? (
          <>
            <Button asChild className="w-full sm:w-auto"><Link to="/notes">Manage Notes</Link></Button>
            <Button asChild variant="outline" className="w-full sm:w-auto"><Link to="/dashboard">Go to Dashboard</Link></Button>
          </>
        ) : (
          <>
            <Button asChild className="w-full sm:w-auto"><Link to="/login">Sign in</Link></Button>
            <Button asChild variant="outline" className="w-full sm:w-auto"><Link to="/register">Register</Link></Button>
          </>
        )}
      </div>

      {user ? (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Your Notes</h2>
            <Link to="/notes" className="text-sm font-medium text-primary hover:underline">
              View all ({notes.length})
            </Link>
          </div>
          {recentNotes.length === 0 ? (
            <Card>
              <CardContent>
                <CardDescription>
                  No notes yet.{' '}
                  <Link to="/notes" className="font-medium text-primary underline">Add your first note</Link>.
                </CardDescription>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recentNotes.map((n) => (
                <Card key={n.id}>
                  <CardContent className="space-y-2">
                    <CardTitle className="break-words">{n.title}</CardTitle>
                    <CardDescription>{new Date(n.createdAt).toLocaleString()}</CardDescription>
                    <p className="line-clamp-3 whitespace-pre-wrap break-words text-sm text-slate-700">
                      {n.content}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title}>
              <CardContent>
                <CardTitle>{f.title}</CardTitle>
                <CardDescription className="mt-1">{f.text}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </>
  )
}
