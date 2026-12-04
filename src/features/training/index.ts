// Public API. Consumers outside training must import through this module.
export {HelpModal} from './components/HelpModal'
export {LearningSession} from './components/LearningSession'
export {LessonList} from './components/LessonList'
export {MistakeReview} from './components/MistakeReview'
export {ResultModal} from './components/ResultModal'
export {TestSession} from './components/TestSession'
export {lessons} from './data/lessons/index.ts'
export {testSituations} from './data/testSituations'
export {createSession} from './domain/lessonProgress'
export {evaluateTest} from './domain/scoring'
export {isTestUnlocked} from './domain/trainingState'
export {useTraining} from './hooks/useTraining'

export {DemoControls} from './components/DemoControls'
export type {DemoScenario} from './types/demo'

export {StatisticsModal} from './components/StatisticsModal'
export {visitLessonCase} from './domain/lessonProgress'
