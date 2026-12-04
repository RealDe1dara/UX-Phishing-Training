import {Button, Card, Heading, Notification} from '../../../components/index'
import type {Answer, Situation} from '../types/training'
import {SignalExplanation} from './SignalExplanation'
import '../styles/trainingLayout.css'
import '../styles/feedback.css'

export function LearningFeedback({
    situation,
    answer,
    isLast,
    onNext,
    onBack,
}: {
    situation: Situation
    answer: Answer
    isLast: boolean
    onNext: () => void
    onBack: () => void
}) {
    const correct = answer === situation.correct
    return (
        <div className="side-column">
            <Notification
                tone={correct ? 'positive' : answer === 'unsure' ? 'warning' : 'danger'}
                role="status"
            >
                <strong>
                    {correct
                        ? 'Správna odpoveď'
                        : answer === 'unsure'
                          ? 'Zvolili ste: Neviem'
                          : `Nesprávna odpoveď: ${answer === 'yes' ? 'Áno' : 'Nie'}`}
                </strong>
                <Heading level={3}>
                    {situation.correct === 'yes' ? 'Je to phishing' : 'Nie je to phishing'}
                </Heading>
            </Notification>
            <Card className="feedback-card">
                <SignalExplanation situation={situation} />
            </Card>
            <Button onClick={onNext}>{isLast ? 'Dokončiť lekciu' : 'Ďalej'}</Button>
            <Button variant="subtle" onClick={onBack}>
                Naspäť
            </Button>
        </div>
    )
}
