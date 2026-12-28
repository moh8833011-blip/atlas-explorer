import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('atlas:favorites', [])

  const isFavorite = useCallback((slug) => favorites.includes(slug), [favorites])

  const toggleFavorite = useCallback(
    (slug) => {
      setFavorites((current) =>
        current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
      )
      return !favorites.includes(slug)
    },
    [favorites, setFavorites],
  )

  const removeFavorite = useCallback(
    (slug) => setFavorites((current) => current.filter((item) => item !== slug)),
    [setFavorites],
  )

  const clearFavorites = useCallback(() => setFavorites([]), [setFavorites])

  const value = useMemo(
    () => ({ favorites, isFavorite, toggleFavorite, removeFavorite, clearFavorites, count: favorites.length }),
    [favorites, isFavorite, toggleFavorite, removeFavorite, clearFavorites],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) throw new Error('useFavorites must be used inside a FavoritesProvider')
  return context
}
