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

export type Lesson = { id: number; name: string; situations: Situation[] }
export type LearningStep = 'analysis' | 'question' | 'feedback'
export type LessonSession = {
  index: number
  step: LearningStep
  signals: boolean
  answer: Answer | null
}
export type Answers = Partial<Record<number, Answer>>
export type TrainingState = {
  version: 2
  completedLessons: number[]
  sessions: Record<number, LessonSession>
  testAnswers: Answers
  testPassed: boolean
}
