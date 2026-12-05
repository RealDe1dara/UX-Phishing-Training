import {useEffect, useReducer, useState} from 'react'
import {lessons} from '../data/lessons/index.ts'
import {testSituations} from '../data/testSituations.ts'
import {createDemoState} from '../domain/demoState.ts'
import type {DemoScenario} from '../types/demo.ts'
import type {TrainingState} from '../types/training.ts'
import {updateTraining} from '../domain/trainingState.ts'
import {loadTrainingState, saveTrainingState} from '../services/trainingStorage.ts'

export function useTraining() {
    const [savedState, savedDispatch] = useReducer(
        (
            state: ReturnType<typeof loadTrainingState>,
            action: Parameters<typeof updateTraining>[1],
        ) => updateTraining(state, action, lessons, testSituations),
        undefined,
        loadTrainingState,
    )
    const [demo, setDemo] = useState<{scenario: DemoScenario; state: TrainingState} | null>(null)
    const [storageUnavailable, setStorageUnavailable] = useState(false)
    useEffect(() => {
        try {
            saveTrainingState(savedState)
            setStorageUnavailable(false)
        } catch {
            setStorageUnavailable(true)
        }
    }, [savedState])
    const dispatch = (action: Parameters<typeof updateTraining>[1]) => {
        if (demo) {
            setDemo((current) =>
                current
                    ? {
                          ...current,
                          state: updateTraining(current.state, action, lessons, testSituations),
                      }
                    : current,
            )
        } else savedDispatch(action)
    }
    const startDemo = (scenario: DemoScenario) => {
        setDemo({scenario, state: createDemoState(scenario, lessons, testSituations)})
    }
    const endDemo = () => setDemo(null)
    return {
        state: demo?.state ?? savedState,
        dispatch,
        storageUnavailable,
        demoScenario: demo?.scenario ?? null,
        startDemo,
        endDemo,
        resetProgress: () => {
            savedDispatch({type: 'resetProgress'})
            setDemo(null)
        },
    }
}
