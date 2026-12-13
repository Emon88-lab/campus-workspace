import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

export default function Layout({ user, onSignOut }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar user={user} onSignOut={onSignOut} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:py-8">
        <Outlet />
      </main>
      <footer className="border-t bg-white py-4 text-center text-xs text-slate-500 sm:text-sm">
        <div className="mx-auto max-w-5xl px-4">
          © 2026 Campus Workspace. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
