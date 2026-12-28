import { Link } from 'react-router-dom'
import { useDestinations } from '../hooks/useDestinations.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { EmptyState } from '../components/StatePanel.jsx'
import { ArrowRight, Trash } from '../components/Icons.jsx'
import asset from '../lib/asset.js'

export default function Trip() {
  useDocumentTitle('My trip')
  const { data, loading } = useDestinations({ delay: 200 })
  const { favorites, removeFavorite, clearFavorites } = useFavorites()
  const { notify } = useToast()

  const saved = favorites.map((slug) => data.find((item) => item.slug === slug)).filter(Boolean)
  const total = saved.reduce((sum, item) => sum + item.price, 0)
  const days = saved.reduce((sum, item) => sum + item.duration, 0)

  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">Saved</span>
          <h1>My trip</h1>
          <p>
            Everything you saved lives in this browser, not on a server. Refresh, close the tab, come back tomorrow: it
            is still here.
          </p>
        </div>
      </section>

      <div className="container trip-layout">
        <div>
          {loading && <p style={{ color: 'var(--muted)' }}>Loading your shortlist…</p>}

          {!loading && saved.length === 0 && (
            <EmptyState
              title="Nothing saved yet"
              message="Tap the heart on any destination and it lands here, with a running estimate of what the trip would cost."
              action={
                <Link className="btn btn--primary" to="/explore">
                  Browse destinations <ArrowRight size={15} />
                </Link>
              }
            />
          )}

          {!loading &&
            saved.map((item) => (
              <article key={item.slug} className="trip-item">
                <img src={asset(item.images[0])} alt={item.name} loading="lazy" />
                <div>
                  <h3>
                    <Link to={`/destinations/${item.slug}`}>{item.name}</Link>
                  </h3>
                  <p>
                    {item.country} · {item.duration} days · {item.bestTime}
                  </p>
                </div>
                <div className="trip-item__actions">
                  <span className="price">${item.price.toLocaleString('en-US')}</span>
                  <button
                    type="button"
                    className="icon-link"
                    onClick={() => {
                      removeFavorite(item.slug)
                      notify(`${item.name} removed from your trip`)
                    }}
                  >
                    <Trash size={15} /> Remove
                  </button>
                </div>
              </article>
            ))}
        </div>

        <aside>
          <div className="summary">
            <h2>Trip estimate</h2>
            <div className="summary__row">
              <span>Destinations</span>
              <b>{saved.length}</b>
            </div>
            <div className="summary__row">
              <span>Suggested days</span>
              <b>{days}</b>
            </div>
            <div className="summary__row">
              <span>Average per person</span>
              <b>{saved.length ? `$${Math.round(total / saved.length).toLocaleString('en-US')}` : '—'}</b>
            </div>
            <div className="summary__total">
              <span>Estimated total</span>
              <strong>${total.toLocaleString('en-US')}</strong>
            </div>
            <Link
              to={saved.length ? `/plan?destination=${saved[0].slug}` : '/plan'}
              className="btn btn--primary btn--block"
              style={{ marginTop: 22 }}
            >
              Plan this trip
            </Link>
            {saved.length > 0 && (
              <button
                type="button"
                className="btn btn--ghost btn--block"
                style={{ marginTop: 10 }}
                onClick={() => {
                  clearFavorites()
                  notify('Shortlist cleared')
                }}
              >
                Clear shortlist
              </button>
            )}
            <p className="booking__note">Estimates only, per person, before flights.</p>
          </div>
        </aside>
      </div>
    </>
  )
}
