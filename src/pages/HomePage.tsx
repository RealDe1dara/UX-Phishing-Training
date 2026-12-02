import { lessons } from '../data/lessons/index.ts'
import { getLessonProgress } from '../domain/training'
import type { LessonSession } from '../domain/types'
import { Button, Heading, Progress, StatusPill } from '../components/ui'

export function HomePage({
  completed,
  sessions,
  testPassed,
  onOpenLesson,
}: {
  completed: number[]
  sessions: Record<number, LessonSession>
  testPassed: boolean
  onOpenLesson: (id: number, restart?: boolean) => void
}) {
  return (
    <section className="page">
      <div className="title-row">
        <Heading>Zoznam lekcií</Heading>
        <Progress
          value={(completed.length / lessons.length) * 100}
          label={`${completed.length} z ${lessons.length} lekcií`}
        />
      </div>
      {testPassed && (
        <div className="completion-banner" role="status">
          <img src={`${import.meta.env.BASE_URL}assets/95d4f.svg`} alt="" width="24" height="24" />
          Záverečný test úspešne splnený
        </div>
      )}
      <div className="list-stack">
        {lessons.map((lesson) => {
          const done = completed.includes(lesson.id)
          const session = sessions[lesson.id]
          const count = getLessonProgress(lesson, session)
          return (
            <article className="list-row" key={lesson.id}>
              <Heading level={2}>
                Lekcia {lesson.id}: {lesson.name}
              </Heading>
              {session && !done && (
                <Progress
                  value={(count / lesson.situations.length) * 100}
                  label={`${count} z ${lesson.situations.length} ${lesson.situations.length === 1 ? 'situácie' : 'situácií'}`}
                />
              )}
              <div className="row-actions">
                {done && <StatusPill>Hotová</StatusPill>}
                {(done || session) && (
                  <Button variant="subtle" onClick={() => onOpenLesson(lesson.id, true)}>
                    Začať odznova
                  </Button>
                )}
                {!done && (
                  <Button onClick={() => onOpenLesson(lesson.id)}>
                    {session ? 'Pokračovať' : 'Začať'}
                  </Button>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
