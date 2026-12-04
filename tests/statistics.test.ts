import assert from 'node:assert/strict'
import {test} from 'node:test'
import {createElement, useState} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {useAppNavigation} from '../src/app/hooks/useAppNavigation.ts'
import {lessons} from '../src/features/training/data/lessons/index.ts'
import {testSituations} from '../src/features/training/data/testSituations.ts'
import {createSession, visitLessonCase} from '../src/features/training/domain/lessonProgress.ts'
import {getTrainingStatistics} from '../src/features/training/domain/statistics.ts'
import {restoreState} from '../src/features/training/domain/storageValidation.ts'
import type {TrainingAction} from '../src/features/training/domain/trainingState.ts'
import {createInitialState, updateTraining} from '../src/features/training/domain/trainingState.ts'
import type {Answers, TrainingState} from '../src/features/training/types/training.ts'

const unlocked = (): TrainingState => ({
    ...createInitialState(),
    completedLessons: lessons.map((l) => l.id),
})
const answersWithScore = (score: number): Answers =>
    Object.fromEntries(testSituations.map((s, i) => [s.id, i < score ? s.correct : 'unsure']))
const reduce = (state: TrainingState, action: TrainingAction) =>
    updateTraining(state, action, lessons, testSituations)
const statistics = (state: TrainingState) => getTrainingStatistics(state, lessons, testSituations)

test('every exam situation has exactly one valid lesson topic and all lessons are represented', () => {
    assert.equal(new Set(testSituations.map((s) => s.id)).size, testSituations.length)
    for (const situation of testSituations)
        assert.ok(lessons.some((l) => l.id === situation.lessonId))
    assert.deepEqual(
        [...new Set(testSituations.map((s) => s.lessonId))].sort(),
        lessons.map((l) => l.id).sort(),
    )
})

test('statistics never disclose exam scores before complete submission', () => {
    for (const score of [0, 9, 12]) {
        const state = {...unlocked(), testAnswers: answersWithScore(score)}
        assert.equal(statistics(state).lastTest, null)
        assert.equal(statistics(state).examAnswered, 12)
    }
    const incomplete = {...unlocked(), testAnswers: answersWithScore(12)}
    delete incomplete.testAnswers[12]
    assert.equal(reduce(incomplete, {type: 'submitTest'}).lastTestResult, undefined)
    assert.equal(statistics(incomplete).examAnswered, 11)
    const locked = {...createInitialState(), testAnswers: answersWithScore(12)}
    assert.equal(reduce(locked, {type: 'submitTest'}).lastTestResult, undefined)
})

test('a submitted result is an independent snapshot retained while answers change or restart', () => {
    let state = reduce({...unlocked(), testAnswers: answersWithScore(9)}, {type: 'submitTest'})
    const savedAnswers = {...state.lastTestResult!.answers}
    assert.equal(statistics(state).lastTest?.score, 9)
    assert.equal(statistics(state).lastTest?.passed, false)
    const wrong = testSituations[9]
    state = reduce(state, {type: 'answerTest', id: wrong.id, answer: wrong.correct})
    assert.equal(statistics(state).lastTest?.score, 9)
    assert.equal(statistics(state).currentDiffers, true)
    assert.deepEqual(state.lastTestResult?.answers, savedAnswers)
    state = reduce(state, {type: 'restartTest'})
    assert.deepEqual(state.testAnswers, {})
    assert.equal(statistics(state).lastTest?.score, 9)
    assert.equal(statistics(state).examAnswered, 0)
    state = reduce({...state, testAnswers: answersWithScore(10)}, {type: 'submitTest'})
    assert.equal(statistics(state).lastTest?.score, 10)
    assert.equal(statistics(state).lastTest?.passed, true)
    assert.equal(statistics(state).currentDiffers, false)
    state = reduce({...state, testAnswers: answersWithScore(9)}, {type: 'submitTest'})
    assert.equal(statistics(state).lastTest?.passed, false)
    assert.equal(state.testPassed, true)
})

test('question statistics match the submitted score, question order and related lessons', () => {
    const state = reduce({...unlocked(), testAnswers: answersWithScore(9)}, {type: 'submitTest'})
    const result = statistics(state).lastTest!
    assert.equal(result.questions.length, result.total)
    assert.equal(result.questions.filter((question) => question.correct).length, result.score)
    assert.deepEqual(
        result.questions.map((question) => question.id),
        testSituations.map((question) => question.id),
    )
    assert.deepEqual(
        result.questions.filter((question) => !question.correct).map((question) => question.id),
        [10, 11, 12],
    )
    for (const question of result.questions) {
        const source = testSituations.find((situation) => situation.id === question.id)!
        assert.equal(question.lessonId, source.lessonId)
        assert.equal(
            question.lessonName,
            lessons.find((lesson) => lesson.id === source.lessonId)!.name,
        )
    }
    assert.equal(result.percent, 75)
})

test('practice statistics count each last answer once and opening theory preserves completion', () => {
    const lesson = lessons[0]
    let state = reduce(unlocked(), {
        type: 'session',
        lessonId: lesson.id,
        session: {
            ...createSession(),
            step: 'feedback',
            answer: lesson.situations[0].question.correct,
        },
    })
    state = reduce(state, {
        type: 'session',
        lessonId: lesson.id,
        session: {
            ...visitLessonCase(lesson, state.sessions[lesson.id], 1),
            step: 'feedback',
            answer: 'unsure',
        },
    })
    const before = statistics(state).learning[0]
    assert.equal(before.answered, 2)
    assert.equal(before.correct, 1)
    assert.equal(before.completed, true)
    state = reduce(state, {
        type: 'session',
        lessonId: lesson.id,
        session: visitLessonCase(lesson, state.sessions[lesson.id], 0),
    })
    assert.equal(state.sessions[lesson.id].step, 'analysis')
    assert.deepEqual(statistics(state).learning[0], before)
    const legacy = statistics(unlocked()).learning[0]
    assert.equal(legacy.progress, legacy.total)
    assert.equal(legacy.answered, 0)
    assert.equal(legacy.correct, 0)
    assert.equal(statistics(unlocked()).practiceAnswered, 0)
})

test('submitted statistics survive storage reload and reject incomplete or forged snapshots', () => {
    const state = reduce({...unlocked(), testAnswers: answersWithScore(10)}, {type: 'submitTest'})
    assert.deepEqual(restoreState(JSON.stringify(state), lessons, testSituations), state)
    for (const lastTestResult of [
        null,
        4,
        {score: 12},
        {answers: {}},
        {answers: {1: 'invalid'}},
        {answers: {999: 'yes'}},
    ]) {
        const restored = restoreState(
            JSON.stringify({...unlocked(), lastTestResult}),
            lessons,
            testSituations,
        )
        assert.equal(restored.lastTestResult, undefined)
    }
    const restored = restoreState(
        JSON.stringify({
            ...unlocked(),
            lastTestResult: {answers: answersWithScore(9), score: 12, passed: true},
        }),
        lessons,
        testSituations,
    )
    assert.equal(statistics(restored).lastTest?.score, 9)
    assert.equal(statistics(restored).lastTest?.passed, false)
    const legacy = restoreState(
        JSON.stringify({...unlocked(), testAnswers: answersWithScore(12), testPassed: true}),
        lessons,
        testSituations,
    )
    assert.equal(statistics(legacy).lastTest, null)
    assert.equal(legacy.testPassed, true)
})

test('statistics opened from results return to results, while header statistics close normally', () => {
    function Probe() {
        const nav = useAppNavigation({onRestartTest: () => {}, mistakeCount: 3})
        const [phase, setPhase] = useState(0)
        if (phase === 0) nav.setOverlay('result')
        else if (phase === 1) nav.openStatistics()
        else if (phase === 2) {
            assert.equal(nav.overlay, 'statistics')
            nav.closeStatistics()
        } else if (phase === 3) {
            assert.equal(nav.overlay, 'result')
            nav.navigate({page: 'home'})
        } else if (phase === 4) nav.openStatistics()
        else if (phase === 5) nav.closeStatistics()
        else if (phase === 6) {
            assert.equal(nav.overlay, null)
            nav.openStatistics()
        } else if (phase === 7) nav.navigate({page: 'learning', id: 6})
        else {
            assert.equal(nav.overlay, null)
            assert.equal(nav.view.page, 'learning')
            return createElement('span', null, 'ok')
        }
        setPhase(phase + 1)
        return null
    }
    assert.equal(renderToStaticMarkup(createElement(Probe)), '<span>ok</span>')
})
