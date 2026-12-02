import {visitLessonCase} from '../domain/lessonProgress'
import type {Lesson, LessonSession} from '../types/training'

export function useLearningNavigation({
    lesson,
    session,
    onSession,
    onBack,
    onComplete,
}: {
    lesson: Lesson
    session: LessonSession
    onSession: (session: LessonSession) => void
    onBack: () => void
    onComplete: () => void
}) {
    const {step} = session
    const back = () => {
        if (step === 'feedback') onSession({...session, step: 'question'})
        else if (step === 'question') onSession({...session, step: 'analysis'})
        else if (session.index > 0) onSession(visitLessonCase(lesson, session, session.index - 1))
        else onBack()
    }
    const next = () => {
        if (session.index + 1 === lesson.situations.length) onComplete()
        else onSession(visitLessonCase(lesson, session, session.index + 1))
    }
    return {back, next}
}
