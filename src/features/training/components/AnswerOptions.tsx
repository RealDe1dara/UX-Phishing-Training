import {Button, Card, Heading} from '../../../components/index'
import type {Answer} from '../types/training.ts'
import './AnswerOptions.css'

export function AnswerOptions({
    onAnswer,
    selected,
}: {
    onAnswer: (answer: Answer) => void
    selected?: Answer | null
}) {
    return (
        <Card className="answer-card">
            <Heading level={2}>Je to phishing?</Heading>
            <div className="answer-grid" role="group" aria-label="Vaša odpoveď">
                {(
                    [
                        ['yes', 'Áno'],
                        ['no', 'Nie'],
                        ['unsure', 'Neviem'],
                    ] as const
                ).map(([answer, label]) => (
                    <Button
                        key={answer}
                        variant="subtle"
                        className={answer === 'unsure' ? 'answer-unsure' : ''}
                        aria-pressed={selected === answer}
                        onClick={() => onAnswer(answer)}
                    >
                        {label}
                    </Button>
                ))}
            </div>
        </Card>
    )
}
