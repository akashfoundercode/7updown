const BASE_URL = (import.meta.env.VITE_API_URL || import.meta.env.VITE_SOCKET_URL || 'https://api.wingo4all.site').replace(/\/$/, '')

export const ZONE_CHOICE = { down: 1, lucky: 2, up: 3 }
export const OUTCOME_LABEL = { '7down': '7 DOWN', '7lucky': 'LUCKY 7', '7up': '7 UP' }

function getHeaders() {
  const headers = { 'Content-Type': 'application/json' }
  const token = localStorage.getItem('token') || localStorage.getItem('authToken') || ''
  if (token) headers.Authorization = token.startsWith('Bearer ') ? token : `Bearer ${token}`
  return headers
}

async function request(path, options = {}) {
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      credentials: 'include',
      headers: getHeaders(),
      ...options,
    })
    const data = await res.json().catch(() => null)
    if (!res.ok) {
      return { ok: false, offline: false, status: res.status, message: data?.message || data?.error || `Request failed (${res.status})`, data }
    }
    return { ok: true, data: data?.data ?? data }
  } catch {
    return { ok: false, offline: true, message: 'Server unreachable' }
  }
}

export function fetchState() {
  return request('/api/seven_up_down/state')
}

export function placeZoneBet({ choice, amount, roundId }) {
  return request('/api/seven_up_down/bet', {
    method: 'POST',
    body: JSON.stringify({
      choice,
      bet_type: choice,
      option: choice,
      amount,
      bet_amount: amount,
      game_id: 15,
      ...(roundId ? { round_id: roundId } : {}),
    }),
  })
}

export function cancelActiveBets({ roundId } = {}) {
  return request('/api/seven_up_down/cancel', {
    method: 'POST',
    body: JSON.stringify({
      game_id: 15,
      ...(roundId ? { round_id: roundId } : {}),
    }),
  })
}

export function fetchBetHistory() {
  return request('/api/seven_up_down/history')
}

export function fetchRecentResults() {
  return request('/api/seven_up_down/results')
}
