export type Answer = 'yes' | 'no' | 'unsure'

export type Situation = {
    id: number
    title: string
    type: 'SMS' | 'E-mail'
    sender: string
    body: string[]
    emphasis?: string[]
    correct: Exclude<Answer, 'unsure'>
    signals: string[]
    explanation: string
}

export type TestSituation = Situation & {lessonId: number}
export type TestResultSnapshot = {answers: Answers}

export type LessonCase = {id: number; example: Situation; question: Situation}
export type Lesson = {id: number; name: string; situations: LessonCase[]}
export type LearningStep = 'analysis' | 'question' | 'feedback'
export type LessonCaseProgress = {
    step: LearningStep
    signals: boolean
    answer: Answer | null
    questionId?: number
}
export type LessonSession = LessonCaseProgress & {
    index: number
    // Keyed by stable situation ID, not array position.
    history?: Record<number, LessonCaseProgress>
}
export type Answers = Partial<Record<number, Answer>>
export type TrainingState = {
    version: 2
    completedLessons: number[]
    sessions: Record<number, LessonSession>
    testAnswers: Answers
    testPassed: boolean
    lastTestResult?: TestResultSnapshot
}
