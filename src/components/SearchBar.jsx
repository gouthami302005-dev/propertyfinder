import { useState } from 'react'
import { useRouter } from '../router'
import { CITIES, PROPERTY_TYPES } from '../data/properties'
import { MapPinIcon, SearchIcon } from './Icons'

const RANGES = {
  sale: [
    { label: 'Any price', value: 'any' },
    { label: 'Under $500K', value: 'under-500k', max: 500000 },
    { label: '$500K – $1M', value: '500k-1m', min: 500000, max: 1000000 },
    { label: '$1M – $2M', value: '1m-2m', min: 1000000, max: 2000000 },
    { label: '$2M+', value: 'over-2m', min: 2000000 },
  ],
  rent: [
    { label: 'Any rent', value: 'any' },
    { label: 'Under $1,500', value: 'under-1500', max: 1500 },
    { label: '$1,500 – $2,500', value: '1500-2500', min: 1500, max: 2500 },
    { label: '$2,500 – $3,500', value: '2500-3500', min: 2500, max: 3500 },
    { label: '$3,500+', value: 'over-3500', min: 3500 },
  ],
}

export default function SearchBar({ className = '' }) {
  const { navigate } = useRouter()
  const [purpose, setPurpose] = useState('sale')
  const [city, setCity] = useState('')
  const [type, setType] = useState('any')
  const [range, setRange] = useState('any')

  const ranges = RANGES[purpose]

  const changePurpose = (next) => {
    setPurpose(next)
    setRange('any')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    params.set('purpose', purpose)
    if (city.trim()) params.set('city', city.trim())
    if (type !== 'any') params.set('type', type)
    const selected = ranges.find((item) => item.value === range)
    if (selected?.min != null) params.set('min', selected.min)
    if (selected?.max != null) params.set('max', selected.max)
    navigate(`/properties?${params.toString()}`)
  }

  return (
    <div className={`search-panel ${className}`.trim()}>
      <div className="search-tabs" role="tablist" aria-label="Buy or rent">
        <button
          type="button"
          role="tab"
          aria-selected={purpose === 'sale'}
          className={`search-tab ${purpose === 'sale' ? 'active' : ''}`}
          onClick={() => changePurpose('sale')}
        >
          Buy
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={purpose === 'rent'}
          className={`search-tab ${purpose === 'rent' ? 'active' : ''}`}
          onClick={() => changePurpose('rent')}
        >
          Rent
        </button>
      </div>

      <form className="search-fields" onSubmit={handleSubmit}>
        <label className="search-field">
          <span className="field-label">Location</span>
          <span className="search-input-wrap">
            <MapPinIcon size={18} />
            <input
              type="text"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="City or neighbourhood"
              list="haven-city-options"
              aria-label="Location"
            />
          </span>
        </label>

        <label className="search-field">
          <span className="field-label">Property type</span>
          <select value={type} onChange={(event) => setType(event.target.value)} aria-label="Property type">
            <option value="any">Any type</option>
            {PROPERTY_TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="search-field">
          <span className="field-label">{purpose === 'rent' ? 'Monthly budget' : 'Price range'}</span>
          <select value={range} onChange={(event) => setRange(event.target.value)} aria-label="Price range">
            {ranges.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <button type="submit" className="btn btn-primary search-submit">
          <SearchIcon size={18} />
          Search
        </button>
      </form>

      <datalist id="haven-city-options">
        {CITIES.map((item) => (
          <option key={item.name} value={item.name} />
        ))}
      </datalist>
    </div>
  )
}
