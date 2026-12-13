import { useMemo } from 'react'
import {
  PRIORITY_COLORS,
  PRIORITY_LABELS,
  computeStats,
  formatDate,
  freeMinutesLeft,
  planFor,
  quizStats,
  useStore,
  visibleTasks,
} from '../store.js'
import { Empty, Icon, Progress, countdownText, useNow } from '../components/Ui.jsx'

function leftLabel(minutes) {
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} m`
}

export default function Dashboard({ onNavigate }) {
  const state = useStore()
  const now = useNow()
  const stats = useMemo(() => computeStats(state), [state])
  const quiz = useMemo(() => quizStats(state), [state])
  const left = freeMinutesLeft(state, new Date(now))
  const todayPlan = planFor(state, stats.today)

  const subjectName = (task) =>
    state.subjects.find((subject) => subject.id === task.subjectId)?.name || null

  const nextTasks = visibleTasks(state.tasks, state.subjects)
    .filter((task) => !task.completed)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5)
  const unlocked = stats.badges.filter((badge) => badge.unlocked).length

  return (
    <div className="stack" style={{ gap: 20 }}>
      <div className="grid five">
        <div className="card forest">
          <div className="row" style={{ gap: 8 }}>
            <Icon name="flame" size={18} />
            <span className="small">Study streak</span>
          </div>
          <div className="metric">{stats.streak.current}</div>
          <p className="small muted">
            {stats.streak.current === 1 ? 'day in a row' : 'days in a row'} · best {stats.streak.longest}
          </p>
        </div>
        <div className="card">
          <span className="small">Focus today</span>
          <div className="metric">{stats.focus.todayMinutes} min</div>
          <p className="small muted">{stats.focus.totalHours} h studied in total</p>
        </div>
        <div className="card">
          <span className="small">Open tasks</span>
          <div className="metric">{stats.tasks.open}</div>
          <p className="small muted">
            {stats.tasks.overdue > 0 ? `${stats.tasks.overdue} overdue` : 'Nothing overdue'}
          </p>
        </div>
        <div className="card">
          <span className="small">Free time left today</span>
          <div className="metric">{leftLabel(left)}</div>
          <p className="small muted">Inside your daily limit of {state.settings.dailyLimitHours} h</p>
        </div>
        <div className="card">
          <span className="small">Quiz accuracy</span>
          <div className="metric">{quiz.attempts > 0 ? `${quiz.accuracy}%` : '—'}</div>
          <p className="small muted">
            {quiz.attempts > 0
              ? `${quiz.attempts} ${quiz.attempts === 1 ? 'quiz' : 'quizzes'} done`
              : 'Take a quiz to start'}
          </p>
        </div>
      </div>

      <div className="grid two">
        <section className="card">
          <div className="section-title">
            <h2>Next tasks</h2>
            <button type="button" className="btn quiet small" onClick={() => onNavigate('tasks')}>
              All tasks
            </button>
          </div>
          {nextTasks.length === 0 ? (
            <Empty
              title="No open tasks"
              text="Add an assignment or exam to see it here"
              action={
                <button type="button" className="btn small" onClick={() => onNavigate('tasks')}>
                  Add a task
                </button>
              }
            />
          ) : (
            <div className="list">
              {nextTasks.map((task) => (
                <div className="list-row" key={task.id}>
                  <span className="dot" style={{ background: PRIORITY_COLORS[task.priority], marginTop: 8 }} />
                  <div className="grow">
                    <div className="title">{task.title}</div>
                    <div className="meta">
                      <span>{formatDate(task.dueDate)}</span>
                      <span>{PRIORITY_LABELS[task.priority]}</span>
                      {subjectName(task) ? <span>{subjectName(task)}</span> : null}
                    </div>
                  </div>
                  <span className="countdown">{countdownText(new Date(`${task.dueDate}T23:59:00`).getTime(), now)}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card">
          <div className="section-title">
            <h2>Plan for today</h2>
            <button type="button" className="btn quiet small" onClick={() => onNavigate('planner')}>
              Open planner
            </button>
          </div>
          {todayPlan.length === 0 ? (
            <Empty
              title="No saved plan yet"
              text="Generate a plan from your tasks and free time"
              action={
                <button type="button" className="btn small" onClick={() => onNavigate('planner')}>
                  Build today's plan
                </button>
              }
            />
          ) : (
            <div className="list">
              {todayPlan.map((block) => (
                <div className="list-row" key={block.id}>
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
          )}
        </section>
      </div>

      <section className="card">
        <div className="section-title">
          <h2>Weekly recap</h2>
          <span className="small muted">
            {formatDate(stats.weekly.start)} to {formatDate(stats.weekly.end)}
          </span>
        </div>
        <div className="grid three" style={{ gap: 12 }}>
          <div>
            <div className="metric small">{stats.weekly.hours} h</div>
            <p className="small muted">Studied this week</p>
          </div>
          <div>
            <div className="metric small">{stats.weekly.tasksCompleted}</div>
            <p className="small muted">Tasks completed</p>
          </div>
          <div>
            <div className="metric small">{stats.weekly.focusSessions}</div>
            <p className="small muted">Focus sessions</p>
          </div>
        </div>
        <p className="small muted" style={{ marginTop: 16 }}>
          {stats.weekly.mostStudied
            ? `Most studied subject: ${stats.weekly.mostStudied.name} with ${stats.weekly.mostStudied.hours} h`
            : 'Log a focus session to see your most studied subject'}
        </p>
        <p className="small muted" style={{ marginTop: 4 }}>
          Last week you studied {stats.weekly.previousHours} h.
        </p>
      </section>

      <section className="card">
        <div className="section-title">
          <h2>Achievements</h2>
          <span className="small muted">
            {unlocked} of {stats.badges.length}
          </span>
        </div>
        <div className="badge-grid">
          {stats.badges.map((badge) => (
            <div key={badge.id} className={`badge ${badge.unlocked ? 'unlocked' : ''}`}>
              <span className="badge-icon">
                <Icon name={badge.icon} size={18} />
              </span>
              <strong>{badge.title}</strong>
              <span className="small muted">{badge.description}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="section-title">
          <h2>Subject goals</h2>
          <button type="button" className="btn quiet small" onClick={() => onNavigate('subjects')}>
            Manage subjects
          </button>
        </div>
        {stats.subjects.length === 0 ? (
          <Empty
            title="No subjects yet"
            text="Add a subject and a target to track your progress"
            action={
              <button type="button" className="btn small" onClick={() => onNavigate('subjects')}>
                Add a subject
              </button>
            }
          />
        ) : (
          <div className="list">
            {stats.subjects.slice(0, 4).map((subject) => (
              <div className="list-row" key={subject.id}>
                <span className="dot" style={{ background: subject.color, marginTop: 8 }} />
                <div className="grow">
                  <div className="row between" style={{ gap: 8 }}>
                    <span className="title">{subject.name}</span>
                    <span className="small muted">
                      {subject.studiedHours} of {subject.targetHours} h
                    </span>
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <Progress value={subject.percent} color={subject.color} />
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
