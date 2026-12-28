import { Heart } from './Icons.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

export default function FavoriteButton({ slug, name }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const { notify } = useToast()
  const active = isFavorite(slug)

  function handleClick(event) {
    event.preventDefault()
    event.stopPropagation()
    const added = toggleFavorite(slug)
    notify(added ? `${name} added to your trip` : `${name} removed from your trip`)
  }

  return (
    <button
      type="button"
      className={`fav-btn ${active ? 'is-on' : ''}`}
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from your trip` : `Save ${name} to your trip`}
    >
      <Heart size={18} filled={active} />
    </button>
  )
}
