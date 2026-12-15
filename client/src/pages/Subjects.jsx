import { useState } from 'react'
import {
  SUBJECT_COLORS,
  addSubject,
  deleteSubject,
  subjectProgress,
  updateSubject,
  useStore,
} from '../store.js'
import { Empty, Field, Icon, Modal, Progress } from '../components/Ui.jsx'

const emptyForm = () => ({ name: '', color: SUBJECT_COLORS[0], targetHours: 10 })

function SubjectForm({ initial, onSubmit, onClose }) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})

  const update = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }))
    setErrors((current) => ({ ...current, [key]: '' }))
  }

  function submit(event) {
    event.preventDefault()
    const next = {}
    if (values.name.trim().length === 0) next.name = 'Give this subject a name'
    const hours = Number(values.targetHours)
    if (!Number.isFinite(hours) || hours < 0 || hours > 1000) {
      next.targetHours = 'Use a target from 0 to 1000 hours'
    }
    setErrors(next)
    if (Object.keys(next).length > 0) return

    onSubmit({ name: values.name.trim(), color: values.color, targetHours: hours })
    onClose()
  }

  return (
    <form className="stack" onSubmit={submit} noValidate>
      <Field label="Subject name" error={errors.name}>
        <input value={values.name} onChange={update('name')} maxLength={60} placeholder="Enter subject name" />
      </Field>

      <Field label="Target study hours" error={errors.targetHours} hint="How many hours you want to reach this term">
        <input type="number" min="0" max="1000" step="0.5" value={values.targetHours} onChange={update('targetHours')} />
      </Field>

      <div className="field">
        <label>Colour</label>
        <div className="row" style={{ gap: 8 }}>
          {SUBJECT_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              className="swatch"
              onClick={() => setValues((current) => ({ ...current, color }))}
              aria-label={`Use colour ${color}`}
              aria-pressed={values.color === color}
              style={{
                background: color,
                outline: values.color === color ? '3px solid #0F2117' : 'none',
              }}
            />
          ))}
        </div>
      </div>

      <div className="row">
        <button type="submit" className="btn">
          Save subject
        </button>
        <button type="button" className="btn sage" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default function Subjects() {
  const state = useStore()
  const [editing, setEditing] = useState(null)
  const subjects = subjectProgress(state)

  const totalTarget = subjects.reduce((sum, subject) => sum + subject.targetHours, 0)
  const totalStudied = subjects.reduce((sum, subject) => sum + subject.studiedHours, 0)
  const overall = totalTarget > 0 ? Math.min(100, Math.round((totalStudied / totalTarget) * 100)) : 0

  function save(values) {
    if (editing && editing.id) updateSubject(editing.id, values)
    else addSubject(values)
  }

  function remove(subject) {
    if (!window.confirm(`Delete "${subject.name}"? Its study time stays in your history but is no longer linked.`)) {
      return
    }
    deleteSubject(subject.id)
  }

  return (
    <div className="stack" style={{ gap: 20 }}>
      <div className="row between">
        <p className="muted">Set a target for each subject. Focus sessions count toward it.</p>
        <button type="button" className="btn" onClick={() => setEditing(emptyForm())}>
          <Icon name="plus" size={18} />
          Add subject
        </button>
      </div>

      {subjects.length > 0 ? (
        <div className="card forest">
          <div className="row between">
            <div>
              <div className="metric">{Math.round(totalStudied * 10) / 10} h</div>
              <p className="small muted">Studied of {Math.round(totalTarget * 10) / 10} h target</p>
            </div>
            <strong>{overall}%</strong>
          </div>
          <div style={{ marginTop: 14 }}>
            <Progress value={overall} />
          </div>
        </div>
      ) : null}

      {subjects.length === 0 ? (
        <div className="card">
          <Empty
            title="No subjects yet"
            text="Add your first subject to track study hours against a goal"
            action={
              <button type="button" className="btn small" onClick={() => setEditing(emptyForm())}>
                Add subject
              </button>
            }
          />
        </div>
      ) : (
        <div className="grid two">
          {subjects.map((subject) => (
            <section className="card" key={subject.id}>
              <div className="row between">
                <div className="row" style={{ gap: 10 }}>
                  <span className="dot" style={{ background: subject.color, width: 12, height: 12 }} />
                  <h3>{subject.name}</h3>
                </div>
                <div className="row" style={{ gap: 6 }}>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() =>
                      setEditing({
                        id: subject.id,
                        name: subject.name,
                        color: subject.color,
                        targetHours: subject.targetHours,
                      })
                    }
                    aria-label={`Edit ${subject.name}`}
                  >
                    <Icon name="edit" size={16} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn danger"
                    onClick={() => remove(subject)}
                    aria-label={`Delete ${subject.name}`}
                  >
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              </div>

              <div className="row between" style={{ marginTop: 14 }}>
                <span className="small muted">
                  {subject.studiedHours} h of {subject.targetHours} h
                </span>
                <strong>{subject.percent}%</strong>
              </div>
              <div style={{ marginTop: 8 }}>
                <Progress value={subject.percent} color={subject.color} />
              </div>
            </section>
          ))}
        </div>
      )}

      <Modal
        open={Boolean(editing)}
        title={editing?.id ? 'Edit subject' : 'New subject'}
        onClose={() => setEditing(null)}
      >
        {editing ? <SubjectForm initial={editing} onSubmit={save} onClose={() => setEditing(null)} /> : null}
      </Modal>
    </div>
  )
}
