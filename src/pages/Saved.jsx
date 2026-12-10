import { Link } from '../router'
import { useProperties } from '../context/PropertyContext'
import { useFavorites } from '../context/FavoritesContext'
import PropertyCard from '../components/PropertyCard'
import { HeartIcon } from '../components/Icons'

export default function Saved() {
  const { properties } = useProperties()
  const { favorites, clearFavorites } = useFavorites()

  const saved = favorites
    .map((id) => properties.find((property) => property.id === id))
    .filter(Boolean)

  const handleClear = () => {
    if (window.confirm('Remove all saved homes?')) clearFavorites()
  }

  return (
    <>
      <div className="page-head">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Saved homes</span>
          </nav>
          <div className="page-head-row">
            <div>
              <h1 className="page-title">Saved homes</h1>
              <p className="page-sub">
                {saved.length > 0
                  ? `${saved.length} ${saved.length === 1 ? 'home' : 'homes'} kept for later.`
                  : 'Keep the homes you love in one short list.'}
              </p>
            </div>
            {saved.length > 0 && (
              <button type="button" className="btn btn-ghost" onClick={handleClear}>
                Clear all
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container listings-body">
        {saved.length > 0 ? (
          <div className="property-grid">
            {saved.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon"><HeartIcon size={30} /></span>
            <h2>Your shortlist is empty</h2>
            <p>
              Tap the heart on any property to save it here. Saved homes stay on this device
              until you remove them.
            </p>
            <Link to="/properties" className="btn btn-primary">
              Browse properties
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
