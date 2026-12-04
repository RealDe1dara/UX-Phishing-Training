import type {
    Answers,
    Lesson,
    LessonCaseProgress,
    LessonSession,
    Situation,
    TrainingState,
} from '../types/training.ts'
import {isAnswer} from './answer.ts'
import {evaluateTest} from './scoring.ts'
import {createInitialState} from './trainingState.ts'

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null && !Array.isArray(value)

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
    return {step, answer, signals: value.signals === true, ...(matches ? {questionId} : {})}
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
                const restored: LessonSession = {index, ...progress}
                if (isRecord(session.history)) {
                    const history: Record<number, LessonCaseProgress> = {}
                    for (const situation of lesson.situations) {
                        const previous = restoreCase(
                            session.history[situation.id],
                            situation.question.id,
                        )
                        if (previous) history[situation.id] = previous
                    }
                    restored.history = history
                }
                clean.sessions[lesson.id] = restored
            }
        }
        if (isRecord(value.lastTestResult) && isRecord(value.lastTestResult.answers)) {
            const answers: Answers = {}
            for (const situation of situations) {
                const answer = value.lastTestResult.answers[situation.id]
                if (isAnswer(answer)) answers[situation.id] = answer
            }
            if (situations.length && evaluateTest(situations, answers).complete) {
                clean.lastTestResult = {answers}
            }
        }
        clean.testPassed = value.testPassed === true || value.testCompleted === true
        return clean
    } catch {
        return clean
    }
}
