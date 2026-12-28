import { Star } from './Icons.jsx'

export default function Rating({ value, reviews, size = 14 }) {
  return (
    <span className="rating">
      <Star size={size} />
      {value.toFixed(1)}
      {typeof reviews === 'number' && <span>({reviews})</span>}
    </span>
  )
}
