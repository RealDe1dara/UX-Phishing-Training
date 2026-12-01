import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lessons } from '../src/data/lessons.ts'
import { testSituations } from '../src/data/testSituations.ts'
import {
  createInitialState,
  createSession,
  evaluateTest,
  isTestUnlocked,
  restoreState,
  updateTraining,
} from '../src/domain/training.ts'
import type { Answers, TrainingAction, TrainingState } from '../src/domain/types.ts'

const unlocked = (): TrainingState => ({
  ...createInitialState(),
  completedLessons: lessons.map((l) => l.id),
})
const reduce = (state: TrainingState, action: TrainingAction) =>
  updateTraining(state, action, lessons, testSituations)
const answersWithScore = (score: number): Answers =>
  Object.fromEntries(testSituations.map((s, index) => [s.id, index < score ? s.correct : 'unsure']))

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
    reduce({ ...unlocked(), testAnswers: answers }, { type: 'submitTest' }).testPassed,
    false,
  )
})

test('answers can be changed without double-counting; Neviem is always incorrect', () => {
  let state = reduce(unlocked(), { type: 'answerTest', id: 12, answer: 'yes' })
  state = reduce(state, { type: 'answerTest', id: 12, answer: 'unsure' })
  const result = evaluateTest(testSituations, state.testAnswers)
  assert.equal(result.answered, 1)
  assert.equal(result.score, 0)
})

test('locked tests reject answers and submission; unlock requires every real lesson', () => {
  const state = createInitialState()
  assert.deepEqual(reduce(state, { type: 'answerTest', id: 1, answer: 'yes' }), state)
  assert.equal(isTestUnlocked({ ...state, completedLessons: Array(8).fill(1) }, lessons), false)
  assert.equal(isTestUnlocked(unlocked(), lessons), true)
  assert.deepEqual(reduce(unlocked(), { type: 'answerTest', id: 999, answer: 'yes' }), unlocked())
})

test('completion achievement is awarded on submission and survives later failed attempts', () => {
  let state = { ...unlocked(), testAnswers: answersWithScore(10) }
  assert.equal(state.testPassed, false)
  state = reduce(state, { type: 'submitTest' })
  assert.equal(state.testPassed, true)
  state = reduce(state, { type: 'restartTest' })
  assert.deepEqual(state.testAnswers, {})
  assert.equal(state.testPassed, true)
  state = reduce({ ...state, testAnswers: answersWithScore(0) }, { type: 'submitTest' })
  assert.equal(state.testPassed, true)
})

test('lesson sessions resume at their saved step; restart resets only that lesson', () => {
  let state = reduce(unlocked(), { type: 'openLesson', lessonId: 6, restart: false })
  const session = {
    ...createSession(),
    step: 'feedback' as const,
    answer: 'unsure' as const,
    signals: true,
  }
  state = reduce(state, { type: 'session', lessonId: 6, session })
  state = reduce(state, { type: 'openLesson', lessonId: 6, restart: false })
  assert.deepEqual(state.sessions[6], session)
  state = reduce(state, { type: 'openLesson', lessonId: 6, restart: true })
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
      testAnswers: { 1: 'yes', 2: 'invalid', 999: 'no' },
      sessions: { 6: { index: 999, step: 'feedback', answer: null }, 7: null },
    }),
    lessons,
    testSituations,
  )
  assert.deepEqual(state.completedLessons, [1])
  assert.deepEqual(state.testAnswers, { 1: 'yes' })
  assert.deepEqual(state.sessions[6], createSession())
})

test('valid persisted state round-trips and legacy achievement is migrated', () => {
  const original = {
    ...unlocked(),
    sessions: { 6: { ...createSession(), step: 'question' as const } },
    testAnswers: answersWithScore(10),
    testPassed: true,
  }
  assert.deepEqual(restoreState(JSON.stringify(original), lessons, testSituations), original)
  assert.equal(restoreState('{"testCompleted":true}', lessons, testSituations).testPassed, true)
})

test('lesson and test datasets have distinct IDs, complete feedback, and relevant unique examples', () => {
  assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length)
  assert.equal(new Set(lessons.map((l) => l.situations[0].body.join())).size, lessons.length)
  assert.equal(new Set(testSituations.map((s) => s.id)).size, 12)
  for (const s of [...lessons.flatMap((l) => l.situations), ...testSituations]) {
    assert.ok(s.body.length && s.signals.length && s.explanation)
  }
})
