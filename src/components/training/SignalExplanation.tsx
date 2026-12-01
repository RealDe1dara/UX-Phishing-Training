import type { Situation } from '../../domain/types'
import { Heading } from '../ui'

export function SignalExplanation({ situation }: { situation: Situation }) {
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
