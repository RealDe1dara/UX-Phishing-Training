import type {ReactNode} from 'react'
import {Button, Heading} from '../../../components/index'
import type {Answer, Answers, Situation} from '../types/training'
import {AnswerOptions} from './AnswerOptions'
import {MessageCard} from './MessageCard'
import '../styles/trainingLayout.css'

export function TestQuestion({
    situation,
    answers,
    progress,
    onAnswer,
    onBack,
}: {
    situation: Situation
    answers: Answers
    progress: ReactNode
    onAnswer: (id: number, answer: Answer) => void
    onBack: () => void
}) {
    return (
        <section className="page">
            <div className="title-row">
                <Heading>Záverečný test: Situácia {situation.id}</Heading>
                {progress}
            </div>
            <div className="content-grid">
                <MessageCard situation={situation} />
                <div className="side-column">
                    <AnswerOptions
                        selected={answers[situation.id]}
                        onAnswer={(answer) => onAnswer(situation.id, answer)}
                    />
                    <Button variant="subtle" onClick={onBack}>
                        Naspäť
                    </Button>
                </div>
            </div>
        </section>
    )
}
