import {Button, Card} from '../../../components/index'
import type {Situation} from '../types/training'
import {SignalExplanation} from './SignalExplanation'
import './LearningAnalysis.css'

export function LearningAnalysis({
    situation,
    signals,
    onReveal,
    onBack,
    onNext,
}: {
    situation: Situation
    signals: boolean
    onReveal: () => void
    onBack: () => void
    onNext: () => void
}) {
    return (
        <>
            <Card className="explanation-card" aria-live="polite">
                {signals ? (
                    <SignalExplanation situation={situation} />
                ) : (
                    <>
                        <p>
                            Kliknutím na „Zobraziť signály“ zvýrazníte podozrivé časti správy a
                            zobrazíte ich vysvetlenie.
                        </p>
                        <Button variant="subtle" onClick={onReveal}>
                            Zobraziť signály
                        </Button>
                    </>
                )}
            </Card>
            <div className="paired-actions analysis-actions">
                <Button variant="subtle" onClick={onBack}>
                    Naspäť
                </Button>
                <Button onClick={onNext}>Ďalej</Button>
            </div>
        </>
    )
}
