import { Link } from '../router'
import { BrandMark } from './Header'
import { useAuth } from '../context/AuthContext'

export default function Footer() {
  const { user } = useAuth()

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand" aria-label="Haven home">
            <BrandMark />
            <span className="brand-name">Haven</span>
          </Link>
          <p>
            A modern way to find, save and list homes. Verified listings, honest guidance
            and a calmer search — from first viewing to move-in day.
          </p>
          <div className="footer-contact">
            <a href="mailto:hello@haven.com">hello@haven.com</a>
            <a href="tel:+18005550199">(800) 555-0199</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/properties?purpose=sale">Homes for sale</Link></li>
            <li><Link to="/properties?purpose=rent">Homes for rent</Link></li>
            <li><Link to="/properties">All properties</Link></li>
            <li><Link to="/saved">Saved homes</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>For owners</h4>
          <ul>
            <li><Link to="/add-property">List a property</Link></li>
            <li><Link to="/dashboard">Owner dashboard</Link></li>
            {user?.role === 'admin' && <li><Link to="/admin">Admin console</Link></li>}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Account</h4>
          <ul>
            {user ? (
              <>
                <li><Link to="/dashboard">My dashboard</Link></li>
                <li><Link to="/add-property">Add a property</Link></li>
              </>
            ) : (
              <>
                <li><Link to="/login">Log in</Link></li>
                <li><Link to="/register">Create account</Link></li>
              </>
            )}
            <li><a href="mailto:hello@haven.com">Contact us</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 Haven Property Group. All rights reserved.</span>
        <span>Demo experience — sample listings, no real transactions.</span>
      </div>
    </footer>
  )
}
