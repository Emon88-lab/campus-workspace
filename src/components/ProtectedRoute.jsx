import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ user, loading, children }) {
  if (loading) {
    return <p className="text-sm text-slate-600">Checking session...</p>
  }
  if (!user) return <Navigate to="/login" replace />
  return children
}
