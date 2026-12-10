import { useState } from 'react'
import { Link, useRouter } from '../router'
import { useAuth } from '../context/AuthContext'
import { useProperties } from '../context/PropertyContext'
import { AMENITIES, CITIES, PROPERTY_TYPES, getDefaultImages } from '../data/properties'
import { formatNumber, formatPrice } from '../utils/format'
import PropertyImage from '../components/PropertyImage'
import {
  ArrowRightIcon,
  CheckIcon,
  CheckCircleIcon,
  MapPinIcon,
  SparklesIcon,
} from '../components/Icons'

const initialForm = {
  title: '',
  purpose: 'sale',
  type: 'Apartment',
  price: '',
  city: '',
  state: '',
  area: '',
  address: '',
  beds: '2',
  baths: '2',
  sqft: '',
  parking: '1',
  yearBuilt: '',
  description: '',
  cover: '',
}

export default function AddProperty() {
  const { user } = useAuth()
  const { addProperty } = useProperties()
  const { navigate } = useRouter()
  const [form, setForm] = useState(initialForm)
  const [amenities, setAmenities] = useState([])
  const [error, setError] = useState('')

  if (!user) return null

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }))

  const toggleAmenity = (amenity) => {
    setAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((item) => item !== amenity) : [...prev, amenity],
    )
  }

  const samples = getDefaultImages(form.type)
  const previewImage = form.cover.trim() || samples[0]

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.title.trim() || !form.city.trim() || !form.price) {
      setError('Please complete the required fields before publishing.')
      return
    }
    if (Number(form.price) <= 0) {
      setError('Enter a valid asking price.')
      return
    }
    addProperty(
      {
        ...form,
        price: Number(form.price),
        beds: Number(form.beds),
        baths: Number(form.baths),
        sqft: Number(form.sqft),
        parking: Number(form.parking),
        yearBuilt: Number(form.yearBuilt) || new Date().getFullYear(),
        amenities,
        images: form.cover.trim() ? [form.cover.trim(), ...samples.slice(1)] : samples,
      },
      user,
    )
    navigate('/dashboard?added=1')
  }

  return (
    <>
      <div className="page-head">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/dashboard">Dashboard</Link>
            <span>/</span>
            <span>Add property</span>
          </nav>
          <h1 className="page-title">List your property</h1>
          <p className="page-sub">
            A few details and a photo are all we need. You can update or remove the listing
            from your dashboard at any time.
          </p>
        </div>
      </div>

      <div className="container add-layout">
        <form id="add-property-form" className="add-form" onSubmit={handleSubmit}>
          {error && <div className="form-alert" role="alert">{error}</div>}

          <section className="form-card">
            <div className="form-card-head">
              <span className="form-step">01</span>
              <div>
                <h2>Property basics</h2>
                <p>Start with what the home is and what it costs.</p>
              </div>
            </div>

            <div className="field-grid">
              <label className="form-field field-full">
                <span>Listing title <em>*</em></span>
                <input
                  type="text"
                  value={form.title}
                  onChange={(event) => update({ title: event.target.value })}
                  placeholder="e.g. Light-filled two-bedroom in the West Village"
                  required
                  maxLength={80}
                />
              </label>

              <div className="form-field field-full">
                <span>Listing type <em>*</em></span>
                <div className="purpose-toggle" role="group" aria-label="Listing type">
                  <button
                    type="button"
                    className={`purpose-option ${form.purpose === 'sale' ? 'active' : ''}`}
                    onClick={() => update({ purpose: 'sale' })}
                    aria-pressed={form.purpose === 'sale'}
                  >
                    For sale
                  </button>
                  <button
                    type="button"
                    className={`purpose-option ${form.purpose === 'rent' ? 'active' : ''}`}
                    onClick={() => update({ purpose: 'rent' })}
                    aria-pressed={form.purpose === 'rent'}
                  >
                    For rent
                  </button>
                </div>
              </div>

              <label className="form-field">
                <span>Property type <em>*</em></span>
                <select value={form.type} onChange={(event) => update({ type: event.target.value })} required>
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="form-field">
                <span>{form.purpose === 'rent' ? 'Monthly rent' : 'Asking price'} (USD) <em>*</em></span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={form.price}
                  onChange={(event) => update({ price: event.target.value })}
                  placeholder={form.purpose === 'rent' ? '2850' : '685000'}
                  required
                />
              </label>

              <label className="form-field">
                <span>Year built</span>
                <input
                  type="number"
                  min="1900"
                  max="2027"
                  value={form.yearBuilt}
                  onChange={(event) => update({ yearBuilt: event.target.value })}
                  placeholder="2018"
                />
              </label>

              <label className="form-field">
                <span>Parking spaces</span>
                <input
                  type="number"
                  min="0"
                  max="10"
                  value={form.parking}
                  onChange={(event) => update({ parking: event.target.value })}
                />
              </label>
            </div>
          </section>

          <section className="form-card">
            <div className="form-card-head">
              <span className="form-step">02</span>
              <div>
                <h2>Location</h2>
                <p>Where is the property, and how should it appear to buyers?</p>
              </div>
            </div>

            <div className="field-grid">
              <label className="form-field">
                <span>City <em>*</em></span>
                <input
                  type="text"
                  value={form.city}
                  onChange={(event) => update({ city: event.target.value })}
                  placeholder="New York"
                  list="add-city-options"
                  required
                />
              </label>

              <label className="form-field">
                <span>State / region</span>
                <input
                  type="text"
                  value={form.state}
                  onChange={(event) => update({ state: event.target.value })}
                  placeholder="NY"
                  maxLength={24}
                />
              </label>

              <label className="form-field">
                <span>Neighbourhood / area</span>
                <input
                  type="text"
                  value={form.area}
                  onChange={(event) => update({ area: event.target.value })}
                  placeholder="West Village"
                />
              </label>

              <label className="form-field">
                <span>Street address</span>
                <input
                  type="text"
                  value={form.address}
                  onChange={(event) => update({ address: event.target.value })}
                  placeholder="14 Perry Street, Apt 5A"
                />
              </label>
            </div>

            <datalist id="add-city-options">
              {CITIES.map((city) => (
                <option key={city.name} value={city.name} />
              ))}
            </datalist>
          </section>

          <section className="form-card">
            <div className="form-card-head">
              <span className="form-step">03</span>
              <div>
                <h2>Size & layout</h2>
                <p>Buyers filter by these numbers, so accurate is best.</p>
              </div>
            </div>

            <div className="field-grid field-grid-3">
              <label className="form-field">
                <span>Bedrooms <em>*</em></span>
                <input
                  type="number"
                  min="0"
                  max="20"
                  value={form.beds}
                  onChange={(event) => update({ beds: event.target.value })}
                  required
                />
              </label>

              <label className="form-field">
                <span>Bathrooms <em>*</em></span>
                <input
                  type="number"
                  min="0"
                  max="20"
                  step="0.5"
                  value={form.baths}
                  onChange={(event) => update({ baths: event.target.value })}
                  required
                />
              </label>

              <label className="form-field">
                <span>Interior size (sqft) <em>*</em></span>
                <input
                  type="number"
                  min="1"
                  value={form.sqft}
                  onChange={(event) => update({ sqft: event.target.value })}
                  placeholder="1180"
                  required
                />
              </label>
            </div>
          </section>

          <section className="form-card">
            <div className="form-card-head">
              <span className="form-step">04</span>
              <div>
                <h2>Description</h2>
                <p>Two or three honest sentences go a long way.</p>
              </div>
            </div>

            <label className="form-field">
              <span>About the home</span>
              <textarea
                rows="5"
                value={form.description}
                onChange={(event) => update({ description: event.target.value })}
                placeholder="What makes this home worth a visit? Mention the light, the layout, the neighbourhood…"
                maxLength={600}
              />
              <small className="field-hint">{form.description.length}/600 characters</small>
            </label>
          </section>

          <section className="form-card">
            <div className="form-card-head">
              <span className="form-step">05</span>
              <div>
                <h2>Amenities</h2>
                <p>Select everything that applies.</p>
              </div>
            </div>

            <div className="amenity-options">
              {AMENITIES.map((amenity) => {
                const active = amenities.includes(amenity)
                return (
                  <button
                    type="button"
                    key={amenity}
                    className={`amenity-option ${active ? 'active' : ''}`}
                    onClick={() => toggleAmenity(amenity)}
                    aria-pressed={active}
                  >
                    <span className="amenity-box">{active && <CheckIcon size={12} />}</span>
                    {amenity}
                  </button>
                )
              })}
            </div>
          </section>

          <section className="form-card">
            <div className="form-card-head">
              <span className="form-step">06</span>
              <div>
                <h2>Photography</h2>
                <p>Paste a photo URL, or use one of our sample images.</p>
              </div>
            </div>

            <label className="form-field">
              <span>Cover image URL <span className="optional">(optional)</span></span>
              <input
                type="url"
                value={form.cover}
                onChange={(event) => update({ cover: event.target.value })}
                placeholder="https://…"
              />
              <small className="field-hint">Leave blank to use a Haven sample image.</small>
            </label>

            <div className="sample-images">
              {samples.map((image, index) => (
                <button
                  type="button"
                  key={image + index}
                  className={`sample-image ${previewImage === image ? 'active' : ''}`}
                  onClick={() => update({ cover: image })}
                  aria-label={`Use sample photo ${index + 1}`}
                >
                  <PropertyImage src={image} alt="" />
                  {previewImage === image && (
                    <span className="sample-check"><CheckIcon size={13} /></span>
                  )}
                </button>
              ))}
            </div>
          </section>

          <div className="add-actions">
            <button type="submit" className="btn btn-primary btn-lg">
              Publish listing <ArrowRightIcon size={17} />
            </button>
            <Link to="/dashboard" className="btn btn-ghost">
              Cancel
            </Link>
          </div>
        </form>

        <aside className="add-aside">
          <div className="preview-card">
            <div className="preview-head">
              <span>Live preview</span>
              <span className="preview-live">Draft</span>
            </div>
            <div className="preview-media">
              <PropertyImage src={previewImage} alt="Listing preview" />
              <span className={`badge badge-${form.purpose}`}>
                {form.purpose === 'rent' ? 'For rent' : 'For sale'}
              </span>
            </div>
            <div className="preview-body">
              <p className="preview-price">
                {form.price ? formatPrice(form.price, form.purpose) : 'Your price'}
              </p>
              <h3>{form.title || 'Your listing title'}</h3>
              <p className="preview-location">
                <MapPinIcon size={14} />
                {[form.area, form.city, form.state].filter(Boolean).join(', ') || 'City, State'}
              </p>
              <div className="preview-specs">
                <span>{form.beds || '—'} bd</span>
                <span>{form.baths || '—'} ba</span>
                <span>{form.sqft ? `${formatNumber(form.sqft)} sqft` : '— sqft'}</span>
              </div>
            </div>
          </div>

          <div className="aside-note">
            <span className="aside-note-icon"><CheckCircleIcon size={18} /></span>
            <div>
              <strong>What happens next</strong>
              <p>Your listing appears on your dashboard immediately. Our team reviews new homes within one business day.</p>
            </div>
          </div>

          <div className="aside-note aside-tip">
            <span className="aside-note-icon"><SparklesIcon size={18} /></span>
            <div>
              <strong>A small tip</strong>
              <p>Listings with a bright cover photo and a written description receive around three times more enquiries.</p>
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}
