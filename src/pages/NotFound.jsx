import { Link } from '../router'
import { HomeIcon } from '../components/Icons'

export default function NotFound() {
  return (
    <div className="container">
      <div className="empty-state page-gap not-found">
        <span className="empty-icon"><HomeIcon size={30} /></span>
        <h1>This page has moved on</h1>
        <p>The address may be out of date, or the page may have been removed. Let&apos;s get you back to the homes.</p>
        <div className="not-found-actions">
          <Link to="/properties" className="btn btn-primary">
            Browse properties
          </Link>
          <Link to="/" className="btn btn-outline">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}
