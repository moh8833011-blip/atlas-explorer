import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDestinations } from '../hooks/useDestinations.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useToast } from '../context/ToastContext.jsx'
import DestinationCard from '../components/DestinationCard.jsx'
import HeroSearch from '../components/HeroSearch.jsx'
import Reveal from '../components/Reveal.jsx'
import { CardSkeletonGrid } from '../components/Skeletons.jsx'
import { ArrowRight, Check, Mail } from '../components/Icons.jsx'
import asset from '../lib/asset.js'

const categories = [
  { name: 'Beach', label: 'Beach & islands', image: '/images/bali-3.jpg', blurb: 'Warm water, slow mornings' },
  { name: 'Mountains', label: 'Mountains', image: '/images/banff-1.jpg', blurb: 'Big walks, cold air' },
  { name: 'Culture', label: 'Culture & cities', image: '/images/kyoto-2.jpg', blurb: 'Old streets, good food' },
]

const features = [
  {
    num: '01',
    title: 'Chosen, not scraped',
    text: 'Twelve places, picked by hand, each with a short honest summary of what the trip actually feels like.',
  },
  {
    num: '02',
    title: 'Filters that respect your budget',
    text: 'Search by region, price, length and category. The catalogue updates as you type, and the state lives in the URL.',
  },
  {
    num: '03',
    title: 'A trip that survives a refresh',
    text: 'Saved places are kept in your browser, so the shortlist you built last night is still there in the morning.',
  },
]

const quotes = [
  {
    text: 'We used the Dahab page as our whole plan. The reef notes were the part that mattered.',
    name: 'Nour A.',
    role: 'Dived the Blue Hole, April',
  },
  {
    text: 'The shortlist feature is quietly the best thing here. I planned three weeks in an evening.',
    name: 'Tom R.',
    role: 'Two weeks in Japan',
  },
  {
    text: 'Honest about the crowds and the traffic. That is rare on a travel site.',
    name: 'Lina M.',
    role: 'Amalfi Coast, September',
  },
]

export default function Home() {
  useDocumentTitle('Discover places worth the trip')
  const { data, loading, error, retry } = useDestinations()
  const { notify } = useToast()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const featured = data.filter((item) => item.featured).slice(0, 6)

  function handleSubscribe(event) {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      notify('That email does not look right')
      return
    }
    setSubscribed(true)
    notify('You are on the list. One letter a month, no noise.')
    setEmail('')
  }

  return (
    <>
      <section className="hero">
        <div className="hero__bg">
          <img src={asset('/images/cappadocia-1.jpg')} alt="Balloons over the valleys of Cappadocia at sunrise" />
        </div>
        <div className="container hero__inner">
          <span className="hero__eyebrow">Curated travel · 12 destinations</span>
          <h1 className="hero__title">
            Places worth the trip, <em>not just the photo.</em>
          </h1>
          <p className="hero__text">
            A small, opinionated catalogue of destinations with the detail that actually decides a trip: when to go, how
            long you need, and what the place is really like.
          </p>
          <HeroSearch />
          <div className="hero__stats">
            <div className="hero__stat">
              <strong>12</strong>
              <span>Destinations</span>
            </div>
            <div className="hero__stat">
              <strong>4.8</strong>
              <span>Average rating</span>
            </div>
            <div className="hero__stat">
              <strong>6</strong>
              <span>Regions</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">Featured</span>
              <h2 className="section-title">Where we would go again</h2>
              <p className="section-sub">
                Six places that hold up after the hype: good in the shoulder season, walkable, and worth the flight.
              </p>
            </div>
            <Link to="/explore" className="link-arrow">
              All destinations <ArrowRight size={15} />
            </Link>
          </Reveal>

          {loading && <CardSkeletonGrid count={6} />}

          {error && !loading && (
            <div className="state" role="alert">
              <h3>We could not load the catalogue</h3>
              <p>{error}</p>
              <button type="button" className="btn btn--primary" onClick={retry}>
                Try again
              </button>
            </div>
          )}

          {!loading && !error && (
            <div className="grid grid--3">
              {featured.map((destination, index) => (
                <Reveal key={destination.slug} delay={index * 60}>
                  <DestinationCard destination={destination} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">Start with a mood</span>
              <h2 className="section-title">Pick the kind of trip you need</h2>
            </div>
          </Reveal>
          <div className="grid grid--3">
            {categories.map((category, index) => (
              <Reveal key={category.name} delay={index * 80}>
                <Link to={`/explore?category=${encodeURIComponent(category.name)}`} className="tile">
                  <img src={asset(category.image)} alt={category.label} loading="lazy" />
                  <div className="tile__body">
                    <h3>{category.label}</h3>
                    <span>{category.blurb}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Why Atlas</span>
            <h2 className="section-title" style={{ marginBottom: 40 }}>
              Built like a product, not a mood board
            </h2>
          </Reveal>
          <div className="features">
            {features.map((feature, index) => (
              <Reveal key={feature.num} className="feature" delay={index * 80}>
                <span className="feature__num">{feature.num}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal className="cta">
            <img src={asset('/images/iceland-1.jpg')} alt="" aria-hidden="true" />
            <h2>One letter a month. Only places we would go back to.</h2>
            <p>No sponsored lists, no affiliate padding. Unsubscribe in one click, and nothing is stored on a server.</p>
            <form className="subscribe" onSubmit={handleSubscribe}>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                aria-label="Email address"
              />
              <button type="submit" className="btn btn--light">
                {subscribed ? (
                  <>
                    <Check size={16} /> Subscribed
                  </>
                ) : (
                  <>
                    <Mail size={16} /> Subscribe
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">Travellers</span>
              <h2 className="section-title">Notes from people who went</h2>
            </div>
          </Reveal>
          <div className="grid grid--3">
            {quotes.map((quote, index) => (
              <Reveal key={quote.name} delay={index * 80}>
                <figure className="quote">
                  <p>“{quote.text}”</p>
                  <figcaption className="quote__who">
                    <span className="avatar">{quote.name.charAt(0)}</span>
                    <span>
                      <b>{quote.name}</b>
                      <span>{quote.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
