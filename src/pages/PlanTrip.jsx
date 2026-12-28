import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useDestinations } from '../hooks/useDestinations.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useToast } from '../context/ToastContext.jsx'
import { Check } from '../components/Icons.jsx'

const emptyForm = {
  name: '',
  email: '',
  destination: '',
  startDate: '',
  travellers: '2',
  budget: '',
  notes: '',
}

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Tell us who the trip is for.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = 'That email does not look right.'
  if (!values.destination) errors.destination = 'Pick a destination.'
  if (!values.startDate) errors.startDate = 'Choose a start date.'
  else if (new Date(values.startDate) < new Date(new Date().toDateString())) errors.startDate = 'Pick a date in the future.'
  if (!values.travellers || Number(values.travellers) < 1) errors.travellers = 'At least one traveller.'
  if (values.budget && Number(values.budget) <= 0) errors.budget = 'Budget has to be a positive number.'
  return errors
}

export default function PlanTrip() {
  useDocumentTitle('Plan a trip')
  const [params] = useSearchParams()
  const { data } = useDestinations({ delay: 120 })
  const { notify } = useToast()

  const [values, setValues] = useState({ ...emptyForm, destination: params.get('destination') || '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [submitted, setSubmitted] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      notify('A few fields still need a look')
      return
    }
    setStatus('sending')
    setTimeout(() => {
      setStatus('done')
      setSubmitted({ ...values })
      notify('Request saved. We would be in touch within a day.')
    }, 900)
  }

  const chosen = data.find((item) => item.slug === submitted?.destination)

  if (status === 'done' && submitted) {
    return (
      <div className="container section">
        <div className="form-card success">
          <div className="success__icon">
            <Check size={30} />
          </div>
          <h2>That is a plan, {submitted.name.split(' ')[0]}</h2>
          <p>
            {chosen ? `${chosen.name}, ${chosen.country}` : 'Your destination'} starting{' '}
            {new Date(submitted.startDate).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}{' '}
            for {submitted.travellers} {Number(submitted.travellers) === 1 ? 'traveller' : 'travellers'}. A copy would go
            to {submitted.email}.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                setStatus('idle')
                setValues({ ...emptyForm })
                setSubmitted(null)
              }}
            >
              Plan another
            </button>
            <Link className="btn btn--primary" to="/explore">
              Back to destinations
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">Plan</span>
          <h1>Tell us the shape of the trip</h1>
          <p>
            A short form with real validation: required fields, an email check, and a date that cannot be in the past.
            This demo does not send anything anywhere.
          </p>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: 96 }}>
        <form className="form-card" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className={`form-field ${errors.name ? 'has-error' : ''}`}>
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" value={values.name} onChange={handleChange} placeholder="Mohamed Samy" />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className={`form-field ${errors.email ? 'has-error' : ''}`}>
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={values.email} onChange={handleChange} placeholder="you@example.com" />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className={`form-field ${errors.destination ? 'has-error' : ''}`}>
              <label htmlFor="destination">Destination</label>
              <select id="destination" name="destination" value={values.destination} onChange={handleChange}>
                <option value="">Choose one</option>
                {data.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}, {item.country}
                  </option>
                ))}
              </select>
              {errors.destination && <span className="form-error">{errors.destination}</span>}
            </div>

            <div className={`form-field ${errors.startDate ? 'has-error' : ''}`}>
              <label htmlFor="startDate">Start date</label>
              <input id="startDate" name="startDate" type="date" value={values.startDate} onChange={handleChange} />
              {errors.startDate && <span className="form-error">{errors.startDate}</span>}
            </div>

            <div className={`form-field ${errors.travellers ? 'has-error' : ''}`}>
              <label htmlFor="travellers">Travellers</label>
              <input id="travellers" name="travellers" type="number" min="1" max="12" value={values.travellers} onChange={handleChange} />
              {errors.travellers && <span className="form-error">{errors.travellers}</span>}
            </div>

            <div className={`form-field ${errors.budget ? 'has-error' : ''}`}>
              <label htmlFor="budget">Budget per person (USD)</label>
              <input id="budget" name="budget" type="number" min="0" value={values.budget} onChange={handleChange} placeholder="1500" />
              {errors.budget && <span className="form-error">{errors.budget}</span>}
            </div>

            <div className="form-field form-field--full">
              <label htmlFor="notes">Anything we should know</label>
              <textarea
                id="notes"
                name="notes"
                value={values.notes}
                onChange={handleChange}
                placeholder="Dates are flexible, two of us, we would rather walk than drive…"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send the request'}
            </button>
            <span className="form-note">No account needed. Nothing leaves this browser.</span>
          </div>
        </form>
      </div>
    </>
  )
}
