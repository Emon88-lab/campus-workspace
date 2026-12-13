import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card'

export default function SummaryCard({ label, value }) {
  return (
    <Card>
      <CardContent>
        <CardDescription>{label}</CardDescription>
        <CardTitle className="mt-1 truncate text-2xl text-primary">{value}</CardTitle>
      </CardContent>
    </Card>
  )
}
