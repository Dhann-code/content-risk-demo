const STORAGE_KEY = 'content-risk-demo-state'

export function loadState(fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function resetState(fallback) {
  saveState(fallback)
}
