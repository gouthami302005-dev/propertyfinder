import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const FAVORITES_KEY = 'haven_favorites_v1'

const FavoritesContext = createContext(null)

function readFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useState(readFavorites)

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids))
    } catch {
      /* ignore */
    }
  }, [ids])

  const toggleFavorite = useCallback((id) => {
    setIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }, [])

  const removeFavorite = useCallback((id) => {
    setIds((prev) => prev.filter((item) => item !== id))
  }, [])

  const clearFavorites = useCallback(() => setIds([]), [])

  const isFavorite = useCallback((id) => ids.includes(id), [ids])

  const value = useMemo(
    () => ({ favorites: ids, count: ids.length, toggleFavorite, removeFavorite, clearFavorites, isFavorite }),
    [ids, toggleFavorite, removeFavorite, clearFavorites, isFavorite],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) throw new Error('useFavorites must be used within FavoritesProvider')
  return context
}
