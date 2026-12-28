import { Alert, Search } from './Icons.jsx'

export function ErrorState({ message, onRetry }) {
  return (
    <div className="state" role="alert">
      <div className="state__icon">
        <Alert size={26} />
      </div>
      <h3>Something went wrong</h3>
      <p>{message}</p>
      <button type="button" className="btn btn--primary" onClick={onRetry}>
        Try again
      </button>
    </div>
  )
}

export function EmptyState({ title = 'Nothing matched that', message, action }) {
  return (
    <div className="state">
      <div className="state__icon">
        <Search size={26} />
      </div>
      <h3>{title}</h3>
      <p>{message}</p>
      {action}
    </div>
  )
}
