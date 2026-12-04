import {FaCheck, FaTimes} from 'react-icons/fa'
import {Button, Heading, Notification} from '../../../components/index'
import type {TrainingStatistics} from '../domain/statistics'
import './ExamStatistics.css'

export function ExamStatistics({
    statistics,
    onOpenLesson,
}: {
    statistics: TrainingStatistics
    onOpenLesson: (id: number) => void
}) {
    const result = statistics.lastTest
    return (
        <section className="statistics-section" aria-label="Štatistiky záverečného testu">
            {!result ? (
                <Notification tone="neutral">
                    <Heading level={3}>Zatiaľ bez podrobného výsledku</Heading>
                    <p>
                        {statistics.testPassed
                            ? 'Test už máte úspešne splnený. Podrobný prehľad sa uloží po ďalšom odovzdaní.'
                            : 'Hodnotenie sa zobrazí až po odovzdaní všetkých odpovedí.'}
                    </p>
                    <span>
                        Aktuálne zodpovedané: {statistics.examAnswered} z {statistics.examTotal}.
                    </span>
                </Notification>
            ) : (
                <>
                    <div className="exam-result">
                        <dl className="exam-result__metrics">
                            <div>
                                <dt>Správne odpovede</dt>
                                <dd>
                                    {result.score}
                                    <span> z {result.total}</span>
                                </dd>
                            </div>
                            <div>
                                <dt>Úspešnosť</dt>
                                <dd>
                                    <div className="exam-result__percentage">
                                        <span>
                                            {result.percent}
                                            <span>%</span>
                                        </span>
                                        <span
                                            className={`exam-result__status exam-result__status--${result.passed ? 'success' : 'failure'}`}
                                        >
                                            {result.passed ? (
                                                <FaCheck
                                                    size={16}
                                                    aria-hidden="true"
                                                    focusable="false"
                                                />
                                            ) : (
                                                <FaTimes
                                                    size={16}
                                                    aria-hidden="true"
                                                    focusable="false"
                                                />
                                            )}
                                            {result.passed ? 'Splnený' : 'Nesplnený'}
                                        </span>
                                    </div>
                                </dd>
                            </div>
                        </dl>
                    </div>
                    {statistics.currentDiffers && (
                        <p className="statistics-note">
                            Prebieha nový pokus. Tento prehľad patrí poslednému odovzdanému testu.
                        </p>
                    )}
                    <Heading level={3}>Odpovede</Heading>
                    <ul className="exam-questions">
                        {result.questions.map((question) => (
                            <li key={question.id} className="exam-question">
                                <span
                                    className={`exam-question__status exam-question__status--${question.correct ? 'correct' : 'incorrect'}`}
                                    role="img"
                                    aria-label={
                                        question.correct ? 'Správna odpoveď' : 'Nesprávna odpoveď'
                                    }
                                >
                                    {question.correct ? (
                                        <FaCheck size={18} aria-hidden="true" focusable="false" />
                                    ) : (
                                        <FaTimes size={18} aria-hidden="true" focusable="false" />
                                    )}
                                </span>
                                <span className="exam-question__title">{question.title}</span>
                                <Button
                                    variant="subtle"
                                    onClick={() => onOpenLesson(question.lessonId)}
                                    aria-label={`Zopakovať lekciu ${question.lessonId}: ${question.lessonName}`}
                                    title={question.lessonName}
                                >
                                    Zopakovať
                                </Button>
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </section>
    )
}
