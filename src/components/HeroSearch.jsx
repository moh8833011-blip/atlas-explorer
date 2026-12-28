import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from './Icons.jsx'

const budgets = [
  { value: 'any', label: 'Any budget' },
  { value: '500', label: 'Under $500' },
  { value: '1000', label: 'Under $1,000' },
  { value: '1500', label: 'Under $1,500' },
]

const regions = ['Anywhere', 'Europe', 'Asia', 'Africa', 'Middle East', 'North America', 'Oceania']

export default function HeroSearch() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('Anywhere')
  const [budget, setBudget] = useState('any')

  function handleSubmit(event) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    if (region !== 'Anywhere') params.set('region', region)
    if (budget !== 'any') params.set('maxPrice', budget)
    navigate(`/explore${params.toString() ? `?${params.toString()}` : ''}`)
  }

  return (
    <form className="search-panel" onSubmit={handleSubmit}>
      <label className="field">
        <span className="field__label">Where to</span>
        <input
          className="field__control"
          placeholder="Try Kyoto, desert, diving…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <label className="field">
        <span className="field__label">Region</span>
        <select className="field__control" value={region} onChange={(event) => setRegion(event.target.value)}>
          {regions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span className="field__label">Budget</span>
        <select className="field__control" value={budget} onChange={(event) => setBudget(event.target.value)}>
          {budgets.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn btn--primary">
        <Search size={17} /> Search
      </button>
    </form>
  )
}
