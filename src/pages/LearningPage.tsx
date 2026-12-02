import { MessageCard } from '../components/MessageCard'
import { AnswerOptions } from '../components/training/AnswerOptions'
import { SignalExplanation } from '../components/training/SignalExplanation'
import { Button, Card, Heading, Notification, Progress } from '../components/ui'
import { getLearningSituation, getLessonProgress, visitLessonCase } from '../domain/training'
import type { Lesson, LessonSession } from '../domain/types'

export function LearningPage({
  lesson,
  session,
  onSession,
  onBack,
  onComplete,
}: {
  lesson: Lesson
  session: LessonSession
  onSession: (session: LessonSession) => void
  onBack: () => void
  onComplete: () => void
}) {
  const { step, signals, answer } = session
  const situation = getLearningSituation(lesson.situations[session.index], step)
  const correct = answer === situation.correct
  const completed = getLessonProgress(lesson, session)
  const back = () => {
    if (step === 'feedback') onSession({ ...session, step: 'question' })
    else if (step === 'question') onSession({ ...session, step: 'analysis' })
    else if (session.index > 0) onSession(visitLessonCase(lesson, session, session.index - 1))
    else onBack()
  }
  const next = () => {
    if (session.index + 1 === lesson.situations.length) onComplete()
    else onSession(visitLessonCase(lesson, session, session.index + 1))
  }
  return (
    <section className="page">
      <div className="title-row">
        <div>
          <Heading>
            Lekcia {lesson.id}: {lesson.name}
          </Heading>
          <p className="case-label">
            Situácia {session.index + 1} z {lesson.situations.length}: {situation.title}
          </p>
        </div>
        <Progress
          value={(completed / lesson.situations.length) * 100}
          label={`${completed} z ${lesson.situations.length} ${lesson.situations.length === 1 ? 'situácie' : 'situácií'}`}
        />
      </div>
      <div className={`content-grid ${step === 'analysis' ? 'analysis-grid' : ''}`}>
        <MessageCard
          situation={situation}
          analysis={step === 'analysis'}
          showSignals={(step === 'analysis' && signals) || step === 'feedback'}
        />
        {step === 'analysis' && (
          <>
            <Card className="explanation-card" aria-live="polite">
              {signals ? (
                <SignalExplanation situation={situation} />
              ) : (
                <>
                  <p>
                    Kliknutím na „Zobraziť signály“ zvýrazníte podozrivé časti správy a zobrazíte
                    ich vysvetlenie.
                  </p>
                  <Button variant="subtle" onClick={() => onSession({ ...session, signals: true })}>
                    Zobraziť signály
                  </Button>
                </>
              )}
            </Card>
            <div className="paired-actions analysis-actions">
              <Button variant="subtle" onClick={back}>
                Naspäť
              </Button>
              <Button onClick={() => onSession({ ...session, step: 'question' })}>Ďalej</Button>
            </div>
          </>
        )}
        {step === 'question' && (
          <div className="side-column">
            <AnswerOptions
              selected={answer}
              onAnswer={(answer) => onSession({ ...session, step: 'feedback', answer })}
            />
            <Button variant="subtle" onClick={back}>
              Naspäť
            </Button>
          </div>
        )}
        {step === 'feedback' && answer && (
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
            <Button onClick={next}>
              {session.index + 1 === lesson.situations.length ? 'Dokončiť lekciu' : 'Ďalej'}
            </Button>
            <Button variant="subtle" onClick={back}>
              Naspäť
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
