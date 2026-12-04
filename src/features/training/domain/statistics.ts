import type {Lesson, TestSituation, TrainingState} from '../types/training.ts'
import {isAnswer} from './answer.ts'
import {getLessonProgress} from './lessonProgress.ts'
import {evaluateTest} from './scoring.ts'

export function getTrainingStatistics(
    state: TrainingState,
    lessons: Lesson[],
    situations: TestSituation[],
) {
    const learning = lessons.map((lesson) => {
        const session = state.sessions[lesson.id]
        const answered = getLessonProgress(lesson, session)
        const correct = lesson.situations.filter((unit, index) => {
            const progress = index === session?.index ? session : session?.history?.[unit.id]
            return (
                progress?.questionId === unit.question.id &&
                isAnswer(progress.answer) &&
                progress.answer === unit.question.correct
            )
        }).length
        const completed = state.completedLessons.includes(lesson.id)
        return {
            id: lesson.id,
            name: lesson.name,
            completed,
            answered,
            correct,
            total: lesson.situations.length,
            progress: completed ? lesson.situations.length : answered,
        }
    })
    const current = evaluateTest(situations, state.testAnswers)
    const snapshot = state.lastTestResult
    const result = snapshot ? evaluateTest(situations, snapshot.answers) : null
    // Only submitted answers may reveal exam scores, even when the current test is complete.
    const lastTest =
        snapshot && result?.complete
            ? {
                  score: result.score,
                  total: result.total,
                  percent: result.percent,
                  passed: result.passed,
                  questions: situations.map((situation) => ({
                      id: situation.id,
                      title: situation.title,
                      correct: snapshot.answers[situation.id] === situation.correct,
                      lessonId: situation.lessonId,
                      lessonName:
                          lessons.find((lesson) => lesson.id === situation.lessonId)?.name ??
                          `Lekcia ${situation.lessonId}`,
                  })),
              }
            : null
    const currentDiffers = Boolean(
        snapshot && situations.some(({id}) => state.testAnswers[id] !== snapshot.answers[id]),
    )
    return {
        learning,
        completedLessons: learning.filter((lesson) => lesson.completed).length,
        totalLessons: lessons.length,
        practiceAnswered: learning.reduce((sum, lesson) => sum + lesson.answered, 0),
        practiceTotal: learning.reduce((sum, lesson) => sum + lesson.total, 0),
        examAnswered: current.answered,
        examTotal: current.total,
        testPassed: state.testPassed,
        currentDiffers,
        lastTest,
    }
}

export type TrainingStatistics = ReturnType<typeof getTrainingStatistics>
