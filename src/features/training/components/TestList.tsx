import type {ReactNode} from 'react'
import {Button, Heading, ListMarker, Notification, StatusPill} from '../../../components/index'
import {lessons} from '../data/lessons/index.ts'
import {testSituations} from '../data/testSituations'
import type {Answers} from '../types/training'
import '../styles/trainingList.css'
import './TestList.css'

export function TestList({
    unlocked,
    completedLessons,
    answers,
    testPassed,
    answered,
    progress,
    onOpen,
    onRestart,
    onSubmit,
}: {
    unlocked: boolean
    completedLessons: number
    answers: Answers
    testPassed: boolean
    answered: number
    progress: ReactNode
    onOpen: (id: number) => void
    onRestart: () => void
    onSubmit: () => void
}) {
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
            <div
                className={`list-stack ${!unlocked ? 'locked-list' : ''}`}
                aria-disabled={!unlocked}
            >
                {testSituations.map((situation) => (
                    <article className="list-row" key={situation.id}>
                        <ListMarker
                            number={situation.id}
                            complete={Boolean(answers[situation.id])}
                        />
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
