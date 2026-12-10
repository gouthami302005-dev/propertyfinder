import { useEffect, useState } from 'react'
import { Link, useRouter } from '../router'
import { useAuth } from '../context/AuthContext'
import AuthLayout from '../components/AuthLayout'
import { UserIcon } from '../components/Icons'

function safeNext(value) {
  if (typeof value === 'string' && value.startsWith('/') && !value.startsWith('//')) return value
  return '/dashboard'
}

export default function Register() {
  const { register, user } = useAuth()
  const { navigate, query } = useRouter()
  const next = safeNext(query.next)
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')

  useEffect(() => {
    if (user) navigate(next)
  }, [user, next, navigate])

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }))

  const handleSubmit = (event) => {
    event.preventDefault()
    if (form.password !== form.confirm) {
      setError('Those passwords do not match. Please try again.')
      return
    }
    const result = register({
      name: form.name,
      email: form.email,
      password: form.password,
    })
    if (!result.ok) {
      setError(result.error)
      return
    }
    setError('')
    navigate(next)
  }

  return (
    <AuthLayout
      title="Create your account."
      subtitle="Save homes, track enquiries and list your own property in minutes."
      footer={
        <p>
          Already have an account?{' '}
          <Link to={query.next ? `/login?next=${encodeURIComponent(query.next)}` : '/login'}>
            Log in
          </Link>
        </p>
      }
    >
      {error && <div className="form-alert" role="alert">{error}</div>}

      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="form-field">
          <span>Full name</span>
          <input
            type="text"
            value={form.name}
            onChange={(event) => update({ name: event.target.value })}
            placeholder="Your full name"
            autoComplete="name"
            required
          />
        </label>

        <label className="form-field">
          <span>Email address</span>
          <input
            type="email"
            value={form.email}
            onChange={(event) => update({ email: event.target.value })}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </label>

        <label className="form-field">
          <span>Password</span>
          <input
            type="password"
            value={form.password}
            onChange={(event) => update({ password: event.target.value })}
            placeholder="At least 6 characters"
            autoComplete="new-password"
            required
            minLength={6}
          />
        </label>

        <label className="form-field">
          <span>Confirm password</span>
          <input
            type="password"
            value={form.confirm}
            onChange={(event) => update({ confirm: event.target.value })}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            required
          />
        </label>

        <button type="submit" className="btn btn-primary btn-block">
          <UserIcon size={17} /> Create account
        </button>
      </form>

      <p className="auth-terms">
        By creating an account you agree to our demo terms. This is a sample application —
        account details are stored only in your browser.
      </p>
    </AuthLayout>
  )
}
