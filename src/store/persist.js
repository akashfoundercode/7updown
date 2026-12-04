export const load = (key, fallback) => {
  try {
    const v = localStorage.getItem('sud:' + key)
    return v ? JSON.parse(v) : fallback
  } catch (e) { return fallback }
}
export const save = (key, value) => {
  try { localStorage.setItem('sud:' + key, JSON.stringify(value)) } catch (e) { /* ignore */ }
}
export const clearAll = () => {
  try { Object.keys(localStorage).filter((k) => k.startsWith('sud:')).forEach((k) => localStorage.removeItem(k)) } catch (e) { /* ignore */ }
}
