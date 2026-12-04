import {Card, Heading} from '../../../components/index'
import type {Situation} from '../types/training.ts'
import './MessageCard.css'

// Render every matching phrase, including repeated phrases, without dropping text.
function highlight(text: string, terms: string[] = []) {
    const sorted = [...new Set(terms)].filter(Boolean).sort((a, b) => b.length - a.length)
    if (!sorted.length) return text
    const escaped = sorted.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    return text.split(new RegExp(`(${escaped.join('|')})`, 'g')).map((part, index) =>
        sorted.includes(part) ? (
            <strong className="signal" key={index}>
                {part}
            </strong>
        ) : (
            part
        ),
    )
}

export function MessageCard({
    situation,
    analysis = false,
    showSignals = false,
}: {
    situation: Situation
    analysis?: boolean
    showSignals?: boolean
}) {
    return (
        <Card className="message-card">
            <Heading level={2}>
                {analysis ? 'Analýza správy' : `Typ správy: ${situation.type}`}
            </Heading>
            <p>
                <strong>Odosielateľ:</strong>{' '}
                <span className={showSignals && situation.correct === 'yes' ? 'signal' : ''}>
                    {situation.sender}
                </span>
            </p>
            <div className="message-body">
                {situation.body.map((paragraph, index) => (
                    <p key={index}>
                        {showSignals ? highlight(paragraph, situation.emphasis) : paragraph}
                    </p>
                ))}
            </div>
        </Card>
    )
}
