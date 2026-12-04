import assert from 'node:assert/strict'
import {test} from 'node:test'
import {createElement, useState} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {lessons} from '../src/features/training/data/lessons/index.ts'
import {testSituations} from '../src/features/training/data/testSituations.ts'
import {createDemoState} from '../src/features/training/domain/demoState.ts'
import {getLessonProgress} from '../src/features/training/domain/lessonProgress.ts'
import {evaluateTest} from '../src/features/training/domain/scoring.ts'
import {restoreState} from '../src/features/training/domain/storageValidation.ts'
import {
    createInitialState,
    isTestUnlocked,
    updateTraining,
} from '../src/features/training/domain/trainingState.ts'
import {useTraining} from '../src/features/training/hooks/useTraining.ts'
import type {DemoScenario} from '../src/features/training/types/demo.ts'

const reduce = (
    state: ReturnType<typeof createInitialState>,
    action: Parameters<typeof updateTraining>[1],
) => updateTraining(state, action, lessons, testSituations)

test('demo presets exercise locked, empty, incomplete, failed, passed and perfect test flows', () => {
    const expected: [DemoScenario, number, number, boolean][] = [
        ['locked-test', 0, 0, false],
        ['test', 0, 0, false],
        ['incomplete', 11, 9, false],
        ['failure', 12, 9, false],
        ['success', 12, 10, true],
        ['perfect', 12, 12, true],
    ]
    for (const [scenario, answered, score, passed] of expected) {
        const state = createDemoState(scenario, lessons, testSituations)
        const result = evaluateTest(testSituations, state.testAnswers)
        assert.equal(isTestUnlocked(state, lessons), scenario !== 'locked-test')
        assert.equal(result.answered, answered, scenario)
        assert.equal(result.score, score, scenario)
        assert.equal(result.passed, passed, scenario)
        assert.equal(state.testPassed, false, 'loading a demo must not award completion')
        assert.equal(reduce(state, {type: 'submitTest'}).testPassed, passed)
        assert.deepEqual(restoreState(JSON.stringify(state), lessons, testSituations), state)
    }
    const failure = createDemoState('failure', lessons, testSituations)
    failure.testAnswers = {}
    assert.equal(
        evaluateTest(
            testSituations,
            createDemoState('failure', lessons, testSituations).testAnswers,
        ).score,
        9,
    )
    const smaller = testSituations.slice(0, 5)
    assert.equal(
        evaluateTest(smaller, createDemoState('success', lessons, smaller).testAnswers).score,
        4,
    )
})

test('PP01 starts at the last learning unit and unlocks the test through normal completion', () => {
    let state = createDemoState('learning', lessons, testSituations)
    const lesson = lessons.find((lesson) => lesson.id === 6)!
    const session = state.sessions[lesson.id]
    assert.equal(session.index, lesson.situations.length - 1)
    assert.equal(session.step, 'analysis')
    assert.equal(getLessonProgress(lesson, session), lesson.situations.length - 1)
    assert.equal(isTestUnlocked(state, lessons), false)
    assert.equal(
        isTestUnlocked(reduce(state, {type: 'completeLesson', lessonId: lesson.id}), lessons),
        false,
    )
    state = reduce(state, {
        type: 'session',
        lessonId: lesson.id,
        session: {...session, step: 'feedback', answer: 'unsure'},
    })
    state = reduce(state, {type: 'completeLesson', lessonId: lesson.id})
    assert.equal(isTestUnlocked(state, lessons), true)
})

test('the training hook isolates demo edits and restores real progress across repeated demos', () => {
    const original = {
        ...createInitialState(),
        completedLessons: [1, 2],
        testAnswers: {1: 'yes' as const},
    }
    const json = JSON.stringify(original)
    const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
    Object.defineProperty(globalThis, 'localStorage', {
        configurable: true,
        value: {
            getItem: () => json,
            setItem: () => {
                throw new Error('Demo render must not write progress')
            },
        },
    })
    function Probe() {
        const training = useTraining()
        const [phase, setPhase] = useState(0)
        if (phase === 0) {
            assert.deepEqual(training.state, original)
            training.startDemo('failure')
        } else if (phase === 1) {
            assert.equal(training.demoScenario, 'failure')
            assert.equal(evaluateTest(testSituations, training.state.testAnswers).score, 9)
            training.dispatch({type: 'restartTest'})
        } else if (phase === 2) {
            assert.deepEqual(training.state.testAnswers, {})
            training.endDemo()
        } else if (phase === 3) {
            assert.equal(training.demoScenario, null)
            assert.deepEqual(training.state, original)
            training.startDemo('perfect')
        } else if (phase === 4) {
            training.dispatch({type: 'submitTest'})
        } else if (phase === 5) {
            assert.equal(training.state.testPassed, true)
            training.endDemo()
        } else {
            assert.deepEqual(training.state, original)
            return createElement('span', null, 'restored')
        }
        setPhase(phase + 1)
        return null
    }
    try {
        assert.equal(renderToStaticMarkup(createElement(Probe)), '<span>restored</span>')
        assert.equal(JSON.stringify(original), json)
    } finally {
        if (previous) Object.defineProperty(globalThis, 'localStorage', previous)
        else Reflect.deleteProperty(globalThis, 'localStorage')
    }
})
