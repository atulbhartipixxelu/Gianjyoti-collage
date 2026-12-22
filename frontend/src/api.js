import { useEffect, useState } from 'react'

const base = import.meta.env.BASE_URL.replace(/\/$/, '')

function prefixPath(path) {
  if (!base || typeof path !== 'string' || !path.startsWith('/') || path.startsWith(`${base}/`)) return path
  return `${base}${path}`
}

function prefixMedia(value) {
  if (typeof value === 'string' && /^\/(storage|gallery|banner|programmes|placeholders|fonts|logo|staff)/.test(value)) {
    return prefixPath(value)
  }
  if (Array.isArray(value)) return value.map(prefixMedia)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, prefixMedia(item)]))
  }
  return value
}

export async function api(path, options = {}) {
  const isForm = typeof FormData !== 'undefined' && options.body instanceof FormData
  const headers = {
    Accept: 'application/json',
    ...(options.body && !isForm ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers || {}),
  }
  const response = await fetch(prefixPath(path), { ...options, headers })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const first = data.errors ? Object.values(data.errors).flat().find(Boolean) : ''
    const error = new Error(data.message || first || 'Something went wrong')
    error.errors = data.errors || {}
    throw error
  }
  return prefixMedia(data)
}

const cache = new Map()
const freshAt = new Map()
const pending = new Map()
const FRESH_MS = 20000
const UPDATE_KEY = 'gj-site-updated'
let cacheGen = 0

export function clearApiCache() {
  cacheGen += 1
  cache.clear()
  freshAt.clear()
  pending.clear()
}

export function notifySiteUpdate() {
  clearApiCache()
  localStorage.setItem(UPDATE_KEY, String(Date.now()))
  window.dispatchEvent(new Event(UPDATE_KEY))
}

let bootHolds = 0
let bootDone = false
let bootTimer = 0

export function holdBoot() {
  if (bootDone) return
  bootHolds += 1
  window.clearTimeout(bootTimer)
}

export function releaseBoot() {
  if (bootDone) return
  bootHolds = Math.max(0, bootHolds - 1)
  if (bootHolds > 0) return
  window.clearTimeout(bootTimer)
  bootTimer = window.setTimeout(() => {
    if (bootHolds === 0) finishBoot()
  }, 80)
}

export function finishBoot() {
  if (bootDone || bootHolds > 0) return
  bootDone = true
  window.clearTimeout(bootTimer)
  const node = document.getElementById('site-boot')
  if (!node) return
  node.classList.add('is-done')
  window.setTimeout(() => node.remove(), 280)
}

export function bootIsHeld() {
  return bootHolds > 0
}

function remember(path, data) {
  cache.set(path, data)
  freshAt.set(path, Date.now())
}

function loadApi(path) {
  if (pending.has(path)) return pending.get(path)
  const gen = cacheGen
  const request = api(path)
    .then((data) => {
      if (gen !== cacheGen) {
        const stale = new Error('stale')
        stale.stale = true
        throw stale
      }
      remember(path, data)
      return data
    })
    .finally(() => {
      if (pending.get(path) === request) pending.delete(path)
    })
  pending.set(path, request)
  return request
}

export function useApi(path) {
  const [state, setState] = useState(() => {
    const hit = cache.get(path)
    return hit
      ? { data: hit, error: null, loading: false }
      : { data: null, error: null, loading: true }
  })

  useEffect(() => {
    let live = true
    const hit = cache.get(path)
    if (hit) setState({ data: hit, error: null, loading: false })
    else setState({ data: null, error: null, loading: true })

    function refresh(showBoot) {
      if (showBoot) holdBoot()
      loadApi(path)
        .then((data) => {
          if (live) setState({ data, error: null, loading: false })
        })
        .catch((error) => {
          if (error?.stale) return
          if (live && !cache.get(path)) setState({ data: null, error: error.message, loading: false })
        })
        .finally(() => {
          if (showBoot && live) releaseBoot()
        })
    }

    if (Date.now() - (freshAt.get(path) || 0) < FRESH_MS) {
      holdBoot()
      releaseBoot()
    } else {
      refresh(true)
    }

    function onStorage(event) {
      if (event.key === UPDATE_KEY) {
        clearApiCache()
        refresh(false)
      }
    }
    function onSiteUpdate() {
      clearApiCache()
      refresh(false)
    }
    function onFocus() {
      if (document.visibilityState === 'hidden') return
      const updated = Number(localStorage.getItem(UPDATE_KEY) || 0)
      const fresh = freshAt.get(path) || 0
      if (updated > fresh) {
        clearApiCache()
        refresh(false)
        return
      }
      if (Date.now() - fresh < 1500) return
      refresh(false)
    }

    window.addEventListener('storage', onStorage)
    window.addEventListener(UPDATE_KEY, onSiteUpdate)
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onFocus)
    return () => {
      live = false
      releaseBoot()
      window.removeEventListener('storage', onStorage)
      window.removeEventListener(UPDATE_KEY, onSiteUpdate)
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onFocus)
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
