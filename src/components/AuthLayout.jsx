import { Link } from '../router'
import PropertyImage from './PropertyImage'

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="container auth-page">
      <div className="auth-visual">
        <PropertyImage
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
          alt="A calm, modern living room"
          eager
        />
        <div className="auth-visual-overlay">
          <span className="eyebrow eyebrow-light">The Haven standard</span>
          <blockquote>
            “We saw eight homes in one weekend, saved the three we loved, and moved into
            the second one a month later.”
          </blockquote>
          <div className="auth-author">
            <span className="avatar">JB</span>
            <div>
              <strong>Jordan Blake</strong>
              <span>Found a home in Austin, TX</span>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-panel">
        <div className="auth-card">
          <Link to="/" className="auth-back">← Back to Haven</Link>
          <h1>{title}</h1>
          <p className="auth-subtitle">{subtitle}</p>
          {children}
          {footer && <div className="auth-footer">{footer}</div>}
        </div>
      </div>
    </div>
  )
}
