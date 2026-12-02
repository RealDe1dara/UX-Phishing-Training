import assert from 'node:assert/strict'
import {test} from 'node:test'
import {createInitialState} from '../src/features/training/domain/trainingState.ts'
import {
    loadTrainingState,
    saveTrainingState,
} from '../src/features/training/services/trainingStorage.ts'

function withStorage(storage: Pick<Storage, 'getItem' | 'setItem'>, run: () => void) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
    Object.defineProperty(globalThis, 'localStorage', {configurable: true, value: storage})
    try {
        run()
    } finally {
        if (previous) Object.defineProperty(globalThis, 'localStorage', previous)
        else Reflect.deleteProperty(globalThis, 'localStorage')
    }
}

test('training persistence retains the existing storage key, JSON schema and saved progress', () => {
    const values = new Map<string, string>()
    withStorage(
        {
            getItem: (key) => values.get(key) ?? null,
            setItem: (key, value) => {
                values.set(key, value)
            },
        },
        () => {
            const state = {
                ...createInitialState(),
                completedLessons: [1, 2],
                testAnswers: {1: 'yes' as const},
                testPassed: true,
            }
            saveTrainingState(state)
            assert.deepEqual([...values.keys()], ['phishing-training-state'])
            assert.deepEqual(JSON.parse(values.get('phishing-training-state')!), state)
            assert.deepEqual(loadTrainingState(), state)
            values.set('phishing-training-state', 'invalid JSON')
            assert.deepEqual(loadTrainingState(), createInitialState())
        },
    )
})

test('unavailable storage falls back on load and reports save failures to the React integration', () => {
    const failure = new Error('Storage unavailable')
    withStorage(
        {
            getItem: () => {
                throw failure
            },
            setItem: () => {
                throw failure
            },
        },
        () => {
            assert.deepEqual(loadTrainingState(), createInitialState())
            assert.throws(
                () => saveTrainingState(createInitialState()),
                (error) => error === failure,
            )
        },
    )
})
