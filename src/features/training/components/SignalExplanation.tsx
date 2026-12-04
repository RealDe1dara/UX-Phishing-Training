import {Heading} from '../../../components/index'
import type {Situation} from '../types/training.ts'
import './SignalExplanation.css'

export function SignalExplanation({situation}: {situation: Situation}) {
    return (
        <>
            <Heading level={3}>Kľúčové signály</Heading>
            <ul>
                {situation.signals.map((signal) => (
                    <li key={signal}>{signal}</li>
                ))}
            </ul>
            <Heading level={3}>Vysvetlenie</Heading>
            <p>{situation.explanation}</p>
        </>
    )
}
