import { useState } from 'react'
import { SUBJECT_COLORS, addSubject, useStore } from '../store.js'

const CUSTOM = '__custom'

export default function SubjectPicker({ label = 'Subject', value, onChange }) {
  const state = useStore()
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  function choose(event) {
    if (event.target.value === CUSTOM) {
      setAdding(true)
      setError('')
      return
    }
    onChange(event.target.value)
  }

  function add(event) {
    event.preventDefault()
    const clean = name.trim()
    if (clean.length === 0) {
      setError('Type a subject name')
      return
    }
    if (clean.length > 60) {
      setError('Use 60 characters or less')
      return
    }
    if (state.subjects.some((subject) => subject.name.toLowerCase() === clean.toLowerCase())) {
      setError('This subject already exists')
      return
    }
    const color = SUBJECT_COLORS[state.subjects.length % SUBJECT_COLORS.length]
    const subject = addSubject({ name: clean, color, targetHours: 10 })
    onChange(subject.id)
    setName('')
    setError('')
    setAdding(false)
  }

  function cancel() {
    setAdding(false)
    setName('')
    setError('')
  }

  return (
    <div className="field">
      <label>{label}</label>
      <select value={value} onChange={choose}>
        <option value="">No subject</option>
        {state.subjects.map((subject) => (
          <option key={subject.id} value={subject.id}>
            {subject.name}
          </option>
        ))}
        <option value={CUSTOM}>+ Add custom subject</option>
      </select>

      {adding ? (
        <form className="custom-subject" onSubmit={add}>
          <div className="row" style={{ flexWrap: 'nowrap' }}>
            <input
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                setError('')
              }}
              maxLength={60}
              placeholder="Enter subject name"
              aria-label="New subject name"
              autoFocus
            />
            <button type="submit" className="btn sage small">
              Add
            </button>
            <button type="button" className="btn quiet small" onClick={cancel}>
              Cancel
            </button>
          </div>
          {error ? <span className="error">{error}</span> : null}
        </form>
      ) : null}
    </div>
  )
}
