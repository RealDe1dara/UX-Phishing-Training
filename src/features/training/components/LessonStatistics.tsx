import {Button, Heading, Progress, StatusPill} from '../../../components/index'
import type {TrainingStatistics} from '../domain/statistics'

function formatCorrectCount(count: number) {
    const form = count === 1 ? 'správna' : count >= 2 && count <= 4 ? 'správne' : 'správnych'
    return `${count} ${form}`
}

export function LessonStatistics({
    statistics,
    onOpenLesson,
}: {
    statistics: TrainingStatistics
    onOpenLesson: (id: number) => void
}) {
    return (
        <section className="statistics-section" aria-label="Štatistiky lekcií">
            <div className="statistics-summary">
                <div>
                    <span>Dokončené lekcie</span>
                    <strong>
                        {statistics.completedLessons}
                        <span> z {statistics.totalLessons}</span>
                    </strong>
                </div>
                <div>
                    <span>Zaznamenané cvičné odpovede</span>
                    <strong>
                        {statistics.practiceAnswered}
                        <span> z {statistics.practiceTotal}</span>
                    </strong>
                </div>
            </div>
            <p className="statistics-note">
                Cvičenia slúžia na učenie. Správnosť sa počíta z poslednej odpovede v každej
                situácii a neovplyvňuje dokončenie lekcie.
            </p>
            <div className="statistics-list">
                {statistics.learning.map((lesson) => (
                    <article key={lesson.id} className="statistics-row">
                        <div className="statistics-row__heading">
                            <Heading level={3}>
                                Lekcia {lesson.id}: {lesson.name}
                            </Heading>
                            {lesson.completed ? (
                                <StatusPill>Hotová</StatusPill>
                            ) : (
                                <Button
                                    variant="subtle"
                                    aria-label={`Otvoriť lekciu ${lesson.id}: ${lesson.name}`}
                                    onClick={() => onOpenLesson(lesson.id)}
                                >
                                    Otvoriť
                                </Button>
                            )}
                        </div>
                        <div className="statistics-row__footer">
                            <Progress
                                value={lesson.total ? (lesson.progress / lesson.total) * 100 : 0}
                                label={`${lesson.progress} z ${lesson.total} ${lesson.total === 1 ? 'situácie' : 'situácií'} (${lesson.completed && !lesson.answered ? 'bez záznamu' : formatCorrectCount(lesson.correct)})`}
                            />
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}
