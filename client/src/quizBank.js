import school from './quizBank/school.js'
import science from './quizBank/science.js'
import commerce from './quizBank/commerce.js'
import arts from './quizBank/arts.js'
import college from './quizBank/college.js'

// One flat map from chapter name to questions. Chapter names are unique except
// "Computer Networks", so a repeated chapter appends its extra questions.
const BANK = {}

for (const book of [school, science, commerce, arts, college]) {
  for (const [chapter, questions] of Object.entries(book)) {
    BANK[chapter] = BANK[chapter] ? [...BANK[chapter], ...questions] : [...questions]
  }
}

/** Built-in questions for one chapter. The chapter match ignores case. */
export function bankQuestions(chapter) {
  const wanted = String(chapter || '').trim().toLowerCase()
  if (!wanted) return []
  const key = Object.keys(BANK).find((name) => name.toLowerCase() === wanted)
  if (!key) return []
  return BANK[key].map((item) => ({ ...item, source: 'bank' }))
}

export { BANK as QUIZ_BANK }
