import { createContext, useContext, useMemo, useState } from 'react'
import { MODERATORS, SEED_TICKETS, hydrateTickets } from '../data/mock'
import { loadState, resetState, saveState } from '../utils/storage'

const defaultState = {
  role: null,
  moderatorId: null,
  tickets: SEED_TICKETS,
}

function normalizeState(raw) {
  return {
    ...raw,
    tickets: hydrateTickets(raw.tickets),
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, setState] = useState(() => normalizeState(loadState(defaultState)))

  function persist(next) {
    const normalized = normalizeState(next)
    setState(normalized)
    saveState(normalized)
  }
  function login(role, moderatorId = null) {
    persist({ ...state, role, moderatorId })
  }

  function logout() {
    persist({ ...defaultState, tickets: state.tickets })
  }

  function assignTicket(ticketId, moderatorId) {
    persist({
      ...state,
      tickets: state.tickets.map((t) =>
        t.id === ticketId
          ? { ...t, assigneeId: moderatorId, status: 'in_progress' }
          : t,
      ),
    })
  }

  function submitReview(ticketId, result) {
    persist({
      ...state,
      tickets: state.tickets.map((t) =>
        t.id === ticketId
          ? { ...t, status: result === 'approve' ? 'approved' : 'rejected' }
          : t,
      ),
    })
  }

  function resetDemo() {
    resetState(defaultState)
    setState(defaultState)
  }
  const metrics = useMemo(() => {
    return MODERATORS.map((mod) => {
      const mine = state.tickets.filter((t) => t.assigneeId === mod.id)
      const done = mine.filter(
        (t) => t.status === 'approved' || t.status === 'rejected',
      )
      const active = mine.filter((t) => t.status === 'in_progress')
      return {
        ...mod,
        done: done.length,
        active: active.length,
        avgMin: done.length ? 18 + mod.id.charCodeAt(4) % 8 : 0,
      }
    })
  }, [state.tickets])

  const value = {
    ...state,
    metrics,
    login,
    logout,
    assignTicket,
    submitReview,
    resetDemo,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
