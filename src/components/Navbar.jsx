import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

// NavLink gives us isActive, so the current page link looks different.
function NavItem({ to, children, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        isActive
          ? 'block rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground md:py-1.5'
          : 'block rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 md:py-1.5'
      }
    >
      {children}
    </NavLink>
  )
}

export default function Navbar({ user, onSignOut }) {
  const [open, setOpen] = useState(false) // mobile menu toggle
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link
          to="/"
          onClick={close}
          className="text-base font-semibold text-primary hover:opacity-90 sm:text-lg"
        >
          Campus Workspace
        </Link>
        <Button
          variant="outline"
          size="sm"
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span>{open ? 'Close' : 'Menu'}</span>
        </Button>

        {/* hidden on mobile until Menu is pressed; always shown from md up */}
        <nav
          className={`${
            open ? 'flex' : 'hidden'
          } w-full flex-col gap-1 border-t pt-3 md:flex md:w-auto md:flex-row md:items-center md:border-t-0 md:pt-0`}
        >
          <NavItem to="/" onClick={close}>Home</NavItem>
          {user ? (
            <>
              <NavItem to="/dashboard" onClick={close}>Dashboard</NavItem>
              <NavItem to="/notes" onClick={close}>Notes</NavItem>
              <div className="mt-2 flex flex-col gap-2 border-t pt-2 md:mt-0 md:flex-row md:items-center md:border-t-0 md:pt-0 md:pl-2">
                <span className="truncate px-3 text-sm text-slate-500 md:max-w-[200px] md:px-1" title={user}>
                  {user}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full md:w-auto"
                  onClick={() => {
                    close()
                    onSignOut()
                  }}
                >
                  Sign out
                </Button>
              </div>
            </>
          ) : (
            <>
              <NavItem to="/login" onClick={close}>Login</NavItem>
              <NavItem to="/register" onClick={close}>Register</NavItem>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
