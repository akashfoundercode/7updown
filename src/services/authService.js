const BASE_URL = (import.meta.env.VITE_API_URL || import.meta.env.VITE_SOCKET_URL || 'https://api.wingo4all.site').replace(/\/$/, '')

export function getToken() {
  return localStorage.getItem('token') || localStorage.getItem('authToken') || ''
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem('user')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export async function loginUser({ mobile, country_code = '91', password }) {
  try {
    const res = await fetch(`${BASE_URL}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ mobile, country_code, password }),
    })
    const json = await res.json().catch(() => null)
    const ok = res.ok && (json?.status === '200' || json?.status === 200 || json?.data?.token)
    if (!ok) {
      return { ok: false, message: json?.message || 'Invalid mobile or password' }
    }
    const user = json.data || {}
    const token = user.token || json.login_token || ''
    if (token) localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    return {
      ok: true,
      token,
      user,
      balance: Number(user.total_wallet ?? user.wallet ?? json.total_wallet ?? json.wallet ?? 0),
    }
  } catch {
    return { ok: false, message: 'Unable to reach login server' }
  }
}

export function logoutUser() {
  localStorage.removeItem('token')
  localStorage.removeItem('authToken')
  localStorage.removeItem('user')
}
