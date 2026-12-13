import { useEffect, useMemo, useRef, useState } from 'react'
import { bankQuestions } from '../quizBank.js'
import { chaptersFor } from '../quizSyllabus.js'
import {
  addCustomQuestion,
  quizStats,
  saveQuizResult,
  scheduleRevision,
  useStore,
} from '../store.js'
import { Empty, Field, Icon, Progress } from '../components/Ui.jsx'

const QUESTIONS_PER_QUIZ = 5

function shuffled(list) {
  const copy = list.slice()
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = copy[i]
    copy[i] = copy[j]
    copy[j] = temp
  }
  return copy
}

function CustomQuestionForm({ subjects, onSaved, onCancel }) {
  const [values, setValues] = useState({
    subjectId: '',
    chapter: '',
    question: '',
    explanation: '',
    answer: '0',
    options: ['', '', '', ''],
  })
  const [errors, setErrors] = useState({})

  const update = (key) => (event) => {
    const value = event.target.value
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: '' }))
  }

  const updateOption = (index) => (event) => {
    const value = event.target.value
    const options = values.options.map((option, i) => (i === index ? value : option))
    setValues((current) => ({ ...current, options }))
    setErrors((current) => ({ ...current, options: '' }))
  }

  function submit(event) {
    event.preventDefault()
    const next = {}
    const subject = subjects.find((item) => item.id === values.subjectId)
    if (!subject) next.subjectId = 'Pick the subject for this question'
    if (values.chapter.trim().length === 0) next.chapter = 'Type the chapter name'
    if (values.question.trim().length === 0) next.question = 'Type your question'
    if (values.options.some((option) => option.trim().length === 0)) {
      next.options = 'Fill all four options'
    }
    if (!next.options && new Set(values.options.map((option) => option.trim().toLowerCase())).size < 4) {
      next.options = 'Each option must be different'
    }
    setErrors(next)
    if (Object.keys(next).length > 0) return

    addCustomQuestion({
      subjectName: subject.name,
      chapter: values.chapter.trim(),
      question: values.question.trim(),
      options: values.options.map((option) => option.trim()),
      answer: Number(values.answer),
      explanation: values.explanation.trim(),
    })
    onSaved(`Added your question to ${subject.name} · ${values.chapter.trim()}`)
  }

  return (
    <form className="stack" onSubmit={submit} noValidate>
      <div className="form-grid">
        <Field label="Subject" error={errors.subjectId}>
          <select value={values.subjectId} onChange={update('subjectId')}>
            <option value="">Pick a subject</option>
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Chapter" error={errors.chapter}>
          <input
            value={values.chapter}
            onChange={update('chapter')}
            maxLength={80}
            placeholder="e.g. Laws of Motion"
          />
        </Field>
      </div>

      <Field label="Question" error={errors.question}>
        <input
          value={values.question}
          onChange={update('question')}
          maxLength={240}
          placeholder="What is the SI unit of force?"
        />
      </Field>

      <div className="form-grid">
        {values.options.map((option, index) => (
          <Field key={index} label={`Option ${index + 1}`} error={index === 0 ? errors.options : ''}>
            <input
              value={option}
              onChange={updateOption(index)}
              maxLength={160}
              placeholder={`Answer choice ${index + 1}`}
            />
          </Field>
        ))}
      </div>

      <div className="form-grid">
        <Field label="Correct option">
          <select value={values.answer} onChange={update('answer')}>
            {[0, 1, 2, 3].map((index) => (
              <option key={index} value={String(index)}>
                Option {index + 1}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Explanation" hint="Shown after the answer is checked">
          <input
            value={values.explanation}
            onChange={update('explanation')}
            maxLength={240}
            placeholder="Force is mass times acceleration"
          />
        </Field>
      </div>

      <div className="row">
        <button type="submit" className="btn">
          Save question
        </button>
        <button type="button" className="btn sage" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default function Quiz() {
  const state = useStore()
  const subjects = state.subjects
  const [subjectId, setSubjectId] = useState('')
  const [chapter, setChapter] = useState('')
  const [errors, setErrors] = useState({})
  const [showForm, setShowForm] = useState(false)
  const [message, setMessage] = useState('')
  const [quiz, setQuiz] = useState(null)
  const [index, setIndex] = useState(0)
  const [chosen, setChosen] = useState(null)
  const [checked, setChecked] = useState(false)
  const [results, setResults] = useState(null)
  const [scheduled, setScheduled] = useState('')
  const topRef = useRef(null)

  const stats = useMemo(() => quizStats(state), [state])
  const subject = subjects.find((item) => item.id === subjectId) || null
  const grade = state.profile.grade
  const builtInChapters = subject ? chaptersFor(grade, subject.name) : []
  const customChapters = subject
    ? [
        ...new Set(
          (state.customQuestions || [])
            .filter((item) => item.subjectName.toLowerCase() === subject.name.toLowerCase())
            .map((item) => item.chapter),
        ),
      ].filter((name) => !builtInChapters.some((item) => item.toLowerCase() === name.toLowerCase()))
    : []
  const chapters = [...builtInChapters, ...customChapters]

  // A new class or subject always starts at the first chapter of that pair.
  useEffect(() => {
    const picked = subjects.find((item) => item.id === subjectId)
    if (!picked) {
      setChapter('')
      return
    }
    const list = chaptersFor(state.profile.grade, picked.name)
    setChapter(list[0] || '')
    // Only a class or subject change should move the chapter pick.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectId, state.profile.grade])

  function startQuiz(event) {
    event.preventDefault()
    const next = {}
    if (!subject) next.subject = 'Pick a subject to start'
    if (chapter.trim().length === 0) next.chapter = 'Pick or type a chapter first'
    setErrors(next)
    setMessage('')
    if (Object.keys(next).length > 0) return

    const custom = (state.customQuestions || [])
      .filter(
        (item) =>
          item.subjectName.toLowerCase() === subject.name.toLowerCase() &&
          item.chapter.toLowerCase() === chapter.trim().toLowerCase(),
      )
      .map((item) => ({ ...item, source: 'custom' }))
    const bank = bankQuestions(chapter.trim())
    const questions = shuffled([...bank, ...custom]).slice(0, QUESTIONS_PER_QUIZ)

    if (questions.length === 0) {
      setErrors({
        chapter: 'No questions for this chapter yet — use “Add Custom Question” below',
      })
      return
    }

    setQuiz({ subjectId: subject.id, subjectName: subject.name, chapter: chapter.trim(), questions })
    setIndex(0)
    setChosen(null)
    setChecked(false)
    setResults(null)
    setScheduled('')
    topRef.current?.scrollIntoView({ block: 'start' })
  }

  function checkAnswer() {
    if (chosen === null) return
    setChecked(true)
  }

  function advance() {
    if (index + 1 < quiz.questions.length) {
      setIndex(index + 1)
      setChosen(null)
      setChecked(false)
      return
    }

    const answers = quiz.questions
    const correct = answers.filter((item, i) => selectedAnswers.current[i] === item.answer).length
    const entry = saveQuizResult({
      subjectId: quiz.subjectId,
      subjectName: quiz.subjectName,
      chapter: quiz.chapter,
      total: answers.length,
      correct,
    })
    const wrongChapters = new Set()
    answers.forEach((item, i) => {
      if (selectedAnswers.current[i] !== item.answer) wrongChapters.add(quiz.chapter)
    })
    setResults({ entry, wrongChapters: [...wrongChapters] })
  }

  // Keep every pick of the current quiz so the last question can be scored.
  const selectedAnswers = useRef([])

  function pick(optionIndex) {
    if (checked) return
    setChosen(optionIndex)
    selectedAnswers.current[index] = optionIndex
  }

  function resetQuiz() {
    setQuiz(null)
    setResults(null)
    setChosen(null)
    setChecked(false)
    setIndex(0)
    selectedAnswers.current = []
    setScheduled('')
  }

  function addWeakChaptersToPlanner() {
    const chaptersToAdd = results.wrongChapters.map((name) => ({
      chapter: name,
      subjectId: results.entry.subjectId,
    }))
    scheduleRevision(chaptersToAdd)
    setScheduled(
      chaptersToAdd.length === 1
        ? `Added ${chaptersToAdd[0].chapter} revision to your Deadlines for tomorrow`
        : `Added ${chaptersToAdd.length} revision tasks to your Deadlines for tomorrow`,
    )
  }

  const total = quiz ? quiz.questions.length : 0
  const question = quiz ? quiz.questions[index] : null
  const percent = total > 0 && results ? Math.round((results.entry.correct / total) * 100) : 0
  const status = percent >= 80 ? 'Mastered' : percent >= 50 ? 'Good Progress' : 'Needs Revision'

  if (quiz && !results) {
    return (
      <div className="stack" style={{ gap: 20 }} ref={topRef}>
        <section className="card">
          <div className="quiz-progress-head">
            <span className="small muted">
              {quiz.subjectName} · {quiz.chapter}
            </span>
            <strong className="small">
              Question {index + 1} of {total}
            </strong>
          </div>
          <div style={{ marginTop: 10 }}>
            <Progress value={((index + (checked ? 1 : 0)) / total) * 100} />
          </div>

          <h2 className="quiz-question">{question.question}</h2>

          <div className="quiz-options" role="group" aria-label="Answer options">
            {question.options.map((option, optionIndex) => {
              const isChosen = chosen === optionIndex
              const isRight = checked && optionIndex === question.answer
              const isWrong = checked && isChosen && optionIndex !== question.answer
              return (
                <button
                  key={optionIndex}
                  type="button"
                  className={`quiz-option ${isChosen ? 'chosen' : ''} ${isRight ? 'right' : ''} ${isWrong ? 'wrong' : ''}`}
                  onClick={() => pick(optionIndex)}
                  disabled={checked}
                  aria-pressed={isChosen}
                >
                  <span className="quiz-option-letter">{'ABCD'[optionIndex]}</span>
                  <span>{option}</span>
                </button>
              )
            })}
          </div>

          {checked ? (
            <div className={`quiz-feedback ${chosen === question.answer ? 'right' : 'wrong'}`} role="status">
              <strong>{chosen === question.answer ? 'Correct answer' : 'Not quite'}</strong>
              <p className="small">
                {chosen === question.answer
                  ? question.explanation
                  : `${question.options[question.answer]} is right. ${question.explanation}`}
              </p>
            </div>
          ) : null}

          <div className="row" style={{ marginTop: 18 }}>
            {checked ? (
              <button type="button" className="btn" onClick={advance}>
                {index + 1 < total ? 'Next Question' : 'See my results'}
                <Icon name="arrowRight" size={17} />
              </button>
            ) : (
              <button type="button" className="btn" onClick={checkAnswer} disabled={chosen === null}>
                Check Answer
              </button>
            )}
            <button type="button" className="btn quiet small" onClick={resetQuiz}>
              Leave quiz
            </button>
          </div>
        </section>
      </div>
    )
  }

  if (quiz && results) {
    return (
      <div className="stack" style={{ gap: 20 }}>
        <section className="card forest">
          <span className="small">Overall Performance</span>
          <div className="metric">
            {results.entry.correct}/{total} · {percent}%
          </div>
          <p className="small" style={{ marginTop: 6 }}>
            {status}
          </p>
          <p className="small muted" style={{ marginTop: 10 }}>
            {quiz.subjectName} · {quiz.chapter}
          </p>
          <div className="row" style={{ marginTop: 18 }}>
            {results.wrongChapters.length > 0 ? (
              <button type="button" className="btn" onClick={addWeakChaptersToPlanner}>
                <Icon name="plus" size={17} />
                Add to Study Planner
              </button>
            ) : (
              <span className="small">Every answer was right. Nothing to add to your planner</span>
            )}
            <button type="button" className="btn sage" onClick={resetQuiz}>
              Start another quiz
            </button>
          </div>
          {scheduled ? (
            <p className="small" style={{ marginTop: 12, fontWeight: 600 }} role="status">
              {scheduled}
            </p>
          ) : null}
        </section>

        <div className="grid two">
          <section className="card">
            <div className="section-title">
              <h2>Subject-wise history</h2>
              <span className="small muted">{stats.attempts} quizzes done</span>
            </div>
            {stats.subjects.length === 0 ? (
              <Empty title="No quizzes yet" text="Finish a quiz to see your subject history" />
            ) : (
              <div className="list">
                {stats.subjects.map((item) => (
                  <div className="list-row" key={item.subjectName}>
                    <div className="grow">
                      <div className="title">{item.subjectName}</div>
                      <div className="meta">
                        <span>
                          {item.attempts} {item.attempts === 1 ? 'quiz' : 'quizzes'}
                        </span>
                        <span>
                          {item.correct} of {item.questions} right
                        </span>
                      </div>
                      <div style={{ marginTop: 8 }}>
                        <Progress value={item.percent} />
                      </div>
                    </div>
                    <strong className="small">{item.percent}%</strong>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="card">
            <div className="section-title">
              <h2>Chapter-wise history</h2>
              <span className="small muted">{stats.chapters.length} chapters</span>
            </div>
            {stats.chapters.length === 0 ? (
              <Empty title="No chapters yet" text="Finish a quiz to see your chapter history" />
            ) : (
              <div className="list">
                {stats.chapters.map((item) => (
                  <div className="list-row" key={`${item.subjectName}-${item.chapter}`}>
                    <div className="grow">
                      <div className="title">{item.chapter}</div>
                      <div className="meta">
                        <span>{item.subjectName}</span>
                        <span>{item.status}</span>
                      </div>
                    </div>
                    <strong className="small">{item.percent}%</strong>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    )
  }

  return (
    <div className="stack" style={{ gap: 20 }} ref={topRef}>
      <section className="card">
        <div className="section-title">
          <h2>Start a quiz</h2>
          <span className="small muted">{stats.accuracy}% overall accuracy</span>
        </div>
        <p className="small muted" style={{ marginBottom: 16 }}>
          Practice up to {QUESTIONS_PER_QUIZ} questions from one chapter of a subject. Your subject list
          follows your Profile stream.
        </p>

        {subjects.length === 0 ? (
          <Empty
            title="No subjects yet"
            text="Pick a stream in Profile or add a subject, then come back to practice"
            action={
              <a className="btn small" href="#/profile">
                Open Profile
              </a>
            }
          />
        ) : (
          <form onSubmit={startQuiz} noValidate>
            <div className="form-grid">
              <Field label="Subject" error={errors.subject}>
                <select
                  value={subjectId}
                  onChange={(event) => {
                    setSubjectId(event.target.value)
                    setChapter('')
                    setErrors({})
                    setMessage('')
                  }}
                >
                  <option value="">Pick a subject</option>
                  {subjects.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field
                label="Chapter"
                error={errors.chapter}
                hint={
                  chapters.length > 0
                    ? `${grade} · ${subject.name} chapters`
                    : 'Type any chapter name'
                }
              >
                {chapters.length > 0 ? (
                  <select
                    value={chapter}
                    onChange={(event) => {
                      setChapter(event.target.value)
                      setErrors((current) => ({ ...current, chapter: '' }))
                    }}
                    disabled={!subject}
                  >
                    {chapter && !chapters.includes(chapter) ? (
                      <option value={chapter}>{chapter}</option>
                    ) : null}
                    {chapters.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    value={chapter}
                    onChange={(event) => {
                      setChapter(event.target.value)
                      setErrors((current) => ({ ...current, chapter: '' }))
                    }}
                    maxLength={80}
                    placeholder={subject ? 'e.g. Laws of Motion' : 'Pick a subject first'}
                    disabled={!subject}
                  />
                )}
              </Field>
            </div>
            <div className="row" style={{ marginTop: 16 }}>
              <button type="submit" className="btn">
                <Icon name="play" size={17} />
                Start quiz
              </button>
              <button type="button" className="btn sage" onClick={() => setShowForm((value) => !value)}>
                <Icon name={showForm ? 'close' : 'plus'} size={17} />
                {showForm ? 'Close custom question form' : '+ Add Custom Question'}
              </button>
            </div>
          </form>
        )}

        {message ? (
          <p className="small" style={{ marginTop: 12, fontWeight: 600, color: '#1E5B3F' }} role="status">
            {message}
          </p>
        ) : null}
      </section>

      {showForm ? (
        <section className="card">
          <div className="section-title">
            <h2>Add Custom Question</h2>
            <span className="small muted">Practise your own chapter</span>
          </div>
          <CustomQuestionForm
            subjects={subjects}
            onSaved={(text) => {
              setMessage(text)
              setShowForm(false)
            }}
            onCancel={() => setShowForm(false)}
          />
        </section>
      ) : null}

      <div className="grid two">
        <section className="card">
          <div className="section-title">
            <h2>Subject-wise history</h2>
            <span className="small muted">{stats.attempts} quizzes done</span>
          </div>
          {stats.subjects.length === 0 ? (
            <Empty title="No quizzes yet" text="Finish a quiz to see your subject history" />
          ) : (
            <div className="list">
              {stats.subjects.map((item) => (
                <div className="list-row" key={item.subjectName}>
                  <div className="grow">
                    <div className="title">{item.subjectName}</div>
                    <div className="meta">
                      <span>
                        {item.attempts} {item.attempts === 1 ? 'quiz' : 'quizzes'}
                      </span>
                      <span>
                        {item.correct} of {item.questions} right
                      </span>
                    </div>
                  </div>
                  <strong className="small">{item.percent}%</strong>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card">
          <div className="section-title">
            <h2>Chapter-wise history</h2>
            <span className="small muted">{stats.chapters.length} chapters</span>
          </div>
          {stats.chapters.length === 0 ? (
            <Empty title="No chapters yet" text="Finish a quiz to see your chapter history" />
          ) : (
            <div className="list">
              {stats.chapters.map((item) => (
                <div className="list-row" key={`${item.subjectName}-${item.chapter}`}>
                  <div className="grow">
                    <div className="title">{item.chapter}</div>
                    <div className="meta">
                      <span>{item.subjectName}</span>
                      <span>{item.status}</span>
                    </div>
                  </div>
                  <strong className="small">{item.percent}%</strong>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
