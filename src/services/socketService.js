import { io } from 'socket.io-client'
import { getToken } from './authService'

const BASE_URL = (import.meta.env.VITE_SOCKET_URL || import.meta.env.VITE_API_URL || 'https://api.wingo4all.site').replace(/\/$/, '')
const NAMESPACE = '/seven-up-down'

export function connectSevenUpDownSocket({ onState, onConnect, onDisconnect }) {
  const url = BASE_URL ? `${BASE_URL}${NAMESPACE}` : NAMESPACE
  const token = getToken()
  const socket = io(url, {
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionAttempts: Infinity,
    ...(token ? { auth: { token } } : {}),
  })

  socket.on('connect', () => {
    if (onConnect) onConnect(socket)
  })

  socket.on('disconnect', () => {
    if (onDisconnect) onDisconnect()
  })

  socket.on('seven_up_down:state', (payload) => {
    if (onState && payload) onState(payload)
  })

  return () => {
    socket.off('connect')
    socket.off('disconnect')
    socket.off('seven_up_down:state')
    socket.disconnect()
  }
}
