import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Notes from './pages/Notes'
import NotFound from './pages/NotFound'
import { auth, db } from './firebase'
import { isAcBdEmail } from './lib/validate'

export default function App() {
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [notes, setNotes] = useState([])
  const [notesLoading, setNotesLoading] = useState(false)
  const [notesError, setNotesError] = useState('')

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser && firebaseUser.emailVerified && isAcBdEmail(firebaseUser.email || '')) {
        setUser(firebaseUser)
      } else {
        setUser(null)
        setNotes([])
      }
      setAuthLoading(false)
    })
    return unsubscribe
  }, [])

  useEffect(() => {
    if (!user) {
      setNotes([])
      setNotesLoading(false)
      setNotesError('')
      return
    }

    setNotesLoading(true)
    setNotesError('')
    const q = query(collection(db, 'notes'), where('userId', '==', user.uid))
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => {
          const data = d.data()
          const createdDate = data.createdAt?.toDate ? data.createdAt.toDate() : new Date()
          return {
            id: d.id,
            title: data.title || '',
            content: data.content || '',
            userId: data.userId,
            createdAt: createdDate.toISOString(),
            _ms: createdDate.getTime(),
          }
        })
        list.sort((a, b) => b._ms - a._ms)
        setNotes(list)
        setNotesLoading(false)
      },
      (err) => {
        setNotesError(err.message || 'Failed to load notes.')
        setNotesLoading(false)
      },
    )

    return unsubscribe
  }, [user])

  const handleSignOut = async () => {
    await signOut(auth)
  }

  const addNote = async (title, content) => {
    if (!user) return
    setNotesError('')
    try {
      await addDoc(collection(db, 'notes'), {
        title,
        content,
        userId: user.uid,
        createdAt: serverTimestamp(),
      })
    } catch (err) {
      setNotesError(err.message || 'Failed to add note.')
    }
  }

  const updateNote = async (id, title, content) => {
    if (!user) return
    setNotesError('')
    try {
      await updateDoc(doc(db, 'notes', id), { title, content })
    } catch (err) {
      setNotesError(err.message || 'Failed to update note.')
    }
  }

  const deleteNote = async (id) => {
    if (!user) return
    setNotesError('')
    try {
      await deleteDoc(doc(db, 'notes', id))
    } catch (err) {
      setNotesError(err.message || 'Failed to delete note.')
    }
  }

  const userEmail = user?.email || null

  return (
    <Routes>
      <Route element={<Layout user={userEmail} onSignOut={handleSignOut} />}>
        <Route path="/" element={<Home user={userEmail} notes={notes} />} />
        <Route path="/login" element={<Login user={user} />} />
        <Route path="/register" element={<Register user={user} />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute user={user} loading={authLoading}>
              <Dashboard user={userEmail} notes={notes} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notes"
          element={
            <ProtectedRoute user={user} loading={authLoading}>
              <Notes
                notes={notes}
                loading={notesLoading}
                error={notesError}
                onAdd={addNote}
                onUpdate={updateNote}
                onDelete={deleteNote}
              />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
