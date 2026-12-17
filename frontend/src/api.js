import { useEffect, useState } from 'react'

export async function api(path, options = {}) {
  const isForm = typeof FormData !== 'undefined' && options.body instanceof FormData
  const headers = {
    Accept: 'application/json',
    ...(options.body && !isForm ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers || {}),
  }
  const response = await fetch(path, { ...options, headers })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const error = new Error(data.message || 'Something went wrong')
    error.errors = data.errors || {}
    throw error
  }
  return data
}

export function useApi(path) {
  const [state, setState] = useState({ data: null, error: null, loading: true })

  useEffect(() => {
    let live = true
    setState({ data: null, error: null, loading: true })
    api(path)
      .then((data) => {
        if (live) setState({ data, error: null, loading: false })
      })
      .catch((error) => {
        if (live) setState({ data: null, error: error.message, loading: false })
      })
    return () => {
      live = false
    }
  }, [path])

  return state
}

export function useTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} · Gian Jyoti`
      : 'Gian Jyoti Institute of Bachelor Education'
  }, [title])
}
