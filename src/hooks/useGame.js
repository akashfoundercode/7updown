import { useState, useEffect, useRef } from 'react'
import { EMPTY, ROUND_TIME, START_BALANCE, SEED_HISTORY } from '@/constants/game'
import { total, settle, scaleBets } from '@/utils/game'
import { fmt } from '@/utils/format'
import { connectSevenUpDownSocket } from '@/services/socketService'
import { ZONE_CHOICE, OUTCOME_LABEL, fetchState, placeZoneBet, cancelActiveBets, fetchBetHistory, fetchRecentResults } from '@/services/sevenUpDownService'
import { getStoredUser, loginUser, logoutUser } from '@/services/authService'
import { load, save, clearAll } from '@/store/persist'

export default function useGame() {
  const [user, setUser] = useState(() => getStoredUser())
  const [name, setName] = useState(() => getStoredUser()?.username || load('name', 'Guest12345'))
  const [balance, setBalance] = useState(() => load('balance', START_BALANCE))
  const [history, setHistory] = useState(() => load('history', SEED_HISTORY))
  const [log, setLog] = useState(() => load('log', []))
  const [chip, setChip] = useState(10)
  const [pending, setPending] = useState(EMPTY)
  const [locked, setLocked] = useState(EMPTY)
  const [lastBets, setLastBets] = useState(EMPTY)
  const [timer, setTimer] = useState(ROUND_TIME)
  const [phase, setPhase] = useState('bet')
  const [betClosed, setBetClosed] = useState(false)
  const [percentages, setPercentages] = useState(null)
  const [durations, setDurations] = useState({ placeBets: 20, betsClosed: 5, result: 5 })
  const [roundNo, setRoundNo] = useState('')
  const [activePlayers, setActivePlayers] = useState(0)
  const [socketConnected, setSocketConnected] = useState(false)
  const [dice, setDice] = useState([3, 4])
  const [result, setResult] = useState(null)
  const [toast, setToast] = useState('')
  const S = useRef()
  const timersRef = useRef([])
  const toastTimerRef = useRef(null)
  const serverPhaseRef = useRef(null)
  const settledRoundRef = useRef(false)
  const socketRef = useRef(false)
  const roundIdRef = useRef(null)
  const lastServerTickRef = useRef(0)
  const resultDeadlineRef = useRef(0)
  S.current = { phase, timer, locked, betClosed }

  useEffect(() => () => {
    timersRef.current.forEach(clearTimeout)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
  }, [])

  useEffect(() => { save('name', name) }, [name])
  useEffect(() => { save('balance', balance) }, [balance])
  useEffect(() => { save('history', history) }, [history])
  useEffect(() => { save('log', log) }, [log])

  const say = (m) => {
    setToast(m)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(''), 2000)
  }

  const syncResults = async () => {
    const res = await fetchRecentResults()
    if (!res.ok || !res.data) return
    const list = Array.isArray(res.data) ? res.data : (res.data.results || res.data.rounds || [])
    if (list.length) {
      const parsed = list.map((r) => [Number(r.dice_1 ?? r.dice?.[0] ?? 1), Number(r.dice_2 ?? r.dice?.[1] ?? 1)])
      setHistory(parsed.slice(0, 30))
    }
    if (res.data.percentages) setPercentages(res.data.percentages)
  }

  const syncHistory = async () => {
    const res = await fetchBetHistory()
    if (!res.ok || !res.data) return
    const list = Array.isArray(res.data) ? res.data : (res.data.history || res.data.bets || [])
    if (list.length) {
      setLog(list.map((b, i) => {
        const d1 = b.dice_1 ?? b.dice?.[0]
        const d2 = b.dice_2 ?? b.dice?.[1]
        const sum = Number(b.dice_total ?? b.result_number ?? (d1 != null && d2 != null ? Number(d1) + Number(d2) : 0))
        const outcome = b.result_outcome || ''
        return {
          id: b.id || `${Date.now()}-${i}`,
          sum,
          dice: d1 != null && d2 != null ? [Number(d1), Number(d2)] : null,
          name: OUTCOME_LABEL[outcome] || (sum ? (sum < 7 ? '7 DOWN' : sum === 7 ? 'LUCKY 7' : '7 UP') : '-'),
          bet: Number(b.bet_amount ?? b.amount ?? 0),
          win: Number(b.win_amount ?? b.win ?? b.payout ?? 0),
        }
      }).slice(0, 100))
    }
  }

  const applyServerState = (payload) => {
    if (!payload) return
    lastServerTickRef.current = Date.now()
    socketRef.current = true
    setSocketConnected(true)
    const rId = payload.games_no || payload.round_id || payload.roundId
    if (rId) {
      roundIdRef.current = rId
      setRoundNo(String(rId))
    }
    if (payload.durations) setDurations(payload.durations)
    if (payload.activePlayers != null) setActivePlayers(Number(payload.activePlayers))
    const sPhase = payload.phase || payload.state || payload.status
    const sec = Math.max(0, Number(payload.timeRemainingSec ?? payload.timeRemaining ?? 0))
    if (payload.percentages) setPercentages(payload.percentages)

    if (sPhase === 'PLACE_BETS') {
      if (serverPhaseRef.current === 'RESULT' || (rId && settledRoundRef.current && settledRoundRef.current !== rId)) {
        timersRef.current.forEach(clearTimeout)
        timersRef.current = []
        setLocked(EMPTY)
        setResult(null)
        settledRoundRef.current = false
      }
      setBetClosed(false)
      setPhase('bet')
      setTimer(sec)
    } else if (sPhase === 'BETS_CLOSED') {
      setBetClosed(true)
      setPending(EMPTY)
      setPhase('bet')
      setTimer(sec)
    } else if (sPhase === 'RESULT') {
      resultDeadlineRef.current = Date.now() + Math.max(1000, sec * 1000)
      const roundKey = rId || 'result'
      if (settledRoundRef.current !== roundKey) {
        settledRoundRef.current = roundKey
        timersRef.current.forEach(clearTimeout)
        timersRef.current = []
        const d1 = Number(payload.dice_1 ?? payload.dice?.[0] ?? 1)
        const d2 = Number(payload.dice_2 ?? payload.dice?.[1] ?? 1)
        const sum = Number(payload.dice_total ?? d1 + d2)
        const outcomeName = OUTCOME_LABEL[payload.result_outcome]
        const lockedBets = S.current.locked
        const rollMs = sec <= 1 ? 450 : 1200
        setBetClosed(true)
        setPending(EMPTY)
        setDice([d1, d2])
        setPhase('roll')
        setTimer(0)
        const t1 = setTimeout(() => {
          const { zone, win } = settle(lockedBets, sum)
          const bet = total(lockedBets)
          const label = outcomeName || zone.name
          setPhase('result')
          setHistory((hs) => [[d1, d2], ...hs].slice(0, 30))
          if (bet > 0) {
            setBalance((x) => x + win)
            setLog((l) => [{ id: Date.now(), sum, dice: [d1, d2], name: label, bet, win }, ...l].slice(0, 100))
          }
          setResult({ id: Date.now(), sum, name: label, win, bet })
          syncResults()
          syncHistory()
        }, rollMs)
        timersRef.current.push(t1)
      }
    }
    serverPhaseRef.current = sPhase
  }

  useEffect(() => {
    fetchState().then((res) => {
      if (res.ok && res.data) applyServerState(res.data)
    })
    syncResults()
    syncHistory()

    const disconnect = connectSevenUpDownSocket({
      onConnect: () => {
        socketRef.current = true
        setSocketConnected(true)
      },
      onDisconnect: () => {
        socketRef.current = false
        setSocketConnected(false)
      },
      onState: applyServerState,
    })
    return disconnect
  }, [])

  useEffect(() => {
    const syncState = () => fetchState().then((res) => {
      if (res.ok && res.data) applyServerState(res.data)
    })

    const id = setInterval(() => {
      const s = S.current
      const sinceServer = Date.now() - lastServerTickRef.current
      if (sinceServer < 900) return

      if (s.phase === 'bet') {
        if (s.timer > 1) {
          setTimer(s.timer - 1)
          if (sinceServer >= 3000) syncState()
        } else if (!s.betClosed) {
          setBetClosed(true)
          setPending(EMPTY)
          setTimer(durations.betsClosed || 5)
          syncState()
        } else {
          setTimer(0)
          syncState()
        }
      } else if (s.phase === 'result' && Date.now() >= resultDeadlineRef.current) {
        syncState()
      } else if (sinceServer > 1500) {
        syncState()
      }
    }, 1000)
    return () => clearInterval(id)
  }, [durations.betsClosed])

  const canBet = phase === 'bet' && !betClosed && timer > 0
  const timerMax = betClosed ? (durations.betsClosed || 5) : (durations.placeBets || 20)
  const addBet = (id) => {
    if (!canBet) return
    if (total(pending) + chip > balance) return say('Insufficient balance')
    setPending({ ...pending, [id]: pending[id] + chip })
  }
  const place = async () => {
    if (!canBet) return
    const t = total(pending)
    if (!t) return say('Please select a bet first')
    if (t > balance) return say('Insufficient balance')
    const entries = Object.entries(pending).filter(([, amt]) => amt > 0)
    let latestBal = null
    for (const [zoneId, amount] of entries) {
      const res = await placeZoneBet({ choice: ZONE_CHOICE[zoneId], amount, roundId: roundIdRef.current })
      if (!res.ok) return say(res.message || 'Failed to place bet')
      const b = res.data?.balance ?? res.data?.wallet ?? res.data?.recharge
      if (b != null) latestBal = Number(b)
    }
    setBalance(latestBal != null ? latestBal : balance - t)
    setLocked({ down: locked.down + pending.down, lucky: locked.lucky + pending.lucky, up: locked.up + pending.up })
    setLastBets(pending); setPending(EMPTY); say('Bet placed • ' + fmt(t) + ' ✔')
  }
  const cancelBet = async () => {
    if (!canBet) return
    const t = total(locked)
    if (!t) return
    const res = await cancelActiveBets({ roundId: roundIdRef.current })
    if (!res.ok) return say(res.message || 'Failed to cancel bet')
    const b = res.data?.balance ?? res.data?.wallet ?? res.data?.recharge
    setBalance(b != null ? Number(b) : balance + t)
    setLocked(EMPTY)
    say('Bet cancelled & refunded ✔')
  }
  const scale = (f) => canBet && setPending(scaleBets(pending, f))
  const clear = () => canBet && setPending(EMPTY)
  const repeat = () => canBet && setPending(lastBets)
  const addCoins = () => { setBalance(balance + 1000); say('+₹1000 virtual coins') }
  const resetAll = () => {
    clearAll(); setBalance(START_BALANCE); setHistory(SEED_HISTORY); setLog([]); say('Game data reset')
  }
  const login = async (creds) => {
    const res = await loginUser(creds)
    if (!res.ok) return res
    setUser(res.user)
    setName(res.user.username || 'Player')
    setBalance(res.balance)
    syncResults()
    syncHistory()
    say(`Welcome, ${res.user.username || 'Player'} ✔`)
    return res
  }
  const logout = () => {
    logoutUser()
    setUser(null)
    setName('Guest12345')
    setBalance(START_BALANCE)
    say('Logged out')
  }

  return { user, name, setName, balance, history, log, chip, setChip, pending, locked, timer, timerMax, betClosed, percentages, roundNo, activePlayers, socketConnected, phase, dice, result, toast, canBet, addBet, place, cancelBet, scale, clear, repeat, addCoins, resetAll, login, logout }
}
