import { useState } from 'react'
import { DEFAULT_SETTINGS, isTime, loadSample, resetAll, toMinutes, updateSettings, useStore } from '../store.js'
import { Field, Icon } from '../components/Ui.jsx'

export default function Settings() {
  const { settings, tasks, subjects, sessions, focusLogs } = useStore()
  const [confirmReset, setConfirmReset] = useState(false)
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})

  function saveStudyWindow(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const start = String(form.get('studyStart'))
    const end = String(form.get('studyEnd'))
    const limit = Number(form.get('dailyLimitHours'))
    const next = {}

    if (!isTime(start)) next.studyStart = 'Pick a valid start time'
    if (!isTime(end)) next.studyEnd = 'Pick a valid end time'
    if (!next.studyStart && !next.studyEnd && toMinutes(end) <= toMinutes(start)) {
      next.studyEnd = 'The end time must be after the start time'
    }
    if (!Number.isFinite(limit) || limit < 0.5 || limit > 12) {
      next.dailyLimitHours = 'Use a number from 0.5 to 12 hours'
    }
    setErrors(next)
    if (Object.keys(next).length > 0) {
      setMessage('')
      return
    }

    updateSettings({ studyStart: start, studyEnd: end, dailyLimitHours: limit })
    setMessage('Study settings saved')
  }

  function doReset() {
    resetAll()
    setConfirmReset(false)
    setMessage('All data was cleared. Add your first task to start again.')
  }

  function restoreSamples() {
    loadSample()
    setConfirmReset(false)
    setMessage('Sample data is back')
  }

  const counts = `${subjects.length} subjects · ${tasks.length} tasks · ${sessions.length} sessions · ${focusLogs.length} focus logs`

  return (
    <div className="stack" style={{ gap: 20 }}>
      <section className="card">
        <div className="section-title">
          <h2>Daily study settings</h2>
          <span className="small muted">Used by the planner</span>
        </div>
        <p className="small muted" style={{ marginBottom: 16 }}>
          Set the hours you can study and the most minutes you want to plan each day.
        </p>
        <form onSubmit={saveStudyWindow} noValidate>
          <div className="form-grid">
            <Field label="Study window starts" error={errors.studyStart}>
              <input type="time" name="studyStart" defaultValue={settings.studyStart} />
            </Field>
            <Field label="Study window ends" error={errors.studyEnd}>
              <input type="time" name="studyEnd" defaultValue={settings.studyEnd} />
            </Field>
            <Field label="Daily limit in hours" error={errors.dailyLimitHours} hint="0.5 to 12 hours">
              <input
                type="number"
                name="dailyLimitHours"
                min="0.5"
                max="12"
                step="0.5"
                defaultValue={settings.dailyLimitHours}
              />
            </Field>
          </div>
          <div className="row" style={{ marginTop: 16 }}>
            <button type="submit" className="btn">
              Save settings
            </button>
            <button
              type="button"
              className="btn sage"
              onClick={() => {
                updateSettings({ ...DEFAULT_SETTINGS })
                setErrors({})
                setMessage('Settings are back to the defaults')
              }}
            >
              Use defaults
            </button>
          </div>
        </form>
        {message ? (
          <p className="small" style={{ marginTop: 14, fontWeight: 600, color: '#1E5B3F' }} role="status">
            {message}
          </p>
        ) : null}
      </section>

      <section className="card">
        <div className="section-title">
          <h2>Your data</h2>
          <span className="small muted">Saved in this browser</span>
        </div>
        <p className="small muted">
          NEXAY keeps every subject, task, session and focus minute in this browser. No account is needed.
          <br />
          {counts}
        </p>

        <div className="row" style={{ marginTop: 16 }}>
          <button type="button" className="btn sage" onClick={restoreSamples}>
            <Icon name="sparkles" size={17} />
            Load sample data
          </button>
          <button
            type="button"
            className="btn ghost-danger"
            onClick={() => {
              setConfirmReset(true)
              setMessage('')
            }}
          >
            <Icon name="trash" size={17} />
            Reset all data
          </button>
        </div>

        {confirmReset ? (
          <div className="confirm-box" role="alertdialog" aria-label="Confirm reset">
            <strong>Delete every task, subject and focus minute?</strong>
            <p className="small">This cannot be undone. The app will open empty.</p>
            <div className="row">
              <button type="button" className="btn" onClick={doReset}>
                Yes, reset everything
              </button>
              <button type="button" className="btn sage" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
            </div>
          </div>
        ) : null}
      </section>

      <section className="card">
        <div className="section-title">
          <h2>Intro animation</h2>
          <span className="small muted">For demos</span>
        </div>
        <p className="small muted" style={{ marginBottom: 14 }}>
          The app opens straight to this dashboard. Play the 3D NEXAY intro when you record a demo.
        </p>
        <button
          type="button"
          className="btn sage"
          onClick={() => window.dispatchEvent(new Event('nexay:play-intro'))}
        >
          <Icon name="play" size={17} />
          Play intro
        </button>
      </section>
    </div>
  )
}
