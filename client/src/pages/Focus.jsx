import { useEffect, useRef, useState } from 'react'
import { computeStats, formatDate, logFocus, useStore } from '../store.js'
import { Empty, Icon } from '../components/Ui.jsx'
import SubjectPicker from '../components/SubjectPicker.jsx'

const pad = (value) => String(value).padStart(2, '0')

export default function Focus() {
  const state = useStore()
  const stats = computeStats(state)
  const [mode, setMode] = useState('focus')
  const [lengthMin, setLengthMin] = useState(25)
  const [remaining, setRemaining] = useState(25 * 60 * 1000)
  const [running, setRunning] = useState(false)
  const endAt = useRef(0)

  const [subjectId, setSubjectId] = useState('')
  const [custom, setCustom] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function finish() {
    setRunning(false)
    setRemaining(0)
    if (mode === 'break') {
      setMessage('Break finished. Start a focus round when you are ready')
      return
    }
    logFocus({ minutes: lengthMin, subjectId: subjectId || null })
    setMessage(`Logged ${lengthMin} minutes of focus`)
  }

  useEffect(() => {
    if (!running) return undefined
    const timer = setInterval(() => {
      const left = endAt.current - Date.now()
      if (left <= 0) {
        clearInterval(timer)
        finish()
      } else {
        setRemaining(left)
      }
    }, 200)
    return () => clearInterval(timer)
  })

  function start() {
    if (running || remaining === 0) return
    setMessage('')
    endAt.current = Date.now() + remaining
    setRunning(true)
  }

  function pause() {
    if (!running) return
    setRemaining(Math.max(0, endAt.current - Date.now()))
    setRunning(false)
  }

  function reset(minutes = lengthMin) {
    setRunning(false)
    setRemaining(minutes * 60 * 1000)
    setMessage('')
  }

  function chooseMode(next) {
    const minutes = next === 'focus' ? 25 : 5
    setMode(next)
    setLengthMin(minutes)
    reset(minutes)
    setError('')
  }

  function applyCustom(event) {
    event.preventDefault()
    const minutes = Number(custom)
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) {
      setError('Use a whole number of minutes from 1 to 180')
      return
    }
    setError('')
    setMode('custom')
    setLengthMin(minutes)
    reset(minutes)
    setCustom('')
  }

  const total = lengthMin * 60 * 1000
  const percent = total > 0 ? Math.min(100, ((total - remaining) / total) * 100) : 0
  const totalSeconds = Math.max(0, Math.ceil(remaining / 1000))
  const display = `${pad(Math.floor(totalSeconds / 60))}:${pad(totalSeconds % 60)}`
  const radius = 46
  const circumference = 2 * Math.PI * radius
  const modeLabel = mode === 'focus' ? 'Focus session' : mode === 'break' ? 'Short break' : 'Custom session'

  const logs = state.focusLogs.slice().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
  const subject = (id) => state.subjects.find((item) => item.id === id)

  return (
    <div className="stack" style={{ gap: 20 }}>
      <div className="segmented" role="group" aria-label="Timer mode">
        <button type="button" className={mode === 'focus' ? 'active' : ''} onClick={() => chooseMode('focus')}>
          Focus 25
        </button>
        <button type="button" className={mode === 'break' ? 'active' : ''} onClick={() => chooseMode('break')}>
          Break 5
        </button>
        <button type="button" className={mode === 'custom' ? 'active' : ''} onClick={() => setMode('custom')}>
          Custom
        </button>
      </div>

      <div className="grid two" style={{ alignItems: 'start' }}>
        <section className="card">
          <div className="section-title">
            <h2>{modeLabel}</h2>
            <span className="small muted">{lengthMin} min</span>
          </div>

          <div className="timer-face">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r={radius} fill="none" stroke="#C7D6CC" strokeWidth="6" />
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke="#FF2E7E"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - percent / 100)}
                style={{ transition: 'stroke-dashoffset 0.2s linear' }}
              />
            </svg>
            <div className="timer-center">
              <div className="timer-display">{display}</div>
              <p className="small muted">
                {running ? 'In progress' : remaining === 0 ? 'Session complete' : 'Ready'}
              </p>
            </div>
          </div>

          <div className="row" style={{ justifyContent: 'center', marginTop: 22 }}>
            {running ? (
              <button type="button" className="btn" onClick={pause}>
                <Icon name="pause" size={18} />
                Pause
              </button>
            ) : (
              <button type="button" className="btn" onClick={start} disabled={remaining === 0}>
                <Icon name="play" size={18} />
                {remaining === 0 ? 'Finished' : 'Start'}
              </button>
            )}
            <button type="button" className="btn sage" onClick={() => reset()}>
              <Icon name="reset" size={18} />
              Reset
            </button>
          </div>

          {message ? (
            <p className="small" style={{ marginTop: 14, fontWeight: 600, color: '#1E5B3F' }} role="status">
              {message}
            </p>
          ) : null}
          {error ? (
            <p className="form-error" style={{ marginTop: 14 }} role="alert">
              {error}
            </p>
          ) : null}
        </section>

        <section className="card">
          <h2>Session setup</h2>
          <p className="small muted" style={{ marginTop: 6 }}>
            Finished focus rounds are saved to your study stats on this device
          </p>

          <div className="stack" style={{ marginTop: 18 }}>
            <SubjectPicker value={subjectId} onChange={setSubjectId} />

            <form className="field" onSubmit={applyCustom}>
              <label>Custom length in minutes</label>
              <div className="row" style={{ flexWrap: 'nowrap' }}>
                <input
                  type="number"
                  min="1"
                  max="180"
                  step="1"
                  value={custom}
                  onChange={(event) => setCustom(event.target.value)}
                  placeholder="40"
                />
                <button type="submit" className="btn sage">
                  Set
                </button>
              </div>
            </form>

            <div className="grid two" style={{ gap: 10 }}>
              <div className="list-row">
                <div>
                  <strong>{stats.focus.totalHours} h</strong>
                  <div className="small muted">Total focus</div>
                </div>
              </div>
              <div className="list-row">
                <div>
                  <strong>{stats.focus.sessions}</strong>
                  <div className="small muted">Sessions logged</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="card">
        <div className="section-title">
          <h2>Recent focus sessions</h2>
          <span className="small muted">{stats.focus.todayMinutes} min today</span>
        </div>
        {logs.length === 0 ? (
          <Empty title="No focus sessions yet" text="Start the timer and finish a round to log your first session" />
        ) : (
          <div className="list">
            {logs.slice(0, 6).map((log) => (
              <div className="list-row" key={log.id}>
                <Icon name="clock" size={18} />
                <div className="grow">
                  <div className="title">{log.minutes} minutes</div>
                  <div className="meta">
                    <span>{formatDate(log.date)}</span>
                    {subject(log.subjectId) ? (
                      <>
                        <span className="dot" style={{ background: subject(log.subjectId).color }} />
                        <span>{subject(log.subjectId).name}</span>
                      </>
                    ) : (
                      <span>No subject</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
