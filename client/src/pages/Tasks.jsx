import { useMemo, useState } from 'react'
import {
  PRIORITY_COLORS,
  PRIORITY_LABELS,
  addTask,
  deleteTask,
  formatDate,
  isRealDate,
  todayStr,
  toggleTask,
  updateTask,
  useStore,
  visibleTasks,
} from '../store.js'
import { Empty, Field, Icon, Modal } from '../components/Ui.jsx'
import SubjectPicker from '../components/SubjectPicker.jsx'

const emptyForm = () => ({
  title: '',
  type: 'assignment',
  dueDate: todayStr(),
  priority: 'medium',
  subjectId: '',
  estimatedMinutes: 45,
})

function TaskForm({ initial, onSubmit, onClose }) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)

  const update = (key) => (event) => {
    const value = event.target.value
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: '' }))
  }

  function submit(event) {
    event.preventDefault()
    const next = {}
    if (values.title.trim().length === 0) next.title = 'Give this task a name'
    if (!isRealDate(values.dueDate)) next.dueDate = 'Pick a valid due date'
    else if (!initial.id && values.dueDate < todayStr()) next.dueDate = 'The due date cannot be in the past'
    const minutes = Number(values.estimatedMinutes)
    if (!Number.isInteger(minutes) || minutes < 15 || minutes > 480) {
      next.estimatedMinutes = 'Use a whole number from 15 to 480 minutes'
    }
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setBusy(true)
    onSubmit({
      title: values.title.trim(),
      type: values.type,
      dueDate: values.dueDate,
      priority: values.priority,
      subjectId: values.subjectId || null,
      estimatedMinutes: minutes,
    })
    onClose()
  }

  return (
    <form className="stack" onSubmit={submit} noValidate>
      <Field label="Task title" error={errors.title}>
        <input value={values.title} onChange={update('title')} maxLength={120} placeholder="Enter task or assignment title" />
      </Field>

      <div className="form-grid">
        <Field label="Type">
          <select value={values.type} onChange={update('type')}>
            <option value="assignment">Assignment</option>
            <option value="exam">Exam</option>
          </select>
        </Field>
        <SubjectPicker
          value={values.subjectId}
          onChange={(subjectId) => setValues((current) => ({ ...current, subjectId }))}
        />
        <Field label="Due date" error={errors.dueDate}>
          <input type="date" value={values.dueDate} onChange={update('dueDate')} />
        </Field>
        <Field label="Priority">
          <select value={values.priority} onChange={update('priority')}>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </Field>
        <Field label="Study time needed" error={errors.estimatedMinutes} hint="In minutes, 15 to 480">
          <input
            type="number"
            min="15"
            max="480"
            step="5"
            value={values.estimatedMinutes}
            onChange={update('estimatedMinutes')}
          />
        </Field>
      </div>

      <div className="row">
        <button type="submit" className="btn" disabled={busy}>
          Save task
        </button>
        <button type="button" className="btn sage" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default function Tasks() {
  const state = useStore()
  const [filter, setFilter] = useState('open')
  const [editing, setEditing] = useState(null)

  const today = todayStr()
  const subjectName = (id) => state.subjects.find((subject) => subject.id === id)?.name || null

  const visible = useMemo(() => {
    const tasks = visibleTasks(state.tasks, state.subjects).sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    if (filter === 'open') return tasks.filter((task) => !task.completed)
    if (filter === 'done') return tasks.filter((task) => task.completed)
    return tasks
  }, [state.tasks, state.subjects, filter])

  function save(values) {
    if (editing && editing.id) updateTask(editing.id, values)
    else addTask(values)
  }

  function remove(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return
    deleteTask(task.id)
  }

  return (
    <div className="stack" style={{ gap: 20 }}>
      <div className="row between">
        <div className="segmented" role="group" aria-label="Filter tasks">
          {[
            ['open', 'Open'],
            ['done', 'Done'],
            ['all', 'All'],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={filter === value ? 'active' : ''}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <button type="button" className="btn" onClick={() => setEditing(emptyForm())}>
          <Icon name="plus" size={18} />
          Add task
        </button>
      </div>

      <section className="card">
        <div className="section-title">
          <h2>Your deadlines</h2>
          <span className="small muted">{visible.length} shown</span>
        </div>

        {visible.length === 0 ? (
          <Empty
            title={filter === 'done' ? 'No completed tasks yet' : 'No deadlines yet'}
            text={
              filter === 'done'
                ? 'Tick a task when you finish it'
                : 'No upcoming deadlines or sessions yet. Add your schedule or deadlines to get smart reminders.'
            }
            action={
              filter !== 'done' ? (
                <button type="button" className="btn small" onClick={() => setEditing(emptyForm())}>
                  Add task
                </button>
              ) : null
            }
          />
        ) : (
          <div className="list">
            {visible.map((task) => {
              const overdue = !task.completed && task.dueDate < today
              return (
                <div className={`list-row ${task.completed ? 'done' : ''}`} key={task.id}>
                  <button
                    type="button"
                    className={`check ${task.completed ? 'on' : ''}`}
                    onClick={() => toggleTask(task.id)}
                    aria-pressed={task.completed}
                    aria-label={task.completed ? `Mark ${task.title} as not done` : `Mark ${task.title} as done`}
                  >
                    {task.completed ? <Icon name="check" size={15} /> : null}
                  </button>
                  <div className="grow">
                    <div className="title">{task.title}</div>
                    <div className="meta">
                      <span>{formatDate(task.dueDate)}</span>
                      <span className="dot" style={{ background: PRIORITY_COLORS[task.priority] }} />
                      <span>{PRIORITY_LABELS[task.priority]}</span>
                      <span>{task.type === 'exam' ? 'Exam' : 'Assignment'}</span>
                      {subjectName(task.subjectId) ? <span>{subjectName(task.subjectId)}</span> : null}
                      {overdue ? <strong className="overdue">Overdue</strong> : null}
                    </div>
                  </div>
                  <div className="row" style={{ gap: 6 }}>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() =>
                        setEditing({
                          id: task.id,
                          title: task.title,
                          type: task.type,
                          dueDate: task.dueDate,
                          priority: task.priority,
                          subjectId: task.subjectId || '',
                          estimatedMinutes: task.estimatedMinutes,
                        })
                      }
                      aria-label={`Edit ${task.title}`}
                    >
                      <Icon name="edit" size={16} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn danger"
                      onClick={() => remove(task)}
                      aria-label={`Delete ${task.title}`}
                    >
                      <Icon name="trash" size={16} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      <Modal open={Boolean(editing)} title={editing?.id ? 'Edit task' : 'New task'} onClose={() => setEditing(null)}>
        {editing ? (
          <TaskForm initial={editing} onSubmit={save} onClose={() => setEditing(null)} />
        ) : null}
      </Modal>
    </div>
  )
}
