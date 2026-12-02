import type {
    LearningStep,
    Lesson,
    LessonCase,
    LessonCaseProgress,
    LessonSession,
    Situation,
} from '../types/training.ts'
import {isAnswer} from './answer.ts'

export const createSession = (): LessonSession => ({
    index: 0,
    step: 'analysis',
    signals: false,
    answer: null,
})
export const getLearningSituation = (unit: LessonCase, step: LearningStep): Situation =>
    step === 'analysis' ? unit.example : unit.question

const snapshot = ({step, signals, answer, questionId}: LessonCaseProgress): LessonCaseProgress => ({
    step,
    signals,
    answer,
    ...(questionId === undefined ? {} : {questionId}),
})

export function rememberLessonCase(lesson: Lesson, session: LessonSession): LessonSession {
    const unit = lesson.situations[session.index]
    const progress = {...snapshot(session), questionId: unit.question.id}
    return {
        ...session,
        ...progress,
        history: {...session.history, [unit.id]: progress},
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
    return {...snapshot(previous), index, step: 'analysis', history: remembered.history}
}

export function getLessonProgress(lesson: Lesson, session?: LessonSession): number {
    if (!session) return 0
    return lesson.situations.filter((situation, index) => {
        const progress = index === session.index ? session : session.history?.[situation.id]
        return progress?.questionId === situation.question.id && isAnswer(progress.answer)
    }).length
}
