import {useState} from 'react'
import {FaInfoCircle} from 'react-icons/fa'
import {Button, Heading, Modal, Notification} from '../../../components/index'
import {lessons} from '../data/lessons/index.ts'
import {testSituations} from '../data/testSituations'
import {getTrainingStatistics} from '../domain/statistics'
import type {TrainingState} from '../types/training'
import {ExamStatistics} from './ExamStatistics'
import {LessonStatistics} from './LessonStatistics'
import './StatisticsModal.css'

export function StatisticsModal({
    state,
    initialTab,
    demo = false,
    onClose,
    onOpenLesson,
    onResetProgress,
}: {
    state: TrainingState
    initialTab: 'learning' | 'test'
    demo?: boolean
    onClose: () => void
    onOpenLesson: (id: number) => void
    onResetProgress: () => void
}) {
    const [tab, setTab] = useState(initialTab)
    const [confirmReset, setConfirmReset] = useState(false)
    const statistics = getTrainingStatistics(state, lessons, testSituations)
    if (confirmReset) {
        return (
            <Modal label="Vymazať uložený postup?" onClose={() => setConfirmReset(false)}>
                <Heading level={2}>Vymazať uložený postup?</Heading>
                <p>
                    Vymažú sa všetky dokončené lekcie, cvičné odpovede aj výsledky testov uložené v
                    tomto prehliadači. Túto akciu nemožno vrátiť späť.
                </p>
                <div className="statistics-reset-actions">
                    <Button variant="subtle" autoFocus onClick={() => setConfirmReset(false)}>
                        Zrušiť
                    </Button>
                    <Button className="statistics-reset-confirm" onClick={onResetProgress}>
                        Vymazať postup
                    </Button>
                </div>
            </Modal>
        )
    }
    return (
        <Modal label="Štatistiky" onClose={onClose} className="statistics-modal">
            <Heading level={2}>Štatistiky</Heading>
            {demo && (
                <Notification tone="neutral" className="statistics-demo-notice" role="note">
                    <FaInfoCircle size={18} aria-hidden="true" focusable="false" />
                    <span>
                        Zobrazené sú dočasné demo údaje. Váš uložený postup zostáva zachovaný.
                    </span>
                </Notification>
            )}
            <div className="statistics-switch" role="group" aria-label="Zobrazené štatistiky">
                <Button
                    variant="subtle"
                    aria-pressed={tab === 'learning'}
                    onClick={() => setTab('learning')}
                >
                    Lekcie
                </Button>
                <Button
                    variant="subtle"
                    aria-pressed={tab === 'test'}
                    onClick={() => setTab('test')}
                >
                    Záverečný test
                </Button>
            </div>
            <div
                key={tab}
                className="statistics-scroll"
                role="region"
                aria-label="Prehľad štatistík"
                aria-live="polite"
                tabIndex={0}
            >
                {tab === 'learning' ? (
                    <LessonStatistics statistics={statistics} onOpenLesson={onOpenLesson} />
                ) : (
                    <ExamStatistics statistics={statistics} onOpenLesson={onOpenLesson} />
                )}
            </div>
            {!demo && (
                <footer className="statistics-footer">
                    <Button
                        variant="subtle"
                        className="statistics-reset-button"
                        onClick={() => setConfirmReset(true)}
                    >
                        Vymazať uložený postup
                    </Button>
                </footer>
            )}
        </Modal>
    )
}
