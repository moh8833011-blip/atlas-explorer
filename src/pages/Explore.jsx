import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDestinations } from '../hooks/useDestinations.js'
import { useDebounce } from '../hooks/useDebounce.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import DestinationCard from '../components/DestinationCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { CardSkeletonGrid } from '../components/Skeletons.jsx'
import { EmptyState, ErrorState } from '../components/StatePanel.jsx'
import { Search } from '../components/Icons.jsx'

const categories = ['All', 'Beach', 'Mountains', 'Culture', 'Desert', 'Adventure', 'City']
const regions = ['All', 'Europe', 'Asia', 'Africa', 'Middle East', 'North America', 'Oceania']
const budgets = [
  { value: 'any', label: 'Any price' },
  { value: '500', label: 'Under $500' },
  { value: '1000', label: 'Under $1,000' },
  { value: '1500', label: 'Under $1,500' },
  { value: '2000', label: 'Under $2,000' },
]
const sorts = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'duration', label: 'Shortest trip' },
]

export default function Explore() {
  useDocumentTitle('Explore destinations')
  const { data, loading, error, retry } = useDestinations()
  const [params, setParams] = useSearchParams()

  const query = params.get('q') || ''
  const region = params.get('region') || 'All'
  const category = params.get('category') || 'All'
  const maxPrice = params.get('maxPrice') || 'any'
  const sort = params.get('sort') || 'recommended'

  const [term, setTerm] = useState(query)
  const debouncedTerm = useDebounce(term, 350)

  useEffect(() => {
    if (debouncedTerm === query) return
    const next = new URLSearchParams(params)
    if (debouncedTerm.trim()) next.set('q', debouncedTerm.trim())
    else next.delete('q')
    setParams(next, { replace: true })
  }, [debouncedTerm]) // eslint-disable-line react-hooks/exhaustive-deps

  function setFilter(key, value, emptyValues = ['All', 'any', 'recommended']) {
    const next = new URLSearchParams(params)
    if (!value || emptyValues.includes(value)) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  function resetAll() {
    setTerm('')
    setParams(new URLSearchParams(), { replace: true })
  }

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()

    const list = data.filter((destination) => {
      const matchesQuery =
        !needle ||
        [destination.name, destination.country, destination.region, destination.tagline, ...destination.tags]
          .join(' ')
          .toLowerCase()
          .includes(needle)
      const matchesRegion = region === 'All' || destination.region === region
      const matchesCategory = category === 'All' || destination.categories.includes(category)
      const matchesPrice = maxPrice === 'any' || destination.price <= Number(maxPrice)
      return matchesQuery && matchesRegion && matchesCategory && matchesPrice
    })

    const bySort = {
      recommended: (a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating,
      duration: (a, b) => a.duration - b.duration,
    }

    return [...list].sort(bySort[sort] || bySort.recommended)
  }, [data, query, region, category, maxPrice, sort])

  const hasFilters = Boolean(query || region !== 'All' || category !== 'All' || maxPrice !== 'any')

  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">Explore</span>
          <h1>Find the next one</h1>
          <p>
            Filter by region, category and budget. Everything is client-side, so the results update as you type and the
            filters stay in the URL you can share.
          </p>
        </div>
      </section>

      <div className="filter-bar">
        <div className="container">
          <div className="filter-row">
            <div className="search-input">
              <Search size={17} />
              <input
                type="search"
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="Search destinations, countries, tags…"
                aria-label="Search destinations"
              />
            </div>
            <select className="select" value={region} onChange={(event) => setFilter('region', event.target.value, ['All'])} aria-label="Region">
              {regions.map((item) => (
                <option key={item} value={item}>
                  {item === 'All' ? 'All regions' : item}
                </option>
              ))}
            </select>
            <select className="select" value={maxPrice} onChange={(event) => setFilter('maxPrice', event.target.value)} aria-label="Budget">
              {budgets.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <select className="select" value={sort} onChange={(event) => setFilter('sort', event.target.value)} aria-label="Sort by">
              {sorts.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
          <div className="chips">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={`chip ${category === item ? 'is-active' : ''}`}
                onClick={() => setFilter('category', item, ['All'])}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="results-bar">
            <span>
              {loading ? (
                'Loading destinations…'
              ) : (
                <>
                  <strong>{results.length}</strong> of {data.length} destinations
                  {query && <> for “{query}”</>}
                </>
              )}
            </span>
            {hasFilters && (
              <button type="button" className="chip" onClick={resetAll}>
                Clear filters
              </button>
            )}
          </div>

          {loading && <CardSkeletonGrid count={6} />}

          {!loading && error && <ErrorState message={error} onRetry={retry} />}

          {!loading && !error && results.length === 0 && (
            <EmptyState
              title="No destination fits that yet"
              message="Try a wider budget, another region, or clear the filters and start again."
              action={
                <button type="button" className="btn btn--primary" onClick={resetAll}>
                  Clear all filters
                </button>
              }
            />
          )}

          {!loading && !error && results.length > 0 && (
            <div className="grid grid--3">
              {results.map((destination, index) => (
                <Reveal key={destination.slug} delay={Math.min(index * 45, 240)}>
                  <DestinationCard destination={destination} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
