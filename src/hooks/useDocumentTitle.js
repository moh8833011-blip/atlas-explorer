import { useEffect } from 'react'

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Atlas` : 'Atlas — Discover places worth the trip'
  }, [title])
}
