import {Button, Card, Heading, Notification} from '../../../components/index'
import type {Answer, Situation} from '../types/training'
import {MessageCard} from './MessageCard'
import {SignalExplanation} from './SignalExplanation'
import '../styles/trainingLayout.css'
import '../styles/feedback.css'

const answerLabel = (answer?: Answer) =>
    answer === 'yes'
        ? 'Áno, je to phishing'
        : answer === 'no'
          ? 'Nie, nie je to phishing'
          : 'Neviem'

export function MistakeReview({
    situation,
    selected,
    isLast,
    onNext,
    onRestart,
}: {
    situation: Situation
    selected?: Answer
    isLast: boolean
    onNext: () => void
    onRestart: () => void
}) {
    return (
        <section className="page">
            <div className="title-row">
                <Heading>Kontrola testu: Situácia {situation.id}</Heading>
            </div>
            <div className="content-grid">
                <MessageCard situation={situation} showSignals />
                <div className="side-column">
                    <Notification tone="danger">
                        <strong>Vaša odpoveď: {answerLabel(selected)}</strong>
                        <Heading level={3}>Správne: {answerLabel(situation.correct)}</Heading>
                    </Notification>
                    <Card className="feedback-card">
                        <SignalExplanation situation={situation} />
                    </Card>
                    <Button onClick={onNext}>{isLast ? 'Domov' : 'Ďalšia chyba'}</Button>
                    <Button variant="subtle" onClick={onRestart}>
                        Začať odznova
                    </Button>
                </div>
            </div>
        </section>
    )
}
