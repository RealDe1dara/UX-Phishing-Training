import {readBrowserStorage, writeBrowserStorage} from '../../../services/browserStorage.ts'
import {lessons} from '../data/lessons/index.ts'
import {testSituations} from '../data/testSituations.ts'
import {restoreState} from '../domain/storageValidation.ts'
import {createInitialState} from '../domain/trainingState.ts'
import type {TrainingState} from '../types/training.ts'

const STORAGE_KEY = 'phishing-training-state'

export function loadTrainingState(): TrainingState {
    try {
        return restoreState(readBrowserStorage(STORAGE_KEY), lessons, testSituations)
    } catch {
        return createInitialState()
    }
}

export function saveTrainingState(state: TrainingState): void {
    writeBrowserStorage(STORAGE_KEY, JSON.stringify(state))
}
