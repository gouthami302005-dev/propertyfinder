import { useEffect, useRef, useState } from 'react'
import { Link, useRouter } from '../router'
import { useAuth } from '../context/AuthContext'
import { useFavorites } from '../context/FavoritesContext'
import { initials } from '../utils/format'
import {
  ChevronDownIcon,
  CloseIcon,
  HeartIcon,
  LogOutIcon,
  MenuIcon,
  PlusIcon,
  UserIcon,
} from './Icons'

export function BrandMark({ size = 20 }) {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
        <path d="M3.5 10.8 12 3.5l8.5 7.3V20a1 1 0 0 1-1 1h-5v-5.8h-5V21h-5a1 1 0 0 1-1-1Z" />
      </svg>
    </span>
  )
}

export default function Header() {
  const { path, query, navigate } = useRouter()
  const { user, logout } = useAuth()
  const { count } = useFavorites()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  const buyActive = path === '/properties' && query.purpose === 'sale'
  const rentActive = path === '/properties' && query.purpose === 'rent'
  const allActive = path === '/properties' && !query.purpose

  useEffect(() => {
    setMobileOpen(false)
    setMenuOpen(false)
  }, [path, query.purpose])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onDown = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [menuOpen])

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    setMobileOpen(false)
    navigate('/')
  }

  const closeMobile = () => setMobileOpen(false)

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Haven home">
            <BrandMark />
            <span className="brand-name">Haven</span>
          </Link>

          <nav className="main-nav" aria-label="Main navigation">
            <Link to="/properties?purpose=sale" className={`nav-link ${buyActive ? 'active' : ''}`}>
              Buy
            </Link>
            <Link to="/properties?purpose=rent" className={`nav-link ${rentActive ? 'active' : ''}`}>
              Rent
            </Link>
            <Link to="/properties" className={`nav-link ${allActive ? 'active' : ''}`}>
              All properties
            </Link>
            <Link to="/saved" className={`nav-link ${path === '/saved' ? 'active' : ''}`}>
              Saved
            </Link>
          </nav>

          <div className="header-actions">
            <Link to="/saved" className="saved-link" aria-label={`Saved homes, ${count} saved`}>
              <HeartIcon size={20} />
              {count > 0 && <span className="saved-count">{count > 99 ? '99+' : count}</span>}
            </Link>

            <div className="header-auth">
              {user ? (
                <div className="user-menu" ref={menuRef}>
                  <button
                    type="button"
                    className="user-trigger"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-expanded={menuOpen}
                    aria-haspopup="true"
                  >
                    <span className="avatar">{initials(user.name)}</span>
                    <span className="user-trigger-name">{user.name.split(' ')[0]}</span>
                    <ChevronDownIcon size={14} />
                  </button>

                  {menuOpen && (
                    <div className="user-dropdown">
                      <div className="user-dropdown-head">
                        <strong>{user.name}</strong>
                        <span>{user.email}</span>
                      </div>
                      <Link to="/dashboard" className="dropdown-item">
                        <UserIcon size={17} /> Dashboard
                      </Link>
                      <Link to="/add-property" className="dropdown-item">
                        <PlusIcon size={17} /> Add a property
                      </Link>
                      {user.role === 'admin' && (
                        <Link to="/admin" className="dropdown-item">
                          <span className="dropdown-admin-dot" /> Admin console
                        </Link>
                      )}
                      <button type="button" className="dropdown-item" onClick={handleLogout}>
                        <LogOutIcon size={17} /> Sign out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link to="/login" className="login-link">
                    Log in
                  </Link>
                  <Link to="/register" className="btn btn-primary btn-sm">
                    Get started
                  </Link>
                </>
              )}
            </div>

            <button
              type="button"
              className="icon-btn menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <MenuIcon size={22} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-head">
            <Link to="/" className="brand" onClick={closeMobile}>
              <BrandMark />
              <span className="brand-name">Haven</span>
            </Link>
            <button type="button" className="icon-btn" onClick={closeMobile} aria-label="Close menu">
              <CloseIcon size={22} />
            </button>
          </div>

          <div className="mobile-body">
            <nav className="mobile-nav" aria-label="Mobile navigation">
              <Link to="/properties?purpose=sale" className="mobile-link mobile-link-lg" onClick={closeMobile}>
                Buy a home
              </Link>
              <Link to="/properties?purpose=rent" className="mobile-link mobile-link-lg" onClick={closeMobile}>
                Rent a home
              </Link>
              <Link to="/properties" className="mobile-link" onClick={closeMobile}>
                All properties
              </Link>
              <Link to="/saved" className="mobile-link" onClick={closeMobile}>
                Saved homes {count > 0 ? `(${count})` : ''}
              </Link>
            </nav>

            <div className="mobile-account">
              {user ? (
                <>
                  <div className="mobile-user">
                    <span className="avatar avatar-lg">{initials(user.name)}</span>
                    <div>
                      <strong>{user.name}</strong>
                      <span>{user.email}</span>
                    </div>
                  </div>
                  <Link to="/dashboard" className="btn btn-outline btn-block" onClick={closeMobile}>
                    Dashboard
                  </Link>
                  <Link to="/add-property" className="btn btn-primary btn-block" onClick={closeMobile}>
                    Add a property
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="btn btn-ghost btn-block" onClick={closeMobile}>
                      Admin console
                    </Link>
                  )}
                  <button type="button" className="btn btn-ghost btn-block" onClick={handleLogout}>
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-outline btn-block" onClick={closeMobile}>
                    Log in
                  </Link>
                  <Link to="/register" className="btn btn-primary btn-block" onClick={closeMobile}>
                    Create an account
                  </Link>
                </>
              )}
            </div>

            <div className="mobile-contact">
              <span>Questions? We&apos;re here to help.</span>
              <a href="mailto:hello@haven.com">hello@haven.com</a>
              <a href="tel:+18005550199">(800) 555-0199</a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
