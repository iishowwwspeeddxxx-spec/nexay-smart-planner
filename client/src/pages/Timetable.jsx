import { useState } from 'react'
import {
  DAY_NAMES,
  addSession,
  deleteSession,
  isTime,
  overlaps,
  updateSession,
  useStore,
} from '../store.js'
import { Empty, Field, Icon, Modal } from '../components/Ui.jsx'
import SubjectPicker from '../components/SubjectPicker.jsx'

const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0]
const SHORT = { 0: 'Sun', 1: 'Mon', 2: 'Tue', 3: 'Wed', 4: 'Thu', 5: 'Fri', 6: 'Sat' }

const emptyForm = (day) => ({
  title: '',
  kind: 'class',
  dayOfWeek: day,
  startTime: '09:00',
  endTime: '10:00',
  subjectId: '',
})

function SessionForm({ initial, sessions, onSubmit, onClose }) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})

  const update = (key) => (event) => {
    const value = event.target.value
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: '' }))
  }

  function submit(event) {
    event.preventDefault()
    const next = {}
    if (values.title.trim().length === 0) next.title = 'Give this session a name'
    if (!isTime(values.startTime)) next.startTime = 'Pick a valid start time'
    if (!isTime(values.endTime)) next.endTime = 'Pick a valid end time'
    if (!next.startTime && !next.endTime && values.endTime <= values.startTime) {
      next.endTime = 'End time must be after the start time'
    }
    if (Object.keys(next).length === 0) {
      const clash = sessions.find(
        (session) =>
          session.id !== initial.id &&
          session.dayOfWeek === Number(values.dayOfWeek) &&
          overlaps(values.startTime, values.endTime, session.startTime, session.endTime),
      )
      if (clash) next.endTime = `This overlaps ${clash.title} (${clash.startTime} to ${clash.endTime})`
    }
    setErrors(next)
    if (Object.keys(next).length > 0) return

    onSubmit({
      title: values.title.trim(),
      kind: values.kind,
      dayOfWeek: Number(values.dayOfWeek),
      startTime: values.startTime,
      endTime: values.endTime,
      subjectId: values.subjectId || null,
    })
    onClose()
  }

  return (
    <form className="stack" onSubmit={submit} noValidate>
      <Field label="Session name" error={errors.title}>
        <input value={values.title} onChange={update('title')} maxLength={120} placeholder="Enter class or study session name" />
      </Field>

      <div className="form-grid">
        <Field label="Type">
          <select value={values.kind} onChange={update('kind')}>
            <option value="class">Class</option>
            <option value="study">Study session</option>
          </select>
        </Field>
        <SubjectPicker
          value={values.subjectId}
          onChange={(subjectId) => setValues((current) => ({ ...current, subjectId }))}
        />
        <Field label="Day">
          <select value={values.dayOfWeek} onChange={update('dayOfWeek')}>
            {DAY_ORDER.map((day) => (
              <option key={day} value={day}>
                {DAY_NAMES[day]}
              </option>
            ))}
          </select>
        </Field>
        <div className="form-spacer" />
        <Field label="Start time" error={errors.startTime}>
          <input type="time" value={values.startTime} onChange={update('startTime')} />
        </Field>
        <Field label="End time" error={errors.endTime}>
          <input type="time" value={values.endTime} onChange={update('endTime')} />
        </Field>
      </div>

      <div className="row">
        <button type="submit" className="btn">
          Save session
        </button>
        <button type="button" className="btn sage" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default function Timetable() {
  const state = useStore()
  const [day, setDay] = useState(new Date().getDay())
  const [editing, setEditing] = useState(null)
  const [error, setError] = useState('')

  const daySessions = state.sessions
    .filter((session) => session.dayOfWeek === day)
    .sort((a, b) => a.startTime.localeCompare(b.startTime))
  const subject = (id) => state.subjects.find((item) => item.id === id)

  function save(values) {
    try {
      if (editing && editing.id) updateSession(editing.id, values)
      else addSession(values)
      setError('')
    } catch {
      setError('Could not save this session')
    }
  }

  function remove(session) {
    if (!window.confirm(`Delete "${session.title}"?`)) return
    deleteSession(session.id)
  }

  const weekCount = state.sessions.length

  return (
    <div className="stack" style={{ gap: 20 }}>
      <div className="row between">
        <p className="muted">Classes and study sessions repeat each week. Overlapping times are blocked.</p>
        <button type="button" className="btn" onClick={() => setEditing(emptyForm(day))}>
          <Icon name="plus" size={18} />
          Add session
        </button>
      </div>

      {error ? (
        <div className="form-error" role="alert">
          {error}
        </div>
      ) : null}

      <div className="day-picker" role="tablist" aria-label="Day of the week">
        {DAY_ORDER.map((value) => {
          const count = state.sessions.filter((session) => session.dayOfWeek === value).length
          return (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={value === day}
              className={value === day ? 'active' : ''}
              onClick={() => setDay(value)}
            >
              {SHORT[value]}
              {count > 0 ? ` ${count}` : ''}
            </button>
          )
        })}
      </div>

      <section className="card">
        <div className="section-title">
          <h2>{DAY_NAMES[day]}</h2>
          <span className="small muted">
            {daySessions.length} on this day · {weekCount} in the week
          </span>
        </div>

        {daySessions.length === 0 ? (
          <Empty
            title="No sessions on this day"
            text="Add a class or a study block to build your week"
            action={
              <button type="button" className="btn small" onClick={() => setEditing(emptyForm(day))}>
                Add session
              </button>
            }
          />
        ) : (
          <div className="list">
            {daySessions.map((session) => (
              <div className="list-row" key={session.id}>
                <div className="plan-time">
                  <strong>{session.startTime}</strong>
                  <span>{session.endTime}</span>
                </div>
                <div className="grow">
                  <div className="title">{session.title}</div>
                  <div className="meta">
                    <span>{session.kind === 'class' ? 'Class' : 'Study session'}</span>
                    {subject(session.subjectId) ? (
                      <>
                        <span className="dot" style={{ background: subject(session.subjectId).color }} />
                        <span>{subject(session.subjectId).name}</span>
                      </>
                    ) : null}
                  </div>
                </div>
                <div className="row" style={{ gap: 6 }}>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() =>
                      setEditing({
                        id: session.id,
                        title: session.title,
                        kind: session.kind,
                        dayOfWeek: session.dayOfWeek,
                        startTime: session.startTime,
                        endTime: session.endTime,
                        subjectId: session.subjectId || '',
                      })
                    }
                    aria-label={`Edit ${session.title}`}
                  >
                    <Icon name="edit" size={16} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn danger"
                    onClick={() => remove(session)}
                    aria-label={`Delete ${session.title}`}
                  >
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <Modal
        open={Boolean(editing)}
        title={editing?.id ? 'Edit session' : 'New session'}
        onClose={() => setEditing(null)}
      >
        {editing ? (
          <SessionForm
            initial={editing}
            sessions={state.sessions}
            onSubmit={save}
            onClose={() => setEditing(null)}
          />
        ) : null}
      </Modal>
    </div>
  )
}
