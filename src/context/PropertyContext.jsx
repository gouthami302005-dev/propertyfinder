import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { SEED_PROPERTIES, getDefaultImages } from '../data/properties'

const PROPERTIES_KEY = 'haven_properties_v1'

const PropertyContext = createContext(null)

function readProperties() {
  try {
    const raw = localStorage.getItem(PROPERTIES_KEY)
    if (!raw) return SEED_PROPERTIES
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_PROPERTIES
  } catch {
    return SEED_PROPERTIES
  }
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
}

export function PropertyProvider({ children }) {
  const [properties, setProperties] = useState(readProperties)

  useEffect(() => {
    try {
      localStorage.setItem(PROPERTIES_KEY, JSON.stringify(properties))
    } catch {
      /* ignore */
    }
  }, [properties])

  const addProperty = useCallback((data, owner) => {
    const type = data.type || 'Apartment'
    const images =
      Array.isArray(data.images) && data.images.filter(Boolean).length > 0
        ? data.images.filter(Boolean)
        : getDefaultImages(type)

    const property = {
      id: `${slugify(data.title) || 'property'}-${Date.now().toString(36).slice(-4)}`,
      title: String(data.title).trim(),
      type,
      purpose: data.purpose || 'sale',
      price: Number(data.price) || 0,
      city: String(data.city).trim(),
      state: String(data.state || '').trim(),
      area: String(data.area || '').trim(),
      address: String(data.address || '').trim(),
      beds: Number(data.beds) || 0,
      baths: Number(data.baths) || 0,
      sqft: Number(data.sqft) || 0,
      yearBuilt: Number(data.yearBuilt) || new Date().getFullYear(),
      parking: Number(data.parking) || 0,
      featured: false,
      amenities: Array.isArray(data.amenities) ? data.amenities : [],
      images,
      description: String(data.description || '').trim() || 'A thoughtfully presented home, newly listed on Haven.',
      ownerId: owner?.id || 'u_admin',
      ownerName: owner?.name || 'Haven',
      agent: {
        name: 'Haven Advisory',
        phone: '(800) 555-0199',
        email: 'hello@haven.com',
      },
      listedAt: new Date().toISOString().slice(0, 10),
    }

    setProperties((prev) => [property, ...prev])
    return property
  }, [])

  const deleteProperty = useCallback((id) => {
    setProperties((prev) => prev.filter((property) => property.id !== id))
  }, [])

  const value = useMemo(
    () => ({ properties, addProperty, deleteProperty }),
    [properties, addProperty, deleteProperty],
  )

  return <PropertyContext.Provider value={value}>{children}</PropertyContext.Provider>
}

export function useProperties() {
  const context = useContext(PropertyContext)
  if (!context) throw new Error('useProperties must be used within PropertyProvider')
  return context
}
