import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card'
import PageHeading from '@/components/PageHeading'
import SummaryCard from '@/components/SummaryCard'

export default function Dashboard({ user, notes }) {
  // new notes are added at the front, so the first 3 are the most recent
  const recent = notes.slice(0, 3)
  const today = new Date().toDateString()
  const addedToday = notes.filter((n) => new Date(n.createdAt).toDateString() === today).length

  return (
    <>
      <PageHeading title="Dashboard" subtitle={`Welcome, ${user}`} />
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <SummaryCard label="Total notes" value={notes.length} />
        <SummaryCard label="Latest note" value={notes.length ? notes[0].title : 'None yet'} />
        <SummaryCard label="Added today" value={addedToday} />
      </div>
      <h2 className="mb-3 text-lg font-semibold">Recent notes</h2>
      <div className="mb-6 space-y-3">
        {recent.length === 0 && <p className="text-slate-600">No notes yet.</p>}
        {recent.map((n) => (
          <Card key={n.id}>
            <CardContent>
              <CardTitle>{n.title}</CardTitle>
              <CardDescription className="mt-1">{n.content}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
      <Button asChild className="w-full sm:w-auto"><Link to="/notes">Go to Notes</Link></Button>
    </>
  )
}
