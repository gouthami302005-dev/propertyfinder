import { useEffect, useState } from 'react'
import { Link } from '../router'
import { useProperties } from '../context/PropertyContext'
import { useFavorites } from '../context/FavoritesContext'
import { formatNumber, formatPrice, initials } from '../utils/format'
import PropertyImage from '../components/PropertyImage'
import PropertyCard from '../components/PropertyCard'
import {
  AreaIcon,
  BathIcon,
  BedIcon,
  BuildingIcon,
  CalendarIcon,
  CarIcon,
  CheckIcon,
  HeartIcon,
  HomeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
} from '../components/Icons'

export default function PropertyDetail({ id }) {
  const { properties } = useProperties()
  const { isFavorite, toggleFavorite } = useFavorites()
  const property = properties.find((item) => item.id === id)
  const [activeImage, setActiveImage] = useState(0)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    setActiveImage(0)
    setSent(false)
  }, [id])

  if (!property) {
    return (
      <div className="container">
        <div className="empty-state page-gap">
          <span className="empty-icon">
            <HomeIcon size={30} />
          </span>
          <h2>We couldn&apos;t find that property</h2>
          <p>The listing may have been removed, or the link may be incorrect.</p>
          <Link to="/properties" className="btn btn-primary">
            Browse all properties
          </Link>
        </div>
      </div>
    )
  }

  const saved = isFavorite(property.id)
  const images = property.images?.length ? property.images : []
  const similar = [
    ...properties.filter(
      (item) => item.id !== property.id && (item.city === property.city || item.type === property.type),
    ),
    ...properties.filter((item) => item.id !== property.id),
  ]
    .filter((item, index, list) => list.findIndex((x) => x.id === item.id) === index)
    .slice(0, 3)

  const facts = [
    { icon: BedIcon, label: 'Bedrooms', value: property.beds },
    { icon: BathIcon, label: 'Bathrooms', value: property.baths },
    { icon: AreaIcon, label: 'Interior', value: `${formatNumber(property.sqft)} sqft` },
    { icon: CarIcon, label: 'Parking', value: property.parking > 0 ? `${property.parking} spaces` : 'Street' },
    { icon: CalendarIcon, label: 'Year built', value: property.yearBuilt },
    { icon: BuildingIcon, label: 'Property type', value: property.type },
  ]

  const handleInquiry = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/properties">Properties</Link>
        <span>/</span>
        <span className="breadcrumb-current">{property.title}</span>
      </nav>

      <div className="detail-grid">
        <div className="detail-main">
          <div className="gallery">
            <div className="gallery-main">
              <PropertyImage
                src={images[activeImage]}
                alt={`${property.title} — photo ${activeImage + 1}`}
                eager
              />
              <span className={`badge badge-${property.purpose} gallery-badge`}>
                {property.purpose === 'rent' ? 'For rent' : 'For sale'}
              </span>
            </div>

            {images.length > 1 && (
              <div className="gallery-thumbs">
                {images.map((image, index) => (
                  <button
                    key={image + index}
                    type="button"
                    className={`gallery-thumb ${index === activeImage ? 'active' : ''}`}
                    onClick={() => setActiveImage(index)}
                    aria-label={`View photo ${index + 1}`}
                    aria-pressed={index === activeImage}
                  >
                    <PropertyImage src={image} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="detail-head">
            <div className="detail-badges">
              <span className="badge badge-soft">{property.type}</span>
              {property.featured && <span className="badge badge-featured">Featured</span>}
              <span className="detail-ref">Listed {new Date(property.listedAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
            </div>

            <div className="detail-title-row">
              <div>
                <h1 className="detail-title">{property.title}</h1>
                <p className="detail-location">
                  <MapPinIcon size={16} />
                  {property.address}, {property.area}, {property.city}, {property.state}
                </p>
              </div>
              <button
                type="button"
                className={`save-btn ${saved ? 'is-saved' : ''}`}
                onClick={() => toggleFavorite(property.id)}
                aria-pressed={saved}
              >
                <HeartIcon size={18} filled={saved} />
                {saved ? 'Saved' : 'Save'}
              </button>
            </div>

            <div className="detail-price-row">
              <span className="detail-price">{formatPrice(property.price, property.purpose)}</span>
              <span className="detail-price-note">
                {property.purpose === 'rent' ? 'per month, excluding utilities' : 'Guide price'}
              </span>
            </div>

            <div className="detail-specs">
              <span><BedIcon size={18} /> {property.beds} bedrooms</span>
              <span><BathIcon size={18} /> {property.baths} bathrooms</span>
              <span><AreaIcon size={18} /> {formatNumber(property.sqft)} sqft</span>
              <span><CarIcon size={18} /> {property.parking > 0 ? `${property.parking} parking` : 'Street parking'}</span>
            </div>
          </div>

          <section className="detail-section">
            <h2>About this home</h2>
            <p className="detail-description">{property.description}</p>
          </section>

          <section className="detail-section">
            <h2>Property details</h2>
            <div className="facts-grid">
              {facts.map(({ icon: Icon, label, value }) => (
                <div className="fact-card" key={label}>
                  <span className="fact-icon"><Icon size={19} /></span>
                  <div>
                    <span className="fact-label">{label}</span>
                    <strong className="fact-value">{value}</strong>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {property.amenities?.length > 0 && (
            <section className="detail-section">
              <h2>Amenities</h2>
              <ul className="amenities-grid">
                {property.amenities.map((amenity) => (
                  <li key={amenity}>
                    <span className="amenity-check"><CheckIcon size={13} /></span>
                    {amenity}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="detail-section">
            <h2>Location</h2>
            <div className="location-card">
              <span className="location-pin"><MapPinIcon size={20} /></span>
              <div>
                <strong>{property.area}, {property.city}</strong>
                <span>{property.state} · {property.address}</span>
              </div>
              <span className="location-note">Exact access details shared after your enquiry.</span>
            </div>
          </section>
        </div>

        <aside className="detail-aside">
          <div className="agent-card">
            <span className="eyebrow">Your Haven advisor</span>
            <div className="agent-row">
              <span className="avatar avatar-lg">{initials(property.agent?.name || 'Haven')}</span>
              <div>
                <strong>{property.agent?.name || 'Haven Advisory'}</strong>
                <span>Senior property advisor</span>
              </div>
            </div>

            <div className="agent-contacts">
              <a href={`tel:${(property.agent?.phone || '').replace(/[^0-9+]/g, '')}`}>
                <PhoneIcon size={16} /> {property.agent?.phone}
              </a>
              <a href={`mailto:${property.agent?.email}`}>
                <MailIcon size={16} /> {property.agent?.email}
              </a>
            </div>

            <div className="agent-divider" />

            {sent ? (
              <div className="inquiry-success" role="status">
                <span className="success-icon"><CheckIcon size={20} /></span>
                <h3>Enquiry sent</h3>
                <p>
                  Thanks — {property.agent?.name || 'your advisor'} will be in touch within two
                  business hours to arrange a viewing.
                </p>
                <button type="button" className="btn btn-outline btn-block" onClick={() => setSent(false)}>
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form className="inquiry-form" onSubmit={handleInquiry}>
                <h3>Request a viewing</h3>
                <p className="inquiry-note">Tell us when suits you and we&apos;ll confirm by email.</p>

                <label className="form-field">
                  <span>Full name</span>
                  <input type="text" name="name" placeholder="Your name" required autoComplete="name" />
                </label>
                <label className="form-field">
                  <span>Email address</span>
                  <input type="email" name="email" placeholder="you@example.com" required autoComplete="email" />
                </label>
                <label className="form-field">
                  <span>Message</span>
                  <textarea
                    name="message"
                    rows="3"
                    placeholder="I'd love to see this home this week…"
                    required
                  />
                </label>
                <button type="submit" className="btn btn-primary btn-block">
                  Send enquiry
                </button>
                <p className="inquiry-fineprint">
                  <ShieldIcon size={13} /> Demo form — nothing is sent or stored.
                </p>
              </form>
            )}
          </div>

          <div className="assurance-card">
            <CheckIcon size={16} />
            <p><strong>Verified listing.</strong> Details checked by our team before publishing.</p>
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="section related-section">
          <div className="section-head">
            <div>
              <span className="eyebrow">Keep looking</span>
              <h2 className="section-title">Similar properties</h2>
            </div>
            <Link to="/properties" className="link-arrow">
              View all <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="property-grid">
            {similar.map((item) => (
              <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
