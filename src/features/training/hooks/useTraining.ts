import {useEffect, useReducer, useState} from 'react'
import {lessons} from '../data/lessons/index.ts'
import {testSituations} from '../data/testSituations.ts'
import {updateTraining} from '../domain/trainingState.ts'
import {loadTrainingState, saveTrainingState} from '../services/trainingStorage.ts'

export function useTraining() {
    const [state, dispatch] = useReducer(
        (
            state: ReturnType<typeof loadTrainingState>,
            action: Parameters<typeof updateTraining>[1],
        ) => updateTraining(state, action, lessons, testSituations),
        undefined,
        loadTrainingState,
    )
    const [storageUnavailable, setStorageUnavailable] = useState(false)
    useEffect(() => {
        try {
            saveTrainingState(state)
            setStorageUnavailable(false)
        } catch {
            setStorageUnavailable(true)
        }
    }, [state])
    return {state, dispatch, storageUnavailable}
}
