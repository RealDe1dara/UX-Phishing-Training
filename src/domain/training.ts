import type { Answer, Answers, Lesson, LessonSession, Situation, TrainingState } from './types'

export const STORAGE_KEY = 'phishing-training-state'
export const PASS_RATIO = 0.8
export const createSession = (): LessonSession => ({
  index: 0,
  step: 'analysis',
  signals: false,
  answer: null,
})
export const createInitialState = (): TrainingState => ({
  version: 2,
  completedLessons: [],
  sessions: {},
  testAnswers: {},
  testPassed: false,
})
export const isAnswer = (value: unknown): value is Answer =>
  ['yes', 'no', 'unsure'].includes(value as string)
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

export function evaluateTest(situations: Situation[], answers: Answers) {
  const answered = situations.filter(({ id }) => isAnswer(answers[id])).length
  const mistakes = situations.filter(({ id, correct }) => answers[id] !== correct)
  const score = situations.length - mistakes.length
  const required = Math.ceil(situations.length * PASS_RATIO)
  return {
    answered,
    score,
    required,
    mistakes,
    total: situations.length,
    complete: answered === situations.length,
    passed: answered === situations.length && score >= required,
    percent: situations.length ? Math.round((score / situations.length) * 100) : 0,
  }
}

// Stored data is untrusted: validate IDs, enum values and session bounds before rendering.
// The previous Make export's completed lessons/answers are retained where valid.
export function restoreState(
  raw: string | null,
  lessons: Lesson[],
  situations: Situation[],
): TrainingState {
  const clean = createInitialState()
  if (!raw) return clean
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) return clean
    if (parsed.version !== undefined && parsed.version !== 2) return clean
    const value = parsed
    if (Array.isArray(value.completedLessons)) {
      clean.completedLessons = lessons
        .filter((l) => (value.completedLessons as unknown[]).includes(l.id))
        .map((l) => l.id)
    }
    if (isRecord(value.testAnswers)) {
      for (const situation of situations) {
        const answer = value.testAnswers[situation.id]
        if (isAnswer(answer)) clean.testAnswers[situation.id] = answer
      }
    }
    if (isRecord(value.sessions)) {
      for (const lesson of lessons) {
        const session = value.sessions[lesson.id]
        if (!isRecord(session)) continue
        const index =
          Number.isInteger(session.index) &&
          Number(session.index) >= 0 &&
          Number(session.index) < lesson.situations.length
            ? Number(session.index)
            : 0
        const answer = isAnswer(session.answer) ? session.answer : null
        const step =
          session.step === 'question' || (session.step === 'feedback' && answer)
            ? session.step
            : 'analysis'
        clean.sessions[lesson.id] = { index, step, answer, signals: session.signals === true }
      }
    }
    clean.testPassed = value.testPassed === true || value.testCompleted === true
    return clean
  } catch {
    return clean
  }
}

export function isTestUnlocked(state: TrainingState, lessons: Lesson[]) {
  return lessons.every((lesson) => state.completedLessons.includes(lesson.id))
}

export type TrainingAction =
  | { type: 'openLesson'; lessonId: number; restart: boolean }
  | { type: 'session'; lessonId: number; session: LessonSession }
  | { type: 'completeLesson'; lessonId: number }
  | { type: 'answerTest'; id: number; answer: Answer }
  | { type: 'submitTest' }
  | { type: 'restartTest' }

export function updateTraining(
  state: TrainingState,
  action: TrainingAction,
  lessons: Lesson[],
  situations: Situation[],
): TrainingState {
  switch (action.type) {
    case 'openLesson':
      if (!lessons.some((l) => l.id === action.lessonId)) return state
      return {
        ...state,
        completedLessons: action.restart
          ? state.completedLessons.filter((id) => id !== action.lessonId)
          : state.completedLessons,
        sessions: {
          ...state.sessions,
          [action.lessonId]: action.restart
            ? createSession()
            : (state.sessions[action.lessonId] ?? createSession()),
        },
      }
    case 'session':
      if (!lessons.some((l) => l.id === action.lessonId)) return state
      return { ...state, sessions: { ...state.sessions, [action.lessonId]: action.session } }
    case 'completeLesson':
      if (!lessons.some((l) => l.id === action.lessonId)) return state
      return {
        ...state,
        completedLessons: [...new Set([...state.completedLessons, action.lessonId])],
      }
    case 'answerTest':
      if (
        !isTestUnlocked(state, lessons) ||
        !situations.some((s) => s.id === action.id) ||
        !isAnswer(action.answer)
      )
        return state
      return { ...state, testAnswers: { ...state.testAnswers, [action.id]: action.answer } }
    case 'submitTest':
      if (!isTestUnlocked(state, lessons)) return state
      return {
        ...state,
        testPassed: state.testPassed || evaluateTest(situations, state.testAnswers).passed,
      }
    case 'restartTest':
      // A new attempt clears answers, not a previously earned completion achievement.
      return { ...state, testAnswers: {} }
  }
}
