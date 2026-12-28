import { Link, useParams } from 'react-router-dom'
import { useDestinations } from '../hooks/useDestinations.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import Gallery from '../components/Gallery.jsx'
import Accordion from '../components/Accordion.jsx'
import DestinationCard from '../components/DestinationCard.jsx'
import Reveal from '../components/Reveal.jsx'
import Rating from '../components/Rating.jsx'
import { CardSkeletonGrid } from '../components/Skeletons.jsx'
import { Check, Clock, Heart, MapPin, ArrowRight } from '../components/Icons.jsx'
import asset from '../lib/asset.js'

export default function DestinationDetail() {
  const { slug } = useParams()
  const { data, loading, error, retry } = useDestinations({ delay: 350 })
  const { isFavorite, toggleFavorite } = useFavorites()
  const { notify } = useToast()

  const destination = data.find((item) => item.slug === slug)
  useDocumentTitle(destination ? `${destination.name}, ${destination.country}` : 'Destination')

  if (loading) {
    return (
      <div className="container section">
        <CardSkeletonGrid count={3} />
      </div>
    )
  }

  if (error) {
    return (
      <div className="container section">
        <div className="state" role="alert">
          <h3>We could not load this destination</h3>
          <p>{error}</p>
          <button type="button" className="btn btn--primary" onClick={retry}>
            Try again
          </button>
        </div>
      </div>
    )
  }

  if (!destination) {
    return (
      <div className="container section">
        <div className="state">
          <h3>That destination does not exist</h3>
          <p>The link may be old. The full catalogue is a click away.</p>
          <Link className="btn btn--primary" to="/explore">
            Browse destinations
          </Link>
        </div>
      </div>
    )
  }

  const saved = isFavorite(destination.slug)
  const similar = data
    .filter((item) => item.slug !== destination.slug)
    .sort((a, b) => {
      const score = (item) =>
        (item.region === destination.region ? 2 : 0) +
        item.categories.filter((category) => destination.categories.includes(category)).length
      return score(b) - score(a)
    })
    .slice(0, 3)

  function handleSave() {
    const added = toggleFavorite(destination.slug)
    notify(added ? `${destination.name} added to your trip` : `${destination.name} removed from your trip`)
  }

  return (
    <>
      <section className="detail-hero">
        <img src={asset(destination.images[0])} alt={`${destination.name}, ${destination.country}`} />
        <div className="detail-hero__body container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/explore">Explore</Link>
            <span>/</span>
            <span>{destination.name}</span>
          </nav>
          <h1>{destination.name}</h1>
          <div className="detail-hero__meta">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <MapPin size={16} /> {destination.country} · {destination.region}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <Clock size={16} /> {destination.duration} days
            </span>
            <Rating value={destination.rating} reviews={destination.reviews} />
          </div>
        </div>
      </section>

      <div className="container detail-layout">
        <div>
          <div className="prose">
            {destination.description.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <div className="detail-block">
            <h2>Photos</h2>
            <Gallery images={destination.images} name={destination.name} />
          </div>

          <div className="detail-block">
            <h2>What you will actually do</h2>
            <ul className="highlights">
              {destination.highlights.map((highlight) => (
                <li key={highlight}>
                  <Check size={15} />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="detail-block">
            <h2>A four day shape</h2>
            <Accordion items={destination.itinerary} />
          </div>
        </div>

        <aside>
          <div className="booking">
            <div className="booking__price">
              <strong>${destination.price.toLocaleString('en-US')}</strong>
              <span>per person</span>
            </div>
            <Rating value={destination.rating} reviews={destination.reviews} />
            <div className="booking__facts">
              <div>
                <span>Suggested length</span>
                <b>{destination.duration} days</b>
              </div>
              <div>
                <span>Best time</span>
                <b>{destination.bestTime}</b>
              </div>
              <div>
                <span>Currency</span>
                <b>{destination.currency}</b>
              </div>
              <div>
                <span>Language</span>
                <b>{destination.language}</b>
              </div>
            </div>
            <button type="button" className={`btn btn--block ${saved ? 'btn--ghost' : 'btn--primary'}`} onClick={handleSave}>
              <Heart size={16} filled={saved} />
              {saved ? 'Saved to your trip' : 'Save to my trip'}
            </button>
            <Link
              to={`/plan?destination=${destination.slug}`}
              className="btn btn--ghost btn--block"
              style={{ marginTop: 10 }}
            >
              Plan this trip <ArrowRight size={15} />
            </Link>
            <p className="booking__note">Demo pricing. Nothing is booked and no payment is taken.</p>
          </div>
        </aside>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">Keep going</span>
              <h2 className="section-title">If you like this one</h2>
            </div>
            <Link to="/explore" className="link-arrow">
              Explore all <ArrowRight size={15} />
            </Link>
          </Reveal>
          <div className="grid grid--3">
            {similar.map((item, index) => (
              <Reveal key={item.slug} delay={index * 60}>
                <DestinationCard destination={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
