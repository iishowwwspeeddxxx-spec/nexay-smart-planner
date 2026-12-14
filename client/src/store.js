import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'nexay.planner.v2'
const DATA_VERSION = 2

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
export const PRIORITY_LABELS = { low: 'Low priority', medium: 'Medium priority', high: 'High priority' }
export const PRIORITY_COLORS = { low: '#5C7A67', medium: '#B98900', high: '#FF2E7E' }
export const SUBJECT_COLORS = ['#FF2E7E', '#2E7D5B', '#B98900', '#3E6F8E', '#7A4E9E', '#5C7A67']
export const DEFAULT_SETTINGS = { dailyLimitHours: 3, studyStart: '16:00', studyEnd: '21:00' }
export const EMPTY_PROFILE = { name: '', grade: '', combination: '', customStream: '' }
export const GRADE_OPTIONS = ['Class 9', 'Class 10', 'Class 11', 'Class 12', 'Undergraduate']
export const COMBINATIONS = {
  PCMB: {
    label: 'PCMB (Physics, Chemistry, Mathematics, Biology)',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English'],
  },
  PCMC: {
    label: 'PCMC (Physics, Chemistry, Mathematics, Computer Science)',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science', 'English'],
  },
  Commerce: {
    label: 'Commerce (Accountancy, Business Studies, Economics)',
    subjects: ['Accountancy', 'Business Studies', 'Economics', 'English'],
  },
  Arts: {
    label: 'Arts / Humanities (History, Political Science, Geography)',
    subjects: ['History', 'Political Science', 'Geography', 'English'],
  },
  Custom: { label: 'Custom combination', subjects: [] },
}

/* ----------------------------- date helpers ----------------------------- */

const pad = (value) => String(value).padStart(2, '0')

export function todayStr(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function addDays(dateStr, days) {
  const [y, m, d] = dateStr.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  date.setDate(date.getDate() + days)
  return todayStr(date)
}

export function daysBetween(fromStr, toStr) {
  const [y1, m1, d1] = fromStr.split('-').map(Number)
  const [y2, m2, d2] = toStr.split('-').map(Number)
  return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86400000)
}

export function mondayOf(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number)
  const offset = (new Date(y, m - 1, d).getDay() + 6) % 7
  return addDays(dateStr, -offset)
}

export function formatDate(dateStr) {
  const [y, m, d] = String(dateStr).split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

export function isRealDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value))) return false
  const [y, m, d] = value.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d
}

export function isTime(value) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(String(value))
}

export function toMinutes(hhmm) {
  const [h, m] = String(hhmm).split(':').map(Number)
  return h * 60 + m
}

export function toTime(totalMinutes) {
  const clamped = Math.max(0, Math.min(23 * 60 + 59, Math.round(totalMinutes)))
  return `${pad(Math.floor(clamped / 60))}:${pad(clamped % 60)}`
}

export function overlaps(aStart, aEnd, bStart, bEnd) {
  return toMinutes(aStart) < toMinutes(bEnd) && toMinutes(bStart) < toMinutes(aEnd)
}

function clampNumber(value, min, max, fallback) {
  const number = Number(value)
  if (!Number.isFinite(number)) return fallback
  return Math.min(max, Math.max(min, number))
}

function createId(prefix) {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return `${prefix}-${crypto.randomUUID()}`
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

/* ------------------------------- empty state ------------------------------ */

/** A clean state for a first-time visitor: no profile, no subjects, no tasks,
    no sessions, no focus minutes and no quizzes. */
export function emptyState() {
  return {
    version: DATA_VERSION,
    settings: { ...DEFAULT_SETTINGS },
    profile: { ...EMPTY_PROFILE },
    subjects: [],
    tasks: [],
    sessions: [],
    focusLogs: [],
    planBlocks: [],
    quizzes: [],
    customQuestions: [],
  }
}

/* --------------------------- storage and state ---------------------------- */

const isObject = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value)
const asArray = (value) => (Array.isArray(value) ? value : [])

/** Clean saved state field by field. Old data keeps its values, and a missing
    field falls back to its default only for that field. */
function normalizeState(raw) {
  const stored = isObject(raw) ? raw : {}
  const storedSettings = isObject(stored.settings) ? stored.settings : {}
  const settings = {
    dailyLimitHours: clampNumber(storedSettings.dailyLimitHours, 0.5, 12, DEFAULT_SETTINGS.dailyLimitHours),
    studyStart: isTime(storedSettings.studyStart) ? storedSettings.studyStart : DEFAULT_SETTINGS.studyStart,
    studyEnd: isTime(storedSettings.studyEnd) ? storedSettings.studyEnd : DEFAULT_SETTINGS.studyEnd,
  }
  if (toMinutes(settings.studyEnd) <= toMinutes(settings.studyStart)) {
    settings.studyStart = DEFAULT_SETTINGS.studyStart
    settings.studyEnd = DEFAULT_SETTINGS.studyEnd
  }

  const profile = isObject(stored.profile) ? stored.profile : {}

  const next = {
    version: DATA_VERSION,
    settings,
    profile: {
      name: typeof profile.name === 'string' ? profile.name.slice(0, 60) : '',
      grade: GRADE_OPTIONS.includes(profile.grade) ? profile.grade : '',
      combination: COMBINATIONS[profile.combination] ? profile.combination : '',
      customStream: typeof profile.customStream === 'string' ? profile.customStream.slice(0, 60) : '',
    },
    subjects: asArray(stored.subjects)
      .filter((item) => item && typeof item.name === 'string')
      .map((item) => ({
        id: String(item.id || createId('sub')),
        name: String(item.name).slice(0, 60),
        color: /^#[0-9A-Fa-f]{6}$/.test(item.color) ? item.color : SUBJECT_COLORS[0],
        targetHours: clampNumber(item.targetHours, 0, 1000, 10),
      })),
    tasks: asArray(stored.tasks)
      .filter((item) => item && typeof item.title === 'string')
      .map((item) => ({
        id: String(item.id || createId('task')),
        title: String(item.title).slice(0, 120),
        subjectId: item.subjectId ? String(item.subjectId) : null,
        type: item.type === 'exam' ? 'exam' : 'assignment',
        dueDate: isRealDate(item.dueDate) ? item.dueDate : todayStr(),
        priority: ['low', 'medium', 'high'].includes(item.priority) ? item.priority : 'medium',
        estimatedMinutes: clampNumber(item.estimatedMinutes, 15, 480, 45),
        completed: Boolean(item.completed),
        completedDate: isRealDate(item.completedDate) ? item.completedDate : null,
      })),
    sessions: asArray(stored.sessions)
      .filter((item) => item && typeof item.title === 'string')
      .map((item) => ({
        id: String(item.id || createId('ses')),
        title: String(item.title).slice(0, 120),
        subjectId: item.subjectId ? String(item.subjectId) : null,
        kind: item.kind === 'study' ? 'study' : 'class',
        dayOfWeek: clampNumber(item.dayOfWeek, 0, 6, 1),
        startTime: isTime(item.startTime) ? item.startTime : '09:00',
        endTime: isTime(item.endTime) ? item.endTime : '10:00',
      })),
    focusLogs: asArray(stored.focusLogs)
      .filter((item) => item && Number.isFinite(Number(item.minutes)))
      .map((item) => ({
        id: String(item.id || createId('log')),
        minutes: Math.round(clampNumber(item.minutes, 1, 600, 25)),
        subjectId: item.subjectId ? String(item.subjectId) : null,
        date: isRealDate(item.date) ? item.date : todayStr(),
      })),
    planBlocks: asArray(stored.planBlocks)
      .filter((item) => item && isTime(item.startTime) && isTime(item.endTime))
      .map((item) => ({
        id: String(item.id || createId('plan')),
        date: isRealDate(item.date) ? item.date : todayStr(),
        taskId: item.taskId ? String(item.taskId) : null,
        title: String(item.title || 'Study block').slice(0, 140),
        subjectName: item.subjectName ? String(item.subjectName).slice(0, 60) : null,
        startTime: item.startTime,
        endTime: item.endTime,
        minutes: clampNumber(item.minutes, 5, 480, 30),
      })),
    quizzes: asArray(stored.quizzes)
      .filter((item) => item && typeof item.chapter === 'string')
      .map((item) => {
        const total = Math.max(1, Math.round(clampNumber(item.total, 1, 100, 1)))
        return {
          id: String(item.id || createId('quiz')),
          subjectId: item.subjectId ? String(item.subjectId) : null,
          subjectName: String(item.subjectName || '').slice(0, 60),
          chapter: String(item.chapter).slice(0, 80),
          total,
          correct: Math.round(clampNumber(item.correct, 0, total, 0)),
          date: isRealDate(item.date) ? item.date : todayStr(),
        }
      }),
    customQuestions: asArray(stored.customQuestions)
      .filter(
        (item) =>
          item &&
          typeof item.question === 'string' &&
          Array.isArray(item.options) &&
          item.options.length === 4,
      )
      .map((item) => ({
        id: String(item.id || createId('q')),
        subjectName: String(item.subjectName || '').slice(0, 60),
        chapter: String(item.chapter || '').slice(0, 80),
        question: String(item.question).slice(0, 240),
        options: item.options.map((option) => String(option || '').slice(0, 160)),
        answer: Math.round(clampNumber(item.answer, 0, 3, 0)),
        explanation: String(item.explanation || '').slice(0, 240),
      })),
  }

  // Earlier versions filled the app with demo tasks, sessions and focus logs.
  // Drop them, so only the student's own data stays in storage.
  next.tasks = next.tasks.filter((item) => !isSeedItem(item))
  next.sessions = next.sessions.filter((item) => !isSeedItem(item))
  next.focusLogs = next.focusLogs.filter((item) => !isSeedItem(item))
  const activeNames = new Set(next.subjects.map((subject) => subject.name.toLowerCase()))
  next.planBlocks = next.planBlocks.filter(
    (block) => !block.subjectName || activeNames.has(block.subjectName.toLowerCase()),
  )
  return next
}

/** True for any item the app seeded for a stream, old or new storage. */
export function isSeedItem(item) {
  if (!item) return false
  return item.isDefaultSeed === true || isDemoItem(item)
}

/** Deadlines the student can see: tasks with no subject, plus tasks that
    belong to one of the active subjects. */
export function visibleTasks(tasks, subjects) {
  const activeIds = new Set(subjects.map((subject) => subject.id))
  return tasks.filter((task) => !task.subjectId || activeIds.has(task.subjectId))
}

/** Starter items use demo ids; old sample ids are task-N, ses-N and log-N. */
function isDemoItem(item) {
  if (!item) return false
  if (item.demo === true) return true
  const id = String(item.id || '')
  return id.startsWith('demo-') || /^(task|ses|log)-\d+$/.test(id)
}

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return normalizeState(JSON.parse(raw))
  } catch {
    return null
  }
}

function writeStorage(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage can be full or blocked. The app keeps working for this session.
  }
}

/* Load saved data first. A clean empty state is used only when this browser
   has no saved data yet, so a reload never replaces the student's own data. */
let state = (() => {
  let hasSavedData = false
  try {
    hasSavedData = localStorage.getItem(STORAGE_KEY) != null
  } catch {
    hasSavedData = false
  }

  const stored = hasSavedData ? readStorage() : null
  if (stored) {
    // Write the cleaned state back, so removed seed deadlines leave storage too.
    writeStorage(stored)
    return stored
  }

  const blank = emptyState()
  // Keep unreadable saved data in place instead of overwriting it.
  if (!hasSavedData) writeStorage(blank)
  return blank
})()

const listeners = new Set()

function commit(next) {
  state = next
  writeStorage(state)
  listeners.forEach((listener) => listener())
}

/** Write the current state to localStorage right now. */
export function persistState() {
  writeStorage(state)
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const getSnapshot = () => state

export function useStore() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}

export function getState() {
  return state
}

/* ---------------------------------- actions -------------------------------- */

export function addTask(input) {
  commit({
    ...state,
    tasks: [
      ...state.tasks,
      {
        id: createId('task'),
        title: input.title.trim().slice(0, 120),
        subjectId: input.subjectId || null,
        type: input.type === 'exam' ? 'exam' : 'assignment',
        dueDate: input.dueDate,
        priority: ['low', 'medium', 'high'].includes(input.priority) ? input.priority : 'medium',
        estimatedMinutes: clampNumber(input.estimatedMinutes, 15, 480, 45),
        completed: false,
        completedDate: null,
      },
    ],
  })
}

export function updateTask(id, input) {
  commit({
    ...state,
    tasks: state.tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            title: input.title.trim().slice(0, 120),
            subjectId: input.subjectId || null,
            type: input.type === 'exam' ? 'exam' : 'assignment',
            dueDate: input.dueDate,
            priority: ['low', 'medium', 'high'].includes(input.priority) ? input.priority : 'medium',
            estimatedMinutes: clampNumber(input.estimatedMinutes, 15, 480, 45),
          }
        : task,
    ),
  })
}

export function toggleTask(id) {
  const today = todayStr()
  commit({
    ...state,
    tasks: state.tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed, completedDate: task.completed ? null : today }
        : task,
    ),
  })
}

export function deleteTask(id) {
  commit({
    ...state,
    tasks: state.tasks.filter((task) => task.id !== id),
    planBlocks: state.planBlocks.filter((block) => block.taskId !== id),
  })
}

export function addSubject(input) {
  const subject = {
    id: createId('sub'),
    name: input.name.trim().slice(0, 60),
    color: input.color || SUBJECT_COLORS[0],
    targetHours: clampNumber(input.targetHours, 0, 1000, 10),
  }
  commit({ ...state, subjects: [...state.subjects, subject] })
  return subject
}

export function updateProfile(patch) {
  // A stream change in the same save must clear the old stream starters too.
  if (patch.combination && patch.combination !== state.profile.combination) {
    applyCombination(patch.combination)
    const { combination, ...rest } = patch
    if (Object.keys(rest).length > 0) commit({ ...state, profile: { ...state.profile, ...rest } })
    return
  }
  commit({ ...state, profile: { ...state.profile, ...patch } })
}

/** Drop starter content of the old stream and load the new stream's own demo
    tasks, sessions and focus logs. Real user data is kept. */
export function applyCombination(key) {
  const combo = COMBINATIONS[key]
  if (!combo) return

  const existing = new Map(state.subjects.map((subject) => [subject.name.toLowerCase(), subject]))
  const usedColors = new Set()
  const subjects =
    key === 'Custom'
      ? state.subjects
      : combo.subjects.map((name) => {
          const found = existing.get(name.toLowerCase())
          if (found) return found
          const color =
            SUBJECT_COLORS.find(
              (option) => !state.subjects.some((item) => item.color === option) && !usedColors.has(option),
            ) || SUBJECT_COLORS[usedColors.size % SUBJECT_COLORS.length]
          usedColors.add(color)
          return { id: createId('sub'), name, color, targetHours: 10 }
        })

  const activeIds = new Set(subjects.map((subject) => subject.id))
  const withoutSeed = (items) => items.filter((item) => !isSeedItem(item))
  const clearMissingSubject = (item) =>
    item.subjectId && !activeIds.has(item.subjectId) ? { ...item, subjectId: null } : item
  const subjectNames = new Set(subjects.map((subject) => subject.name.toLowerCase()))

  commit({
    ...state,
    subjects,
    tasks: withoutSeed(state.tasks).map(clearMissingSubject),
    sessions: withoutSeed(state.sessions).map(clearMissingSubject),
    focusLogs: withoutSeed(state.focusLogs).map(clearMissingSubject),
    planBlocks: state.planBlocks.filter(
      (block) => !block.subjectName || subjectNames.has(block.subjectName.toLowerCase()),
    ),
    profile: { ...state.profile, combination: key },
  })
}

export function updateSubject(id, input) {
  commit({
    ...state,
    subjects: state.subjects.map((subject) =>
      subject.id === id
        ? {
            ...subject,
            name: input.name.trim().slice(0, 60),
            color: input.color || subject.color,
            targetHours: clampNumber(input.targetHours, 0, 1000, subject.targetHours),
          }
        : subject,
    ),
  })
}

export function deleteSubject(id) {
  commit({
    ...state,
    subjects: state.subjects.filter((item) => item.id !== id),
    tasks: state.tasks.map((task) => (task.subjectId === id ? { ...task, subjectId: null } : task)),
    sessions: state.sessions.map((session) =>
      session.subjectId === id ? { ...session, subjectId: null } : session,
    ),
    focusLogs: state.focusLogs.map((log) => (log.subjectId === id ? { ...log, subjectId: null } : log)),
  })
}

export function addSession(input) {
  commit({
    ...state,
    sessions: [
      ...state.sessions,
      {
        id: createId('ses'),
        title: input.title.trim().slice(0, 120),
        subjectId: input.subjectId || null,
        kind: input.kind === 'study' ? 'study' : 'class',
        dayOfWeek: Number(input.dayOfWeek),
        startTime: input.startTime,
        endTime: input.endTime,
      },
    ],
  })
}

export function updateSession(id, input) {
  commit({
    ...state,
    sessions: state.sessions.map((session) =>
      session.id === id
        ? {
            ...session,
            title: input.title.trim().slice(0, 120),
            subjectId: input.subjectId || null,
            kind: input.kind === 'study' ? 'study' : 'class',
            dayOfWeek: Number(input.dayOfWeek),
            startTime: input.startTime,
            endTime: input.endTime,
          }
        : session,
    ),
  })
}

export function deleteSession(id) {
  commit({ ...state, sessions: state.sessions.filter((session) => session.id !== id) })
}

export function logFocus({ minutes, subjectId }) {
  commit({
    ...state,
    focusLogs: [
      ...state.focusLogs,
      {
        id: createId('log'),
        minutes: Math.round(clampNumber(minutes, 1, 180, 25)),
        subjectId: subjectId || null,
        date: todayStr(),
      },
    ],
  })
}

export function updateSettings(patch) {
  commit({ ...state, settings: { ...state.settings, ...patch } })
}

export function savePlan(date, blocks) {
  const stored = blocks.map((block) => ({
    id: block.id || createId('plan'),
    date,
    taskId: block.taskId || null,
    title: block.title,
    subjectName: block.subjectName || null,
    startTime: block.startTime,
    endTime: block.endTime,
    minutes: block.minutes,
  }))
  commit({
    ...state,
    planBlocks: [...state.planBlocks.filter((block) => block.date !== date), ...stored],
  })
}

export function clearPlan(date) {
  commit({ ...state, planBlocks: state.planBlocks.filter((block) => block.date !== date) })
}

export function resetAll() {
  commit(emptyState())
}

/* ---------------------------------- planning ------------------------------- */

function freeIntervals(startMin, endMin, busy) {
  const merged = busy
    .map(([start, end]) => [Math.max(start, 0), Math.min(end, 24 * 60)])
    .sort((a, b) => a[0] - b[0])
  const out = []
  let cursor = startMin
  for (const [busyStart, busyEnd] of merged) {
    if (busyEnd <= cursor) continue
    if (busyStart > cursor) out.push([cursor, Math.min(busyStart, endMin)])
    cursor = Math.max(cursor, busyEnd)
    if (cursor >= endMin) break
  }
  if (cursor < endMin) out.push([cursor, endMin])
  return out.filter(([start, end]) => end - start >= 15)
}

function busyOnDay(source, weekday, date) {
  const fromSessions = source.sessions
    .filter((session) => session.dayOfWeek === weekday)
    .map((session) => [toMinutes(session.startTime), toMinutes(session.endTime)])
  const fromPlans = source.planBlocks
    .filter((block) => block.date === date)
    .map((block) => [toMinutes(block.startTime), toMinutes(block.endTime)])
  return [...fromSessions, ...fromPlans]
}

/** Spread open tasks into free time, most urgent first, inside the daily limit. */
export function buildPlan(source, date) {
  const weekday = new Date(`${date}T00:00:00`).getDay()
  const dayStart = toMinutes(source.settings.studyStart)
  const dayEnd = toMinutes(source.settings.studyEnd)
  const budget = Math.round(Number(source.settings.dailyLimitHours) * 60)

  const windows = freeIntervals(
    dayStart,
    dayEnd,
    source.sessions
      .filter((session) => session.dayOfWeek === weekday)
      .map((session) => [toMinutes(session.startTime), toMinutes(session.endTime)]),
  ).map(([start, end]) => ({ start, end }))

  const today = todayStr()
  const subjectById = new Map(source.subjects.map((subject) => [subject.id, subject]))

  const ranked = visibleTasks(source.tasks, source.subjects)
    .filter((task) => !task.completed)
    .map((task) => {
      const daysLeft = daysBetween(today, task.dueDate)
      const weight = task.priority === 'high' ? 3 : task.priority === 'medium' ? 2 : 1
      return { ...task, daysLeft, score: weight / Math.max(daysLeft, 0.5) }
    })
    .sort((a, b) => b.score - a.score || a.dueDate.localeCompare(b.dueDate))

  const blocks = []
  const unplaced = []
  let allocated = 0

  for (const task of ranked) {
    let need = Math.max(30, Number(task.estimatedMinutes) || 30)

    while (need > 0 && allocated < budget) {
      const window = windows.find((item) => item.end - item.start >= 15)
      if (!window) break
      const chunk = Math.min(30, need, window.end - window.start, budget - allocated)
      if (chunk < 15) break

      const block = {
        taskId: task.id,
        title: task.title,
        subjectName: subjectById.get(task.subjectId)?.name || null,
        startTime: toTime(window.start),
        endTime: toTime(window.start + chunk),
        minutes: chunk,
      }
      const last = blocks[blocks.length - 1]
      if (last && last.taskId === task.id && last.endTime === block.startTime) {
        last.endTime = block.endTime
        last.minutes += chunk
      } else {
        blocks.push(block)
      }

      window.start += chunk
      allocated += chunk
      need -= chunk
    }

    if (need > 0) unplaced.push({ id: task.id, title: task.title, remainingMinutes: need })
  }

  blocks.sort((a, b) => a.startTime.localeCompare(b.startTime))
  return {
    date,
    blocks,
    budgetMinutes: budget,
    allocatedMinutes: allocated,
    freeMinutes: windows.reduce((sum, window) => sum + (window.end - window.start), 0),
    unplaced,
  }
}

/* ----------------------------------- stats --------------------------------- */

function minutesOnDate(source, date) {
  return source.focusLogs.filter((log) => log.date === date).reduce((sum, log) => sum + log.minutes, 0)
}

function minutesBetween(source, from, to) {
  return source.focusLogs
    .filter((log) => log.date >= from && log.date <= to)
    .reduce((sum, log) => sum + log.minutes, 0)
}

export function subjectProgress(source) {
  const totals = new Map()
  for (const log of source.focusLogs) {
    if (!log.subjectId) continue
    totals.set(log.subjectId, (totals.get(log.subjectId) || 0) + log.minutes)
  }
  return source.subjects.map((subject) => {
    const minutes = totals.get(subject.id) || 0
    const studiedHours = Math.round((minutes / 60) * 100) / 100
    return {
      ...subject,
      studiedHours,
      percent:
        subject.targetHours > 0
          ? Math.min(100, Math.round((studiedHours / subject.targetHours) * 1000) / 10)
          : 0,
    }
  })
}

export function streakInfo(source) {
  const dates = new Set()
  for (const log of source.focusLogs) dates.add(log.date)
  for (const task of source.tasks) if (task.completed && task.completedDate) dates.add(task.completedDate)
  for (const quiz of source.quizzes || []) dates.add(quiz.date)

  const today = todayStr()
  let cursor = dates.has(today) ? today : addDays(today, -1)
  let current = 0
  while (dates.has(cursor)) {
    current += 1
    cursor = addDays(cursor, -1)
  }

  const sorted = [...dates].sort()
  let longest = 0
  let run = 0
  let previous = null
  for (const day of sorted) {
    run = previous && daysBetween(previous, day) === 1 ? run + 1 : 1
    longest = Math.max(longest, run)
    previous = day
  }

  return { current, longest: Math.max(longest, current), activeToday: dates.has(today) }
}

const BADGES = [
  { id: 'first_task', title: 'First step', description: 'Complete your first task', icon: 'check' },
  { id: 'tasks_5', title: 'Task runner', description: 'Complete 5 tasks', icon: 'checklist' },
  { id: 'tasks_25', title: 'Deadline master', description: 'Complete 25 tasks', icon: 'trophy' },
  { id: 'focus_10', title: 'Deep focus', description: 'Finish 10 focus sessions', icon: 'timer' },
  { id: 'hours_10', title: 'Ten hours in', description: 'Study for 10 hours', icon: 'clock' },
  { id: 'hours_50', title: 'Fifty hours', description: 'Study for 50 hours', icon: 'clock' },
  { id: 'streak_7', title: 'Week streak', description: 'Study 7 days in a row', icon: 'flame' },
]

export function computeStats(source) {
  const today = todayStr()
  const weekStart = mondayOf(today)
  const previousStart = addDays(weekStart, -7)
  const previousEnd = addDays(weekStart, -1)

  const totalMinutes = source.focusLogs.reduce((sum, log) => sum + log.minutes, 0)
  const weekMinutes = minutesBetween(source, weekStart, today)
  const tasks = visibleTasks(source.tasks, source.subjects)
  const completedTasks = tasks.filter((task) => task.completed)
  const completedThisWeek = completedTasks.filter(
    (task) => task.completedDate && task.completedDate >= weekStart && task.completedDate <= today,
  ).length
  const overdue = tasks.filter((task) => !task.completed && task.dueDate < today).length

  const streak = streakInfo(source)
  const subjectMinutes = new Map()
  for (const log of source.focusLogs) {
    if (!log.subjectId) continue
    subjectMinutes.set(log.subjectId, (subjectMinutes.get(log.subjectId) || 0) + log.minutes)
  }
  let mostStudied = null
  for (const subject of source.subjects) {
    const minutes = subjectMinutes.get(subject.id) || 0
    if (minutes > 0 && (!mostStudied || minutes > mostStudied.minutes)) {
      mostStudied = { name: subject.name, color: subject.color, minutes }
    }
  }

  const badges = BADGES.map((badge) => {
    let unlocked = false
    if (badge.id === 'first_task') unlocked = completedTasks.length >= 1
    if (badge.id === 'tasks_5') unlocked = completedTasks.length >= 5
    if (badge.id === 'tasks_25') unlocked = completedTasks.length >= 25
    if (badge.id === 'focus_10') unlocked = source.focusLogs.length >= 10
    if (badge.id === 'hours_10') unlocked = totalMinutes >= 600
    if (badge.id === 'hours_50') unlocked = totalMinutes >= 3000
    if (badge.id === 'streak_7') unlocked = streak.longest >= 7
    return { ...badge, unlocked }
  })

  return {
    today,
    streak,
    focus: {
      totalHours: Math.round((totalMinutes / 60) * 10) / 10,
      todayMinutes: minutesOnDate(source, today),
      weekHours: Math.round((weekMinutes / 60) * 10) / 10,
      sessions: source.focusLogs.length,
    },
    tasks: {
      total: tasks.length,
      completed: completedTasks.length,
      open: tasks.length - completedTasks.length,
      overdue,
      completedThisWeek,
    },
    subjects: subjectProgress(source),
    badges,
    weekly: {
      start: weekStart,
      end: today,
      hours: Math.round((weekMinutes / 60) * 10) / 10,
      tasksCompleted: completedThisWeek,
      focusSessions: source.focusLogs.filter((log) => log.date >= weekStart && log.date <= today).length,
      mostStudied: mostStudied
        ? {
            name: mostStudied.name,
            color: mostStudied.color,
            hours: Math.round((mostStudied.minutes / 60) * 10) / 10,
          }
        : null,
      previousHours: Math.round((minutesBetween(source, previousStart, previousEnd) / 60) * 10) / 10,
    },
  }
}

/* ---------------------------------- alerts --------------------------------- */

function timestampFor(dateStr, hhmm) {
  const [y, m, d] = dateStr.split('-').map(Number)
  const [h, min] = hhmm.split(':').map(Number)
  return new Date(y, m - 1, d, h, min).getTime()
}

export function computeAlerts(source, now = Date.now()) {
  const today = todayStr()
  const alerts = []
  const activeIds = new Set(source.subjects.map((subject) => subject.id))

  for (const task of visibleTasks(source.tasks, source.subjects)) {
    if (task.completed) continue
    const days = daysBetween(today, task.dueDate)
    const dueAt = timestampFor(task.dueDate, '23:59')
    if (days < 0) {
      alerts.push({
        id: `task-${task.id}`,
        tone: 'urgent',
        title: `${Math.abs(days)} day${Math.abs(days) === 1 ? '' : 's'} overdue`,
        message: task.title,
        dueAt,
      })
    } else if (days === 0) {
      alerts.push({ id: `task-${task.id}`, tone: 'urgent', title: 'Due today', message: task.title, dueAt })
    } else if (days === 1) {
      alerts.push({ id: `task-${task.id}`, tone: 'soon', title: 'Due tomorrow', message: task.title, dueAt })
    } else if (days <= 3) {
      alerts.push({
        id: `task-${task.id}`,
        tone: 'soon',
        title: `Due in ${days} days`,
        message: task.title,
        dueAt,
      })
    }
  }

  const weekday = new Date(`${today}T00:00:00`).getDay()
  const todaysSessions = source.sessions.filter(
    (item) => item.dayOfWeek === weekday && (!item.subjectId || activeIds.has(item.subjectId)),
  )
  for (const session of todaysSessions) {
    const startAt = timestampFor(today, session.startTime)
    const endAt = timestampFor(today, session.endTime)
    if (now >= startAt && now < endAt) {
      alerts.push({
        id: `session-${session.id}`,
        tone: 'active',
        title: 'Session in progress',
        message: `${session.title} until ${session.endTime}`,
        dueAt: endAt,
      })
    } else if (startAt > now && startAt - now <= 3600000) {
      alerts.push({
        id: `session-${session.id}`,
        tone: 'soon',
        title: 'Starts soon',
        message: `${session.title} at ${session.startTime}`,
        dueAt: startAt,
      })
    }
  }

  return alerts.sort((a, b) => a.dueAt - b.dueAt).slice(0, 8)
}

/** Free study minutes left today, limited by the daily study budget. */
export function freeMinutesLeft(source, now = new Date()) {
  const date = todayStr(now)
  const weekday = now.getDay()
  const dayStart = toMinutes(source.settings.studyStart)
  const dayEnd = toMinutes(source.settings.studyEnd)
  const nowMin = now.getHours() * 60 + now.getMinutes()
  const from = Math.max(dayStart, nowMin)
  if (from >= dayEnd) return 0

  const windows = freeIntervals(from, dayEnd, busyOnDay(source, weekday, date))
  const free = windows.reduce((sum, [start, end]) => sum + (end - start), 0)
  const usedToday = minutesOnDate(source, date)
  const budgetLeft = Math.max(0, Math.round(Number(source.settings.dailyLimitHours) * 60) - usedToday)
  return Math.max(0, Math.min(free, budgetLeft))
}

/* ----------------------------------- quiz ---------------------------------- */

/** Save one finished quiz. It also counts as study for today's streak. */
export function saveQuizResult(input) {
  const total = Math.max(1, Math.round(Number(input.total) || 1))
  const correct = Math.min(total, Math.max(0, Math.round(Number(input.correct) || 0)))
  const entry = {
    id: createId('quiz'),
    subjectId: input.subjectId || null,
    subjectName: (input.subjectName || '').trim().slice(0, 60),
    chapter: (input.chapter || '').trim().slice(0, 80),
    total,
    correct,
    date: todayStr(),
  }
  commit({ ...state, quizzes: [...(state.quizzes || []), entry] })
  return entry
}

/** Add a student's own question to the practice bank. */
export function addCustomQuestion(input) {
  const entry = {
    id: createId('q'),
    subjectName: input.subjectName.trim().slice(0, 60),
    chapter: input.chapter.trim().slice(0, 80),
    question: input.question.trim().slice(0, 240),
    options: input.options.map((option) => option.trim().slice(0, 160)),
    answer: Math.round(Number(input.answer) || 0),
    explanation: (input.explanation || '').trim().slice(0, 240),
  }
  commit({ ...state, customQuestions: [...(state.customQuestions || []), entry] })
  return entry
}

/** Add one revision task per weak chapter, due tomorrow, so it shows in Deadlines
    and in the planner. */
export function scheduleRevision(input) {
  const dueDate = addDays(todayStr(), 1)
  const tasks = input.map((item) => ({
    id: createId('task'),
    title: `${item.chapter} revision`.slice(0, 120),
    subjectId: item.subjectId || null,
    type: 'assignment',
    dueDate,
    priority: 'high',
    estimatedMinutes: 45,
    completed: false,
    completedDate: null,
  }))
  commit({ ...state, tasks: [...state.tasks, ...tasks] })
  return tasks
}

const statusFor = (percent) => {
  if (percent >= 80) return 'Mastered'
  if (percent >= 50) return 'Good Progress'
  return 'Needs Revision'
}

/** Overall quiz accuracy, subject history and chapter history. */
export function quizStats(source) {
  const quizzes = (source.quizzes || []).slice()
  const totals = { attempts: quizzes.length, questions: 0, correct: 0 }
  const bySubject = new Map()
  const byChapter = new Map()

  for (const quiz of quizzes) {
    totals.questions += quiz.total
    totals.correct += quiz.correct

    const subjectKey = quiz.subjectName.toLowerCase()
    const subject = bySubject.get(subjectKey) || {
      subjectName: quiz.subjectName,
      subjectId: quiz.subjectId,
      attempts: 0,
      questions: 0,
      correct: 0,
    }
    subject.attempts += 1
    subject.questions += quiz.total
    subject.correct += quiz.correct
    subject.subjectId = quiz.subjectId || subject.subjectId
    bySubject.set(subjectKey, subject)

    const chapterKey = `${subjectKey}::${quiz.chapter.toLowerCase()}`
    const chapter = byChapter.get(chapterKey) || {
      chapter: quiz.chapter,
      subjectName: quiz.subjectName,
      subjectId: quiz.subjectId,
      attempts: 0,
      questions: 0,
      correct: 0,
    }
    chapter.attempts += 1
    chapter.questions += quiz.total
    chapter.correct += quiz.correct
    chapter.subjectId = quiz.subjectId || chapter.subjectId
    byChapter.set(chapterKey, chapter)
  }

  const withPercent = (item) => {
    const percent = item.questions > 0 ? Math.round((item.correct / item.questions) * 100) : 0
    return { ...item, percent, status: statusFor(percent) }
  }

  const accuracy = totals.questions > 0 ? Math.round((totals.correct / totals.questions) * 100) : 0
  const chapters = [...byChapter.values()].map(withPercent).sort((a, b) => a.percent - b.percent)

  return {
    ...totals,
    accuracy,
    status: statusFor(accuracy),
    subjects: [...bySubject.values()].map(withPercent).sort((a, b) => a.percent - b.percent),
    chapters,
    weakChapters: chapters.filter((item) => item.percent < 70),
  }
}

export function planFor(source, date) {
  return source.planBlocks
    .filter((block) => block.date === date)
    .sort((a, b) => a.startTime.localeCompare(b.startTime))
}
