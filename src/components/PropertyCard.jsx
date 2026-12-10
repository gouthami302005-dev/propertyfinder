import { Link } from '../router'
import { useFavorites } from '../context/FavoritesContext'
import { formatNumber, formatPrice } from '../utils/format'
import PropertyImage from './PropertyImage'
import { AreaIcon, BathIcon, BedIcon, HeartIcon, MapPinIcon } from './Icons'

export default function PropertyCard({ property }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const saved = isFavorite(property.id)
  const purposeLabel = property.purpose === 'rent' ? 'For rent' : 'For sale'

  return (
    <article className="property-card">
      <div className="property-card-media">
        <Link to={`/property/${property.id}`} aria-label={property.title} className="property-card-image">
          <PropertyImage src={property.images?.[0]} alt={property.title} />
        </Link>

        <div className="property-card-badges">
          <span className={`badge badge-${property.purpose}`}>{purposeLabel}</span>
          {property.featured && <span className="badge badge-featured">Featured</span>}
        </div>

        <button
          type="button"
          className={`favorite-btn ${saved ? 'is-saved' : ''}`}
          onClick={() => toggleFavorite(property.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${property.title} from saved` : `Save ${property.title}`}
        >
          <HeartIcon size={18} filled={saved} />
        </button>
      </div>

      <div className="property-card-body">
        <p className="property-price">{formatPrice(property.price, property.purpose)}</p>
        <h3 className="property-title">
          <Link to={`/property/${property.id}`}>{property.title}</Link>
        </h3>
        <p className="property-location">
          <MapPinIcon size={14} />
          {property.area ? `${property.area}, ` : ''}
          {property.city}, {property.state}
        </p>

        <div className="property-specs">
          <span>
            <BedIcon size={16} /> {property.beds} {property.beds === 1 ? 'bed' : 'beds'}
          </span>
          <span>
            <BathIcon size={16} /> {property.baths} {property.baths === 1 ? 'bath' : 'baths'}
          </span>
          <span>
            <AreaIcon size={16} /> {formatNumber(property.sqft)} sqft
          </span>
        </div>
      </div>
    </article>
  )
}
