import { useEffect, useRef, useState } from 'react'
import { Header } from './components/layout/Header'
import { HelpModal } from './components/modals/HelpModal'
import { ResultModal } from './components/modals/ResultModal'
import { Notification } from './components/ui'
import { lessons } from './data/lessons/index.ts'
import { testSituations } from './data/testSituations'
import { createSession, evaluateTest, isTestUnlocked } from './domain/training'
import { useTraining } from './hooks/useTraining'
import { HomePage } from './pages/HomePage'
import { LearningPage } from './pages/LearningPage'
import { ReviewPage } from './pages/ReviewPage'
import { TestPage } from './pages/TestPage'

type View =
  | { page: 'home' }
  | { page: 'learning'; id: number }
  | { page: 'test'; id: number | null }
  | { page: 'review'; index: number }
type Overlay = 'help' | 'incomplete' | 'result' | null

export default function App() {
  const { state, dispatch, storageUnavailable } = useTraining()
  const [view, setView] = useState<View>({ page: 'home' })
  const [overlay, setOverlay] = useState<Overlay>(null)
  const mainRef = useRef<HTMLElement>(null)
  const unlocked = isTestUnlocked(state, lessons)
  const result = evaluateTest(testSituations, state.testAnswers)
  const lesson =
    view.page === 'learning' ? lessons.find((lesson) => lesson.id === view.id) : undefined
  const session = lesson ? (state.sessions[lesson.id] ?? createSession()) : undefined
  const review = view.page === 'review' ? result.mistakes[view.index] : undefined
  const locationKey = JSON.stringify(view) + (session?.step ?? '') + (session?.index ?? '')

  // Moving focus makes screen changes discoverable to keyboard/screen-reader users.
  useEffect(() => {
    const heading = mainRef.current?.querySelector('h1')
    heading?.setAttribute('tabindex', '-1')
    heading?.focus()
    window.scrollTo(0, 0)
  }, [locationKey])

  const navigate = (next: View) => {
    setOverlay(null)
    setView(next)
  }
  const goHome = () => navigate({ page: 'home' })
  const restartTest = () => {
    dispatch({ type: 'restartTest' })
    navigate({ page: 'test', id: null })
  }
  const startReview = () => {
    if (result.mistakes.length) navigate({ page: 'review', index: 0 })
    else goHome()
  }
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Preskočiť na obsah
      </a>
      <Header
        active={view.page === 'home' || view.page === 'learning' ? 'learning' : 'test'}
        onHome={goHome}
        onTest={() => navigate({ page: 'test', id: null })}
        onHelp={() => setOverlay('help')}
      />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        {storageUnavailable && (
          <Notification tone="warning" role="status" className="storage-notice">
            Priebeh sa v tomto prehliadači nepodarilo uložiť. Po obnovení stránky sa môže stratiť.
          </Notification>
        )}
        {view.page === 'home' && (
          <HomePage
            completed={state.completedLessons}
            sessions={state.sessions}
            testPassed={state.testPassed}
            onOpenLesson={(lessonId, restart = false) => {
              dispatch({ type: 'openLesson', lessonId, restart })
              navigate({ page: 'learning', id: lessonId })
            }}
          />
        )}
        {lesson && session && (
          <LearningPage
            lesson={lesson}
            session={session}
            onSession={(session) => dispatch({ type: 'session', lessonId: lesson.id, session })}
            onBack={goHome}
            onComplete={() => {
              dispatch({ type: 'completeLesson', lessonId: lesson.id })
              goHome()
            }}
          />
        )}
        {view.page === 'test' && (
          <TestPage
            unlocked={unlocked}
            completedLessons={state.completedLessons.length}
            answers={state.testAnswers}
            testPassed={state.testPassed}
            situationId={view.id}
            onOpen={(id) => {
              if (unlocked) navigate({ page: 'test', id })
            }}
            onAnswer={(id, answer) => {
              dispatch({ type: 'answerTest', id, answer })
              navigate({ page: 'test', id: null })
            }}
            onBack={() => navigate({ page: 'test', id: null })}
            onRestart={restartTest}
            onSubmit={() => {
              if (!unlocked) return
              if (!result.complete) setOverlay('incomplete')
              else {
                dispatch({ type: 'submitTest' })
                setOverlay('result')
              }
            }}
          />
        )}
        {view.page === 'review' && review && (
          <ReviewPage
            situation={review}
            selected={state.testAnswers[review.id]}
            isLast={view.index === result.mistakes.length - 1}
            onNext={() =>
              view.index + 1 < result.mistakes.length
                ? navigate({ page: 'review', index: view.index + 1 })
                : goHome()
            }
            onRestart={restartTest}
          />
        )}
      </main>
      {overlay === 'help' && <HelpModal onClose={() => setOverlay(null)} />}
      {(overlay === 'incomplete' || overlay === 'result') && (
        <ResultModal
          kind={overlay === 'incomplete' ? 'incomplete' : result.passed ? 'success' : 'failure'}
          answered={result.answered}
          score={result.score}
          total={result.total}
          required={result.required}
          perfect={result.mistakes.length === 0}
          onClose={() => setOverlay(null)}
          onHome={goHome}
          onRestart={restartTest}
          onPrimary={
            overlay === 'incomplete' ? () => navigate({ page: 'test', id: null }) : startReview
          }
        />
      )}
    </div>
  )
}
