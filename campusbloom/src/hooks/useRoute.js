import { useCallback, useEffect, useState } from 'react'

// A tiny hash router: the page lives in the URL, e.g. #/students or #/id-cards?student=CB2026001.
// It needs no extra library, and the browser's Back button and refresh both work.
export const PAGES = [
  'dashboard', 'students', 'registration', 'attendance',
  'id-cards', 'analytics', 'notifications', 'settings',
]

function readHash() {
  const raw = window.location.hash.replace(/^#\/?/, '')
  const [path, query = ''] = raw.split('?')
  return {
    path: PAGES.includes(path) ? path : 'dashboard',
    params: Object.fromEntries(new URLSearchParams(query)),
  }
}

export function useRoute() {
  const [route, setRoute] = useState(readHash)

  useEffect(() => {
    const onChange = () => setRoute(readHash())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const navigate = useCallback((path, params) => {
    const query = params ? `?${new URLSearchParams(params)}` : ''
    window.location.hash = `/${path}${query}`
  }, [])

  return { ...route, navigate }
}
