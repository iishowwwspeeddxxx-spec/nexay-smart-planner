import { useCallback, useEffect, useMemo, useState } from 'react'
import { computeAlerts, useStore } from '../store.js'
import { Icon, countdownText, useNow } from './Ui.jsx'
import Dashboard from '../pages/Dashboard.jsx'
import Planner from '../pages/Planner.jsx'
import Timetable from '../pages/Timetable.jsx'
import Tasks from '../pages/Tasks.jsx'
import Focus from '../pages/Focus.jsx'
import QuizPage from '../pages/Quiz.jsx'
import Subjects from '../pages/Subjects.jsx'
import Profile from '../pages/Profile.jsx'
import Settings from '../pages/Settings.jsx'

const NAV = [
  { id: 'profile', label: 'Profile', title: 'Student profile', icon: 'user', Page: Profile },
  { id: 'dashboard', label: 'Dashboard', title: 'Dashboard', icon: 'grid', Page: Dashboard },
  { id: 'planner', label: 'Planner', title: 'Daily study plan', icon: 'planner', Page: Planner },
  { id: 'timetable', label: 'Timetable', title: 'Timetable', icon: 'calendar', Page: Timetable },
  { id: 'tasks', label: 'Deadlines', title: 'Deadlines', icon: 'checklist', Page: Tasks },
  { id: 'focus', label: 'Focus', title: 'Focus timer', icon: 'timer', Page: Focus },
  { id: 'quiz', label: 'Quiz', title: 'Quiz practice', icon: 'quiz', Page: QuizPage },
  { id: 'subjects', label: 'Subjects', title: 'Subjects', icon: 'book', Page: Subjects },
  { id: 'settings', label: 'Settings', title: 'Settings', icon: 'reset', Page: Settings },
]

const TABS = NAV.filter((item) => item.id !== 'settings')

function readPage() {
  const id = window.location.hash.replace(/^#\/?/, '')
  return NAV.some((item) => item.id === id) ? id : 'dashboard'
}

export default function Shell() {
  const state = useStore()
  const [page, setPage] = useState(readPage)
  const [dismissed, setDismissed] = useState([])
  const now = useNow()

  useEffect(() => {
    const onHash = () => setPage(readPage())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = useCallback((id) => {
    window.location.hash = `#/${id}`
    setPage(id)
    setDismissed([])
    window.scrollTo({ top: 0 })
  }, [])

  const alerts = useMemo(() => computeAlerts(state, now), [state, now])
  const visibleAlerts = alerts.filter((alert) => !dismissed.includes(alert.id)).slice(0, 4)
  const showAlerts = page === 'dashboard' || page === 'planner'
  const showBanner = showAlerts && (alerts.length === 0 || visibleAlerts.length > 0)

  const active = NAV.find((item) => item.id === page) || NAV[0]
  const Page = active.Page
  const greeting = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="shell">
      <aside className="sidebar">
        <button
          type="button"
          className="wordmark"
          onClick={() => window.dispatchEvent(new Event('nexay:play-intro'))}
          aria-label="Replay the NEXAY intro"
        >
          NEX<span>AY</span>
        </button>
        <nav className="nav" aria-label="Main">
          {TABS.map((item) => (
            <a
              key={item.id}
              href={`#/${item.id}`}
              className={`nav-item ${item.id === page ? 'active' : ''}`}
              aria-current={item.id === page ? 'page' : undefined}
            >
              <Icon name={item.icon} size={19} />
              {item.label}
            </a>
          ))}
        </nav>
        <div className="sidebar-foot">
          <span>Your data stays on this device</span>
          <a className="btn sage small" href="#/settings">
            <Icon name="reset" size={16} />
            Settings
          </a>
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div>
            <h1>{active.title}</h1>
            <p className="greeting">{greeting}</p>
          </div>
          <button
            type="button"
            className={`icon-btn topbar-action ${page === 'settings' ? 'pink' : ''}`}
            onClick={() => go('settings')}
            aria-label="Open settings"
          >
            <Icon name="reset" size={18} />
          </button>
        </div>

        {showBanner ? (
          <section className="alert-banner" aria-live="polite" aria-label="Upcoming deadlines">
            <div className="alert-banner-head">
              <h2>Coming up</h2>
              <span className="small muted">Next deadlines and sessions</span>
            </div>
            {visibleAlerts.length === 0 ? (
              <p className="small muted">
                No upcoming deadlines or sessions yet. Add your schedule or deadlines to get smart
                reminders.
              </p>
            ) : (
            <div className="alert-banner-list">
              {visibleAlerts.map((alert) => (
                <div className="alert-banner-item" key={alert.id}>
                  <span
                    className="alert-dot"
                    style={{ background: alert.tone === 'urgent' ? 'var(--pink)' : 'var(--muted-ink)' }}
                  />
                  <div className="grow">
                    <div className="alert-title">{alert.title}</div>
                    <p className="small">
                      {alert.message}
                      {alert.dueAt ? <span className="countdown"> · {countdownText(alert.dueAt, now)}</span> : null}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="icon-btn quiet"
                    onClick={() => setDismissed((current) => [...current, alert.id])}
                    aria-label={`Dismiss ${alert.message}`}
                  >
                    <Icon name="close" size={15} />
                  </button>
                </div>
              ))}
            </div>
            )}
          </section>
        ) : null}

        <Page onNavigate={go} />
      </main>

      <nav className="mobile-nav" aria-label="Main">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === page ? 'active' : ''}
            onClick={() => go(item.id)}
            aria-current={item.id === page ? 'page' : undefined}
          >
            <Icon name={item.icon} size={20} />
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
