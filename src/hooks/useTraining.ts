import { useEffect, useReducer, useState } from 'react'
import { lessons } from '../data/lessons/index.ts'
import { testSituations } from '../data/testSituations'
import { createInitialState, restoreState, STORAGE_KEY, updateTraining } from '../domain/training'

function load() {
  try {
    return restoreState(localStorage.getItem(STORAGE_KEY), lessons, testSituations)
  } catch {
    return createInitialState()
  }
}

export function useTraining() {
  const [state, dispatch] = useReducer(
    (state: ReturnType<typeof load>, action: Parameters<typeof updateTraining>[1]) =>
      updateTraining(state, action, lessons, testSituations),
    undefined,
    load,
  )
  const [storageUnavailable, setStorageUnavailable] = useState(false)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
      setStorageUnavailable(false)
    } catch {
      setStorageUnavailable(true)
    }
  }, [state])
  return { state, dispatch, storageUnavailable }
}
