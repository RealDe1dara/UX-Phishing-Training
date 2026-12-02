import {Progress} from '../../../components/index'
import {testSituations} from '../data/testSituations'
import {evaluateTest} from '../domain/scoring'
import type {Answer, Answers} from '../types/training'
import {TestList} from './TestList'
import {TestQuestion} from './TestQuestion'

export function TestSession({
    unlocked,
    completedLessons,
    answers,
    situationId,
    testPassed,
    onOpen,
    onAnswer,
    onBack,
    onSubmit,
    onRestart,
}: {
    unlocked: boolean
    completedLessons: number
    answers: Answers
    situationId: number | null
    testPassed: boolean
    onOpen: (id: number) => void
    onAnswer: (id: number, answer: Answer) => void
    onBack: () => void
    onSubmit: () => void
    onRestart: () => void
}) {
    const {answered, total} = evaluateTest(testSituations, answers)
    const situation = unlocked ? testSituations.find((s) => s.id === situationId) : undefined
    const progress = (
        <Progress value={(answered / total) * 100} label={`${answered} z ${total} zodpovedaných`} />
    )
    if (situation)
        return (
            <TestQuestion
                situation={situation}
                answers={answers}
                progress={progress}
                onAnswer={onAnswer}
                onBack={onBack}
            />
        )
    return (
        <TestList
            unlocked={unlocked}
            completedLessons={completedLessons}
            answers={answers}
            testPassed={testPassed}
            answered={answered}
            progress={progress}
            onOpen={onOpen}
            onRestart={onRestart}
            onSubmit={onSubmit}
        />
    )
}
