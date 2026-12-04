import { useState, useEffect, useRef } from 'react'
import { EMPTY, ROUND_TIME, START_BALANCE, SEED_HISTORY } from '@/constants/game'
import { total, settle, scaleBets } from '@/utils/game'
import { rollDice, randomFace } from '@/services/gameService'
import { load, save, clearAll } from '@/store/persist'

export default function useGame() {
  const [name, setName] = useState(() => load('name', 'Guest12345'))
  const [balance, setBalance] = useState(() => load('balance', START_BALANCE))
  const [history, setHistory] = useState(() => load('history', SEED_HISTORY))
  const [log, setLog] = useState(() => load('log', []))
  const [chip, setChip] = useState(100)
  const [pending, setPending] = useState(EMPTY)
  const [locked, setLocked] = useState(EMPTY)
  const [lastBets, setLastBets] = useState(EMPTY)
  const [timer, setTimer] = useState(ROUND_TIME)
  const [phase, setPhase] = useState('bet')
  const [dice, setDice] = useState([3, 4])
  const [result, setResult] = useState(null)
  const [toast, setToast] = useState('')
  const S = useRef()
  S.current = { phase, timer, locked }

  useEffect(() => { save('name', name) }, [name])
  useEffect(() => { save('balance', balance) }, [balance])
  useEffect(() => { save('history', history) }, [history])
  useEffect(() => { save('log', log) }, [log])

  const say = (m) => { setToast(m); setTimeout(() => setToast(''), 1800) }

  useEffect(() => {
    const id = setInterval(() => {
      const s = S.current
      if (s.phase !== 'bet') return
      if (s.timer > 1) setTimer(s.timer - 1)
      else startRoll(s.locked)
    }, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (phase !== 'roll') return
    const id = setInterval(() => setDice([randomFace(), randomFace()]), 90)
    return () => clearInterval(id)
  }, [phase])

  function startRoll(lockedBets) {
    setPhase('roll'); setTimer(0); setPending(EMPTY)
    setTimeout(() => {
      const [a, b] = rollDice()
      const sum = a + b
      const { zone, win } = settle(lockedBets, sum)
      const bet = total(lockedBets)
      setDice([a, b]); setPhase('result')
      setHistory((hs) => [[a, b], ...hs].slice(0, 30))
      if (bet > 0) {
        setBalance((x) => x + win)
        setLog((l) => [{ id: Date.now(), sum, name: zone.name, bet, win }, ...l].slice(0, 100))
      }
      setResult({ sum, name: zone.name, win, bet })
      setTimeout(() => { setLocked(EMPTY); setResult(null); setPhase('bet'); setTimer(ROUND_TIME) }, 3200)
    }, 1800)
  }

  const canBet = phase === 'bet'
  const addBet = (id) => {
    if (!canBet) return
    if (total(pending) + chip > balance) return say('Balance kam hai')
    setPending({ ...pending, [id]: pending[id] + chip })
  }
  const place = () => {
    if (!canBet) return
    const t = total(pending)
    if (!t) return say('Pehle bet lagao')
    if (t > balance) return say('Balance kam hai')
    setBalance(balance - t)
    setLocked({ down: locked.down + pending.down, lucky: locked.lucky + pending.lucky, up: locked.up + pending.up })
    setLastBets(pending); setPending(EMPTY); say('Bet place ho gayi ✔')
  }
  const scale = (f) => canBet && setPending(scaleBets(pending, f))
  const clear = () => canBet && setPending(EMPTY)
  const repeat = () => canBet && setPending(lastBets)
  const addCoins = () => { setBalance(balance + 1000); say('+₹1000 virtual coins') }
  const resetAll = () => {
    clearAll(); setBalance(START_BALANCE); setHistory(SEED_HISTORY); setLog([]); say('Reset ho gaya')
  }

  return { name, setName, balance, history, log, chip, setChip, pending, locked, timer, phase, dice, result, toast, canBet, addBet, place, scale, clear, repeat, addCoins, resetAll }
}
