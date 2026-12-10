import { useEffect } from 'react'
import { RouterProvider, useRouter, Link } from './router'
import { AuthProvider, useAuth } from './context/AuthContext'
import { PropertyProvider } from './context/PropertyContext'
import { FavoritesProvider } from './context/FavoritesContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Properties from './pages/Properties'
import PropertyDetail from './pages/PropertyDetail'
import Saved from './pages/Saved'
import Login from './pages/Login'
import Register from './pages/Register'
import AddProperty from './pages/AddProperty'
import Dashboard from './pages/Dashboard'
import Admin from './pages/Admin'
import NotFound from './pages/NotFound'
import { LockIcon } from './components/Icons'

function RequireAuth({ children, role }) {
  const { user } = useAuth()
  const { navigate } = useRouter()
  const current = window.location.hash.replace(/^#/, '') || '/'

  useEffect(() => {
    if (!user) {
      navigate(`/login?next=${encodeURIComponent(current)}`)
    }
  }, [user, current, navigate])

  if (!user) {
    return (
      <div className="container">
        <div className="auth-guard">
          <p>Taking you to sign in…</p>
        </div>
      </div>
    )
  }

  if (role && user.role !== role) {
    return (
      <div className="container">
        <div className="empty-state page-gap">
          <span className="empty-icon"><LockIcon size={28} /></span>
          <h2>Admin access only</h2>
          <p>This area is reserved for Haven administrators. Your account does not have access.</p>
          <div className="not-found-actions">
            <Link to="/dashboard" className="btn btn-primary">Go to dashboard</Link>
            <Link to="/" className="btn btn-outline">Back to home</Link>
          </div>
        </div>
      </div>
    )
  }

  return children
}

function Pages() {
  const { path } = useRouter()

  let page
  if (path === '/' || path === '') {
    page = <Home />
  } else if (path === '/properties') {
    page = <Properties />
  } else if (path.startsWith('/property/')) {
    page = <PropertyDetail id={decodeURIComponent(path.slice('/property/'.length))} />
  } else if (path === '/saved') {
    page = <Saved />
  } else if (path === '/login') {
    page = <Login />
  } else if (path === '/register') {
    page = <Register />
  } else if (path === '/add-property') {
    page = (
      <RequireAuth>
        <AddProperty />
      </RequireAuth>
    )
  } else if (path === '/dashboard') {
    page = (
      <RequireAuth>
        <Dashboard />
      </RequireAuth>
    )
  } else if (path === '/admin') {
    page = (
      <RequireAuth role="admin">
        <Admin />
      </RequireAuth>
    )
  } else {
    page = <NotFound />
  }

  return (
    <div className="app-shell">
      <Header />
      <main>{page}</main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <AuthProvider>
        <PropertyProvider>
          <FavoritesProvider>
            <Pages />
          </FavoritesProvider>
        </PropertyProvider>
      </AuthProvider>
    </RouterProvider>
  )
}
