// Public assets are referenced with root-absolute paths ("/images/x.jpg").
// On GitHub Pages the app is served from a sub-path, so every public asset
// has to be prefixed with Vite's base URL instead of the domain root.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function asset(path) {
  if (!path) return path
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith('data:')) return path
  return `${BASE}${path.startsWith('/') ? '' : '/'}${path}`
}
