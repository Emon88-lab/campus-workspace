import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import PageHeading from '@/components/PageHeading'

export default function NotFound() {
  return (
    <>
      <PageHeading title="Page not found" subtitle="The page you are looking for does not exist." />
      <Button asChild><Link to="/">Back to home</Link></Button>
    </>
  )
}
