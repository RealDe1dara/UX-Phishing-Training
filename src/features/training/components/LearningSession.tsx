import {Heading, Progress} from '../../../components/index'
import {getLearningSituation, getLessonProgress} from '../domain/lessonProgress'
import {useLearningNavigation} from '../hooks/useLearningNavigation'
import type {Lesson, LessonSession} from '../types/training'
import {LearningAnalysis} from './LearningAnalysis'
import {LearningFeedback} from './LearningFeedback'
import {LearningQuestion} from './LearningQuestion'
import {MessageCard} from './MessageCard'
import '../styles/trainingLayout.css'
import './LearningSession.css'

export function LearningSession({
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
    const {step, signals, answer} = session
    const situation = getLearningSituation(lesson.situations[session.index], step)
    const completed = getLessonProgress(lesson, session)
    const {back, next} = useLearningNavigation({lesson, session, onSession, onBack, onComplete})
    return (
        <section className="page">
            <div className="title-row">
                <div>
                    <Heading>
                        Lekcia {lesson.id}: {lesson.name}
                    </Heading>
                    <p className="case-label">
                        Situácia {session.index + 1} z {lesson.situations.length}: {situation.title}
                    </p>
                </div>
                <Progress
                    value={(completed / lesson.situations.length) * 100}
                    label={`${completed} z ${lesson.situations.length} ${lesson.situations.length === 1 ? 'situácie' : 'situácií'}`}
                />
            </div>
            <div className={`content-grid ${step === 'analysis' ? 'analysis-grid' : ''}`}>
                <MessageCard
                    situation={situation}
                    analysis={step === 'analysis'}
                    showSignals={(step === 'analysis' && signals) || step === 'feedback'}
                />
                {step === 'analysis' && (
                    <LearningAnalysis
                        situation={situation}
                        signals={signals}
                        onReveal={() => onSession({...session, signals: true})}
                        onBack={back}
                        onNext={() => onSession({...session, step: 'question'})}
                    />
                )}
                {step === 'question' && (
                    <LearningQuestion
                        selected={answer}
                        onAnswer={(answer) => onSession({...session, step: 'feedback', answer})}
                        onBack={back}
                    />
                )}
                {step === 'feedback' && answer && (
                    <LearningFeedback
                        situation={situation}
                        answer={answer}
                        isLast={session.index + 1 === lesson.situations.length}
                        onNext={next}
                        onBack={back}
                    />
                )}
            </div>
        </section>
    )
}
