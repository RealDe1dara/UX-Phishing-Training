import type {Answer, Lesson, LessonSession, Situation, TrainingState} from '../types/training.ts'
import {isAnswer} from './answer.ts'
import {createSession, getLessonProgress, rememberLessonCase} from './lessonProgress.ts'
import {evaluateTest} from './scoring.ts'

export const createInitialState = (): TrainingState => ({
    version: 2,
    completedLessons: [],
    sessions: {},
    testAnswers: {},
    testPassed: false,
})
export function isTestUnlocked(state: TrainingState, lessons: Lesson[]) {
    return lessons.every((lesson) => state.completedLessons.includes(lesson.id))
}

export type TrainingAction =
    | {type: 'openLesson'; lessonId: number; restart: boolean}
    | {type: 'session'; lessonId: number; session: LessonSession}
    | {type: 'completeLesson'; lessonId: number}
    | {type: 'answerTest'; id: number; answer: Answer}
    | {type: 'submitTest'}
    | {type: 'restartTest'}
    | {type: 'resetProgress'}

export function updateTraining(
    state: TrainingState,
    action: TrainingAction,
    lessons: Lesson[],
    situations: Situation[],
): TrainingState {
    switch (action.type) {
        case 'resetProgress':
            return createInitialState()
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
            return {...state, testAnswers: {...state.testAnswers, [action.id]: action.answer}}
        case 'submitTest': {
            const result = evaluateTest(situations, state.testAnswers)
            if (!isTestUnlocked(state, lessons) || !result.complete) return state
            return {
                ...state,
                testPassed: state.testPassed || result.passed,
                lastTestResult: {
                    answers: Object.fromEntries(
                        situations.map(({id}) => [id, state.testAnswers[id]]),
                    ),
                },
            }
        }
        case 'restartTest':
            // A new attempt clears answers, not a previously earned completion achievement.
            return {...state, testAnswers: {}}
    }
}
