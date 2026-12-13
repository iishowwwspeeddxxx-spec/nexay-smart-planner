import { useMemo, useState } from 'react'
import {
  buildPlan,
  clearPlan,
  formatDate,
  planFor,
  savePlan,
  todayStr,
  useStore,
} from '../store.js'
import { Empty, Field, Icon } from '../components/Ui.jsx'

export default function Planner() {
  const state = useStore()
  const [date, setDate] = useState(todayStr())
  const [preview, setPreview] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const saved = planFor(state, date)
  const blocks = preview && preview.date === date ? preview.blocks : saved
  const allocated = blocks.reduce((sum, block) => sum + block.minutes, 0)
  const budget = Math.round(state.settings.dailyLimitHours * 60)

  const openTasks = useMemo(() => state.tasks.filter((task) => !task.completed).length, [state.tasks])

  function generate() {
    if (date < todayStr()) {
      setError('Pick today or a future date')
      setPreview(null)
      return
    }
    setError('')
    setMessage('')
    setPreview(buildPlan(state, date))
  }

  function save() {
    if (!preview || preview.date !== date) {
      setError('Generate a plan first')
      return
    }
    if (preview.blocks.length === 0) {
      setError('There are no blocks to save')
      return
    }
    savePlan(date, preview.blocks)
    setPreview(null)
    setError('')
    setMessage('Plan saved for this day')
  }

  return (
    <div className="stack" style={{ gap: 20 }}>
      <section className="card">
        <div className="row between">
          <div>
            <h2>Daily study plan</h2>
            <p className="small muted" style={{ marginTop: 4 }}>
              Pending tasks are spread into your free time, most urgent first, inside your {state.settings.dailyLimitHours} h limit.
            </p>
          </div>
        </div>

        <div className="form-grid" style={{ marginTop: 18 }}>
          <Field label="Plan date">
            <input
              type="date"
              value={date}
              min={todayStr()}
              onChange={(event) => {
                setDate(event.target.value || todayStr())
                setPreview(null)
                setMessage('')
                setError('')
              }}
            />
          </Field>
          <Field label="Study window" hint={`${state.settings.studyStart} to ${state.settings.studyEnd}`}>
            <input type="text" value={`${state.settings.dailyLimitHours} h per day`} readOnly />
          </Field>
        </div>

        <div className="row" style={{ marginTop: 16 }}>
          <button type="button" className="btn" onClick={generate}>
            <Icon name="sparkles" size={17} />
            Generate plan
          </button>
          <button type="button" className="btn sage" onClick={save} disabled={!preview || preview.date !== date}>
            Save plan
          </button>
          {saved.length > 0 ? (
            <button
              type="button"
              className="btn quiet"
              onClick={() => {
                clearPlan(date)
                setPreview(null)
                setMessage('Saved plan removed for this day')
              }}
            >
              Remove saved plan
            </button>
          ) : null}
        </div>

        {error ? (
          <p className="form-error" style={{ marginTop: 14 }} role="alert">
            {error}
          </p>
        ) : null}
        {message ? (
          <p className="small" style={{ marginTop: 14, fontWeight: 600, color: '#1E5B3F' }} role="status">
            {message}
          </p>
        ) : null}
      </section>

      {openTasks === 0 ? (
        <section className="card">
          <Empty
            title="No pending tasks"
            text="Add a task with a due date and the planner will fill your day"
          />
        </section>
      ) : blocks.length === 0 ? (
        <section className="card">
          <Empty
            title={preview ? 'No free window on this day' : 'No plan for this day yet'}
            text={
              preview
                ? 'Your timetable fills the study window. Try another date or change the window in settings.'
                : 'Generate a plan to spread your tasks across your free time'
            }
          />
        </section>
      ) : (
        <section className="card">
          <div className="section-title">
            <h2>{formatDate(date)}</h2>
            <span className="small muted">
              {allocated} of {budget} min planned
            </span>
          </div>
          <div style={{ marginBottom: 14 }}>
            <div className="progress" aria-hidden="true">
              <span style={{ width: `${Math.min(100, Math.round((allocated / budget) * 100))}%` }} />
            </div>
          </div>
          <div className="list">
            {blocks.map((block, index) => (
              <div className="list-row" key={block.id || `${block.startTime}-${index}`}>
                <div className="plan-time">
                  <strong>{block.startTime}</strong>
                  <span>{block.endTime}</span>
                </div>
                <div className="grow">
                  <div className="title">{block.title}</div>
                  <div className="meta">
                    <span>{block.minutes} min</span>
                    {block.subjectName ? <span>{block.subjectName}</span> : null}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {preview && preview.unplaced.length > 0 ? (
            <p className="small muted" style={{ marginTop: 14 }}>
              Not fully placed in today's limit:{' '}
              {preview.unplaced.map((item) => `${item.title} (${item.remainingMinutes} min left)`).join(', ')}.
            </p>
          ) : null}
          {!preview && saved.length > 0 ? (
            <p className="small muted" style={{ marginTop: 14 }}>
              This is your saved plan. Generate a new preview to replace it.
            </p>
          ) : null}
        </section>
      )}
    </div>
  )
}
