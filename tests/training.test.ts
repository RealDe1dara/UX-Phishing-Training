import assert from 'node:assert/strict'
import {test} from 'node:test'
import {lessons} from '../src/features/training/data/lessons/index.ts'
import {testSituations} from '../src/features/training/data/testSituations.ts'
import {
    createSession,
    getLearningSituation,
    getLessonProgress,
    visitLessonCase,
} from '../src/features/training/domain/lessonProgress.ts'
import {evaluateTest} from '../src/features/training/domain/scoring.ts'
import {restoreState} from '../src/features/training/domain/storageValidation.ts'
import type {TrainingAction} from '../src/features/training/domain/trainingState.ts'
import {
    createInitialState,
    isTestUnlocked,
    updateTraining,
} from '../src/features/training/domain/trainingState.ts'
import type {Answers, TrainingState} from '../src/features/training/types/training.ts'

const unlocked = (): TrainingState => ({
    ...createInitialState(),
    completedLessons: lessons.map((l) => l.id),
})
const reduce = (state: TrainingState, action: TrainingAction) =>
    updateTraining(state, action, lessons, testSituations)
const answersWithScore = (score: number): Answers =>
    Object.fromEntries(
        testSituations.map((s, index) => [s.id, index < score ? s.correct : 'unsure']),
    )

test('9/12 fails; 10/12 passes; 12/12 has no mistakes', () => {
    const fail = evaluateTest(testSituations, answersWithScore(9))
    assert.equal(fail.passed, false)
    assert.equal(fail.percent, 75)
    assert.equal(fail.mistakes.length, 3)
    const pass = evaluateTest(testSituations, answersWithScore(10))
    assert.equal(pass.passed, true)
    assert.equal(pass.required, 10)
    assert.equal(pass.percent, 83)
    assert.equal(evaluateTest(testSituations, answersWithScore(12)).mistakes.length, 0)
})

test('unanswered and unknown IDs cannot satisfy completion or award a pass', () => {
    const answers = answersWithScore(12)
    delete answers[12]
    answers[999] = 'yes'
    const result = evaluateTest(testSituations, answers)
    assert.equal(result.answered, 11)
    assert.equal(result.complete, false)
    assert.equal(result.passed, false)
    assert.equal(
        reduce({...unlocked(), testAnswers: answers}, {type: 'submitTest'}).testPassed,
        false,
    )
})

test('answers can be changed without double-counting; Neviem is always incorrect', () => {
    let state = reduce(unlocked(), {type: 'answerTest', id: 12, answer: 'yes'})
    state = reduce(state, {type: 'answerTest', id: 12, answer: 'unsure'})
    const result = evaluateTest(testSituations, state.testAnswers)
    assert.equal(result.answered, 1)
    assert.equal(result.score, 0)
})

test('locked tests reject answers and submission; unlock requires every real lesson', () => {
    const state = createInitialState()
    assert.deepEqual(reduce(state, {type: 'answerTest', id: 1, answer: 'yes'}), state)
    assert.equal(isTestUnlocked({...state, completedLessons: Array(8).fill(1)}, lessons), false)
    assert.equal(isTestUnlocked(unlocked(), lessons), true)
    assert.deepEqual(reduce(unlocked(), {type: 'answerTest', id: 999, answer: 'yes'}), unlocked())
})

test('completion achievement is awarded on submission and survives later failed attempts', () => {
    let state = {...unlocked(), testAnswers: answersWithScore(10)}
    assert.equal(state.testPassed, false)
    state = reduce(state, {type: 'submitTest'})
    assert.equal(state.testPassed, true)
    state = reduce(state, {type: 'restartTest'})
    assert.deepEqual(state.testAnswers, {})
    assert.equal(state.testPassed, true)
    state = reduce({...state, testAnswers: answersWithScore(0)}, {type: 'submitTest'})
    assert.equal(state.testPassed, true)
})

test('lesson sessions resume at their saved step; restart resets only that lesson', () => {
    let state = reduce(unlocked(), {
        type: 'openLesson',
        lessonId: 6,
        restart: false,
    })
    const session = {
        ...createSession(),
        step: 'feedback' as const,
        answer: 'unsure' as const,
        signals: true,
    }
    state = reduce(state, {type: 'session', lessonId: 6, session})
    state = reduce(state, {type: 'openLesson', lessonId: 6, restart: false})
    assert.equal(state.sessions[6].step, 'feedback')
    assert.equal(state.sessions[6].answer, 'unsure')
    assert.deepEqual(state.sessions[6].history?.[6], {
        step: 'feedback',
        answer: 'unsure',
        signals: true,
        questionId: lessons[5].situations[0].question.id,
    })
    state = reduce(state, {type: 'openLesson', lessonId: 6, restart: true})
    assert.deepEqual(state.sessions[6], createSession())
    assert.equal(state.completedLessons.includes(6), false)
    assert.equal(state.completedLessons.includes(5), true)
})

test('invalid storage cannot crash rendering or manufacture arbitrary progress', () => {
    for (const raw of ['bad JSON', 'null', '[]', '3', '{"version":999}']) {
        assert.deepEqual(restoreState(raw, lessons, testSituations), createInitialState())
    }
    const state = restoreState(
        JSON.stringify({
            completedLessons: [1, 1, 999, '2'],
            testAnswers: {1: 'yes', 2: 'invalid', 999: 'no'},
            sessions: {6: {index: 999, step: 'feedback', answer: null}, 7: null},
        }),
        lessons,
        testSituations,
    )
    assert.deepEqual(state.completedLessons, [1])
    assert.deepEqual(state.testAnswers, {1: 'yes'})
    assert.deepEqual(state.sessions[6], createSession())
})

test('valid persisted state round-trips and legacy achievement is migrated', () => {
    const original = {
        ...unlocked(),
        sessions: {6: {...createSession(), step: 'question' as const}},
        testAnswers: answersWithScore(10),
        testPassed: true,
    }
    assert.deepEqual(restoreState(JSON.stringify(original), lessons, testSituations), original)
    assert.equal(restoreState('{"testCompleted":true}', lessons, testSituations).testPassed, true)
})

test('lesson and test datasets have distinct IDs, complete feedback, and relevant unique examples', () => {
    assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length)
    assert.equal(
        new Set(lessons.map((l) => l.situations[0].example.body.join())).size,
        lessons.length,
    )
    assert.equal(new Set(testSituations.map((s) => s.id)).size, 12)
    for (const s of [
        ...lessons.flatMap((l) => l.situations.flatMap((s) => [s.example, s.question])),
        ...testSituations,
    ]) {
        assert.ok(s.body.length && s.signals.length && s.explanation)
    }
})

test('all lessons contain six distinct, complete cases with both legitimate and phishing examples', () => {
    const cases = lessons.flatMap((lesson) => lesson.situations)
    assert.equal(cases.length, 48)
    assert.equal(new Set(cases.map((s) => s.id)).size, cases.length)
    const messages = [...cases.flatMap((s) => [s.example, s.question]), ...testSituations]
    assert.equal(messages.length, 108)
    assert.equal(new Set(messages.map((s) => s.id)).size, messages.length)
    assert.equal(new Set(messages.map((s) => s.body.join('\n'))).size, messages.length)
    for (const lesson of lessons) {
        assert.equal(lesson.situations.length, 6)
        for (const part of ['example', 'question'] as const) {
            assert.ok(lesson.situations.filter((s) => s[part].correct === 'no').length >= 2)
            assert.ok(lesson.situations.filter((s) => s[part].correct === 'yes').length >= 2)
        }
        for (const situation of lesson.situations.flatMap((s) => [s.example, s.question])) {
            assert.ok(
                situation.title &&
                    situation.sender &&
                    situation.explanation &&
                    situation.signals.length,
            )
            assert.ok(
                situation.body.length >= 4,
                `${situation.title}: expected a developed message`,
            )
            assert.ok(
                situation.body.join(' ').length >= 300,
                `${situation.title}: message is too short`,
            )
            for (const term of situation.emphasis ?? []) {
                assert.ok(
                    situation.body.some((p) => p.includes(term)),
                    `${lesson.name}: missing highlighted phrase ${term}`,
                )
            }
        }
    }
})

test('returning to an earlier case preserves its answer, revealed signals and total progress', () => {
    const lesson = lessons[5]
    let state = reduce(createInitialState(), {
        type: 'openLesson',
        lessonId: 6,
        restart: false,
    })
    state = reduce(state, {
        type: 'session',
        lessonId: 6,
        session: {
            ...state.sessions[6],
            step: 'feedback',
            signals: true,
            answer: 'yes',
        },
    })
    state = reduce(state, {
        type: 'session',
        lessonId: 6,
        session: visitLessonCase(lesson, state.sessions[6], 1),
    })
    assert.equal(state.sessions[6].answer, null)
    assert.equal(state.sessions[6].signals, false)
    assert.equal(getLessonProgress(lesson, state.sessions[6]), 1)
    state = reduce(state, {
        type: 'session',
        lessonId: 6,
        session: visitLessonCase(lesson, state.sessions[6], 0),
    })
    assert.equal(state.sessions[6].step, 'analysis')
    assert.equal(state.sessions[6].answer, 'yes')
    assert.equal(state.sessions[6].signals, true)
    assert.equal(getLessonProgress(lesson, state.sessions[6]), 1)
})

test('a lesson completes only after all six cases; wrong and unsure answers still count as practice', () => {
    const lesson = lessons[5]
    let state = reduce(createInitialState(), {
        type: 'openLesson',
        lessonId: 6,
        restart: false,
    })
    assert.equal(
        reduce(state, {
            type: 'completeLesson',
            lessonId: 6,
        }).completedLessons.includes(6),
        false,
    )
    // Being on the final screen alone must not manufacture completion.
    const incomplete = reduce(state, {
        type: 'session',
        lessonId: 6,
        session: {
            ...createSession(),
            index: 5,
            step: 'feedback',
            answer: 'unsure',
        },
    })
    assert.equal(
        reduce(incomplete, {
            type: 'completeLesson',
            lessonId: 6,
        }).completedLessons.includes(6),
        false,
    )
    for (let index = 0; index < lesson.situations.length; index++) {
        state = reduce(state, {
            type: 'session',
            lessonId: 6,
            session: {
                ...state.sessions[6],
                step: 'feedback',
                answer: index % 2 ? 'unsure' : 'no',
            },
        })
        assert.equal(getLessonProgress(lesson, state.sessions[6]), index + 1)
        if (index < lesson.situations.length - 1) {
            assert.equal(
                reduce(state, {
                    type: 'completeLesson',
                    lessonId: 6,
                }).completedLessons.includes(6),
                false,
            )
            state = reduce(state, {
                type: 'session',
                lessonId: 6,
                session: visitLessonCase(lesson, state.sessions[6], index + 1),
            })
        }
    }
    state = reduce(state, {type: 'completeLesson', lessonId: 6})
    assert.equal(state.completedLessons.includes(6), true)
    state = reduce(state, {type: 'openLesson', lessonId: 6, restart: true})
    assert.equal(getLessonProgress(lesson, state.sessions[6]), 0)
    assert.equal(state.sessions[6].history, undefined)
})

test('a saved multi-case session resumes the current case and retains previous cases', () => {
    const lesson = lessons[1]
    let state = reduce(createInitialState(), {
        type: 'openLesson',
        lessonId: 2,
        restart: false,
    })
    state = reduce(state, {
        type: 'session',
        lessonId: 2,
        session: {
            ...state.sessions[2],
            step: 'feedback',
            answer: 'yes',
            signals: true,
        },
    })
    state = reduce(state, {
        type: 'session',
        lessonId: 2,
        session: {
            ...visitLessonCase(lesson, state.sessions[2], 1),
            step: 'question',
        },
    })
    const restored = restoreState(JSON.stringify(state), lessons, testSituations)
    assert.deepEqual(restored, state)
    assert.equal(restored.sessions[2].index, 1)
    assert.equal(restored.sessions[2].step, 'question')
    assert.equal(getLessonProgress(lesson, restored.sessions[2]), 1)
    const invalid = restoreState(
        JSON.stringify({
            sessions: {
                2: {
                    ...createSession(),
                    history: {
                        999: {answer: 'yes'},
                        2: {answer: 'invalid', step: 'feedback'},
                    },
                },
            },
        }),
        lessons,
        testSituations,
    )
    assert.equal(invalid.sessions[2].history?.[999], undefined)
    assert.equal(getLessonProgress(lesson, invalid.sessions[2]), 0)
})

test('all eight lessons advance through six cases and unlock the test only after finishing', () => {
    let state = createInitialState()
    for (const lesson of lessons) {
        state = reduce(state, {
            type: 'openLesson',
            lessonId: lesson.id,
            restart: true,
        })
        const visited: number[] = []
        for (let index = 0; index < lesson.situations.length; index++) {
            const session = state.sessions[lesson.id]
            assert.equal(session.index, index)
            visited.push(lesson.situations[session.index].id)
            state = reduce(state, {
                type: 'session',
                lessonId: lesson.id,
                session: {
                    ...session,
                    step: 'feedback',
                    answer: lesson.situations[index].question.correct,
                },
            })
            if (index + 1 < lesson.situations.length) {
                state = reduce(state, {
                    type: 'session',
                    lessonId: lesson.id,
                    session: visitLessonCase(lesson, state.sessions[lesson.id], index + 1),
                })
            }
        }
        assert.equal(new Set(visited).size, 6)
        assert.equal(isTestUnlocked(state, lessons), false)
        state = reduce(state, {type: 'completeLesson', lessonId: lesson.id})
        assert.equal(state.completedLessons.includes(lesson.id), true)
    }
    assert.equal(isTestUnlocked(state, lessons), true)
})

test('learning uses an independent question and its feedback, even when its answer differs from the example', () => {
    for (const unit of lessons.flatMap((lesson) => lesson.situations)) {
        assert.equal(getLearningSituation(unit, 'analysis'), unit.example)
        assert.equal(getLearningSituation(unit, 'question'), unit.question)
        assert.equal(getLearningSituation(unit, 'feedback'), unit.question)
        assert.notDeepEqual(unit.question.body, unit.example.body)
    }
    const unit = lessons[0].situations[0]
    assert.notEqual(unit.example.correct, unit.question.correct)
})

test('answers to old learning messages are cleared while test answers and achievements are preserved', () => {
    const unit = lessons[0].situations[0]
    for (const questionId of [undefined, -1]) {
        const old = {
            ...unlocked(),
            testAnswers: answersWithScore(10),
            testPassed: true,
            sessions: {
                1: {
                    ...createSession(),
                    step: 'feedback',
                    answer: 'yes',
                    signals: true,
                    questionId,
                    history: {
                        [unit.id]: {
                            step: 'feedback',
                            answer: 'yes',
                            signals: true,
                            questionId,
                        },
                    },
                },
            },
        }
        const restored = restoreState(JSON.stringify(old), lessons, testSituations)
        assert.equal(restored.sessions[1].step, 'question')
        assert.equal(restored.sessions[1].answer, null)
        assert.equal(restored.sessions[1].signals, true)
        assert.equal(restored.sessions[1].history?.[unit.id]?.answer, null)
        assert.equal(getLessonProgress(lessons[0], restored.sessions[1]), 0)
        assert.deepEqual(restored.testAnswers, old.testAnswers)
        assert.deepEqual(restored.completedLessons, old.completedLessons)
        assert.equal(restored.testPassed, true)
    }
})

test('clearing progress removes learning history, exam answers and earned results, and stays cleared after reload', () => {
    let state = reduce(
        {...unlocked(), sessions: {1: createSession()}},
        {type: 'answerTest', id: 1, answer: 'yes'},
    )
    state = reduce({...state, testAnswers: answersWithScore(12)}, {type: 'submitTest'})
    assert.equal(state.testPassed, true)
    assert.ok(state.lastTestResult)
    const cleared = reduce(state, {type: 'resetProgress'})
    assert.deepEqual(cleared, createInitialState())
    assert.equal(isTestUnlocked(cleared, lessons), false)
    assert.deepEqual(
        restoreState(JSON.stringify(cleared), lessons, testSituations),
        createInitialState(),
    )
    assert.deepEqual(reduce(cleared, {type: 'resetProgress'}), createInitialState())
})
