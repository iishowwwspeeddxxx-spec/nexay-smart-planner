import { useEffect, useState } from 'react'
import {
  COMBINATIONS,
  GRADE_OPTIONS,
  SUBJECT_COLORS,
  addSubject,
  applyCombination,
  deleteSubject,
  updateProfile,
  useStore,
} from '../store.js'
import { Empty, Field, Icon } from '../components/Ui.jsx'

export default function Profile({ onNavigate }) {
  const state = useStore()
  const profile = state.profile
  const [name, setName] = useState(profile.name)
  const [grade, setGrade] = useState(profile.grade)
  const [stream, setStream] = useState(profile.customStream)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [subjectName, setSubjectName] = useState('')
  const [subjectError, setSubjectError] = useState('')

  // The saved profile is the source of truth. Show it again after a reload.
  useEffect(() => {
    setName(profile.name)
    setGrade(profile.grade)
    setStream(profile.customStream)
  }, [profile.name, profile.grade, profile.customStream])

  const combination = profile.combination
  const combo = COMBINATIONS[combination]

  function saveProfile(event) {
    event.preventDefault()
    const next = {}
    if (name.trim().length === 0) next.name = 'Enter your name to save'
    if (!grade) next.grade = 'Select your class'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    updateProfile({ name: name.trim(), grade, customStream: stream.trim() })
    setMessage('Profile saved. It stays on this device after a reload.')
  }

  function chooseCombination(event) {
    const key = event.target.value
    applyCombination(key)
    setErrors({})
    setMessage(
      key === 'Custom'
        ? 'Custom combination selected. Add your own subjects below.'
        : `${key} subjects loaded across the app`,
    )
  }

  function addCustom(event) {
    event.preventDefault()
    const clean = subjectName.trim()
    if (clean.length === 0) {
      setSubjectError('Type a subject name')
      return
    }
    if (clean.length > 60) {
      setSubjectError('Use 60 characters or less')
      return
    }
    if (state.subjects.some((subject) => subject.name.toLowerCase() === clean.toLowerCase())) {
      setSubjectError('This subject already exists')
      return
    }
    const color = SUBJECT_COLORS[state.subjects.length % SUBJECT_COLORS.length]
    addSubject({ name: clean, color, targetHours: 10 })
    setSubjectName('')
    setSubjectError('')
    setMessage(`Added ${clean}. It is saved on this device.`)
  }

  function removeSubject(subject) {
    if (!window.confirm(`Delete "${subject.name}"? Its study time stays in your history.`)) return
    deleteSubject(subject.id)
    setMessage(`Removed ${subject.name}`)
  }

  return (
    <div className="stack" style={{ gap: 20 }}>
      <section className="card">
        <div className="section-title">
          <h2>Student details</h2>
          <span className="small muted">Saved on this device</span>
        </div>

        <form onSubmit={saveProfile} noValidate>
          <div className="form-grid">
            <Field label="Student name" error={errors.name}>
              <input
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  setErrors((current) => ({ ...current, name: '' }))
                }}
                maxLength={60}
                placeholder="Enter your name"
              />
            </Field>
            <Field label="Class or grade" error={errors.grade}>
              <select
                value={grade}
                onChange={(event) => {
                  setGrade(event.target.value)
                  setErrors((current) => ({ ...current, grade: '' }))
                }}
              >
                <option value="">Select your class</option>
                {GRADE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="form-grid" style={{ marginTop: 14 }}>
            <Field
              label="Academic combination"
              hint="Choosing a combination updates your subject list everywhere"
            >
              <select value={COMBINATIONS[combination] ? combination : ''} onChange={chooseCombination}>
                <option value="">Select your stream or custom</option>
                {Object.entries(COMBINATIONS).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Custom stream name" hint="Only for a custom combination">
              <input
                value={stream}
                onChange={(event) => setStream(event.target.value)}
                maxLength={60}
                placeholder="e.g. Science with Kannada"
                disabled={combination !== 'Custom'}
              />
            </Field>
          </div>

          <div className="row" style={{ marginTop: 16 }}>
            <button type="submit" className="btn">
              Save profile
            </button>
          </div>
        </form>

        {combo && combo.subjects.length > 0 ? (
          <p className="small muted" style={{ marginTop: 12 }}>
            {combo.label} loads {combo.subjects.join(', ')}. Study hours stay with subjects that keep the
            same name.
          </p>
        ) : null}
        {message ? (
          <p className="small" style={{ marginTop: 12, fontWeight: 600, color: '#1E5B3F' }} role="status">
            {message}
          </p>
        ) : null}
      </section>

      <section className="card">
        <div className="section-title">
          <h2>Active subjects</h2>
          <span className="small muted">{state.subjects.length} saved</span>
        </div>
        <p className="small muted" style={{ marginBottom: 14 }}>
          These subjects appear in deadlines, the timetable, the focus timer and subject progress.
        </p>

        <form className="row" onSubmit={addCustom} style={{ alignItems: 'flex-start' }} noValidate>
          <div className="field grow">
            <label htmlFor="new-subject">Add a custom subject</label>
            <input
              id="new-subject"
              value={subjectName}
              onChange={(event) => {
                setSubjectName(event.target.value)
                setSubjectError('')
              }}
              maxLength={60}
              placeholder="e.g. Economics, Kannada, Psychology"
            />
            {subjectError ? <span className="error">{subjectError}</span> : null}
          </div>
          <button type="submit" className="btn add-subject">
            <Icon name="plus" size={17} />
            Add subject
          </button>
        </form>

        <div className="list" style={{ marginTop: 16 }}>
          {state.subjects.length === 0 ? (
            <Empty
              title="No subjects yet"
              text="Pick a combination above or add your own subject"
            />
          ) : (
            state.subjects.map((subject) => (
              <div className="list-row" key={subject.id}>
                <span className="dot" style={{ background: subject.color, marginTop: 8 }} />
                <div className="grow">
                  <div className="title">{subject.name}</div>
                  <div className="meta">
                    <span>Target {subject.targetHours} h</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-btn danger"
                  onClick={() => removeSubject(subject)}
                  aria-label={`Delete ${subject.name}`}
                >
                  <Icon name="trash" size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        <button type="button" className="btn quiet small" style={{ marginTop: 12 }} onClick={() => onNavigate('subjects')}>
          Set study targets
        </button>
      </section>
    </div>
  )
}
