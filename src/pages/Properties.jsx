import { useEffect, useMemo, useState } from 'react'
import { useRouter, Link } from '../router'
import { useProperties } from '../context/PropertyContext'
import { CITIES, PROPERTY_TYPES } from '../data/properties'
import { compactPrice } from '../utils/format'
import PropertyCard from '../components/PropertyCard'
import {
  CloseIcon,
  HomeIcon,
  SearchIcon,
  SlidersIcon,
} from '../components/Icons'

const emptyFilters = {
  purpose: 'all',
  city: '',
  type: 'any',
  beds: 'any',
  min: '',
  max: '',
  q: '',
}

function filtersFromQuery(query) {
  return {
    purpose: query.purpose === 'sale' || query.purpose === 'rent' ? query.purpose : 'all',
    city: query.city || '',
    type: query.type || 'any',
    beds: query.beds || 'any',
    min: query.min || '',
    max: query.max || '',
    q: query.q || '',
  }
}

function sortProperties(list, sort) {
  const copy = [...list]
  if (sort === 'price-asc') return copy.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') return copy.sort((a, b) => b.price - a.price)
  if (sort === 'size') return copy.sort((a, b) => b.sqft - a.sqft)
  return copy.sort((a, b) => new Date(b.listedAt) - new Date(a.listedAt))
}

export default function Properties() {
  const { query } = useRouter()
  const { properties } = useProperties()
  const [filters, setFilters] = useState(() => filtersFromQuery(query))
  const [sort, setSort] = useState('newest')
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => {
    setFilters(filtersFromQuery(query))
  }, [query])

  const update = (patch) => setFilters((prev) => ({ ...prev, ...patch }))

  const changePurpose = (purpose) => {
    update({ purpose, min: '', max: '' })
  }

  const activeCount = useMemo(() => {
    let count = 0
    if (filters.purpose !== 'all') count += 1
    if (filters.city.trim()) count += 1
    if (filters.type !== 'any') count += 1
    if (filters.beds !== 'any') count += 1
    if (filters.min !== '' || filters.max !== '') count += 1
    if (filters.q.trim()) count += 1
    return count
  }, [filters])

  const results = useMemo(() => {
    const keyword = filters.q.trim().toLowerCase()
    const city = filters.city.trim().toLowerCase()
    const min = filters.min === '' ? null : Number(filters.min)
    const max = filters.max === '' ? null : Number(filters.max)

    const filtered = properties.filter((property) => {
      if (filters.purpose !== 'all' && property.purpose !== filters.purpose) return false
      if (city && !`${property.city} ${property.area}`.toLowerCase().includes(city)) return false
      if (filters.type !== 'any' && property.type !== filters.type) return false
      if (filters.beds !== 'any' && Number(property.beds) < Number(filters.beds)) return false
      if (min != null && property.price < min) return false
      if (max != null && property.price > max) return false
      if (
        keyword &&
        !`${property.title} ${property.city} ${property.area} ${property.type} ${property.description}`
          .toLowerCase()
          .includes(keyword)
      ) {
        return false
      }
      return true
    })

    return sortProperties(filtered, sort)
  }, [properties, filters, sort])

  const clearAll = () => {
    setFilters({ ...emptyFilters })
    setFiltersOpen(false)
  }

  const title = filters.city.trim()
    ? `Homes in ${filters.city.trim()}`
    : filters.purpose === 'sale'
      ? 'Homes for sale'
      : filters.purpose === 'rent'
        ? 'Homes for rent'
        : 'All properties'

  const chips = []
  if (filters.purpose !== 'all') {
    chips.push({
      key: 'purpose',
      label: filters.purpose === 'sale' ? 'For sale' : 'For rent',
      clear: () => update({ purpose: 'all', min: '', max: '' }),
    })
  }
  if (filters.city.trim()) {
    chips.push({ key: 'city', label: filters.city.trim(), clear: () => update({ city: '' }) })
  }
  if (filters.type !== 'any') {
    chips.push({ key: 'type', label: filters.type, clear: () => update({ type: 'any' }) })
  }
  if (filters.beds !== 'any') {
    chips.push({ key: 'beds', label: `${filters.beds}+ beds`, clear: () => update({ beds: 'any' }) })
  }
  if (filters.min !== '') {
    chips.push({
      key: 'min',
      label: `From ${compactPrice(filters.min)}`,
      clear: () => update({ min: '' }),
    })
  }
  if (filters.max !== '') {
    chips.push({
      key: 'max',
      label: `Up to ${compactPrice(filters.max)}`,
      clear: () => update({ max: '' }),
    })
  }
  if (filters.q.trim()) {
    chips.push({
      key: 'q',
      label: `“${filters.q.trim()}”`,
      clear: () => update({ q: '' }),
    })
  }

  return (
    <>
      <div className="page-head">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Properties</span>
          </nav>
          <h1 className="page-title">{title}</h1>
          <p className="page-sub">
            {results.length} {results.length === 1 ? 'property' : 'properties'} available
            {filters.city.trim() ? ' in this location' : ' across our collection'}.
          </p>
        </div>
      </div>

      <div className="container listings-body">
        <div className="filters-card">
          <div className="filters-top">
            <div className="segmented" role="group" aria-label="Buy or rent">
              {[
                { value: 'all', label: 'All' },
                { value: 'sale', label: 'Buy' },
                { value: 'rent', label: 'Rent' },
              ].map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`segment ${filters.purpose === item.value ? 'active' : ''}`}
                  onClick={() => changePurpose(item.value)}
                  aria-pressed={filters.purpose === item.value}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="filters-actions">
              <button
                type="button"
                className="btn btn-outline btn-sm filter-toggle"
                onClick={() => setFiltersOpen((open) => !open)}
                aria-expanded={filtersOpen}
              >
                <SlidersIcon size={17} />
                Filters
                {activeCount > 0 && <span className="filter-count">{activeCount}</span>}
              </button>

              <label className="sort-select">
                <span>Sort</span>
                <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort properties">
                  <option value="newest">Newest first</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="size">Largest first</option>
                </select>
              </label>
            </div>
          </div>

          <div className={`filter-fields ${filtersOpen ? 'open' : ''}`}>
            <label className="filter-field">
              <span>Location</span>
              <input
                type="text"
                value={filters.city}
                onChange={(event) => update({ city: event.target.value })}
                placeholder="Any city or area"
                list="haven-filter-cities"
              />
            </label>

            <label className="filter-field">
              <span>Property type</span>
              <select value={filters.type} onChange={(event) => update({ type: event.target.value })}>
                <option value="any">Any type</option>
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-field">
              <span>Bedrooms</span>
              <select value={filters.beds} onChange={(event) => update({ beds: event.target.value })}>
                <option value="any">Any</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            </label>

            <label className="filter-field">
              <span>Min price</span>
              <input
                type="number"
                min="0"
                value={filters.min}
                onChange={(event) => update({ min: event.target.value })}
                placeholder={filters.purpose === 'rent' ? 'Monthly' : 'No minimum'}
              />
            </label>

            <label className="filter-field">
              <span>Max price</span>
              <input
                type="number"
                min="0"
                value={filters.max}
                onChange={(event) => update({ max: event.target.value })}
                placeholder={filters.purpose === 'rent' ? 'Monthly' : 'No maximum'}
              />
            </label>

            <label className="filter-field filter-keyword">
              <span>Keyword</span>
              <span className="filter-input-icon">
                <SearchIcon size={16} />
                <input
                  type="search"
                  value={filters.q}
                  onChange={(event) => update({ q: event.target.value })}
                  placeholder="Name, area, feature"
                />
              </span>
            </label>

            <button type="button" className="clear-filters" onClick={clearAll}>
              <CloseIcon size={15} /> Clear all
            </button>
          </div>

          <datalist id="haven-filter-cities">
            {CITIES.map((city) => (
              <option key={city.name} value={city.name} />
            ))}
          </datalist>
        </div>

        {chips.length > 0 && (
          <div className="active-filters">
            <span className="active-label">Active filters:</span>
            {chips.map((chip) => (
              <button type="button" className="filter-chip" key={chip.key} onClick={chip.clear}>
                {chip.label}
                <CloseIcon size={13} />
              </button>
            ))}
            <button type="button" className="clear-link" onClick={clearAll}>
              Clear all
            </button>
          </div>
        )}

        {results.length > 0 ? (
          <div className="property-grid listings-grid">
            {results.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">
              <HomeIcon size={30} />
            </span>
            <h2>No properties match those filters</h2>
            <p>
              Try widening your price range, choosing a different city, or searching for
              another property type.
            </p>
            <button type="button" className="btn btn-primary" onClick={clearAll}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </>
  )
}
