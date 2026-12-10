import { Link, useRouter } from '../router'
import { useAuth } from '../context/AuthContext'
import { useProperties } from '../context/PropertyContext'
import { useFavorites } from '../context/FavoritesContext'
import { formatDate, formatPrice } from '../utils/format'
import PropertyCard from '../components/PropertyCard'
import PropertyImage from '../components/PropertyImage'
import {
  ArrowRightIcon,
  BuildingIcon,
  CheckCircleIcon,
  CloseIcon,
  EyeIcon,
  HeartIcon,
  HomeIcon,
  MapPinIcon,
  PlusIcon,
  TrashIcon,
} from '../components/Icons'

export default function Dashboard() {
  const { user } = useAuth()
  const { properties, deleteProperty } = useProperties()
  const { favorites, count, clearFavorites, removeFavorite } = useFavorites()
  const { navigate, query } = useRouter()

  if (!user) return null

  const tab = query.tab === 'saved' ? 'saved' : 'listings'
  const myProperties = properties.filter((property) => property.ownerId === user.id)
  const forSale = myProperties.filter((property) => property.purpose === 'sale').length
  const forRent = myProperties.filter((property) => property.purpose === 'rent').length
  const savedProperties = favorites
    .map((id) => properties.find((property) => property.id === id))
    .filter(Boolean)

  const handleDelete = (property) => {
    if (window.confirm(`Remove “${property.title}” from Haven? This cannot be undone.`)) {
      deleteProperty(property.id)
      removeFavorite(property.id)
    }
  }

  const handleClearSaved = () => {
    if (window.confirm('Remove all saved homes?')) clearFavorites()
  }

  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="page-head-row">
            <div>
              <span className="eyebrow">Your dashboard</span>
              <h1 className="page-title">Welcome back, {user.name.split(' ')[0]}.</h1>
              <p className="page-sub">
                Manage your listings, revisit saved homes and keep everything in one place.
              </p>
            </div>
            <Link to="/add-property" className="btn btn-primary">
              <PlusIcon size={17} /> Add a property
            </Link>
          </div>
        </div>
      </div>

      <div className="container dashboard-body">
        {query.added === '1' && (
          <div className="success-banner" role="status">
            <span className="success-icon"><CheckCircleIcon size={20} /></span>
            <div>
              <strong>Your listing is live.</strong>
              <p>It now appears in your dashboard and in the public property search.</p>
            </div>
            <Link to={`/dashboard?tab=${tab}`} className="success-close" aria-label="Dismiss">
              <CloseIcon size={16} />
            </Link>
          </div>
        )}

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon"><BuildingIcon size={20} /></span>
            <span className="stat-label">My listings</span>
            <strong className="stat-value">{myProperties.length}</strong>
            <span className="stat-foot">{forSale} for sale · {forRent} for rent</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon"><HomeIcon size={20} /></span>
            <span className="stat-label">For sale</span>
            <strong className="stat-value">{forSale}</strong>
            <span className="stat-foot">Homes actively marketed</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon"><MapPinIcon size={20} /></span>
            <span className="stat-label">For rent</span>
            <strong className="stat-value">{forRent}</strong>
            <span className="stat-foot">Monthly rental listings</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon"><HeartIcon size={20} /></span>
            <span className="stat-label">Saved homes</span>
            <strong className="stat-value">{count}</strong>
            <span className="stat-foot">Across the whole collection</span>
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="Dashboard sections">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'listings'}
            className={`tab ${tab === 'listings' ? 'active' : ''}`}
            onClick={() => navigate('/dashboard')}
          >
            My properties <span className="tab-count">{myProperties.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'saved'}
            className={`tab ${tab === 'saved' ? 'active' : ''}`}
            onClick={() => navigate('/dashboard?tab=saved')}
          >
            Saved homes <span className="tab-count">{count}</span>
          </button>
        </div>

        {tab === 'listings' ? (
          myProperties.length > 0 ? (
            <div className="owner-listings">
              {myProperties.map((property) => (
                <article className="owner-listing" key={property.id}>
                  <Link to={`/property/${property.id}`} className="owner-thumb">
                    <PropertyImage src={property.images?.[0]} alt={property.title} />
                  </Link>

                  <div className="owner-main">
                    <div className="owner-badges">
                      <span className={`badge badge-${property.purpose}`}>
                        {property.purpose === 'rent' ? 'For rent' : 'For sale'}
                      </span>
                      <span className="badge badge-soft">{property.type}</span>
                    </div>
                    <h3 className="owner-title">
                      <Link to={`/property/${property.id}`}>{property.title}</Link>
                    </h3>
                    <p className="owner-location">
                      <MapPinIcon size={14} />
                      {property.area ? `${property.area}, ` : ''}
                      {property.city}, {property.state}
                    </p>
                    <div className="owner-meta">
                      <span>{property.beds} beds</span>
                      <span>{property.baths} baths</span>
                      <span>{property.sqft} sqft</span>
                      <span>Listed {formatDate(property.listedAt)}</span>
                    </div>
                  </div>

                  <div className="owner-side">
                    <span className="owner-price">{formatPrice(property.price, property.purpose)}</span>
                    <div className="owner-actions">
                      <Link to={`/property/${property.id}`} className="btn btn-outline btn-sm">
                        <EyeIcon size={15} /> View
                      </Link>
                      <button
                        type="button"
                        className="btn btn-danger-ghost btn-sm"
                        onClick={() => handleDelete(property)}
                      >
                        <TrashIcon size={15} /> Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-icon"><HomeIcon size={28} /></span>
              <h2>No listings yet</h2>
              <p>Add your first property and it will appear here and in the public search.</p>
              <Link to="/add-property" className="btn btn-primary">
                <PlusIcon size={16} /> List a property
              </Link>
            </div>
          )
        ) : savedProperties.length > 0 ? (
          <>
            <div className="saved-toolbar">
              <p>{savedProperties.length} saved {savedProperties.length === 1 ? 'home' : 'homes'}</p>
              <button type="button" className="text-button" onClick={handleClearSaved}>
                Clear saved
              </button>
            </div>
            <div className="property-grid">
              {savedProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <span className="empty-icon"><HeartIcon size={28} /></span>
            <h2>Nothing saved yet</h2>
            <p>Tap the heart on any property to keep it here for later.</p>
            <Link to="/properties" className="btn btn-primary">
              Browse properties <ArrowRightIcon size={16} />
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
