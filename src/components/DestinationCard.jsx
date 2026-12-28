import { Link } from 'react-router-dom'
import { MapPin, Clock } from './Icons.jsx'
import Rating from './Rating.jsx'
import FavoriteButton from './FavoriteButton.jsx'
import asset from '../lib/asset.js'

export default function DestinationCard({ destination }) {
  const { slug, name, country, images, tagline, price, duration, rating, reviews, region } = destination

  return (
    <article className="card">
      <div className="card__media">
        <img src={asset(images[0])} alt={`${name}, ${country}`} loading="lazy" />
        <span className="badge">{region}</span>
        <FavoriteButton slug={slug} name={name} />
      </div>
      <div className="card__body">
        <div className="card__meta">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <MapPin size={14} /> {country}
          </span>
          <Rating value={rating} reviews={reviews} />
        </div>
        <h3 className="card__title">
          <Link to={`/destinations/${slug}`}>{name}</Link>
        </h3>
        <p className="card__text">{tagline}</p>
        <div className="card__foot">
          <span className="price">
            ${price.toLocaleString('en-US')} <small>/ person</small>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--muted)' }}>
            <Clock size={14} /> {duration} days
          </span>
        </div>
      </div>
    </article>
  )
}
