import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { SEED_USERS } from '../data/users'

const USERS_KEY = 'haven_users_v1'
const SESSION_KEY = 'haven_session_v1'

const AuthContext = createContext(null)

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    if (!raw) return SEED_USERS
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_USERS
  } catch {
    return SEED_USERS
  }
}

function readSession() {
  try {
    return localStorage.getItem(SESSION_KEY) || null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(readUsers)
  const [userId, setUserId] = useState(readSession)

  useEffect(() => {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users))
    } catch {
      /* storage unavailable — keep working in memory */
    }
  }, [users])

  useEffect(() => {
    try {
      if (userId) localStorage.setItem(SESSION_KEY, userId)
      else localStorage.removeItem(SESSION_KEY)
    } catch {
      /* ignore */
    }
  }, [userId])

  const user = useMemo(() => users.find((item) => item.id === userId) || null, [users, userId])

  const login = useCallback(
    (email, password) => {
      const cleanEmail = String(email).trim().toLowerCase()
      if (!cleanEmail || !password) {
        return { ok: false, error: 'Enter your email and password to continue.' }
      }
      const match = users.find(
        (item) => item.email.toLowerCase() === cleanEmail && item.password === password,
      )
      if (!match) {
        return { ok: false, error: 'Email or password is incorrect. Please try again.' }
      }
      setUserId(match.id)
      return { ok: true, user: match }
    },
    [users],
  )

  const register = useCallback(
    ({ name, email, password }) => {
      const cleanName = String(name).trim()
      const cleanEmail = String(email).trim().toLowerCase()
      if (cleanName.length < 2) {
        return { ok: false, error: 'Please enter your full name.' }
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return { ok: false, error: 'Please enter a valid email address.' }
      }
      if (String(password).length < 6) {
        return { ok: false, error: 'Choose a password with at least 6 characters.' }
      }
      if (users.some((item) => item.email.toLowerCase() === cleanEmail)) {
        return { ok: false, error: 'An account with that email already exists.' }
      }
      const created = {
        id: `u_${Date.now().toString(36)}`,
        name: cleanName,
        email: cleanEmail,
        password: String(password),
        role: 'user',
        joined: new Date().toISOString(),
      }
      setUsers((prev) => [...prev, created])
      setUserId(created.id)
      return { ok: true, user: created }
    },
    [users],
  )

  const logout = useCallback(() => setUserId(null), [])

  const updateUser = useCallback((id, patch) => {
    setUsers((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  }, [])

  const deleteUser = useCallback(
    (id) => {
      setUsers((prev) => prev.filter((item) => item.id !== id))
      if (userId === id) setUserId(null)
    },
    [userId],
  )

  const value = useMemo(
    () => ({
      users,
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
      updateUser,
      deleteUser,
    }),
    [users, user, login, register, logout, updateUser, deleteUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
