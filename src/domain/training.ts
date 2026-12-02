import type {
  Answer,
  Answers,
  Lesson,
  LessonCaseProgress,
  LessonCase,
  LearningStep,
  LessonSession,
  Situation,
  TrainingState,
} from './types'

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

export const getLearningSituation = (unit: LessonCase, step: LearningStep): Situation =>
  step === 'analysis' ? unit.example : unit.question

const snapshot = ({
  step,
  signals,
  answer,
  questionId,
}: LessonCaseProgress): LessonCaseProgress => ({
  step,
  signals,
  answer,
  ...(questionId === undefined ? {} : { questionId }),
})

export function rememberLessonCase(lesson: Lesson, session: LessonSession): LessonSession {
  const unit = lesson.situations[session.index]
  const progress = { ...snapshot(session), questionId: unit.question.id }
  return {
    ...session,
    ...progress,
    history: { ...session.history, [unit.id]: progress },
  }
}

export function visitLessonCase(
  lesson: Lesson,
  session: LessonSession,
  index: number,
): LessonSession {
  if (!Number.isInteger(index) || index < 0 || index >= lesson.situations.length) return session
  const remembered = rememberLessonCase(lesson, session)
  const previous = remembered.history?.[lesson.situations[index].id] ?? createSession()
  return { ...snapshot(previous), index, step: 'analysis', history: remembered.history }
}

export function getLessonProgress(lesson: Lesson, session?: LessonSession): number {
  if (!session) return 0
  return lesson.situations.filter((situation, index) => {
    const progress = index === session.index ? session : session.history?.[situation.id]
    return progress?.questionId === situation.question.id && isAnswer(progress.answer)
  }).length
}

function restoreCase(value: unknown, questionId: number): LessonCaseProgress | null {
  if (!isRecord(value)) return null
  const previousAnswer = isAnswer(value.answer) ? value.answer : null
  const matches = value.questionId === questionId
  const answer = matches ? previousAnswer : null
  const step =
    value.step === 'feedback' && previousAnswer && !matches
      ? 'question'
      : value.step === 'question' || (value.step === 'feedback' && answer)
        ? value.step
        : 'analysis'
  return { step, answer, signals: value.signals === true, ...(matches ? { questionId } : {}) }
}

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
        const progress = restoreCase(session, lesson.situations[index].question.id)!
        const restored: LessonSession = { index, ...progress }
        if (isRecord(session.history)) {
          const history: Record<number, LessonCaseProgress> = {}
          for (const situation of lesson.situations) {
            const previous = restoreCase(session.history[situation.id], situation.question.id)
            if (previous) history[situation.id] = previous
          }
          restored.history = history
        }
        clean.sessions[lesson.id] = restored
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
    case 'session': {
      const lesson = lessons.find((l) => l.id === action.lessonId)
      if (
        !lesson ||
        !Number.isInteger(action.session.index) ||
        !lesson.situations[action.session.index]
      )
        return state
      return {
        ...state,
        sessions: {
          ...state.sessions,
          [action.lessonId]: rememberLessonCase(lesson, action.session),
        },
      }
    }
    case 'completeLesson': {
      const lesson = lessons.find((l) => l.id === action.lessonId)
      const session = state.sessions[action.lessonId]
      if (
        !lesson ||
        !session ||
        session.step !== 'feedback' ||
        session.index !== lesson.situations.length - 1 ||
        getLessonProgress(lesson, session) !== lesson.situations.length
      )
        return state
      return {
        ...state,
        completedLessons: [...new Set([...state.completedLessons, action.lessonId])],
      }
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
