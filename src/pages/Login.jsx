import { useEffect, useState } from 'react'
import { Link, useRouter } from '../router'
import { useAuth } from '../context/AuthContext'
import AuthLayout from '../components/AuthLayout'
import { CheckCircleIcon, LockIcon } from '../components/Icons'

function safeNext(value) {
  if (typeof value === 'string' && value.startsWith('/') && !value.startsWith('//')) return value
  return '/dashboard'
}

export default function Login() {
  const { login, user } = useAuth()
  const { navigate, query } = useRouter()
  const next = safeNext(query.next)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (user) navigate(next)
  }, [user, next, navigate])

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = login(email, password)
    if (!result.ok) {
      setError(result.error)
      return
    }
    setError('')
    navigate(next)
  }

  const useDemo = (demoEmail, demoPassword) => {
    const result = login(demoEmail, demoPassword)
    if (result.ok) navigate(next)
    else setError(result.error)
  }

  return (
    <AuthLayout
      title="Welcome back."
      subtitle="Sign in to manage your saved homes and listings."
      footer={
        <p>
          New to Haven?{' '}
          <Link to={query.next ? `/register?next=${encodeURIComponent(query.next)}` : '/register'}>
            Create an account
          </Link>
        </p>
      }
    >
      {error && <div className="form-alert" role="alert">{error}</div>}

      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="form-field">
          <span>Email address</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </label>

        <label className="form-field">
          <span>Password</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Your password"
            autoComplete="current-password"
            required
          />
        </label>

        <button type="submit" className="btn btn-primary btn-block">
          <LockIcon size={17} /> Sign in
        </button>
      </form>

      <div className="demo-box">
        <div className="demo-box-head">
          <span className="demo-icon"><CheckCircleIcon size={18} /></span>
          <div>
            <strong>Explore with a demo account</strong>
            <span>Two roles, ready to go. No sign-up needed.</span>
          </div>
        </div>
        <div className="demo-buttons">
          <button type="button" className="btn btn-outline btn-sm" onClick={() => useDemo('demo@haven.com', 'demo123')}>
            User demo
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => useDemo('admin@haven.com', 'admin123')}>
            Admin demo
          </button>
        </div>
        <p className="demo-credentials">
          <span>demo@haven.com · demo123</span>
          <span>admin@haven.com · admin123</span>
        </p>
      </div>
    </AuthLayout>
  )
}
