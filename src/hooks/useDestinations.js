import { useCallback, useEffect, useState } from 'react'
import destinations from '../data/destinations.json'

/**
 * Loads the destination catalogue the way a real app would: asynchronously,
 * with loading and error states. Add `?fail=1` to the URL to preview the
 * error state without touching the code.
 */
export function useDestinations({ delay = 550 } = {}) {
  const [state, setState] = useState({ data: [], loading: true, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    const shouldFail = new URLSearchParams(window.location.search).get('fail') === '1'

    setState((current) => ({ ...current, loading: true, error: null }))

    const timer = setTimeout(() => {
      if (cancelled) return
      if (shouldFail) {
        setState({ data: [], loading: false, error: 'The catalogue could not be loaded. Check your connection and try again.' })
        return
      }
      setState({ data: destinations, loading: false, error: null })
    }, delay)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [delay, attempt])

  const retry = useCallback(() => setAttempt((value) => value + 1), [])

  return { ...state, retry }
}
