import { MessageCard } from '../components/MessageCard'
import { AnswerOptions } from '../components/training/AnswerOptions'
import { Button, Heading, Notification, Progress, StatusPill } from '../components/ui'
import { lessons } from '../data/lessons/index.ts'
import { testSituations } from '../data/testSituations'
import { evaluateTest } from '../domain/training'
import type { Answer, Answers } from '../domain/types'

export function TestPage({
  unlocked,
  completedLessons,
  answers,
  situationId,
  testPassed,
  onOpen,
  onAnswer,
  onBack,
  onSubmit,
  onRestart,
}: {
  unlocked: boolean
  completedLessons: number
  answers: Answers
  situationId: number | null
  testPassed: boolean
  onOpen: (id: number) => void
  onAnswer: (id: number, answer: Answer) => void
  onBack: () => void
  onSubmit: () => void
  onRestart: () => void
}) {
  const { answered, total } = evaluateTest(testSituations, answers)
  const situation = unlocked ? testSituations.find((s) => s.id === situationId) : undefined
  const progress = (
    <Progress value={(answered / total) * 100} label={`${answered} z ${total} zodpovedaných`} />
  )
  if (situation)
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
  return (
    <section className="page">
      <div className="title-row">
        <Heading>Zoznam testu</Heading>
        {progress}
      </div>
      {testPassed && (
        <Notification className="lock-notice">
          Záverečný test už máte úspešne splnený. Môžete si ho zopakovať.
        </Notification>
      )}
      {!unlocked && (
        <Notification tone="warning" className="lock-notice">
          <Heading level={2}>
            Najprv dokončite všetky lekcie ({completedLessons} z {lessons.length}).
          </Heading>
        </Notification>
      )}
      <div className={`list-stack ${!unlocked ? 'locked-list' : ''}`} aria-disabled={!unlocked}>
        {testSituations.map((situation) => (
          <article className="list-row" key={situation.id}>
            <Heading level={2}>Situácia {situation.id}</Heading>
            <div className="row-actions">
              {answers[situation.id] && <StatusPill>Zodpovedané</StatusPill>}
              <Button
                aria-label={`Otvoriť situáciu ${situation.id}`}
                variant={answers[situation.id] ? 'subtle' : 'primary'}
                disabled={!unlocked}
                onClick={() => onOpen(situation.id)}
              >
                Otvoriť
              </Button>
            </div>
          </article>
        ))}
      </div>
      <div className="submit-row">
        <Button variant="subtle" disabled={!unlocked || answered === 0} onClick={onRestart}>
          Začať odznova
        </Button>
        <Button disabled={!unlocked} onClick={onSubmit}>
          Vyhodnotiť test
        </Button>
      </div>
    </section>
  )
}
