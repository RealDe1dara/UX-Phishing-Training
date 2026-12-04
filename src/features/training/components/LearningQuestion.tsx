import {Button} from '../../../components/index'
import type {Answer} from '../types/training'
import {AnswerOptions} from './AnswerOptions'
import '../styles/trainingLayout.css'

export function LearningQuestion({
    selected,
    onAnswer,
    onBack,
}: {
    selected: Answer | null
    onAnswer: (answer: Answer) => void
    onBack: () => void
}) {
    return (
        <div className="side-column">
            <AnswerOptions selected={selected} onAnswer={onAnswer} />
            <Button variant="subtle" onClick={onBack}>
                Naspäť
            </Button>
        </div>
    )
}
