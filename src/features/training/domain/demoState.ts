import type {DemoScenario} from '../types/demo.ts'
import type {Lesson, LessonCaseProgress, Situation, TrainingState} from '../types/training.ts'
import {createSession} from './lessonProgress.ts'
import {evaluateTest} from './scoring.ts'
import {createInitialState} from './trainingState.ts'

// Demo sessions use the real curriculum and scoring rules, without changing saved progress.
export function createDemoState(
    scenario: DemoScenario,
    lessons: Lesson[],
    situations: Situation[],
): TrainingState {
    const state = createInitialState()
    if (scenario === 'locked-test') return state
    state.completedLessons = lessons.map((lesson) => lesson.id)
    if (scenario === 'learning') {
        const lesson = lessons.find((lesson) => lesson.id === 6) ?? lessons[0]
        if (!lesson?.situations.length) return state
        const index = lesson.situations.length - 1
        const history: Record<number, LessonCaseProgress> = {}
        for (const unit of lesson.situations.slice(0, index)) {
            history[unit.id] = {
                step: 'feedback',
                signals: true,
                answer: unit.question.correct,
                questionId: unit.question.id,
            }
        }
        state.completedLessons = state.completedLessons.filter((id) => id !== lesson.id)
        state.sessions[lesson.id] = {
            ...createSession(),
            index,
            history,
            questionId: lesson.situations[index].question.id,
        }
        return state
    }
    if (scenario === 'test') return state
    const {required} = evaluateTest(situations, {})
    const score =
        scenario === 'perfect'
            ? situations.length
            : scenario === 'success'
              ? required
              : Math.max(0, required - 1)
    const answered =
        scenario === 'incomplete' ? Math.max(0, situations.length - 1) : situations.length
    state.testAnswers = Object.fromEntries(
        situations
            .slice(0, answered)
            .map((situation, index) => [
                situation.id,
                index < score ? situation.correct : situation.correct === 'yes' ? 'no' : 'yes',
            ]),
    )
    // Passing is earned through the normal submit action, never merely loading a preset.
    return state
}
